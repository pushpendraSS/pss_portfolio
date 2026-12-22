var kh=Object.defineProperty;var zh=(s,e,t)=>e in s?kh(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Ln=(s,e,t)=>(zh(s,typeof e!="symbol"?e+"":e,t),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tu="134",Uh=0,sl=1,Oh=2,nu=1,Hh=2,Cr=3,Or=0,Et=1,er=2,iu=1,ti=0,wi=1,Hr=2,ol=3,al=4,Gh=5,Xi=100,Vh=101,Wh=102,ll=103,cl=104,qh=200,Xh=201,$h=202,Yh=203,ru=204,su=205,jh=206,Zh=207,Jh=208,Qh=209,Kh=210,ed=0,td=1,nd=2,aa=3,id=4,rd=5,sd=6,od=7,oo=0,ad=1,ld=2,Mi=0,cd=1,ud=2,hd=3,dd=4,fd=5,ou=300,Jr=301,Qr=302,la=303,ca=304,ao=306,Pa=307,ua=1e3,en=1001,ha=1002,At=1003,ul=1004,hl=1005,bt=1006,pd=1007,lo=1008,oi=1009,md=1010,gd=1011,Gs=1012,vd=1013,Hs=1014,Kn=1015,Ji=1016,yd=1017,xd=1018,_d=1019,Dr=1020,wd=1021,ni=1022,Nt=1023,Md=1024,bd=1025,Sd=Nt,Qi=1026,Gr=1027,Td=1028,Ed=1029,Ad=1030,Cd=1031,Ld=1032,Rd=1033,dl=33776,fl=33777,pl=33778,ml=33779,gl=35840,vl=35841,yl=35842,xl=35843,Pd=36196,_l=37492,wl=37496,Id=37808,Dd=37809,Bd=37810,Fd=37811,Nd=37812,kd=37813,zd=37814,Ud=37815,Od=37816,Hd=37817,Gd=37818,Vd=37819,Wd=37820,qd=37821,Xd=36492,$d=37840,Yd=37841,jd=37842,Zd=37843,Jd=37844,Qd=37845,Kd=37846,ef=37847,tf=37848,nf=37849,rf=37850,sf=37851,of=37852,af=37853,lf=2200,cf=2201,uf=2202,Vs=2300,Ws=2301,xo=2302,$i=2400,Yi=2401,qs=2402,Ia=2500,au=2501,hf=0,Gt=3e3,bn=3001,Da=3007,Ba=3002,df=3003,lu=3004,cu=3005,uu=3006,ff=3200,pf=3201,sr=0,mf=1,_o=7680,gf=519,Vr=35044,Xs=35048,Ml="300 es";class bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const wo=Math.PI/180,da=180/Math.PI,Pt=[];for(let s=0;s<256;s++)Pt[s]=(s<16?"0":"")+s.toString(16);const vf=typeof crypto<"u"&&"randomUUID"in crypto;function Mn(){if(vf)return crypto.randomUUID().toUpperCase();const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[s&255]+Pt[s>>8&255]+Pt[s>>16&255]+Pt[s>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toUpperCase()}function Kt(s,e,t){return Math.max(e,Math.min(t,s))}function yf(s,e){return(s%e+e)%e}function Mo(s,e,t){return(1-t)*s+t*e}function bl(s){return(s&s-1)===0&&s!==0}function xf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}class de{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}de.prototype.isVector2=!0;class Bt{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],v=i[0],x=i[3],g=i[6],m=i[1],S=i[4],_=i[7],b=i[2],R=i[5],M=i[8];return r[0]=o*v+a*m+l*b,r[3]=o*x+a*S+l*R,r[6]=o*g+a*_+l*M,r[1]=c*v+u*m+h*b,r[4]=c*x+u*S+h*R,r[7]=c*g+u*_+h*M,r[2]=d*v+f*m+p*b,r[5]=d*x+f*S+p*R,r[8]=d*g+f*_+p*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=t,n[4]*=t,n[7]*=t,this}rotate(e){const t=Math.cos(e),n=Math.sin(e),i=this.elements,r=i[0],o=i[3],a=i[6],l=i[1],c=i[4],u=i[7];return i[0]=t*r+n*l,i[3]=t*o+n*c,i[6]=t*a+n*u,i[1]=-n*r+t*l,i[4]=-n*o+t*c,i[7]=-n*a+t*u,this}translate(e,t){const n=this.elements;return n[0]+=e*n[2],n[3]+=e*n[5],n[6]+=e*n[8],n[1]+=t*n[2],n[4]+=t*n[5],n[7]+=t*n[8],this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}Bt.prototype.isMatrix3=!0;function hu(s){if(s.length===0)return-1/0;let e=s[0];for(let t=1,n=s.length;t<n;++t)s[t]>e&&(e=s[t]);return e}function co(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sl(s,e=0){let t=3735928559^e,n=1103547991^e;for(let i=0,r;i<s.length;i++)r=s.charCodeAt(i),t=Math.imul(t^r,2654435761),n=Math.imul(n^r,1597334677);return t=Math.imul(t^t>>>16,2246822507)^Math.imul(n^n>>>13,3266489909),n=Math.imul(n^n>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),4294967296*(2097151&n)+(t>>>0)}let Ai;class or{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ai===void 0&&(Ai=co("canvas")),Ai.width=e.width,Ai.height=e.height;const n=Ai.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ai}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}}let _f=0;class kt extends bi{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=en,i=en,r=bt,o=lo,a=Nt,l=oi,c=1,u=Gt){super(),Object.defineProperty(this,"id",{value:_f++}),this.uuid=Mn(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){const i=this.image;if(i.uuid===void 0&&(i.uuid=Mn()),!t&&e.images[i.uuid]===void 0){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(bo(i[o].image)):r.push(bo(i[o]))}else r=bo(i);e.images[i.uuid]={uuid:i.uuid,url:r}}n.image=i.uuid}return JSON.stringify(this.userData)!=="{}"&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ua:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ua:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}}kt.DEFAULT_IMAGE=void 0;kt.DEFAULT_MAPPING=ou;kt.prototype.isTexture=!0;function bo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?or.getDataURL(s):s.data?{data:Array.prototype.slice.call(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}class ct{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],x=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,_=(f+1)/2,b=(g+1)/2,R=(u+d)/4,M=(h+v)/4,P=(p+x)/4;return S>_&&S>b?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=R/n,r=M/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=R/i,r=P/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=M/r,i=P/r),this.set(n,i,r,t),this}let m=Math.sqrt((x-p)*(x-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(m)<.001&&(m=1),this.x=(x-p)/m,this.y=(h-v)/m,this.z=(d-u)/m,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}ct.prototype.isVector4=!0;class Ht extends bi{constructor(e,t,n={}){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.texture=new kt(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.image={width:e,height:t,depth:1},this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:bt,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.image={...this.texture.image},this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}Ht.prototype.isWebGLRenderTarget=!0;class wf extends Ht{constructor(e,t,n){super(e,t);const i=this.texture;this.texture=[];for(let r=0;r<n;r++)this.texture[r]=i.clone()}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.texture.length;i<r;i++)this.texture[i].image.width=e,this.texture[i].image.height=t,this.texture[i].image.depth=n;this.dispose()}return this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t),this}copy(e){this.dispose(),this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.set(0,0,this.width,this.height),this.scissor.set(0,0,this.width,this.height),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this.texture.length=0;for(let t=0,n=e.texture.length;t<n;t++)this.texture[t]=e.texture[t].clone();return this}}wf.prototype.isWebGLMultipleRenderTargets=!0;class du extends Ht{constructor(e,t,n){super(e,t,n),this.samples=4}copy(e){return super.copy.call(this,e),this.samples=e.samples,this}}du.prototype.isWebGLMultisampleRenderTarget=!0;class Xt{constructor(e=0,t=0,n=0,i=1){this._x=e,this._y=t,this._z=n,this._w=i}static slerp(e,t,n,i){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(e,t,i)}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==p){let x=1-a;const g=l*d+c*f+u*p+h*v,m=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){const b=Math.sqrt(S),R=Math.atan2(b,g*m);x=Math.sin(x*R)/b,a=Math.sin(a*R)/b}const _=a*m;if(l=l*x+d*_,c=c*x+f*_,u=u*x+p*_,h=h*x+v*_,x===1-a){const b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}Xt.prototype.isQuaternion=!0;class L{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(Tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*i-a*n,u=l*n+a*t-r*i,h=l*i+r*n-o*t,d=-r*t-o*n-a*i;return this.x=c*l+d*-r+u*-a-h*-o,this.y=u*l+d*-o+h*-r-c*-a,this.z=h*l+d*-a+c*-o-u*-r,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return So.copy(this).projectOnVector(e),this.sub(So)}reflect(e){return this.sub(So.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}L.prototype.isVector3=!0;const So=new L,Tl=new Xt;class gn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){const u=e[l],h=e[l+1],d=e[l+2];u<t&&(t=u),h<n&&(n=h),d<i&&(i=d),u>r&&(r=u),h>o&&(o=h),d>a&&(a=d)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){const u=e.getX(l),h=e.getY(l),d=e.getZ(l);u<t&&(t=u),h<n&&(n=h),d<i&&(i=d),u>r&&(r=u),h>o&&(o=h),d>a&&(a=d)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);const t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox),To.applyMatrix4(e.matrixWorld),this.union(To));const n=e.children;for(let i=0,r=n.length;i<r;i++)this.expandByObject(n[i]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,mr),mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),is.subVectors(this.max,gr),Ci.subVectors(e.a,gr),Li.subVectors(e.b,gr),Ri.subVectors(e.c,gr),Hn.subVectors(Li,Ci),Gn.subVectors(Ri,Li),fi.subVectors(Ci,Ri);let t=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-fi.z,fi.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,fi.z,0,-fi.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-fi.y,fi.x,0];return!Eo(t,Ci,Li,Ri,is)||(t=[1,0,0,0,1,0,0,0,1],!Eo(t,Ci,Li,Ri,is))?!1:(rs.crossVectors(Hn,Gn),t=[rs.x,rs.y,rs.z],Eo(t,Ci,Li,Ri,is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return mr.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(mr).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}gn.prototype.isBox3=!0;const Rn=[new L,new L,new L,new L,new L,new L,new L,new L],mr=new L,To=new gn,Ci=new L,Li=new L,Ri=new L,Hn=new L,Gn=new L,fi=new L,gr=new L,is=new L,rs=new L,pi=new L;function Eo(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){pi.fromArray(s,r);const a=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=e.dot(pi),c=t.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Mf=new gn,El=new L,Ao=new L,Co=new L;class ar{constructor(e=new L,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Mf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){Co.subVectors(e,this.center);const t=Co.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.add(Co.multiplyScalar(i/n)),this.radius+=i}return this}union(e){return Ao.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(El.copy(e.center).add(Ao)),this.expandByPoint(El.copy(e.center).sub(Ao)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new L,Lo=new L,ss=new L,Vn=new L,Ro=new L,os=new L,Po=new L;class Si{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.direction).multiplyScalar(t).add(this.origin),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Lo.copy(e).add(t).multiplyScalar(.5),ss.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(Lo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ss),a=Vn.dot(this.direction),l=-Vn.dot(ss),c=Vn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(h).add(this.origin),i&&i.copy(ss).multiplyScalar(d).add(Lo),f}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);const n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return a<0&&l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||n!==n)&&(n=r),(o<i||i!==i)&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,i,r){Ro.subVectors(t,e),os.subVectors(n,e),Po.crossVectors(Ro,os);let o=this.direction.dot(Po),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,e);const l=a*this.direction.dot(os.crossVectors(Vn,os));if(l<0)return null;const c=a*this.direction.dot(Ro.cross(Vn));if(c<0||l+c>o)return null;const u=-a*Vn.dot(Po);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,r,o,a,l,c,u,h,d,f,p,v,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),o=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-v*h}else if(e.order==="XZY"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bf,e,Sf)}lookAt(e,t,n){const i=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Wn.crossVectors(n,Jt),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Wn.crossVectors(n,Jt)),Wn.normalize(),as.crossVectors(Jt,Wn),i[0]=Wn.x,i[4]=as.x,i[8]=Jt.x,i[1]=Wn.y,i[5]=as.y,i[9]=Jt.y,i[2]=Wn.z,i[6]=as.z,i[10]=Jt.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],v=n[6],x=n[10],g=n[14],m=n[3],S=n[7],_=n[11],b=n[15],R=i[0],M=i[4],P=i[8],V=i[12],F=i[1],C=i[5],j=i[9],z=i[13],k=i[2],W=i[6],O=i[10],Y=i[14],ue=i[3],K=i[7],le=i[11],fe=i[15];return r[0]=o*R+a*F+l*k+c*ue,r[4]=o*M+a*C+l*W+c*K,r[8]=o*P+a*j+l*O+c*le,r[12]=o*V+a*z+l*Y+c*fe,r[1]=u*R+h*F+d*k+f*ue,r[5]=u*M+h*C+d*W+f*K,r[9]=u*P+h*j+d*O+f*le,r[13]=u*V+h*z+d*Y+f*fe,r[2]=p*R+v*F+x*k+g*ue,r[6]=p*M+v*C+x*W+g*K,r[10]=p*P+v*j+x*O+g*le,r[14]=p*V+v*z+x*Y+g*fe,r[3]=m*R+S*F+_*k+b*ue,r[7]=m*M+S*C+_*W+b*K,r[11]=m*P+S*j+_*O+b*le,r[15]=m*V+S*z+_*Y+b*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],v=e[7],x=e[11],g=e[15];return p*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+x*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+g*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],v=e[13],x=e[14],g=e[15],m=h*x*c-v*d*c+v*l*f-a*x*f-h*l*g+a*d*g,S=p*d*c-u*x*c-p*l*f+o*x*f+u*l*g-o*d*g,_=u*v*c-p*h*c+p*a*f-o*v*f-u*a*g+o*h*g,b=p*h*l-u*v*l-p*a*d+o*v*d+u*a*x-o*h*x,R=t*m+n*S+i*_+r*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/R;return e[0]=m*M,e[1]=(v*d*r-h*x*r-v*i*f+n*x*f+h*i*g-n*d*g)*M,e[2]=(a*x*r-v*l*r+v*i*c-n*x*c-a*i*g+n*l*g)*M,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*M,e[4]=S*M,e[5]=(u*x*r-p*d*r+p*i*f-t*x*f-u*i*g+t*d*g)*M,e[6]=(p*l*r-o*x*r-p*i*c+t*x*c+o*i*g-t*l*g)*M,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*f+t*l*f)*M,e[8]=_*M,e[9]=(p*h*r-u*v*r-p*n*f+t*v*f+u*n*g-t*h*g)*M,e[10]=(o*v*r-p*a*r+p*n*c-t*v*c-o*n*g+t*a*g)*M,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*M,e[12]=b*M,e[13]=(u*v*i-p*h*i+p*n*d-t*v*d-u*n*x+t*h*x)*M,e[14]=(p*a*i-o*v*i-p*n*l+t*v*l+o*n*x-t*a*x)*M,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*M,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,v=o*u,x=o*h,g=a*h,m=l*c,S=l*u,_=l*h,b=n.x,R=n.y,M=n.z;return i[0]=(1-(v+g))*b,i[1]=(f+_)*b,i[2]=(p-S)*b,i[3]=0,i[4]=(f-_)*R,i[5]=(1-(d+g))*R,i[6]=(x+m)*R,i[7]=0,i[8]=(p+S)*M,i[9]=(x-m)*M,i[10]=(1-(d+v))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Pi.set(i[0],i[1],i[2]).length();const o=Pi.set(i[4],i[5],i[6]).length(),a=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],cn.copy(this);const c=1/r,u=1/o,h=1/a;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=h,cn.elements[9]*=h,cn.elements[10]*=h,t.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o){o===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");const a=this.elements,l=2*r/(t-e),c=2*r/(n-i),u=(t+e)/(t-e),h=(n+i)/(n-i),d=-(o+r)/(o-r),f=-2*o*r/(o-r);return a[0]=l,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=c,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,r,o){const a=this.elements,l=1/(t-e),c=1/(n-i),u=1/(o-r),h=(t+e)*l,d=(n+i)*c,f=(o+r)*u;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=-2*u,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}Ue.prototype.isMatrix4=!0;const Pi=new L,cn=new Ue,bf=new L(0,0,0),Sf=new L(1,1,1),Wn=new L,as=new L,Jt=new L,Al=new Ue,Cl=new Xt;class lr{constructor(e=0,t=0,n=0,i=lr.DefaultOrder){this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Al.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Al,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new L(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}lr.prototype.isEuler=!0;lr.DefaultOrder="XYZ";lr.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class fu{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}}let Tf=0;const Ll=new L,Ii=new Xt,In=new Ue,ls=new L,vr=new L,Ef=new L,Af=new Xt,Rl=new L(1,0,0),Pl=new L(0,1,0),Il=new L(0,0,1),Cf={type:"added"},Dl={type:"removed"};class rt extends bi{constructor(){super(),Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rt.DefaultUp.clone();const e=new L,t=new lr,n=new Xt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Bt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=rt.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(Rl,e)}rotateY(e){return this.rotateOnAxis(Pl,e)}rotateZ(e){return this.rotateOnAxis(Il,e)}translateOnAxis(e,t){return Ll.copy(e).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rl,e)}translateY(e){return this.translateOnAxis(Pl,e)}translateZ(e){return this.translateOnAxis(Il,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ls.copy(e):ls.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(vr,ls,this.up):In.lookAt(ls,vr,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),Ii.setFromRotationMatrix(In),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Cf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dl)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(Dl)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}rt.DefaultUp=new L(0,1,0);rt.DefaultMatrixAutoUpdate=!0;rt.prototype.isObject3D=!0;const un=new L,Dn=new L,Io=new L,Bn=new L,Di=new L,Bi=new L,Bl=new L,Do=new L,Bo=new L,Fo=new L;class Ct{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){un.subVectors(i,t),Dn.subVectors(n,t),Io.subVectors(e,t);const o=un.dot(un),a=un.dot(Dn),l=un.dot(Io),c=Dn.dot(Dn),u=Dn.dot(Io),h=o*c-a*a;if(h===0)return r.set(-2,-1,-1);const d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Bn),Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getUV(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Bn),l.set(0,0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),Dn.subVectors(e,t),un.cross(Dn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),un.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ct.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ct.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Ct.getUV(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ct.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ct.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Di.subVectors(i,n),Bi.subVectors(r,n),Do.subVectors(e,n);const l=Di.dot(Do),c=Bi.dot(Do);if(l<=0&&c<=0)return t.copy(n);Bo.subVectors(e,i);const u=Di.dot(Bo),h=Bi.dot(Bo);if(u>=0&&h<=u)return t.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Di,o);Fo.subVectors(e,r);const f=Di.dot(Fo),p=Bi.dot(Fo);if(p>=0&&f<=p)return t.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Bi,a);const x=u*p-f*h;if(x<=0&&h-u>=0&&f-p>=0)return Bl.subVectors(r,i),a=(h-u)/(h-u+(f-p)),t.copy(i).addScaledVector(Bl,a);const g=1/(x+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(Di,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let Lf=0;class Wt extends bi{constructor(){super(),Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Mn(),this.name="",this.type="Material",this.fog=!0,this.blending=wi,this.side=Or,this.vertexColors=!1,this.opacity=1,this.format=Nt,this.transparent=!1,this.blendSrc=ru,this.blendDst=su,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}if(t==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=n===iu;continue}const i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Or&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.format!==Nt&&(n.format=this.format),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.fog=e.fog,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.format=e.format,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}Wt.prototype.isMaterial=!0;const pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function No(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function ko(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}class Le{constructor(e,t,n){return t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,n){return this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n){if(e=yf(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+t):n+t-n*t,r=2*n-i;this.r=No(r,i,e+1/3),this.g=No(r,i,e),this.b=No(r,i,e-1/3)}return this}setStyle(e){function t(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let i;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(i[1],10))/255,this.g=Math.min(255,parseInt(i[2],10))/255,this.b=Math.min(255,parseInt(i[3],10))/255,t(i[4]),this;if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(i[1],10))/100,this.g=Math.min(100,parseInt(i[2],10))/100,this.b=Math.min(100,parseInt(i[3],10))/100,t(i[4]),this;break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const a=parseFloat(i[1])/360,l=parseInt(i[2],10)/100,c=parseInt(i[3],10)/100;return t(i[4]),this.setHSL(a,l,c)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const i=n[1],r=i.length;if(r===3)return this.r=parseInt(i.charAt(0)+i.charAt(0),16)/255,this.g=parseInt(i.charAt(1)+i.charAt(1),16)/255,this.b=parseInt(i.charAt(2)+i.charAt(2),16)/255,this;if(r===6)return this.r=parseInt(i.charAt(0)+i.charAt(1),16)/255,this.g=parseInt(i.charAt(2)+i.charAt(3),16)/255,this.b=parseInt(i.charAt(4)+i.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){const t=pu[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){const n=t>0?1/t:1;return this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=ko(e.r),this.g=ko(e.g),this.b=ko(e.b),this}copyLinearToSRGB(e){return this.r=zo(e.r),this.g=zo(e.g),this.b=zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){const t=this.r,n=this.g,i=this.b,r=Math.max(t,n,i),o=Math.min(t,n,i);let a,l;const c=(o+r)/2;if(o===r)a=0,l=0;else{const u=r-o;switch(l=c<=.5?u/(r+o):u/(2-r-o),r){case t:a=(n-i)/u+(n<i?6:0);break;case n:a=(i-t)/u+2;break;case i:a=(t-n)/u+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,n){return this.getHSL(hn),hn.h+=e,hn.s+=t,hn.l+=n,this.setHSL(hn.h,hn.s,hn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(cs);const n=Mo(hn.h,cs.h,t),i=Mo(hn.s,cs.s,t),r=Mo(hn.l,cs.l,t);return this.setHSL(n,i,r),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}Le.NAMES=pu;Le.prototype.isColor=!0;Le.prototype.r=1;Le.prototype.g=1;Le.prototype.b=1;class _t extends Wt{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this}}_t.prototype.isMeshBasicMaterial=!0;const ut=new L,us=new de;class mt{constructor(e,t,n){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n===!0,this.usage=Vr,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){const t=this.array;let n=0;for(let i=0,r=e.length;i<r;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",i),o=new Le),t[n++]=o.r,t[n++]=o.g,t[n++]=o.b}return this}copyVector2sArray(e){const t=this.array;let n=0;for(let i=0,r=e.length;i<r;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",i),o=new de),t[n++]=o.x,t[n++]=o.y}return this}copyVector3sArray(e){const t=this.array;let n=0;for(let i=0,r=e.length;i<r;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",i),o=new L),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z}return this}copyVector4sArray(e){const t=this.array;let n=0;for(let i=0,r=e.length;i<r;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",i),o=new ct),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z,t[n++]=o.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXY(t,us.x,us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.x=this.getX(t),ut.y=this.getY(t),ut.z=this.getZ(t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.x=this.getX(t),ut.y=this.getY(t),ut.z=this.getZ(t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.x=this.getX(t),ut.y=this.getY(t),ut.z=this.getZ(t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vr&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}mt.prototype.isBufferAttribute=!0;class mu extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class gu extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rf extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}Rf.prototype.isFloat16BufferAttribute=!0;class et extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Pf=0;const sn=new Ue,Uo=new rt,Fi=new L,Qt=new gn,yr=new gn,Rt=new L;class tt extends bi{constructor(){super(),Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)>65535?gu:mu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Uo.lookAt(e),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new et(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(Qt.min,yr.min),Qt.expandByPoint(Rt),Rt.addVectors(Qt.max,yr.max),Qt.expandByPoint(Rt)):(Qt.expandByPoint(yr.min),Qt.expandByPoint(yr.max))}Qt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Rt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Rt.fromBufferAttribute(a,c),l&&(Fi.fromBufferAttribute(e,c),Rt.add(Fi)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;t.tangent===void 0&&this.setAttribute("tangent",new mt(new Float32Array(4*a),4));const l=t.tangent.array,c=[],u=[];for(let F=0;F<a;F++)c[F]=new L,u[F]=new L;const h=new L,d=new L,f=new L,p=new de,v=new de,x=new de,g=new L,m=new L;function S(F,C,j){h.fromArray(i,F*3),d.fromArray(i,C*3),f.fromArray(i,j*3),p.fromArray(o,F*2),v.fromArray(o,C*2),x.fromArray(o,j*2),d.sub(h),f.sub(h),v.sub(p),x.sub(p);const z=1/(v.x*x.y-x.x*v.y);isFinite(z)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(z),m.copy(f).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(z),c[F].add(g),c[C].add(g),c[j].add(g),u[F].add(m),u[C].add(m),u[j].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let F=0,C=_.length;F<C;++F){const j=_[F],z=j.start,k=j.count;for(let W=z,O=z+k;W<O;W+=3)S(n[W+0],n[W+1],n[W+2])}const b=new L,R=new L,M=new L,P=new L;function V(F){M.fromArray(r,F*3),P.copy(M);const C=c[F];b.copy(C),b.sub(M.multiplyScalar(M.dot(C))).normalize(),R.crossVectors(P,C);const z=R.dot(u[F])<0?-1:1;l[F*4]=b.x,l[F*4+1]=b.y,l[F*4+2]=b.z,l[F*4+3]=z}for(let F=0,C=_.length;F<C;++F){const j=_[F],z=j.start,k=j.count;for(let W=z,O=z+k;W<O;W+=3)V(n[W+0]),V(n[W+1]),V(n[W+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));const n=this.attributes;for(const i in n){if(e.attributes[i]===void 0)continue;const o=n[i].array,a=e.attributes[i],l=a.array,c=a.itemSize*t,u=Math.min(l.length,o.length-c);for(let h=0,d=c;h<u;h++,d++)o[d]=l[h]}return this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,p=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new mt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}tt.prototype.isBufferGeometry=!0;const Fl=new Ue,Ni=new Si,Oo=new ar,qn=new L,Xn=new L,$n=new L,Ho=new L,Go=new L,Vo=new L,hs=new L,ds=new L,fs=new L,ps=new de,ms=new de,gs=new de,Wo=new L,vs=new L;class Me extends rt{constructor(e=new tt,t=new _t){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),e.ray.intersectsSphere(Oo)===!1)||(Fl.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Fl),n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1))return;let o;if(n.isBufferGeometry){const a=n.index,l=n.attributes.position,c=n.morphAttributes.position,u=n.morphTargetsRelative,h=n.attributes.uv,d=n.attributes.uv2,f=n.groups,p=n.drawRange;if(a!==null)if(Array.isArray(i))for(let v=0,x=f.length;v<x;v++){const g=f[v],m=i[g.materialIndex],S=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let b=S,R=_;b<R;b+=3){const M=a.getX(b),P=a.getX(b+1),V=a.getX(b+2);o=ys(this,m,e,Ni,l,c,u,h,d,M,P,V),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){const S=a.getX(g),_=a.getX(g+1),b=a.getX(g+2);o=ys(this,i,e,Ni,l,c,u,h,d,S,_,b),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let v=0,x=f.length;v<x;v++){const g=f[v],m=i[g.materialIndex],S=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=S,R=_;b<R;b+=3){const M=b,P=b+1,V=b+2;o=ys(this,m,e,Ni,l,c,u,h,d,M,P,V),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){const S=g,_=g+1,b=g+2;o=ys(this,i,e,Ni,l,c,u,h,d,S,_,b),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}Me.prototype.isMesh=!0;function If(s,e,t,n,i,r,o,a){let l;if(e.side===Et?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side!==er,a),l===null)return null;vs.copy(a),vs.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(vs);return c<t.near||c>t.far?null:{distance:c,point:vs.clone(),object:s}}function ys(s,e,t,n,i,r,o,a,l,c,u,h){qn.fromBufferAttribute(i,c),Xn.fromBufferAttribute(i,u),$n.fromBufferAttribute(i,h);const d=s.morphTargetInfluences;if(r&&d){hs.set(0,0,0),ds.set(0,0,0),fs.set(0,0,0);for(let p=0,v=r.length;p<v;p++){const x=d[p],g=r[p];x!==0&&(Ho.fromBufferAttribute(g,c),Go.fromBufferAttribute(g,u),Vo.fromBufferAttribute(g,h),o?(hs.addScaledVector(Ho,x),ds.addScaledVector(Go,x),fs.addScaledVector(Vo,x)):(hs.addScaledVector(Ho.sub(qn),x),ds.addScaledVector(Go.sub(Xn),x),fs.addScaledVector(Vo.sub($n),x)))}qn.add(hs),Xn.add(ds),$n.add(fs)}s.isSkinnedMesh&&(s.boneTransform(c,qn),s.boneTransform(u,Xn),s.boneTransform(h,$n));const f=If(s,e,t,n,qn,Xn,$n,Wo);if(f){a&&(ps.fromBufferAttribute(a,c),ms.fromBufferAttribute(a,u),gs.fromBufferAttribute(a,h),f.uv=Ct.getUV(Wo,qn,Xn,$n,ps,ms,gs,new de)),l&&(ps.fromBufferAttribute(l,c),ms.fromBufferAttribute(l,u),gs.fromBufferAttribute(l,h),f.uv2=Ct.getUV(Wo,qn,Xn,$n,ps,ms,gs,new de));const p={a:c,b:u,c:h,normal:new L,materialIndex:0};Ct.getNormal(qn,Xn,$n,p.normal),f.face=p}return f}class He extends tt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function p(v,x,g,m,S,_,b,R,M,P,V){const F=_/M,C=b/P,j=_/2,z=b/2,k=R/2,W=M+1,O=P+1;let Y=0,ue=0;const K=new L;for(let le=0;le<O;le++){const fe=le*C-z;for(let Ee=0;Ee<W;Ee++){const te=Ee*F-j;K[v]=te*m,K[x]=fe*S,K[g]=k,c.push(K.x,K.y,K.z),K[v]=0,K[x]=0,K[g]=R>0?1:-1,u.push(K.x,K.y,K.z),h.push(Ee/M),h.push(1-le/P),Y+=1}}for(let le=0;le<P;le++)for(let fe=0;fe<M;fe++){const Ee=d+fe+W*le,te=d+fe+W*(le+1),I=d+(fe+1)+W*(le+1),J=d+(fe+1)+W*le;l.push(Ee,te,J),l.push(te,I,J),ue+=6}a.addGroup(f,ue,V),f+=ue,d+=Y}}static fromJSON(e){return new He(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function tr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zt(s){const e={};for(let t=0;t<s.length;t++){const n=tr(s[t]);for(const i in n)e[i]=n[i]}return e}const $s={clone:tr,merge:zt};var Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ot extends Wt{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=Df,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}Ot.prototype.isShaderMaterial=!0;class Fa extends rt{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}Fa.prototype.isCamera=!0;class Ut extends Fa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}Ut.prototype.isPerspectiveCamera=!0;const ki=90,zi=1;class Na extends rt{constructor(e,t,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;const i=new Ut(ki,zi,e,t);i.layers=this.layers,i.up.set(0,-1,0),i.lookAt(new L(1,0,0)),this.add(i);const r=new Ut(ki,zi,e,t);r.layers=this.layers,r.up.set(0,-1,0),r.lookAt(new L(-1,0,0)),this.add(r);const o=new Ut(ki,zi,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(new L(0,1,0)),this.add(o);const a=new Ut(ki,zi,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(new L(0,-1,0)),this.add(a);const l=new Ut(ki,zi,e,t);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new L(0,0,1)),this.add(l);const c=new Ut(ki,zi,e,t);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new L(0,0,-1)),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,o,a,l,c]=this.children,u=e.xr.enabled,h=e.getRenderTarget();e.xr.enabled=!1;const d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,r),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=d,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(h),e.xr.enabled=u}}class uo extends kt{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Jr,super(e,t,n,i,r,o,a,l,c,u),this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}uo.prototype.isCubeTexture=!0;class vu extends Ht{constructor(e,t,n){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=n),super(e,e,t),t=t||{},this.texture=new uo(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bt,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=Nt,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new He(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:ti});r.uniforms.tEquirect.value=t;const o=new Me(i,r),a=t.minFilter;return t.minFilter===lo&&(t.minFilter=bt),new Na(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}vu.prototype.isWebGLCubeRenderTarget=!0;const qo=new L,Ff=new L,Nf=new Bt;class kn{constructor(e=new L(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=qo.subVectors(n,t).cross(Ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){const n=e.delta(qo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(n).multiplyScalar(r).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Nf.getNormalMatrix(e),i=this.coplanarPoint(qo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}kn.prototype.isPlane=!0;const Ui=new ar,xs=new L;class ho{constructor(e=new kn,t=new kn,n=new kn,i=new kn,r=new kn,o=new kn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],h=n[7],d=n[8],f=n[9],p=n[10],v=n[11],x=n[12],g=n[13],m=n[14],S=n[15];return t[0].setComponents(a-i,h-l,v-d,S-x).normalize(),t[1].setComponents(a+i,h+l,v+d,S+x).normalize(),t[2].setComponents(a+r,h+c,v+f,S+g).normalize(),t[3].setComponents(a-r,h-c,v-f,S-g).normalize(),t[4].setComponents(a-o,h-u,v-p,S-m).normalize(),t[5].setComponents(a+o,h+u,v+p,S+m).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSprite(e){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(xs.x=i.normal.x>0?e.max.x:e.min.x,xs.y=i.normal.y>0?e.max.y:e.min.y,xs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yu(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function kf(s,e){const t=e.isWebGL2,n=new WeakMap;function i(c,u){const h=c.array,d=c.usage,f=s.createBuffer();s.bindBuffer(u,f),s.bufferData(u,h,d),c.onUploadCallback();let p=5126;return h instanceof Float32Array?p=5126:h instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):h instanceof Uint16Array?c.isFloat16BufferAttribute?t?p=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):p=5123:h instanceof Int16Array?p=5122:h instanceof Uint32Array?p=5125:h instanceof Int32Array?p=5124:h instanceof Int8Array?p=5120:(h instanceof Uint8Array||h instanceof Uint8ClampedArray)&&(p=5121),{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version}}function r(c,u,h){const d=u.array,f=u.updateRange;s.bindBuffer(h,c),f.count===-1?s.bufferSubData(h,0,d):(t?s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1)}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(s.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h===void 0?n.set(c,i(c,u)):h.version<c.version&&(r(h.buffer,c,u),h.version=c.version)}return{get:o,remove:a,update:l}}class Yt extends tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],v=[],x=[];for(let g=0;g<u;g++){const m=g*d-o;for(let S=0;S<c;S++){const _=S*h-r;p.push(_,-m,0),v.push(0,0,1),x.push(S/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let m=0;m<a;m++){const S=m+c*g,_=m+c*(g+1),b=m+1+c*(g+1),R=m+1+c*g;f.push(S,_,R),f.push(_,b,R)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(x,2))}static fromJSON(e){return new Yt(e.width,e.height,e.widthSegments,e.heightSegments)}}var zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf="vec3 transformed = vec3( position );",qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,$f=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,np=`#define PI 3.141592653589793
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
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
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
float linearToRelativeLuminance( const in vec3 color ) {
	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
	return dot( weights, color.rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,ip=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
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
		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );
		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );
		vec2 f = fract( uv );
		uv += 0.5 - f;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		if ( mipInt < cubeUV_maxMipLevel ) {
			uv.y += 2.0 * cubeUV_maxTileSize;
		}
		uv.y += filterInt * 2.0 * cubeUV_minTileSize;
		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );
		uv *= texelSize;
		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x += texelSize;
		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.y += texelSize;
		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x -= texelSize;
		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		vec3 tm = mix( tl, tr, f.x );
		vec3 bm = mix( bl, br, f.x );
		return mix( tm, bm, f.y );
	}
	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= r1 ) {
			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;
		} else if ( roughness >= r4 ) {
			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;
		} else if ( roughness >= r5 ) {
			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;
		} else if ( roughness >= r6 ) {
			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );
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
#endif`,rp=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}
vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}`,hp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		envColor = envMapTexelToLinear( envColor );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );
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
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return texture2D( gradientMap, coord ).rgb;
	#else
		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );
	#endif
}`,wp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		lightMapIrradiance *= PI;
	#endif
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
vIndirectFront += getLightProbeIrradiance( lightProbe, geometry.normal );
#ifdef DOUBLE_SIDED
	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry.normal );
#endif
#if NUM_POINT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointLightInfo( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( - dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotLightInfo( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( - dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalLightInfo( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( - dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_HEMI_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		#ifdef DOUBLE_SIDED
			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry.normal );
		#endif
	}
	#pragma unroll_loop_end
#endif`,Sp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( PHYSICALLY_CORRECT_LIGHTS )
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#else
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,Tp=`#if defined( USE_ENVMAP )
	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec;
			#ifdef ENVMAP_MODE_REFLECTION
				reflectVec = reflect( - viewDir, normal );
				reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			#else
				reflectVec = refract( - viewDir, normal, refractionRatio );
			#endif
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ap=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
#define Material_LightProbeLOD( material )	(0)`,Cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)`,Rp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= specularColorMapTexelToLinear( texture2D( specularColorMap, vUv ) ).rgb;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( ior - 1.0 ) / ( ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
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
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= sheenColorMapTexelToLinear( texture2D( sheenColorMap, vUv ) ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,Pp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
};
vec3 clearcoatSpecular = vec3( 0.0 );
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
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	vec3 FssEss = specularColor * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		reflectedLight.directSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );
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
}`,Ip=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Up=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] > 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1, 2 ) * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform vec2 morphTargetsTextureSize;
		vec3 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset, const in int stride ) {
			float texelIndex = float( vertexIndex * stride + offset );
			float y = floor( texelIndex / morphTargetsTextureSize.x );
			float x = texelIndex - y * morphTargetsTextureSize.x;
			vec3 morphUV = vec3( ( x + 0.5 ) / morphTargetsTextureSize.x, y / morphTargetsTextureSize.y, morphTargetIndex );
			return texture( morphTargetsTexture, morphUV ).xyz;
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			#ifndef USE_MORPHNORMALS
				if ( morphTargetInfluences[ i ] > 0.0 ) transformed += getMorph( gl_VertexID, i, 0, 1 ) * morphTargetInfluences[ i ];
			#else
				if ( morphTargetInfluences[ i ] > 0.0 ) transformed += getMorph( gl_VertexID, i, 0, 2 ) * morphTargetInfluences[ i ];
			#endif
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,jp=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,dm=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fm=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;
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
#endif`,pm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );
			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
	float transmissionAlpha = 1.0;
	float transmissionFactor = transmission;
	float thicknessFactor = thickness;
	#ifdef USE_TRANSMISSIONMAP
		transmissionFactor *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		thicknessFactor *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, roughnessFactor, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, ior, thicknessFactor,
		attenuationColor, attenuationDistance );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, transmissionFactor );
	transmissionAlpha = mix( transmissionAlpha, transmission.a, transmissionFactor );
#endif`,Sm=`#ifdef USE_TRANSMISSION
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
	vec3 getVolumeTransmissionRay( vec3 n, vec3 v, float thickness, float ior, mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( float roughness, float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( vec2 fragCoord, float roughness, float ior ) {
		float framebufferLod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		#ifdef TEXTURE_LOD_EXT
			return texture2DLodEXT( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#else
			return texture2D( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#endif
	}
	vec3 applyVolumeAttenuation( vec3 radiance, float transmissionDistance, vec3 attenuationColor, float attenuationDistance ) {
		if ( attenuationDistance == 0.0 ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( vec3 n, vec3 v, float roughness, vec3 diffuseColor, vec3 specularColor, float specularF90,
		vec3 position, mat4 modelMatrix, mat4 viewMatrix, mat4 projMatrix, float ior, float thickness,
		vec3 attenuationColor, float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,Tm=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Em=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Am=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Cm=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Lm=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Rm=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#include <envmap_common_pars_fragment>
uniform float opacity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>
	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Nm=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,km=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,zm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Um=`#define DISTANCE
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Gm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wm=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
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
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define LAMBERT
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	#ifdef DOUBLE_SIDED
		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
	#else
		reflectedLight.indirectDiffuse += vIndirectFront;
	#endif
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ym=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
}`,jm=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );
	#else
		vec4 matcapColor = vec4( 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
}`,Qm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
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
}`,Km=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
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
}`,tg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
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
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - clearcoat * Fcc ) + clearcoatSpecular * clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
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
}`,ig=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,sg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,og=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ag=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,lg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,cg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Ze={alphamap_fragment:zf,alphamap_pars_fragment:Uf,alphatest_fragment:Of,alphatest_pars_fragment:Hf,aomap_fragment:Gf,aomap_pars_fragment:Vf,begin_vertex:Wf,beginnormal_vertex:qf,bsdfs:Xf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:Jf,color_fragment:Qf,color_pars_fragment:Kf,color_pars_vertex:ep,color_vertex:tp,common:np,cube_uv_reflection_fragment:ip,defaultnormal_vertex:rp,displacementmap_pars_vertex:sp,displacementmap_vertex:op,emissivemap_fragment:ap,emissivemap_pars_fragment:lp,encodings_fragment:cp,encodings_pars_fragment:up,envmap_fragment:hp,envmap_common_pars_fragment:dp,envmap_pars_fragment:fp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:Tp,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:vp,fog_fragment:yp,fog_pars_fragment:xp,gradientmap_pars_fragment:_p,lightmap_fragment:wp,lightmap_pars_fragment:Mp,lights_lambert_vertex:bp,lights_pars_begin:Sp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Ap,lights_phong_fragment:Cp,lights_phong_pars_fragment:Lp,lights_physical_fragment:Rp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Ip,lights_fragment_maps:Dp,lights_fragment_end:Bp,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:zp,map_fragment:Up,map_pars_fragment:Op,map_particle_fragment:Hp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Wp,morphnormal_vertex:qp,morphtarget_pars_vertex:Xp,morphtarget_vertex:$p,normal_fragment_begin:Yp,normal_fragment_maps:jp,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:nm,output_fragment:im,packing:rm,premultiplied_alpha_fragment:sm,project_vertex:om,dithering_fragment:am,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:dm,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:vm,skinnormal_vertex:ym,specularmap_fragment:xm,specularmap_pars_fragment:_m,tonemapping_fragment:wm,tonemapping_pars_fragment:Mm,transmission_fragment:bm,transmission_pars_fragment:Sm,uv_pars_fragment:Tm,uv_pars_vertex:Em,uv_vertex:Am,uv2_pars_fragment:Cm,uv2_pars_vertex:Lm,uv2_vertex:Rm,worldpos_vertex:Pm,background_vert:Im,background_frag:Dm,cube_vert:Bm,cube_frag:Fm,depth_vert:Nm,depth_frag:km,distanceRGBA_vert:zm,distanceRGBA_frag:Um,equirect_vert:Om,equirect_frag:Hm,linedashed_vert:Gm,linedashed_frag:Vm,meshbasic_vert:Wm,meshbasic_frag:qm,meshlambert_vert:Xm,meshlambert_frag:$m,meshmatcap_vert:Ym,meshmatcap_frag:jm,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:Km,meshphysical_vert:eg,meshphysical_frag:tg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:rg,points_frag:sg,shadow_vert:og,shadow_frag:ag,sprite_vert:lg,sprite_frag:cg},Re={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Bt},uv2Transform:{value:new Bt},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Bt}}},wn={basic:{uniforms:zt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:zt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.fog,Re.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:zt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:zt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:zt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:zt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:zt([Re.points,Re.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:zt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:zt([Re.common,Re.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:zt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:zt([Re.sprite,Re.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},cube:{uniforms:zt([Re.envmap,{opacity:{value:1}}]),vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:zt([Re.common,Re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:zt([Re.lights,Re.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};wn.physical={uniforms:zt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new de(1,1)},clearcoatNormalMap:{value:null},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenRoughness:{value:0},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularIntensity:{value:0},specularIntensityMap:{value:null},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};function ug(s,e,t,n,i){const r=new Le(0);let o=0,a,l,c=null,u=0,h=null;function d(p,v){let x=!1,g=v.isScene===!0?v.background:null;g&&g.isTexture&&(g=e.get(g));const m=s.xr,S=m.getSession&&m.getSession();S&&S.environmentBlendMode==="additive"&&(g=null),g===null?f(r,o):g&&g.isColor&&(f(g,1),x=!0),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),g&&(g.isCubeTexture||g.mapping===ao)?(l===void 0&&(l=new Me(new He(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:tr(wn.cube.uniforms),vertexShader:wn.cube.vertexShader,fragmentShader:wn.cube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,(c!==g||u!==g.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,c=g,u=g.version,h=s.toneMapping),p.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(a===void 0&&(a=new Me(new Yt(2,2),new Ot({name:"BackgroundMaterial",uniforms:tr(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=g,g.matrixAutoUpdate===!0&&g.updateMatrix(),a.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||u!==g.version||h!==s.toneMapping)&&(a.material.needsUpdate=!0,c=g,u=g.version,h=s.toneMapping),p.unshift(a,a.geometry,a.material,0,0,null))}function f(p,v){t.buffers.color.setClear(p.r,p.g,p.b,v,i)}return{getClearColor:function(){return r},setClearColor:function(p,v=1){r.set(p),o=v,f(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,f(r,o)},render:d}}function hg(s,e,t,n){const i=s.getParameter(34921),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=v(null);let c=l;function u(z,k,W,O,Y){let ue=!1;if(o){const K=p(O,W,k);c!==K&&(c=K,d(c.object)),ue=x(O,Y),ue&&g(O,Y)}else{const K=k.wireframe===!0;(c.geometry!==O.id||c.program!==W.id||c.wireframe!==K)&&(c.geometry=O.id,c.program=W.id,c.wireframe=K,ue=!0)}z.isInstancedMesh===!0&&(ue=!0),Y!==null&&t.update(Y,34963),ue&&(M(z,k,W,O),Y!==null&&s.bindBuffer(34963,t.get(Y).buffer))}function h(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(z){return n.isWebGL2?s.bindVertexArray(z):r.bindVertexArrayOES(z)}function f(z){return n.isWebGL2?s.deleteVertexArray(z):r.deleteVertexArrayOES(z)}function p(z,k,W){const O=W.wireframe===!0;let Y=a[z.id];Y===void 0&&(Y={},a[z.id]=Y);let ue=Y[k.id];ue===void 0&&(ue={},Y[k.id]=ue);let K=ue[O];return K===void 0&&(K=v(h()),ue[O]=K),K}function v(z){const k=[],W=[],O=[];for(let Y=0;Y<i;Y++)k[Y]=0,W[Y]=0,O[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:W,attributeDivisors:O,object:z,attributes:{},index:null}}function x(z,k){const W=c.attributes,O=z.attributes;let Y=0;for(const ue in O){const K=W[ue],le=O[ue];if(K===void 0||K.attribute!==le||K.data!==le.data)return!0;Y++}return c.attributesNum!==Y||c.index!==k}function g(z,k){const W={},O=z.attributes;let Y=0;for(const ue in O){const K=O[ue],le={};le.attribute=K,K.data&&(le.data=K.data),W[ue]=le,Y++}c.attributes=W,c.attributesNum=Y,c.index=k}function m(){const z=c.newAttributes;for(let k=0,W=z.length;k<W;k++)z[k]=0}function S(z){_(z,0)}function _(z,k){const W=c.newAttributes,O=c.enabledAttributes,Y=c.attributeDivisors;W[z]=1,O[z]===0&&(s.enableVertexAttribArray(z),O[z]=1),Y[z]!==k&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](z,k),Y[z]=k)}function b(){const z=c.newAttributes,k=c.enabledAttributes;for(let W=0,O=k.length;W<O;W++)k[W]!==z[W]&&(s.disableVertexAttribArray(W),k[W]=0)}function R(z,k,W,O,Y,ue){n.isWebGL2===!0&&(W===5124||W===5125)?s.vertexAttribIPointer(z,k,W,Y,ue):s.vertexAttribPointer(z,k,W,O,Y,ue)}function M(z,k,W,O){if(n.isWebGL2===!1&&(z.isInstancedMesh||O.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();const Y=O.attributes,ue=W.getAttributes(),K=k.defaultAttributeValues;for(const le in ue){const fe=ue[le];if(fe.location>=0){let Ee=Y[le];if(Ee===void 0&&(le==="instanceMatrix"&&z.instanceMatrix&&(Ee=z.instanceMatrix),le==="instanceColor"&&z.instanceColor&&(Ee=z.instanceColor)),Ee!==void 0){const te=Ee.normalized,I=Ee.itemSize,J=t.get(Ee);if(J===void 0)continue;const A=J.buffer,Q=J.type,ce=J.bytesPerElement;if(Ee.isInterleavedBufferAttribute){const ne=Ee.data,xe=ne.stride,Be=Ee.offset;if(ne&&ne.isInstancedInterleavedBuffer){for(let H=0;H<fe.locationSize;H++)_(fe.location+H,ne.meshPerAttribute);z.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let H=0;H<fe.locationSize;H++)S(fe.location+H);s.bindBuffer(34962,A);for(let H=0;H<fe.locationSize;H++)R(fe.location+H,I/fe.locationSize,Q,te,xe*ce,(Be+I/fe.locationSize*H)*ce)}else{if(Ee.isInstancedBufferAttribute){for(let ne=0;ne<fe.locationSize;ne++)_(fe.location+ne,Ee.meshPerAttribute);z.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let ne=0;ne<fe.locationSize;ne++)S(fe.location+ne);s.bindBuffer(34962,A);for(let ne=0;ne<fe.locationSize;ne++)R(fe.location+ne,I/fe.locationSize,Q,te,I*ce,I/fe.locationSize*ne*ce)}}else if(K!==void 0){const te=K[le];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(fe.location,te);break;case 3:s.vertexAttrib3fv(fe.location,te);break;case 4:s.vertexAttrib4fv(fe.location,te);break;default:s.vertexAttrib1fv(fe.location,te)}}}}b()}function P(){C();for(const z in a){const k=a[z];for(const W in k){const O=k[W];for(const Y in O)f(O[Y].object),delete O[Y];delete k[W]}delete a[z]}}function V(z){if(a[z.id]===void 0)return;const k=a[z.id];for(const W in k){const O=k[W];for(const Y in O)f(O[Y].object),delete O[Y];delete k[W]}delete a[z.id]}function F(z){for(const k in a){const W=a[k];if(W[z.id]===void 0)continue;const O=W[z.id];for(const Y in O)f(O[Y].object),delete O[Y];delete W[z.id]}}function C(){j(),c!==l&&(c=l,d(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:C,resetDefaultState:j,dispose:P,releaseStatesOfGeometry:V,releaseStatesOfProgram:F,initAttributes:m,enableAttribute:S,disableUnusedAttributes:b}}function dg(s,e,t,n){const i=n.isWebGL2;let r;function o(c){r=c}function a(c,u){s.drawArrays(r,c,u),t.update(u,r,1)}function l(c,u,h){if(h===0)return;let d,f;if(i)d=s,f="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[f](r,c,u,h),t.update(u,r,h)}this.setMode=o,this.render=a,this.renderInstances=l}function fg(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(M){if(M==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&s instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(34930),d=s.getParameter(35660),f=s.getParameter(3379),p=s.getParameter(34076),v=s.getParameter(34921),x=s.getParameter(36347),g=s.getParameter(36348),m=s.getParameter(36349),S=d>0,_=o||e.has("OES_texture_float"),b=S&&_,R=o?s.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:x,maxVaryings:g,maxFragmentUniforms:m,vertexTextures:S,floatFragmentTextures:_,floatVertexTextures:b,maxSamples:R}}function pg(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new kn,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d,f){const p=h.length!==0||d||n!==0||i;return i=d,t=u(h,f,0),n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1,c()},this.setState=function(h,d,f){const p=h.clippingPlanes,v=h.clipIntersection,x=h.clipShadows,g=s.get(h);if(!i||p===null||p.length===0||r&&!x)r?u(null):c();else{const m=r?0:n,S=m*4;let _=g.clippingState||null;l.value=_,_=u(p,d,S,f);for(let b=0;b!==S;++b)_[b]=t[b];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){const v=h!==null?h.length:0;let x=null;if(v!==0){if(x=l.value,p!==!0||x===null){const g=f+v*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,_=f;S!==v;++S,_+=4)o.copy(h[S]).applyMatrix4(m,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function mg(s){let e=new WeakMap;function t(o,a){return a===la?o.mapping=Jr:a===ca&&(o.mapping=Qr),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===la||a===ca)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=s.getRenderTarget(),u=new vu(l.height/2);return u.fromEquirectangularTexture(s,o),e.set(o,u),s.setRenderTarget(c),o.addEventListener("dispose",i),t(u.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Ti extends Fa{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}Ti.prototype.isOrthographicCamera=!0;class fo extends Ot{constructor(e){super(e),this.type="RawShaderMaterial"}}fo.prototype.isRawShaderMaterial=!0;const Ki=4,ii=8,_n=Math.pow(2,ii),xu=[.125,.215,.35,.446,.526,.582],_u=ii-Ki+1+xu.length,Oi=20,ai={[Gt]:0,[bn]:1,[Ba]:2,[lu]:3,[cu]:4,[uu]:5,[Da]:6},Xo=new Ti,{_lodPlanes:xr,_sizeLods:Nl,_sigmas:_s}=yg(),kl=new Le;let $o=null;const vi=(1+Math.sqrt(5))/2,Hi=1/vi,zl=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,vi,Hi),new L(0,vi,-Hi),new L(Hi,0,vi),new L(-Hi,0,vi),new L(vi,Hi,0),new L(-vi,Hi,0)];class gg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._blurMaterial=xg(Oi),this._equirectShader=null,this._cubemapShader=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){$o=this._renderer.getRenderTarget();const r=this._allocateTargets();return this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e){return this._fromTexture(e)}fromCubemap(e){return this._fromTexture(e)}compileCubemapShader(){this._cubemapShader===null&&(this._cubemapShader=Hl(),this._compileMaterial(this._cubemapShader))}compileEquirectangularShader(){this._equirectShader===null&&(this._equirectShader=Ol(),this._compileMaterial(this._equirectShader))}dispose(){this._blurMaterial.dispose(),this._cubemapShader!==null&&this._cubemapShader.dispose(),this._equirectShader!==null&&this._equirectShader.dispose();for(let e=0;e<xr.length;e++)xr[e].dispose()}_cleanup(e){this._pingPongRenderTarget.dispose(),this._renderer.setRenderTarget($o),e.scissorTest=!1,ws(e,0,0,e.width,e.height)}_fromTexture(e){$o=this._renderer.getRenderTarget();const t=this._allocateTargets(e);return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(e){const t={magFilter:At,minFilter:At,generateMipmaps:!1,type:oi,format:Sd,encoding:vg(e)?e.encoding:Ba,depthBuffer:!1},n=Ul(t);return n.depthBuffer=!e,this._pingPongRenderTarget=Ul(t),n}_compileMaterial(e){const t=new Me(xr[0],e);this._renderer.compile(t,Xo)}_sceneToCubeUV(e,t,n,i){const a=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.outputEncoding,f=u.toneMapping;u.getClearColor(kl),u.toneMapping=Mi,u.outputEncoding=Gt,u.autoClear=!1;const p=new _t({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),v=new Me(new He,p);let x=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,x=!0):(p.color.copy(kl),x=!0);for(let m=0;m<6;m++){const S=m%3;S==0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S==1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m])),ws(i,S*_n,m>2?_n:0,_n,_n),u.setRenderTarget(i),x&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.outputEncoding=d,u.autoClear=h,e.background=g}_setEncoding(e,t){this._renderer.capabilities.isWebGL2===!0&&t.format===Nt&&t.type===oi&&t.encoding===bn?e.value=ai[Gt]:e.value=ai[t.encoding]}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Jr||e.mapping===Qr;i?this._cubemapShader==null&&(this._cubemapShader=Hl()):this._equirectShader==null&&(this._equirectShader=Ol());const r=i?this._cubemapShader:this._equirectShader,o=new Me(xr[0],r),a=r.uniforms;a.envMap.value=e,i||a.texelSize.value.set(1/e.image.width,1/e.image.height),this._setEncoding(a.inputEncoding,e),this._setEncoding(a.outputEncoding,t.texture),ws(t,0,0,3*_n,2*_n),n.setRenderTarget(t),n.render(o,Xo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<_u;i++){const r=Math.sqrt(_s[i]*_s[i]-_s[i-1]*_s[i-1]),o=zl[(i-1)%zl.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Me(xr[i],c),d=c.uniforms,f=Nl[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),v=r/p,x=isFinite(r)?1+Math.floor(u*v):Oi;x>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Oi}`);const g=[];let m=0;for(let R=0;R<Oi;++R){const M=R/v,P=Math.exp(-M*M/2);g.push(P),R==0?m+=P:R<x&&(m+=2*P)}for(let R=0;R<g.length;R++)g[R]=g[R]/m;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a),d.dTheta.value=p,d.mipInt.value=ii-n,this._setEncoding(d.inputEncoding,e.texture),this._setEncoding(d.outputEncoding,e.texture);const S=Nl[i],_=3*Math.max(0,_n-2*S),b=(i===0?0:2*_n)+2*S*(i>ii-Ki?i-ii+Ki:0);ws(t,_,b,3*S,2*S),l.setRenderTarget(t),l.render(h,Xo)}}function vg(s){return s===void 0||s.type!==oi?!1:s.encoding===Gt||s.encoding===bn||s.encoding===Da}function yg(){const s=[],e=[],t=[];let n=ii;for(let i=0;i<_u;i++){const r=Math.pow(2,n);e.push(r);let o=1/r;i>ii-Ki?o=xu[i-ii+Ki-1]:i==0&&(o=0),t.push(o);const a=1/(r-1),l=-a/2,c=1+a/2,u=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,d=6,f=3,p=2,v=1,x=new Float32Array(f*d*h),g=new Float32Array(p*d*h),m=new Float32Array(v*d*h);for(let _=0;_<h;_++){const b=_%3*2/3-1,R=_>2?0:-1,M=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];x.set(M,f*d*_),g.set(u,p*d*_);const P=[_,_,_,_,_,_];m.set(P,v*d*_)}const S=new tt;S.setAttribute("position",new mt(x,f)),S.setAttribute("uv",new mt(g,p)),S.setAttribute("faceIndex",new mt(m,v)),s.push(S),n>Ki&&n--}return{_lodPlanes:s,_sizeLods:e,_sigmas:t}}function Ul(s){const e=new Ht(3*_n,3*_n,s);return e.texture.mapping=ao,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function ws(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function xg(s){const e=new Float32Array(s),t=new L(0,1,0);return new fo({name:"SphericalGaussianBlur",defines:{n:s},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t},inputEncoding:{value:ai[Gt]},outputEncoding:{value:ai[Gt]}},vertexShader:ka(),fragmentShader:`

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

			${za()}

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

				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ol(){const s=new de(1,1);return new fo({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null},texelSize:{value:s},inputEncoding:{value:ai[Gt]},outputEncoding:{value:ai[Gt]}},vertexShader:ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform vec2 texelSize;

			${za()}

			#include <common>

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				vec2 f = fract( uv / texelSize - 0.5 );
				uv -= f * texelSize;
				vec3 tl = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;
				uv.x += texelSize.x;
				vec3 tr = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;
				uv.y += texelSize.y;
				vec3 br = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;
				uv.x -= texelSize.x;
				vec3 bl = envMapTexelToLinear( texture2D ( envMap, uv ) ).rgb;

				vec3 tm = mix( tl, tr, f.x );
				vec3 bm = mix( bl, br, f.x );
				gl_FragColor.rgb = mix( tm, bm, f.y );

				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Hl(){return new fo({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},inputEncoding:{value:ai[Gt]},outputEncoding:{value:ai[Gt]}},vertexShader:ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			${za()}

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;
				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function ka(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 position;
		attribute vec2 uv;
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
	`}function za(){return`

		uniform int inputEncoding;
		uniform int outputEncoding;

		#include <encodings_pars_fragment>

		vec4 inputTexelToLinear( vec4 value ) {

			if ( inputEncoding == 0 ) {

				return value;

			} else if ( inputEncoding == 1 ) {

				return sRGBToLinear( value );

			} else if ( inputEncoding == 2 ) {

				return RGBEToLinear( value );

			} else if ( inputEncoding == 3 ) {

				return RGBMToLinear( value, 7.0 );

			} else if ( inputEncoding == 4 ) {

				return RGBMToLinear( value, 16.0 );

			} else if ( inputEncoding == 5 ) {

				return RGBDToLinear( value, 256.0 );

			} else {

				return GammaToLinear( value, 2.2 );

			}

		}

		vec4 linearToOutputTexel( vec4 value ) {

			if ( outputEncoding == 0 ) {

				return value;

			} else if ( outputEncoding == 1 ) {

				return LinearTosRGB( value );

			} else if ( outputEncoding == 2 ) {

				return LinearToRGBE( value );

			} else if ( outputEncoding == 3 ) {

				return LinearToRGBM( value, 7.0 );

			} else if ( outputEncoding == 4 ) {

				return LinearToRGBM( value, 16.0 );

			} else if ( outputEncoding == 5 ) {

				return LinearToRGBD( value, 256.0 );

			} else {

				return LinearToGamma( value, 2.2 );

			}

		}

		vec4 envMapTexelToLinear( vec4 color ) {

			return inputTexelToLinear( color );

		}
	`}function _g(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const l=a.mapping,c=l===la||l===ca,u=l===Jr||l===Qr;if(c||u){if(e.has(a))return e.get(a).texture;{const h=a.image;if(c&&h&&h.height>0||u&&h&&i(h)){const d=s.getRenderTarget();t===null&&(t=new gg(s));const f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),s.setRenderTarget(d),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function wg(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Mg(s,e,t,n){const i={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)e.update(d[p],34962);const f=h.morphAttributes;for(const p in f){const v=f[p];for(let x=0,g=v.length;x<g;x++)e.update(v[x],34962)}}function c(h){const d=[],f=h.index,p=h.attributes.position;let v=0;if(f!==null){const m=f.array;v=f.version;for(let S=0,_=m.length;S<_;S+=3){const b=m[S+0],R=m[S+1],M=m[S+2];d.push(b,R,R,M,M,b)}}else{const m=p.array;v=p.version;for(let S=0,_=m.length/3-1;S<_;S+=3){const b=S+0,R=S+1,M=S+2;d.push(b,R,R,M,M,b)}}const x=new(hu(d)>65535?gu:mu)(d,1);x.version=v;const g=r.get(h);g&&e.remove(g),r.set(h,x)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function bg(s,e,t,n){const i=n.isWebGL2;let r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function u(d,f){s.drawElements(r,f,a,d*l),t.update(f,r,1)}function h(d,f,p){if(p===0)return;let v,x;if(i)v=s,x="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[x](r,f,a,d*l,p),t.update(f,r,p)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h}function Sg(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(r/3);break;case 1:t.lines+=a*(r/2);break;case 3:t.lines+=a*(r-1);break;case 2:t.lines+=a*r;break;case 0:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}class Ua extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Ua.prototype.isDataTexture2DArray=!0;function Tg(s,e){return s[0]-e[0]}function Eg(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Gl(s,e){let t=1;const n=e.isInterleavedBufferAttribute?e.data.array:e.array;n instanceof Int8Array?t=127:n instanceof Int16Array?t=32767:n instanceof Int32Array?t=2147483647:console.error("THREE.WebGLMorphtargets: Unsupported morph attribute data type: ",n),s.divideScalar(t)}function Ag(s,e,t){const n={},i=new Float32Array(8),r=new WeakMap,o=new L,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h,d){const f=c.morphTargetInfluences;if(e.isWebGL2===!0){const p=u.morphAttributes.position.length;let v=r.get(u);if(v===void 0||v.count!==p){v!==void 0&&v.texture.dispose();const m=u.morphAttributes.normal!==void 0,S=u.morphAttributes.position,_=u.morphAttributes.normal||[],b=u.attributes.position.count,R=m===!0?2:1;let M=b*R,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const V=new Float32Array(M*P*4*p),F=new Ua(V,M,P,p);F.format=Nt,F.type=Kn;const C=R*4;for(let j=0;j<p;j++){const z=S[j],k=_[j],W=M*P*4*j;for(let O=0;O<z.count;O++){o.fromBufferAttribute(z,O),z.normalized===!0&&Gl(o,z);const Y=O*C;V[W+Y+0]=o.x,V[W+Y+1]=o.y,V[W+Y+2]=o.z,V[W+Y+3]=0,m===!0&&(o.fromBufferAttribute(k,O),k.normalized===!0&&Gl(o,k),V[W+Y+4]=o.x,V[W+Y+5]=o.y,V[W+Y+6]=o.z,V[W+Y+7]=0)}}v={count:p,texture:F,size:new de(M,P)},r.set(u,v)}let x=0;for(let m=0;m<f.length;m++)x+=f[m];const g=u.morphTargetsRelative?1:1-x;d.getUniforms().setValue(s,"morphTargetBaseInfluence",g),d.getUniforms().setValue(s,"morphTargetInfluences",f),d.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{const p=f===void 0?0:f.length;let v=n[u.id];if(v===void 0||v.length!==p){v=[];for(let _=0;_<p;_++)v[_]=[_,0];n[u.id]=v}for(let _=0;_<p;_++){const b=v[_];b[0]=_,b[1]=f[_]}v.sort(Eg);for(let _=0;_<8;_++)_<p&&v[_][1]?(a[_][0]=v[_][0],a[_][1]=v[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Tg);const x=u.morphAttributes.position,g=u.morphAttributes.normal;let m=0;for(let _=0;_<8;_++){const b=a[_],R=b[0],M=b[1];R!==Number.MAX_SAFE_INTEGER&&M?(x&&u.getAttribute("morphTarget"+_)!==x[R]&&u.setAttribute("morphTarget"+_,x[R]),g&&u.getAttribute("morphNormal"+_)!==g[R]&&u.setAttribute("morphNormal"+_,g[R]),i[_]=M,m+=M):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),g&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),i[_]=0)}const S=u.morphTargetsRelative?1:1-m;d.getUniforms().setValue(s,"morphTargetBaseInfluence",S),d.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Cg(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);return i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class wu extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}wu.prototype.isDataTexture3D=!0;const Mu=new kt,Lg=new Ua,Rg=new wu,bu=new uo,Vl=[],Wl=[],ql=new Float32Array(16),Xl=new Float32Array(9),$l=new Float32Array(4);function cr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Vl[i];if(r===void 0&&(r=new Float32Array(i),Vl[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function $t(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Vt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Su(s,e){let t=Wl[e];t===void 0&&(t=new Int32Array(e),Wl[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Pg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ig(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2fv(this.addr,e),Vt(t,e)}}function Dg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;s.uniform3fv(this.addr,e),Vt(t,e)}}function Bg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4fv(this.addr,e),Vt(t,e)}}function Fg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if($t(t,n))return;$l.set(n),s.uniformMatrix2fv(this.addr,!1,$l),Vt(t,n)}}function Ng(s,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if($t(t,n))return;Xl.set(n),s.uniformMatrix3fv(this.addr,!1,Xl),Vt(t,n)}}function kg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if($t(t,n))return;ql.set(n),s.uniformMatrix4fv(this.addr,!1,ql),Vt(t,n)}}function zg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ug(s,e){const t=this.cache;$t(t,e)||(s.uniform2iv(this.addr,e),Vt(t,e))}function Og(s,e){const t=this.cache;$t(t,e)||(s.uniform3iv(this.addr,e),Vt(t,e))}function Hg(s,e){const t=this.cache;$t(t,e)||(s.uniform4iv(this.addr,e),Vt(t,e))}function Gg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Vg(s,e){const t=this.cache;$t(t,e)||(s.uniform2uiv(this.addr,e),Vt(t,e))}function Wg(s,e){const t=this.cache;$t(t,e)||(s.uniform3uiv(this.addr,e),Vt(t,e))}function qg(s,e){const t=this.cache;$t(t,e)||(s.uniform4uiv(this.addr,e),Vt(t,e))}function Xg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.safeSetTexture2D(e||Mu,i)}function $g(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Rg,i)}function Yg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.safeSetTextureCube(e||bu,i)}function jg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Lg,i)}function Zg(s){switch(s){case 5126:return Pg;case 35664:return Ig;case 35665:return Dg;case 35666:return Bg;case 35674:return Fg;case 35675:return Ng;case 35676:return kg;case 5124:case 35670:return zg;case 35667:case 35671:return Ug;case 35668:case 35672:return Og;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return jg}}function Jg(s,e){s.uniform1fv(this.addr,e)}function Qg(s,e){const t=cr(e,this.size,2);s.uniform2fv(this.addr,t)}function Kg(s,e){const t=cr(e,this.size,3);s.uniform3fv(this.addr,t)}function e0(s,e){const t=cr(e,this.size,4);s.uniform4fv(this.addr,t)}function t0(s,e){const t=cr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function n0(s,e){const t=cr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function i0(s,e){const t=cr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function r0(s,e){s.uniform1iv(this.addr,e)}function s0(s,e){s.uniform2iv(this.addr,e)}function o0(s,e){s.uniform3iv(this.addr,e)}function a0(s,e){s.uniform4iv(this.addr,e)}function l0(s,e){s.uniform1uiv(this.addr,e)}function c0(s,e){s.uniform2uiv(this.addr,e)}function u0(s,e){s.uniform3uiv(this.addr,e)}function h0(s,e){s.uniform4uiv(this.addr,e)}function d0(s,e,t){const n=e.length,i=Su(t,n);s.uniform1iv(this.addr,i);for(let r=0;r!==n;++r)t.safeSetTexture2D(e[r]||Mu,i[r])}function f0(s,e,t){const n=e.length,i=Su(t,n);s.uniform1iv(this.addr,i);for(let r=0;r!==n;++r)t.safeSetTextureCube(e[r]||bu,i[r])}function p0(s){switch(s){case 5126:return Jg;case 35664:return Qg;case 35665:return Kg;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return r0;case 35667:case 35671:return s0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return l0;case 36294:return c0;case 36295:return u0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35680:case 36300:case 36308:case 36293:return f0}}function m0(s,e,t){this.id=s,this.addr=t,this.cache=[],this.setValue=Zg(e.type)}function Tu(s,e,t){this.id=s,this.addr=t,this.cache=[],this.size=e.size,this.setValue=p0(e.type)}Tu.prototype.updateCache=function(s){const e=this.cache;s instanceof Float32Array&&e.length!==s.length&&(this.cache=new Float32Array(s.length)),Vt(e,s)};function Eu(s){this.id=s,this.seq=[],this.map={}}Eu.prototype.setValue=function(s,e,t){const n=this.seq;for(let i=0,r=n.length;i!==r;++i){const o=n[i];o.setValue(s,e[o.id],t)}};const Yo=/(\w+)(\])?(\[|\.)?/g;function Yl(s,e){s.seq.push(e),s.map[e.id]=e}function g0(s,e,t){const n=s.name,i=n.length;for(Yo.lastIndex=0;;){const r=Yo.exec(n),o=Yo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Yl(t,c===void 0?new m0(a,s,e):new Tu(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Eu(a),Yl(t,h)),t=h}}}function ri(s,e){this.seq=[],this.map={};const t=s.getProgramParameter(e,35718);for(let n=0;n<t;++n){const i=s.getActiveUniform(e,n),r=s.getUniformLocation(e,i.name);g0(i,r,this)}}ri.prototype.setValue=function(s,e,t,n){const i=this.map[e];i!==void 0&&i.setValue(s,t,n)};ri.prototype.setOptional=function(s,e,t){const n=e[t];n!==void 0&&this.setValue(s,t,n)};ri.upload=function(s,e,t,n){for(let i=0,r=e.length;i!==r;++i){const o=e[i],a=t[o.id];a.needsUpdate!==!1&&o.setValue(s,a.value,n)}};ri.seqWithValue=function(s,e){const t=[];for(let n=0,i=s.length;n!==i;++n){const r=s[n];r.id in e&&t.push(r)}return t};function jl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}let v0=0;function y0(s){const e=s.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function Au(s){switch(s){case Gt:return["Linear","( value )"];case bn:return["sRGB","( value )"];case Ba:return["RGBE","( value )"];case lu:return["RGBM","( value, 7.0 )"];case cu:return["RGBM","( value, 16.0 )"];case uu:return["RGBD","( value, 256.0 )"];case Da:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case df:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function Zl(s,e,t){const n=s.getShaderParameter(e,35713),i=s.getShaderInfoLog(e).trim();return n&&i===""?"":t.toUpperCase()+`

`+i+`

`+y0(s.getShaderSource(e))}function mi(s,e){const t=Au(e);return"vec4 "+s+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function x0(s,e){const t=Au(e);return"vec4 "+s+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function _0(s,e){let t;switch(e){case cd:t="Linear";break;case ud:t="Reinhard";break;case hd:t="OptimizedCineon";break;case dd:t="ACESFilmic";break;case fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function w0(s){return[s.extensionDerivatives||s.envMapCubeUV||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Lr).join(`
`)}function M0(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b0(s,e){const t={},n=s.getProgramParameter(e,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===35674&&(a=2),r.type===35675&&(a=3),r.type===35676&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Lr(s){return s!==""}function Jl(s,e){return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ql(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const S0=/^[ \t]*#include +<([\w\d./]+)>/gm;function fa(s){return s.replace(S0,T0)}function T0(s,e){const t=Ze[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return fa(t)}const E0=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,A0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(s){return s.replace(A0,Cu).replace(E0,C0)}function C0(s,e,t,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),Cu(s,e,t,n)}function Cu(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ec(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function L0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===nu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Cr&&(e="SHADOWMAP_TYPE_VSM"),e}function R0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Jr:case Qr:e="ENVMAP_TYPE_CUBE";break;case ao:case Pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qr:case Pa:e="ENVMAP_MODE_REFRACTION";break}return e}function I0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case oo:e="ENVMAP_BLENDING_MULTIPLY";break;case ad:e="ENVMAP_BLENDING_MIX";break;case ld:e="ENVMAP_BLENDING_ADD";break}return e}function D0(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=L0(t),c=R0(t),u=P0(t),h=I0(t),d=s.gammaFactor>0?s.gammaFactor:1,f=t.isWebGL2?"":w0(t),p=M0(r),v=i.createProgram();let x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=[p].filter(Lr).join(`
`),x.length>0&&(x+=`
`),g=[f,p].filter(Lr).join(`
`),g.length>0&&(g+=`
`)):(x=[ec(t),"#define SHADER_NAME "+t.shaderName,p,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+d,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphTargets&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargets&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),g=[f,ec(t),"#define SHADER_NAME "+t.shaderName,p,"#define GAMMA_FACTOR "+d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Mi?_0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.format===ni?"#define OPAQUE":"",Ze.encodings_pars_fragment,t.map?mi("mapTexelToLinear",t.mapEncoding):"",t.matcap?mi("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?mi("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?mi("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.specularColorMap?mi("specularColorMapTexelToLinear",t.specularColorMapEncoding):"",t.sheenColorMap?mi("sheenColorMapTexelToLinear",t.sheenColorMapEncoding):"",t.lightMap?mi("lightMapTexelToLinear",t.lightMapEncoding):"",x0("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),o=fa(o),o=Jl(o,t),o=Ql(o,t),a=fa(a),a=Jl(a,t),a=Ql(a,t),o=Kl(o),a=Kl(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Ml?"":"out highp vec4 pc_fragColor;",t.glslVersion===Ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+x+o,_=m+g+a,b=jl(i,35633,S),R=jl(i,35632,_);if(i.attachShader(v,b),i.attachShader(v,R),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v),s.debug.checkShaderErrors){const V=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(b).trim(),C=i.getShaderInfoLog(R).trim();let j=!0,z=!0;if(i.getProgramParameter(v,35714)===!1){j=!1;const k=Zl(i,b,"vertex"),W=Zl(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,35715)+`

Program Info Log: `+V+`
`+k+`
`+W)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||C==="")&&(z=!1);z&&(this.diagnostics={runnable:j,programLog:V,vertexShader:{log:F,prefix:x},fragmentShader:{log:C,prefix:g}})}i.deleteShader(b),i.deleteShader(R);let M;this.getUniforms=function(){return M===void 0&&(M=new ri(i,v)),M};let P;return this.getAttributes=function(){return P===void 0&&(P=b0(i,v)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.name=t.shaderName,this.id=v0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=R,this}function B0(s,e,t,n,i,r,o){const a=[],l=i.isWebGL2,c=i.logarithmicDepthBuffer,u=i.floatVertexTextures,h=i.maxVertexUniforms,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},v=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoat","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap",,"roughnessMap","metalnessMap","gradientMap","alphaMap","alphaTest","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","morphTargetsCount","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","format","specularIntensityMap","specularColorMap","specularColorMapEncoding","transmission","transmissionMap","thicknessMap","sheen","sheenColorMap","sheenColorMapEncoding","sheenRoughnessMap"];function x(M){const V=M.skeleton.bones;if(u)return 1024;{const C=Math.floor((h-20)/4),j=Math.min(C,V.length);return j<V.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+V.length+" bones. This GPU supports "+j+"."),0):j}}function g(M){let P;return M&&M.isTexture?P=M.encoding:M&&M.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),P=M.texture.encoding):P=Gt,l&&M&&M.isTexture&&M.format===Nt&&M.type===oi&&M.encoding===bn&&(P=Gt),P}function m(M,P,V,F,C){const j=F.fog,z=M.isMeshStandardMaterial?F.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),W=p[M.type],O=C.isSkinnedMesh?x(C):0;M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let Y,ue;if(W){const te=wn[W];Y=te.vertexShader,ue=te.fragmentShader}else Y=M.vertexShader,ue=M.fragmentShader;const K=s.getRenderTarget(),le=M.alphaTest>0,fe=M.clearcoat>0;return{isWebGL2:l,shaderID:W,shaderName:M.type,vertexShader:Y,fragmentShader:ue,defines:M.defines,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,instancing:C.isInstancedMesh===!0,instancingColor:C.isInstancedMesh===!0&&C.instanceColor!==null,supportsVertexTextures:d,outputEncoding:K!==null?g(K.texture):s.outputEncoding,map:!!M.map,mapEncoding:g(M.map),matcap:!!M.matcap,matcapEncoding:g(M.matcap),envMap:!!k,envMapMode:k&&k.mapping,envMapEncoding:g(k),envMapCubeUV:!!k&&(k.mapping===ao||k.mapping===Pa),lightMap:!!M.lightMap,lightMapEncoding:g(M.lightMap),aoMap:!!M.aoMap,emissiveMap:!!M.emissiveMap,emissiveMapEncoding:g(M.emissiveMap),bumpMap:!!M.bumpMap,normalMap:!!M.normalMap,objectSpaceNormalMap:M.normalMapType===mf,tangentSpaceNormalMap:M.normalMapType===sr,clearcoat:fe,clearcoatMap:fe&&!!M.clearcoatMap,clearcoatRoughnessMap:fe&&!!M.clearcoatRoughnessMap,clearcoatNormalMap:fe&&!!M.clearcoatNormalMap,displacementMap:!!M.displacementMap,roughnessMap:!!M.roughnessMap,metalnessMap:!!M.metalnessMap,specularMap:!!M.specularMap,specularIntensityMap:!!M.specularIntensityMap,specularColorMap:!!M.specularColorMap,specularColorMapEncoding:g(M.specularColorMap),alphaMap:!!M.alphaMap,alphaTest:le,gradientMap:!!M.gradientMap,sheen:M.sheen>0,sheenColorMap:!!M.sheenColorMap,sheenColorMapEncoding:g(M.sheenColorMap),sheenRoughnessMap:!!M.sheenRoughnessMap,transmission:M.transmission>0,transmissionMap:!!M.transmissionMap,thicknessMap:!!M.thicknessMap,combine:M.combine,vertexTangents:!!M.normalMap&&!!C.geometry&&!!C.geometry.attributes.tangent,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!C.geometry&&!!C.geometry.attributes.color&&C.geometry.attributes.color.itemSize===4,vertexUvs:!!M.map||!!M.bumpMap||!!M.normalMap||!!M.specularMap||!!M.alphaMap||!!M.emissiveMap||!!M.roughnessMap||!!M.metalnessMap||!!M.clearcoatMap||!!M.clearcoatRoughnessMap||!!M.clearcoatNormalMap||!!M.displacementMap||!!M.transmissionMap||!!M.thicknessMap||!!M.specularIntensityMap||!!M.specularColorMap||!!M.sheenColorMap||M.sheenRoughnessMap,uvsVertexOnly:!(M.map||M.bumpMap||M.normalMap||M.specularMap||M.alphaMap||M.emissiveMap||M.roughnessMap||M.metalnessMap||M.clearcoatNormalMap||M.transmission>0||M.transmissionMap||M.thicknessMap||M.specularIntensityMap||M.specularColorMap||!!M.sheen>0||M.sheenColorMap||M.sheenRoughnessMap)&&!!M.displacementMap,fog:!!j,useFog:M.fog,fogExp2:j&&j.isFogExp2,flatShading:!!M.flatShading,sizeAttenuation:M.sizeAttenuation,logarithmicDepthBuffer:c,skinning:C.isSkinnedMesh===!0&&O>0,maxBones:O,useVertexTexture:u,morphTargets:!!C.geometry&&!!C.geometry.morphAttributes.position,morphNormals:!!C.geometry&&!!C.geometry.morphAttributes.normal,morphTargetsCount:C.geometry&&C.geometry.morphAttributes.position?C.geometry.morphAttributes.position.length:0,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,format:M.format,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&V.length>0,shadowMapType:s.shadowMap.type,toneMapping:M.toneMapped?s.toneMapping:Mi,physicallyCorrectLights:s.physicallyCorrectLights,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===er,flipSided:M.side===Et,depthPacking:M.depthPacking!==void 0?M.depthPacking:!1,index0AttributeName:M.index0AttributeName,extensionDerivatives:M.extensions&&M.extensions.derivatives,extensionFragDepth:M.extensions&&M.extensions.fragDepth,extensionDrawBuffers:M.extensions&&M.extensions.drawBuffers,extensionShaderTextureLOD:M.extensions&&M.extensions.shaderTextureLOD,rendererExtensionFragDepth:l||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||n.has("EXT_shader_texture_lod"),customProgramCacheKey:M.customProgramCacheKey()}}function S(M){const P=[];if(M.shaderID?P.push(M.shaderID):(P.push(Sl(M.fragmentShader)),P.push(Sl(M.vertexShader))),M.defines!==void 0)for(const V in M.defines)P.push(V),P.push(M.defines[V]);if(M.isRawShaderMaterial===!1){for(let V=0;V<v.length;V++)P.push(M[v[V]]);P.push(s.outputEncoding),P.push(s.gammaFactor)}return P.push(M.customProgramCacheKey),P.join()}function _(M){const P=p[M.type];let V;if(P){const F=wn[P];V=$s.clone(F.uniforms)}else V=M.uniforms;return V}function b(M,P){let V;for(let F=0,C=a.length;F<C;F++){const j=a[F];if(j.cacheKey===P){V=j,++V.usedTimes;break}}return V===void 0&&(V=new D0(s,P,M,r),a.push(V)),V}function R(M){if(--M.usedTimes===0){const P=a.indexOf(M);a[P]=a[a.length-1],a.pop(),M.destroy()}}return{getParameters:m,getProgramCacheKey:S,getUniforms:_,acquireProgram:b,releaseProgram:R,programs:a}}function F0(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function N0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.program!==e.program?s.program.id-e.program.id:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function tc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function nc(s){const e=[];let t=0;const n=[],i=[],r=[],o={id:-1};function a(){t=0,n.length=0,i.length=0,r.length=0}function l(f,p,v,x,g,m){let S=e[t];const _=s.get(v);return S===void 0?(S={id:f.id,object:f,geometry:p,material:v,program:_.program||o,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},e[t]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=v,S.program=_.program||o,S.groupOrder=x,S.renderOrder=f.renderOrder,S.z=g,S.group=m),t++,S}function c(f,p,v,x,g,m){const S=l(f,p,v,x,g,m);v.transmission>0?i.push(S):v.transparent===!0?r.push(S):n.push(S)}function u(f,p,v,x,g,m){const S=l(f,p,v,x,g,m);v.transmission>0?i.unshift(S):v.transparent===!0?r.unshift(S):n.unshift(S)}function h(f,p){n.length>1&&n.sort(f||N0),i.length>1&&i.sort(p||tc),r.length>1&&r.sort(p||tc)}function d(){for(let f=t,p=e.length;f<p;f++){const v=e[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.program=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:c,unshift:u,finish:d,sort:h}}function k0(s){let e=new WeakMap;function t(i,r){let o;return e.has(i)===!1?(o=new nc(s),e.set(i,[o])):r>=e.get(i).length?(o=new nc(s),e.get(i).push(o)):o=e.get(i)[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function z0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Le};break;case"SpotLight":t={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function U0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let O0=0;function H0(s,e){return(e.castShadow?1:0)-(s.castShadow?1:0)}function G0(s,e){const t=new z0,n=U0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let u=0;u<9;u++)i.probe.push(new L);const r=new L,o=new Ue,a=new Ue;function l(u,h){let d=0,f=0,p=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let v=0,x=0,g=0,m=0,S=0,_=0,b=0,R=0;u.sort(H0);const M=h!==!0?Math.PI:1;for(let V=0,F=u.length;V<F;V++){const C=u[V],j=C.color,z=C.intensity,k=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=j.r*z*M,f+=j.g*z*M,p+=j.b*z*M;else if(C.isLightProbe)for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],z);else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity*M),C.castShadow){const Y=C.shadow,ue=n.get(C);ue.shadowBias=Y.bias,ue.shadowNormalBias=Y.normalBias,ue.shadowRadius=Y.radius,ue.shadowMapSize=Y.mapSize,i.directionalShadow[v]=ue,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=C.shadow.matrix,_++}i.directional[v]=O,v++}else if(C.isSpotLight){const O=t.get(C);if(O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(j).multiplyScalar(z*M),O.distance=k,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,C.castShadow){const Y=C.shadow,ue=n.get(C);ue.shadowBias=Y.bias,ue.shadowNormalBias=Y.normalBias,ue.shadowRadius=Y.radius,ue.shadowMapSize=Y.mapSize,i.spotShadow[g]=ue,i.spotShadowMap[g]=W,i.spotShadowMatrix[g]=C.shadow.matrix,R++}i.spot[g]=O,g++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(j).multiplyScalar(z),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=O,m++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity*M),O.distance=C.distance,O.decay=C.decay,C.castShadow){const Y=C.shadow,ue=n.get(C);ue.shadowBias=Y.bias,ue.shadowNormalBias=Y.normalBias,ue.shadowRadius=Y.radius,ue.shadowMapSize=Y.mapSize,ue.shadowCameraNear=Y.camera.near,ue.shadowCameraFar=Y.camera.far,i.pointShadow[x]=ue,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=C.shadow.matrix,b++}i.point[x]=O,x++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(z*M),O.groundColor.copy(C.groundColor).multiplyScalar(z*M),i.hemi[S]=O,S++}}m>0&&(e.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=p;const P=i.hash;(P.directionalLength!==v||P.pointLength!==x||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==S||P.numDirectionalShadows!==_||P.numPointShadows!==b||P.numSpotShadows!==R)&&(i.directional.length=v,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=S,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotShadowMatrix.length=R,P.directionalLength=v,P.pointLength=x,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=S,P.numDirectionalShadows=_,P.numPointShadows=b,P.numSpotShadows=R,i.version=O0++)}function c(u,h){let d=0,f=0,p=0,v=0,x=0;const g=h.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const _=u[m];if(_.isDirectionalLight){const b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),d++}else if(_.isSpotLight){const b=i.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const b=i.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),o.copy(_.matrixWorld),o.premultiply(g),a.extractRotation(o),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const b=i.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const b=i.hemi[x];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),b.direction.normalize(),x++}}}return{setup:l,setupView:c,state:i}}function ic(s,e){const t=new G0(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(h){n.push(h)}function a(h){i.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function V0(s,e){let t=new WeakMap;function n(r,o=0){let a;return t.has(r)===!1?(a=new ic(s,e),t.set(r,[a])):o>=t.get(r).length?(a=new ic(s,e),t.get(r).push(a)):a=t.get(r)[o],a}function i(){t=new WeakMap}return{get:n,dispose:i}}class Lu extends Wt{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}Lu.prototype.isMeshDepthMaterial=!0;class Ru extends Wt{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new L,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}Ru.prototype.isMeshDistanceMaterial=!0;const W0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`;function Pu(s,e,t){let n=new ho;const i=new de,r=new de,o=new ct,a=new Lu({depthPacking:pf}),l=new Ru,c={},u=t.maxTextureSize,h={0:Et,1:Or,2:er},d=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:W0,fragmentShader:q0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new tt;p.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Me(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nu,this.render=function(_,b,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;const M=s.getRenderTarget(),P=s.getActiveCubeFace(),V=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ti),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);for(let C=0,j=_.length;C<j;C++){const z=_[C],k=z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const W=k.getFrameExtents();if(i.multiply(W),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/W.x),i.x=r.x*W.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/W.y),i.y=r.y*W.y,k.mapSize.y=r.y)),k.map===null&&!k.isPointLightShadow&&this.type===Cr){const Y={minFilter:bt,magFilter:bt,format:Nt};k.map=new Ht(i.x,i.y,Y),k.map.texture.name=z.name+".shadowMap",k.mapPass=new Ht(i.x,i.y,Y),k.camera.updateProjectionMatrix()}if(k.map===null){const Y={minFilter:At,magFilter:At,format:Nt};k.map=new Ht(i.x,i.y,Y),k.map.texture.name=z.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const O=k.getViewportCount();for(let Y=0;Y<O;Y++){const ue=k.getViewport(Y);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),F.viewport(o),k.updateMatrices(z,Y),n=k.getFrustum(),S(b,R,k.camera,z,this.type)}!k.isPointLightShadow&&this.type===Cr&&g(k,R),k.needsUpdate=!1}x.needsUpdate=!1,s.setRenderTarget(M,P,V)};function g(_,b){const R=e.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(b,null,R,d,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(b,null,R,f,v,null)}function m(_,b,R,M,P,V,F){let C=null;const j=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(j!==void 0?C=j:C=M.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0){const z=C.uuid,k=R.uuid;let W=c[z];W===void 0&&(W={},c[z]=W);let O=W[k];O===void 0&&(O=C.clone(),W[k]=O),C=O}return C.visible=R.visible,C.wireframe=R.wireframe,F===Cr?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:h[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaTest,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(C.referencePosition.setFromMatrixPosition(M.matrixWorld),C.nearDistance=P,C.farDistance=V),C}function S(_,b,R,M,P){if(_.visible===!1)return;if(_.layers.test(b.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===Cr)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,_.matrixWorld);const C=e.update(_),j=_.material;if(Array.isArray(j)){const z=C.groups;for(let k=0,W=z.length;k<W;k++){const O=z[k],Y=j[O.materialIndex];if(Y&&Y.visible){const ue=m(_,C,Y,M,R.near,R.far,P);s.renderBufferDirect(R,null,C,ue,_,O)}}}else if(j.visible){const z=m(_,C,j,M,R.near,R.far,P);s.renderBufferDirect(R,null,C,z,_,null)}}const F=_.children;for(let C=0,j=F.length;C<j;C++)S(F[C],b,R,M,P)}}function X0(s,e,t){const n=t.isWebGL2;function i(){let B=!1;const _e=new ct;let ie=null;const Ae=new ct(0,0,0,0);return{setMask:function(be){ie!==be&&!B&&(s.colorMask(be,be,be,be),ie=be)},setLocked:function(be){B=be},setClear:function(be,Ge,G,Te,Je){Je===!0&&(be*=Te,Ge*=Te,G*=Te),_e.set(be,Ge,G,Te),Ae.equals(_e)===!1&&(s.clearColor(be,Ge,G,Te),Ae.copy(_e))},reset:function(){B=!1,ie=null,Ae.set(-1,0,0,0)}}}function r(){let B=!1,_e=null,ie=null,Ae=null;return{setTest:function(be){be?I(2929):J(2929)},setMask:function(be){_e!==be&&!B&&(s.depthMask(be),_e=be)},setFunc:function(be){if(ie!==be){if(be)switch(be){case ed:s.depthFunc(512);break;case td:s.depthFunc(519);break;case nd:s.depthFunc(513);break;case aa:s.depthFunc(515);break;case id:s.depthFunc(514);break;case rd:s.depthFunc(518);break;case sd:s.depthFunc(516);break;case od:s.depthFunc(517);break;default:s.depthFunc(515)}else s.depthFunc(515);ie=be}},setLocked:function(be){B=be},setClear:function(be){Ae!==be&&(s.clearDepth(be),Ae=be)},reset:function(){B=!1,_e=null,ie=null,Ae=null}}}function o(){let B=!1,_e=null,ie=null,Ae=null,be=null,Ge=null,G=null,Te=null,Je=null;return{setTest:function(We){B||(We?I(2960):J(2960))},setMask:function(We){_e!==We&&!B&&(s.stencilMask(We),_e=We)},setFunc:function(We,at,Qe){(ie!==We||Ae!==at||be!==Qe)&&(s.stencilFunc(We,at,Qe),ie=We,Ae=at,be=Qe)},setOp:function(We,at,Qe){(Ge!==We||G!==at||Te!==Qe)&&(s.stencilOp(We,at,Qe),Ge=We,G=at,Te=Qe)},setLocked:function(We){B=We},setClear:function(We){Je!==We&&(s.clearStencil(We),Je=We)},reset:function(){B=!1,_e=null,ie=null,Ae=null,be=null,Ge=null,G=null,Te=null,Je=null}}}const a=new i,l=new r,c=new o;let u={},h=null,d={},f=null,p=!1,v=null,x=null,g=null,m=null,S=null,_=null,b=null,R=!1,M=null,P=null,V=null,F=null,C=null;const j=s.getParameter(35661);let z=!1,k=0;const W=s.getParameter(7938);W.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=k>=1):W.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=k>=2);let O=null,Y={};const ue=s.getParameter(3088),K=s.getParameter(2978),le=new ct().fromArray(ue),fe=new ct().fromArray(K);function Ee(B,_e,ie){const Ae=new Uint8Array(4),be=s.createTexture();s.bindTexture(B,be),s.texParameteri(B,10241,9728),s.texParameteri(B,10240,9728);for(let Ge=0;Ge<ie;Ge++)s.texImage2D(_e+Ge,0,6408,1,1,0,6408,5121,Ae);return be}const te={};te[3553]=Ee(3553,3553,1),te[34067]=Ee(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),I(2929),l.setFunc(aa),D(!1),U(sl),I(2884),Be(ti);function I(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function J(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function A(B){B!==h&&(s.bindFramebuffer(36160,B),h=B)}function Q(B,_e){return _e===null&&h!==null&&(_e=h),d[B]!==_e?(s.bindFramebuffer(B,_e),d[B]=_e,n&&(B===36009&&(d[36160]=_e),B===36160&&(d[36009]=_e)),!0):!1}function ce(B){return f!==B?(s.useProgram(B),f=B,!0):!1}const ne={[Xi]:32774,[Vh]:32778,[Wh]:32779};if(n)ne[ll]=32775,ne[cl]=32776;else{const B=e.get("EXT_blend_minmax");B!==null&&(ne[ll]=B.MIN_EXT,ne[cl]=B.MAX_EXT)}const xe={[qh]:0,[Xh]:1,[$h]:768,[ru]:770,[Kh]:776,[Jh]:774,[jh]:772,[Yh]:769,[su]:771,[Qh]:775,[Zh]:773};function Be(B,_e,ie,Ae,be,Ge,G,Te){if(B===ti){p===!0&&(J(3042),p=!1);return}if(p===!1&&(I(3042),p=!0),B!==Gh){if(B!==v||Te!==R){if((x!==Xi||S!==Xi)&&(s.blendEquation(32774),x=Xi,S=Xi),Te)switch(B){case wi:s.blendFuncSeparate(1,771,1,771);break;case Hr:s.blendFunc(1,1);break;case ol:s.blendFuncSeparate(0,0,769,771);break;case al:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case wi:s.blendFuncSeparate(770,771,1,771);break;case Hr:s.blendFunc(770,1);break;case ol:s.blendFunc(0,769);break;case al:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}g=null,m=null,_=null,b=null,v=B,R=Te}return}be=be||_e,Ge=Ge||ie,G=G||Ae,(_e!==x||be!==S)&&(s.blendEquationSeparate(ne[_e],ne[be]),x=_e,S=be),(ie!==g||Ae!==m||Ge!==_||G!==b)&&(s.blendFuncSeparate(xe[ie],xe[Ae],xe[Ge],xe[G]),g=ie,m=Ae,_=Ge,b=G),v=B,R=null}function H(B,_e){B.side===er?J(2884):I(2884);let ie=B.side===Et;_e&&(ie=!ie),D(ie),B.blending===wi&&B.transparent===!1?Be(ti):Be(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),a.setMask(B.colorWrite);const Ae=B.stencilWrite;c.setTest(Ae),Ae&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),N(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?I(32926):J(32926)}function D(B){M!==B&&(B?s.frontFace(2304):s.frontFace(2305),M=B)}function U(B){B!==Uh?(I(2884),B!==P&&(B===sl?s.cullFace(1029):B===Oh?s.cullFace(1028):s.cullFace(1032))):J(2884),P=B}function w(B){B!==V&&(z&&s.lineWidth(B),V=B)}function N(B,_e,ie){B?(I(32823),(F!==_e||C!==ie)&&(s.polygonOffset(_e,ie),F=_e,C=ie)):J(32823)}function T(B){B?I(3089):J(3089)}function y(B){B===void 0&&(B=33984+j-1),O!==B&&(s.activeTexture(B),O=B)}function $(B,_e){O===null&&y();let ie=Y[O];ie===void 0&&(ie={type:void 0,texture:void 0},Y[O]=ie),(ie.type!==B||ie.texture!==_e)&&(s.bindTexture(B,_e||te[B]),ie.type=B,ie.texture=_e)}function se(){const B=Y[O];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function pe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(B){le.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),le.copy(B))}function Ie(B){fe.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),fe.copy(B))}function Pe(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},O=null,Y={},h=null,d={},f=null,p=!1,v=null,x=null,g=null,m=null,S=null,_=null,b=null,R=!1,M=null,P=null,V=null,F=null,C=null,le.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:I,disable:J,bindFramebuffer:Q,bindXRFramebuffer:A,useProgram:ce,setBlending:Be,setMaterial:H,setFlipSided:D,setCullFace:U,setLineWidth:w,setPolygonOffset:N,setScissorTest:T,activeTexture:y,bindTexture:$,unbindTexture:se,compressedTexImage2D:pe,texImage2D:ve,texImage3D:Fe,scissor:Se,viewport:Ie,reset:Pe}}function $0(s,e,t,n,i,r,o){const a=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,u=i.maxTextureSize,h=i.maxSamples,d=new WeakMap;let f,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,y){return p?new OffscreenCanvas(T,y):co("canvas")}function x(T,y,$,se){let pe=1;if((T.width>se||T.height>se)&&(pe=se/Math.max(T.width,T.height)),pe<1||y===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const ve=y?xf:Math.floor,Fe=ve(pe*T.width),Se=ve(pe*T.height);f===void 0&&(f=v(Fe,Se));const Ie=$?v(Fe,Se):f;return Ie.width=Fe,Ie.height=Se,Ie.getContext("2d").drawImage(T,0,0,Fe,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Fe+"x"+Se+")."),Ie}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function g(T){return bl(T.width)&&bl(T.height)}function m(T){return a?!1:T.wrapS!==en||T.wrapT!==en||T.minFilter!==At&&T.minFilter!==bt}function S(T,y){return T.generateMipmaps&&y&&T.minFilter!==At&&T.minFilter!==bt}function _(T,y,$,se,pe=1){s.generateMipmap(T);const ve=n.get(y);ve.__maxMipLevel=Math.log2(Math.max($,se,pe))}function b(T,y,$,se){if(a===!1)return y;if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pe=y;return y===6403&&($===5126&&(pe=33326),$===5131&&(pe=33325),$===5121&&(pe=33321)),y===6407&&($===5126&&(pe=34837),$===5131&&(pe=34843),$===5121&&(pe=32849)),y===6408&&($===5126&&(pe=34836),$===5131&&(pe=34842),$===5121&&(pe=se===bn?35907:32856)),(pe===33325||pe===33326||pe===34842||pe===34836)&&e.get("EXT_color_buffer_float"),pe}function R(T){return T===At||T===ul||T===hl?9728:9729}function M(T){const y=T.target;y.removeEventListener("dispose",M),V(y),y.isVideoTexture&&d.delete(y),o.memory.textures--}function P(T){const y=T.target;y.removeEventListener("dispose",P),F(y)}function V(T){const y=n.get(T);y.__webglInit!==void 0&&(s.deleteTexture(y.__webglTexture),n.remove(T))}function F(T){const y=T.texture,$=n.get(T),se=n.get(y);if(T){if(se.__webglTexture!==void 0&&(s.deleteTexture(se.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++)s.deleteFramebuffer($.__webglFramebuffer[pe]),$.__webglDepthbuffer&&s.deleteRenderbuffer($.__webglDepthbuffer[pe]);else s.deleteFramebuffer($.__webglFramebuffer),$.__webglDepthbuffer&&s.deleteRenderbuffer($.__webglDepthbuffer),$.__webglMultisampledFramebuffer&&s.deleteFramebuffer($.__webglMultisampledFramebuffer),$.__webglColorRenderbuffer&&s.deleteRenderbuffer($.__webglColorRenderbuffer),$.__webglDepthRenderbuffer&&s.deleteRenderbuffer($.__webglDepthRenderbuffer);if(T.isWebGLMultipleRenderTargets)for(let pe=0,ve=y.length;pe<ve;pe++){const Fe=n.get(y[pe]);Fe.__webglTexture&&(s.deleteTexture(Fe.__webglTexture),o.memory.textures--),n.remove(y[pe])}n.remove(y),n.remove(T)}}let C=0;function j(){C=0}function z(){const T=C;return T>=l&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+l),C+=1,T}function k(T,y){const $=n.get(T);if(T.isVideoTexture&&H(T),T.version>0&&$.__version!==T.version){const se=T.image;if(se===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ee($,T,y);return}}t.activeTexture(33984+y),t.bindTexture(3553,$.__webglTexture)}function W(T,y){const $=n.get(T);if(T.version>0&&$.__version!==T.version){Ee($,T,y);return}t.activeTexture(33984+y),t.bindTexture(35866,$.__webglTexture)}function O(T,y){const $=n.get(T);if(T.version>0&&$.__version!==T.version){Ee($,T,y);return}t.activeTexture(33984+y),t.bindTexture(32879,$.__webglTexture)}function Y(T,y){const $=n.get(T);if(T.version>0&&$.__version!==T.version){te($,T,y);return}t.activeTexture(33984+y),t.bindTexture(34067,$.__webglTexture)}const ue={[ua]:10497,[en]:33071,[ha]:33648},K={[At]:9728,[ul]:9984,[hl]:9986,[bt]:9729,[pd]:9985,[lo]:9987};function le(T,y,$){if($?(s.texParameteri(T,10242,ue[y.wrapS]),s.texParameteri(T,10243,ue[y.wrapT]),(T===32879||T===35866)&&s.texParameteri(T,32882,ue[y.wrapR]),s.texParameteri(T,10240,K[y.magFilter]),s.texParameteri(T,10241,K[y.minFilter])):(s.texParameteri(T,10242,33071),s.texParameteri(T,10243,33071),(T===32879||T===35866)&&s.texParameteri(T,32882,33071),(y.wrapS!==en||y.wrapT!==en)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(T,10240,R(y.magFilter)),s.texParameteri(T,10241,R(y.minFilter)),y.minFilter!==At&&y.minFilter!==bt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const se=e.get("EXT_texture_filter_anisotropic");if(y.type===Kn&&e.has("OES_texture_float_linear")===!1||a===!1&&y.type===Ji&&e.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(s.texParameterf(T,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function fe(T,y){T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",M),T.__webglTexture=s.createTexture(),o.memory.textures++)}function Ee(T,y,$){let se=3553;y.isDataTexture2DArray&&(se=35866),y.isDataTexture3D&&(se=32879),fe(T,y),t.activeTexture(33984+$),t.bindTexture(se,T.__webglTexture),s.pixelStorei(37440,y.flipY),s.pixelStorei(37441,y.premultiplyAlpha),s.pixelStorei(3317,y.unpackAlignment),s.pixelStorei(37443,0);const pe=m(y)&&g(y.image)===!1,ve=x(y.image,pe,!1,u),Fe=g(ve)||a,Se=r.convert(y.format);let Ie=r.convert(y.type),Pe=b(y.internalFormat,Se,Ie,y.encoding);le(se,y,Fe);let B;const _e=y.mipmaps;if(y.isDepthTexture)Pe=6402,a?y.type===Kn?Pe=36012:y.type===Hs?Pe=33190:y.type===Dr?Pe=35056:Pe=33189:y.type===Kn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Qi&&Pe===6402&&y.type!==Gs&&y.type!==Hs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Gs,Ie=r.convert(y.type)),y.format===Gr&&Pe===6402&&(Pe=34041,y.type!==Dr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Dr,Ie=r.convert(y.type))),t.texImage2D(3553,0,Pe,ve.width,ve.height,0,Se,Ie,null);else if(y.isDataTexture)if(_e.length>0&&Fe){for(let ie=0,Ae=_e.length;ie<Ae;ie++)B=_e[ie],t.texImage2D(3553,ie,Pe,B.width,B.height,0,Se,Ie,B.data);y.generateMipmaps=!1,T.__maxMipLevel=_e.length-1}else t.texImage2D(3553,0,Pe,ve.width,ve.height,0,Se,Ie,ve.data),T.__maxMipLevel=0;else if(y.isCompressedTexture){for(let ie=0,Ae=_e.length;ie<Ae;ie++)B=_e[ie],y.format!==Nt&&y.format!==ni?Se!==null?t.compressedTexImage2D(3553,ie,Pe,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(3553,ie,Pe,B.width,B.height,0,Se,Ie,B.data);T.__maxMipLevel=_e.length-1}else if(y.isDataTexture2DArray)t.texImage3D(35866,0,Pe,ve.width,ve.height,ve.depth,0,Se,Ie,ve.data),T.__maxMipLevel=0;else if(y.isDataTexture3D)t.texImage3D(32879,0,Pe,ve.width,ve.height,ve.depth,0,Se,Ie,ve.data),T.__maxMipLevel=0;else if(_e.length>0&&Fe){for(let ie=0,Ae=_e.length;ie<Ae;ie++)B=_e[ie],t.texImage2D(3553,ie,Pe,Se,Ie,B);y.generateMipmaps=!1,T.__maxMipLevel=_e.length-1}else t.texImage2D(3553,0,Pe,Se,Ie,ve),T.__maxMipLevel=0;S(y,Fe)&&_(se,y,ve.width,ve.height),T.__version=y.version,y.onUpdate&&y.onUpdate(y)}function te(T,y,$){if(y.image.length!==6)return;fe(T,y),t.activeTexture(33984+$),t.bindTexture(34067,T.__webglTexture),s.pixelStorei(37440,y.flipY),s.pixelStorei(37441,y.premultiplyAlpha),s.pixelStorei(3317,y.unpackAlignment),s.pixelStorei(37443,0);const se=y&&(y.isCompressedTexture||y.image[0].isCompressedTexture),pe=y.image[0]&&y.image[0].isDataTexture,ve=[];for(let ie=0;ie<6;ie++)!se&&!pe?ve[ie]=x(y.image[ie],!1,!0,c):ve[ie]=pe?y.image[ie].image:y.image[ie];const Fe=ve[0],Se=g(Fe)||a,Ie=r.convert(y.format),Pe=r.convert(y.type),B=b(y.internalFormat,Ie,Pe,y.encoding);le(34067,y,Se);let _e;if(se){for(let ie=0;ie<6;ie++){_e=ve[ie].mipmaps;for(let Ae=0;Ae<_e.length;Ae++){const be=_e[Ae];y.format!==Nt&&y.format!==ni?Ie!==null?t.compressedTexImage2D(34069+ie,Ae,B,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(34069+ie,Ae,B,be.width,be.height,0,Ie,Pe,be.data)}}T.__maxMipLevel=_e.length-1}else{_e=y.mipmaps;for(let ie=0;ie<6;ie++)if(pe){t.texImage2D(34069+ie,0,B,ve[ie].width,ve[ie].height,0,Ie,Pe,ve[ie].data);for(let Ae=0;Ae<_e.length;Ae++){const Ge=_e[Ae].image[ie].image;t.texImage2D(34069+ie,Ae+1,B,Ge.width,Ge.height,0,Ie,Pe,Ge.data)}}else{t.texImage2D(34069+ie,0,B,Ie,Pe,ve[ie]);for(let Ae=0;Ae<_e.length;Ae++){const be=_e[Ae];t.texImage2D(34069+ie,Ae+1,B,Ie,Pe,be.image[ie])}}T.__maxMipLevel=_e.length}S(y,Se)&&_(34067,y,Fe.width,Fe.height),T.__version=y.version,y.onUpdate&&y.onUpdate(y)}function I(T,y,$,se,pe){const ve=r.convert($.format),Fe=r.convert($.type),Se=b($.internalFormat,ve,Fe,$.encoding);pe===32879||pe===35866?t.texImage3D(pe,0,Se,y.width,y.height,y.depth,0,ve,Fe,null):t.texImage2D(pe,0,Se,y.width,y.height,0,ve,Fe,null),t.bindFramebuffer(36160,T),s.framebufferTexture2D(36160,se,pe,n.get($).__webglTexture,0),t.bindFramebuffer(36160,null)}function J(T,y,$){if(s.bindRenderbuffer(36161,T),y.depthBuffer&&!y.stencilBuffer){let se=33189;if($){const pe=y.depthTexture;pe&&pe.isDepthTexture&&(pe.type===Kn?se=36012:pe.type===Hs&&(se=33190));const ve=Be(y);s.renderbufferStorageMultisample(36161,ve,se,y.width,y.height)}else s.renderbufferStorage(36161,se,y.width,y.height);s.framebufferRenderbuffer(36160,36096,36161,T)}else if(y.depthBuffer&&y.stencilBuffer){if($){const se=Be(y);s.renderbufferStorageMultisample(36161,se,35056,y.width,y.height)}else s.renderbufferStorage(36161,34041,y.width,y.height);s.framebufferRenderbuffer(36160,33306,36161,T)}else{const se=y.isWebGLMultipleRenderTargets===!0?y.texture[0]:y.texture,pe=r.convert(se.format),ve=r.convert(se.type),Fe=b(se.internalFormat,pe,ve,se.encoding);if($){const Se=Be(y);s.renderbufferStorageMultisample(36161,Se,Fe,y.width,y.height)}else s.renderbufferStorage(36161,Fe,y.width,y.height)}s.bindRenderbuffer(36161,null)}function A(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),k(y.depthTexture,0);const se=n.get(y.depthTexture).__webglTexture;if(y.depthTexture.format===Qi)s.framebufferTexture2D(36160,36096,3553,se,0);else if(y.depthTexture.format===Gr)s.framebufferTexture2D(36160,33306,3553,se,0);else throw new Error("Unknown depthTexture format")}function Q(T){const y=n.get(T),$=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture){if($)throw new Error("target.depthTexture not supported in Cube render targets");A(y.__webglFramebuffer,T)}else if($){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(36160,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]=s.createRenderbuffer(),J(y.__webglDepthbuffer[se],T,!1)}else t.bindFramebuffer(36160,y.__webglFramebuffer),y.__webglDepthbuffer=s.createRenderbuffer(),J(y.__webglDepthbuffer,T,!1);t.bindFramebuffer(36160,null)}function ce(T){const y=T.texture,$=n.get(T),se=n.get(y);T.addEventListener("dispose",P),T.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture=s.createTexture(),se.__version=y.version,o.memory.textures++);const pe=T.isWebGLCubeRenderTarget===!0,ve=T.isWebGLMultipleRenderTargets===!0,Fe=T.isWebGLMultisampleRenderTarget===!0,Se=y.isDataTexture3D||y.isDataTexture2DArray,Ie=g(T)||a;if(a&&y.format===ni&&(y.type===Kn||y.type===Ji)&&(y.format=Nt,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),pe){$.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)$.__webglFramebuffer[Pe]=s.createFramebuffer()}else if($.__webglFramebuffer=s.createFramebuffer(),ve)if(i.drawBuffers){const Pe=T.texture;for(let B=0,_e=Pe.length;B<_e;B++){const ie=n.get(Pe[B]);ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");else if(Fe)if(a){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=s.createRenderbuffer(),s.bindRenderbuffer(36161,$.__webglColorRenderbuffer);const Pe=r.convert(y.format),B=r.convert(y.type),_e=b(y.internalFormat,Pe,B,y.encoding),ie=Be(T);s.renderbufferStorageMultisample(36161,ie,_e,T.width,T.height),t.bindFramebuffer(36160,$.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064,36161,$.__webglColorRenderbuffer),s.bindRenderbuffer(36161,null),T.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),J($.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(pe){t.bindTexture(34067,se.__webglTexture),le(34067,y,Ie);for(let Pe=0;Pe<6;Pe++)I($.__webglFramebuffer[Pe],T,y,36064,34069+Pe);S(y,Ie)&&_(34067,y,T.width,T.height),t.unbindTexture()}else if(ve){const Pe=T.texture;for(let B=0,_e=Pe.length;B<_e;B++){const ie=Pe[B],Ae=n.get(ie);t.bindTexture(3553,Ae.__webglTexture),le(3553,ie,Ie),I($.__webglFramebuffer,T,ie,36064+B,3553),S(ie,Ie)&&_(3553,ie,T.width,T.height)}t.unbindTexture()}else{let Pe=3553;Se&&(a?Pe=y.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(Pe,se.__webglTexture),le(Pe,y,Ie),I($.__webglFramebuffer,T,y,36064,Pe),S(y,Ie)&&_(Pe,y,T.width,T.height,T.depth),t.unbindTexture()}T.depthBuffer&&Q(T)}function ne(T){const y=g(T)||a,$=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let se=0,pe=$.length;se<pe;se++){const ve=$[se];if(S(ve,y)){const Fe=T.isWebGLCubeRenderTarget?34067:3553,Se=n.get(ve).__webglTexture;t.bindTexture(Fe,Se),_(Fe,ve,T.width,T.height),t.unbindTexture()}}}function xe(T){if(T.isWebGLMultisampleRenderTarget)if(a){const y=T.width,$=T.height;let se=16384;T.depthBuffer&&(se|=256),T.stencilBuffer&&(se|=1024);const pe=n.get(T);t.bindFramebuffer(36008,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,pe.__webglFramebuffer),s.blitFramebuffer(0,0,y,$,0,0,y,$,se,9728),t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,pe.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function Be(T){return a&&T.isWebGLMultisampleRenderTarget?Math.min(h,T.samples):0}function H(T){const y=o.render.frame;d.get(T)!==y&&(d.set(T,y),T.update())}let D=!1,U=!1;function w(T,y){T&&T.isWebGLRenderTarget&&(D===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),D=!0),T=T.texture),k(T,y)}function N(T,y){T&&T.isWebGLCubeRenderTarget&&(U===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),U=!0),T=T.texture),Y(T,y)}this.allocateTextureUnit=z,this.resetTextureUnits=j,this.setTexture2D=k,this.setTexture2DArray=W,this.setTexture3D=O,this.setTextureCube=Y,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=xe,this.safeSetTexture2D=w,this.safeSetTextureCube=N}function Y0(s,e,t){const n=t.isWebGL2;function i(r){let o;if(r===oi)return 5121;if(r===yd)return 32819;if(r===xd)return 32820;if(r===_d)return 33635;if(r===md)return 5120;if(r===gd)return 5122;if(r===Gs)return 5123;if(r===vd)return 5124;if(r===Hs)return 5125;if(r===Kn)return 5126;if(r===Ji)return n?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===wd)return 6406;if(r===ni)return 6407;if(r===Nt)return 6408;if(r===Md)return 6409;if(r===bd)return 6410;if(r===Qi)return 6402;if(r===Gr)return 34041;if(r===Td)return 6403;if(r===Ed)return 36244;if(r===Ad)return 33319;if(r===Cd)return 33320;if(r===Ld)return 36248;if(r===Rd)return 36249;if(r===dl||r===fl||r===pl||r===ml)if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===dl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===fl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===pl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ml)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===gl||r===vl||r===yl||r===xl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===gl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===xl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Pd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if((r===_l||r===wl)&&(o=e.get("WEBGL_compressed_texture_etc"),o!==null)){if(r===_l)return o.COMPRESSED_RGB8_ETC2;if(r===wl)return o.COMPRESSED_RGBA8_ETC2_EAC}if(r===Id||r===Dd||r===Bd||r===Fd||r===Nd||r===kd||r===zd||r===Ud||r===Od||r===Hd||r===Gd||r===Vd||r===Wd||r===qd||r===$d||r===Yd||r===jd||r===Zd||r===Jd||r===Qd||r===Kd||r===ef||r===tf||r===nf||r===rf||r===sf||r===of||r===af)return o=e.get("WEBGL_compressed_texture_astc"),o!==null?r:null;if(r===Xd)return o=e.get("EXT_texture_compression_bptc"),o!==null?r:null;if(r===Dr)return n?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:i}}class Iu extends Ut{constructor(e=[]){super(),this.cameras=e}}Iu.prototype.isArrayCamera=!0;class qt extends rt{constructor(){super(),this.type="Group"}}qt.prototype.isGroup=!0;const j0={type:"move"};class jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(a!==null&&(i=t.getPose(e.targetRaySpace,n),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j0))),c&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n);if(c.joints[v.jointName]===void 0){const m=new qt;m.matrixAutoUpdate=!1,m.visible=!1,c.joints[v.jointName]=m,c.add(m)}const g=c.joints[v.jointName];x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=x.radius),g.visible=x!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}}class Z0 extends bi{constructor(e,t){super();const n=this,i=e.state;let r=null,o=1,a=null,l="local-floor",c=null,u=null,h=null,d=null,f=null,p=!1,v=null,x=null,g=null,m=null,S=null,_=null;const b=[],R=new Map,M=new Ut;M.layers.enable(1),M.viewport=new ct;const P=new Ut;P.layers.enable(2),P.viewport=new ct;const V=[M,P],F=new Iu;F.layers.enable(1),F.layers.enable(2);let C=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let I=b[te];return I===void 0&&(I=new jo,b[te]=I),I.getTargetRaySpace()},this.getControllerGrip=function(te){let I=b[te];return I===void 0&&(I=new jo,b[te]=I),I.getGripSpace()},this.getHand=function(te){let I=b[te];return I===void 0&&(I=new jo,b[te]=I),I.getHandSpace()};function z(te){const I=R.get(te.inputSource);I&&I.dispatchEvent({type:te.type,data:te.inputSource})}function k(){R.forEach(function(te,I){te.disconnect(I)}),R.clear(),C=null,j=null,i.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),h&&t.deleteFramebuffer(h),v&&t.deleteFramebuffer(v),x&&t.deleteRenderbuffer(x),g&&t.deleteRenderbuffer(g),h=null,v=null,x=null,g=null,f=null,d=null,u=null,r=null,Ee.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){o=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){l=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",W);const I=t.getContextAttributes();if(I.xrCompatible!==!0&&await t.makeXRCompatible(),r.renderState.layers===void 0){const J={antialias:I.antialias,alpha:I.alpha,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:f})}else if(t instanceof WebGLRenderingContext){const J={antialias:!0,alpha:I.alpha,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,J),r.updateRenderState({layers:[f]})}else{p=I.antialias;let J=null;I.depth&&(_=256,I.stencil&&(_|=1024),S=I.stencil?33306:36096,J=I.stencil?35056:33190);const A={colorFormat:I.alpha?32856:32849,depthFormat:J,scaleFactor:o};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(A),h=t.createFramebuffer(),r.updateRenderState({layers:[d]}),p&&(v=t.createFramebuffer(),x=t.createRenderbuffer(),t.bindRenderbuffer(36161,x),t.renderbufferStorageMultisample(36161,4,32856,d.textureWidth,d.textureHeight),i.bindFramebuffer(36160,v),t.framebufferRenderbuffer(36160,36064,36161,x),t.bindRenderbuffer(36161,null),J!==null&&(g=t.createRenderbuffer(),t.bindRenderbuffer(36161,g),t.renderbufferStorageMultisample(36161,4,J,d.textureWidth,d.textureHeight),t.framebufferRenderbuffer(36160,S,36161,g),t.bindRenderbuffer(36161,null)),i.bindFramebuffer(36160,null))}a=await r.requestReferenceSpace(l),Ee.setContext(r),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function W(te){const I=r.inputSources;for(let J=0;J<b.length;J++)R.set(I[J],b[J]);for(let J=0;J<te.removed.length;J++){const A=te.removed[J],Q=R.get(A);Q&&(Q.dispatchEvent({type:"disconnected",data:A}),R.delete(A))}for(let J=0;J<te.added.length;J++){const A=te.added[J],Q=R.get(A);Q&&Q.dispatchEvent({type:"connected",data:A})}}const O=new L,Y=new L;function ue(te,I,J){O.setFromMatrixPosition(I.matrixWorld),Y.setFromMatrixPosition(J.matrixWorld);const A=O.distanceTo(Y),Q=I.projectionMatrix.elements,ce=J.projectionMatrix.elements,ne=Q[14]/(Q[10]-1),xe=Q[14]/(Q[10]+1),Be=(Q[9]+1)/Q[5],H=(Q[9]-1)/Q[5],D=(Q[8]-1)/Q[0],U=(ce[8]+1)/ce[0],w=ne*D,N=ne*U,T=A/(-D+U),y=T*-D;I.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(y),te.translateZ(T),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert();const $=ne+T,se=xe+T,pe=w-y,ve=N+(A-y),Fe=Be*xe/se*$,Se=H*xe/se*$;te.projectionMatrix.makePerspective(pe,ve,Fe,Se,$,se)}function K(te,I){I===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(I.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;F.near=P.near=M.near=te.near,F.far=P.far=M.far=te.far,(C!==F.near||j!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,j=F.far);const I=te.parent,J=F.cameras;K(F,I);for(let Q=0;Q<J.length;Q++)K(J[Q],I);F.matrixWorld.decompose(F.position,F.quaternion,F.scale),te.position.copy(F.position),te.quaternion.copy(F.quaternion),te.scale.copy(F.scale),te.matrix.copy(F.matrix),te.matrixWorld.copy(F.matrixWorld);const A=te.children;for(let Q=0,ce=A.length;Q<ce;Q++)A[Q].updateMatrixWorld(!0);J.length===2?ue(F,M,P):F.projectionMatrix.copy(M.projectionMatrix)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null)return d.fixedFoveation;if(f!==null)return f.fixedFoveation},this.setFoveation=function(te){d!==null&&(d.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)};let le=null;function fe(te,I){if(c=I.getViewerPose(a),m=I,c!==null){const A=c.views;f!==null&&i.bindXRFramebuffer(f.framebuffer);let Q=!1;A.length!==F.cameras.length&&(F.cameras.length=0,Q=!0);for(let ce=0;ce<A.length;ce++){const ne=A[ce];let xe=null;if(f!==null)xe=f.getViewport(ne);else{const H=u.getViewSubImage(d,ne);i.bindXRFramebuffer(h),H.depthStencilTexture!==void 0&&t.framebufferTexture2D(36160,S,3553,H.depthStencilTexture,0),t.framebufferTexture2D(36160,36064,3553,H.colorTexture,0),xe=H.viewport}const Be=V[ce];Be.matrix.fromArray(ne.transform.matrix),Be.projectionMatrix.fromArray(ne.projectionMatrix),Be.viewport.set(xe.x,xe.y,xe.width,xe.height),ce===0&&F.matrix.copy(Be.matrix),Q===!0&&F.cameras.push(Be)}p&&(i.bindXRFramebuffer(v),_!==null&&t.clear(_))}const J=r.inputSources;for(let A=0;A<b.length;A++){const Q=b[A],ce=J[A];Q.update(ce,I,a)}if(le&&le(te,I),p){const A=d.textureWidth,Q=d.textureHeight;i.bindFramebuffer(36008,v),i.bindFramebuffer(36009,h),t.invalidateFramebuffer(36008,[S]),t.invalidateFramebuffer(36009,[S]),t.blitFramebuffer(0,0,A,Q,0,0,A,Q,16384,9728),t.invalidateFramebuffer(36008,[36064]),i.bindFramebuffer(36008,null),i.bindFramebuffer(36009,null),i.bindFramebuffer(36160,v)}m=null}const Ee=new yu;Ee.setAnimationLoop(fe),this.setAnimationLoop=function(te){le=te},this.dispose=function(){}}}function J0(s){function e(g,m){g.fogColor.value.copy(m.color),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function t(g,m,S,_,b){m.isMeshBasicMaterial?n(g,m):m.isMeshLambertMaterial?(n(g,m),l(g,m)):m.isMeshToonMaterial?(n(g,m),u(g,m)):m.isMeshPhongMaterial?(n(g,m),c(g,m)):m.isMeshStandardMaterial?(n(g,m),m.isMeshPhysicalMaterial?d(g,m,b):h(g,m)):m.isMeshMatcapMaterial?(n(g,m),f(g,m)):m.isMeshDepthMaterial?(n(g,m),p(g,m)):m.isMeshDistanceMaterial?(n(g,m),v(g,m)):m.isMeshNormalMaterial?(n(g,m),x(g,m)):m.isLineBasicMaterial?(i(g,m),m.isLineDashedMaterial&&r(g,m)):m.isPointsMaterial?o(g,m,S,_):m.isSpriteMaterial?a(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap),m.specularMap&&(g.specularMap.value=m.specularMap),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=s.get(m).envMap;if(S){g.envMap.value=S,g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio;const R=s.get(S).__maxMipLevel;R!==void 0&&(g.maxMipLevel.value=R)}m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity);let _;m.map?_=m.map:m.specularMap?_=m.specularMap:m.displacementMap?_=m.displacementMap:m.normalMap?_=m.normalMap:m.bumpMap?_=m.bumpMap:m.roughnessMap?_=m.roughnessMap:m.metalnessMap?_=m.metalnessMap:m.alphaMap?_=m.alphaMap:m.emissiveMap?_=m.emissiveMap:m.clearcoatMap?_=m.clearcoatMap:m.clearcoatNormalMap?_=m.clearcoatNormalMap:m.clearcoatRoughnessMap?_=m.clearcoatRoughnessMap:m.specularIntensityMap?_=m.specularIntensityMap:m.specularColorMap?_=m.specularColorMap:m.transmissionMap?_=m.transmissionMap:m.thicknessMap?_=m.thicknessMap:m.sheenColorMap?_=m.sheenColorMap:m.sheenRoughnessMap&&(_=m.sheenRoughnessMap),_!==void 0&&(_.isWebGLRenderTarget&&(_=_.texture),_.matrixAutoUpdate===!0&&_.updateMatrix(),g.uvTransform.value.copy(_.matrix));let b;m.aoMap?b=m.aoMap:m.lightMap&&(b=m.lightMap),b!==void 0&&(b.isWebGLRenderTarget&&(b=b.texture),b.matrixAutoUpdate===!0&&b.updateMatrix(),g.uv2Transform.value.copy(b.matrix))}function i(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity}function r(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,S,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=_*.5,m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b;m.map?b=m.map:m.alphaMap&&(b=m.alphaMap),b!==void 0&&(b.matrixAutoUpdate===!0&&b.updateMatrix(),g.uvTransform.value.copy(b.matrix))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S;m.map?S=m.map:m.alphaMap&&(S=m.alphaMap),S!==void 0&&(S.matrixAutoUpdate===!0&&S.updateMatrix(),g.uvTransform.value.copy(S.matrix))}function l(g,m){m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Et&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Et&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Et&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Et&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function h(g,m){g.roughness.value=m.roughness,g.metalness.value=m.metalness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Et&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Et&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),s.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,S){h(g,m),g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap)),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),g.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===Et&&g.clearcoatNormalScale.value.negate())),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap)}function f(g,m){m.matcap&&(g.matcap.value=m.matcap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Et&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Et&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function p(g,m){m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function v(g,m){m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),g.referencePosition.value.copy(m.referencePosition),g.nearDistance.value=m.nearDistance,g.farDistance.value=m.farDistance}function x(g,m){m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Et&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Et&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function Q0(){const s=co("canvas");return s.style.display="block",s}function ot(s={}){const e=s.canvas!==void 0?s.canvas:Q0(),t=s.context!==void 0?s.context:null,n=s.alpha!==void 0?s.alpha:!1,i=s.depth!==void 0?s.depth:!0,r=s.stencil!==void 0?s.stencil:!0,o=s.antialias!==void 0?s.antialias:!1,a=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,l=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,c=s.powerPreference!==void 0?s.powerPreference:"default",u=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let h=null,d=null;const f=[],p=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=Gt,this.physicallyCorrectLights=!1,this.toneMapping=Mi,this.toneMappingExposure=1;const v=this;let x=!1,g=0,m=0,S=null,_=-1,b=null;const R=new ct,M=new ct;let P=null,V=e.width,F=e.height,C=1,j=null,z=null;const k=new ct(0,0,V,F),W=new ct(0,0,V,F);let O=!1;const Y=[],ue=new ho;let K=!1,le=!1,fe=null;const Ee=new Ue,te=new L,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function J(){return S===null?C:1}let A=t;function Q(E,X){for(let ee=0;ee<E.length;ee++){const Z=E[ee],ae=e.getContext(Z,X);if(ae!==null)return ae}return null}try{const E={alpha:n,depth:i,stencil:r,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if(e.addEventListener("webglcontextlost",G,!1),e.addEventListener("webglcontextrestored",Te,!1),A===null){const X=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&X.shift(),A=Q(X,E),A===null)throw Q(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}A.getShaderPrecisionFormat===void 0&&(A.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ce,ne,xe,Be,H,D,U,w,N,T,y,$,se,pe,ve,Fe,Se,Ie,Pe,B,_e,ie,Ae;function be(){ce=new wg(A),ne=new fg(A,ce,s),ce.init(ne),ie=new Y0(A,ce,ne),xe=new X0(A,ce,ne),Y[0]=1029,Be=new Sg,H=new F0,D=new $0(A,ce,xe,H,ne,ie,Be),U=new mg(v),w=new _g(v),N=new kf(A,ne),Ae=new hg(A,ce,N,ne),T=new Mg(A,N,Be,Ae),y=new Cg(A,T,N,Be),Pe=new Ag(A,ne,D),Fe=new pg(H),$=new B0(v,U,w,ce,ne,Ae,Fe),se=new J0(H),pe=new k0(H),ve=new V0(ce,ne),Ie=new ug(v,U,xe,y,a),Se=new Pu(v,y,ne),B=new dg(A,ce,Be,ne),_e=new bg(A,ce,Be,ne),Be.programs=$.programs,v.capabilities=ne,v.extensions=ce,v.properties=H,v.renderLists=pe,v.shadowMap=Se,v.state=xe,v.info=Be}be();const Ge=new Z0(v,A);this.xr=Ge,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(E){E!==void 0&&(C=E,this.setSize(V,F,!1))},this.getSize=function(E){return E.set(V,F)},this.setSize=function(E,X,ee){if(Ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,F=X,e.width=Math.floor(E*C),e.height=Math.floor(X*C),ee!==!1&&(e.style.width=E+"px",e.style.height=X+"px"),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(V*C,F*C).floor()},this.setDrawingBufferSize=function(E,X,ee){V=E,F=X,C=ee,e.width=Math.floor(E*ee),e.height=Math.floor(X*ee),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(k)},this.setViewport=function(E,X,ee,Z){E.isVector4?k.set(E.x,E.y,E.z,E.w):k.set(E,X,ee,Z),xe.viewport(R.copy(k).multiplyScalar(C).floor())},this.getScissor=function(E){return E.copy(W)},this.setScissor=function(E,X,ee,Z){E.isVector4?W.set(E.x,E.y,E.z,E.w):W.set(E,X,ee,Z),xe.scissor(M.copy(W).multiplyScalar(C).floor())},this.getScissorTest=function(){return O},this.setScissorTest=function(E){xe.setScissorTest(O=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){z=E},this.getClearColor=function(E){return E.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(E,X,ee){let Z=0;(E===void 0||E)&&(Z|=16384),(X===void 0||X)&&(Z|=256),(ee===void 0||ee)&&(Z|=1024),A.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",G,!1),e.removeEventListener("webglcontextrestored",Te,!1),pe.dispose(),ve.dispose(),H.dispose(),U.dispose(),w.dispose(),y.dispose(),Ae.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",Cn),Ge.removeEventListener("sessionend",rn),fe&&(fe.dispose(),fe=null),q.stop()};function G(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const E=Be.autoReset,X=Se.enabled,ee=Se.autoUpdate,Z=Se.needsUpdate,ae=Se.type;be(),Be.autoReset=E,Se.enabled=X,Se.autoUpdate=ee,Se.needsUpdate=Z,Se.type=ae}function Je(E){const X=E.target;X.removeEventListener("dispose",Je),We(X)}function We(E){at(E),H.remove(E)}function at(E){const X=H.get(E).programs;X!==void 0&&X.forEach(function(ee){$.releaseProgram(ee)})}this.renderBufferDirect=function(E,X,ee,Z,ae,Ve){X===null&&(X=I);const Oe=ae.isMesh&&ae.matrixWorld.determinant()<0,ke=Ne(E,X,ee,Z,ae);xe.setMaterial(Z,Oe);let Ye=ee.index;const me=ee.attributes.position;if(Ye===null){if(me===void 0||me.count===0)return}else if(Ye.count===0)return;let ye=1;Z.wireframe===!0&&(Ye=T.getWireframeAttribute(ee),ye=2),Ae.setup(ae,Z,ke,ee,Ye);let Ce,$e=B;Ye!==null&&(Ce=N.get(Ye),$e=_e,$e.setIndex(Ce));const je=Ye!==null?Ye.count:me.count,Xe=ee.drawRange.start*ye,Lt=ee.drawRange.count*ye,nt=Ve!==null?Ve.start*ye:0,Zt=Ve!==null?Ve.count*ye:1/0,St=Math.max(Xe,nt),Tt=Math.min(je,Xe+Lt,nt+Zt)-1,yn=Math.max(0,Tt-St+1);if(yn!==0){if(ae.isMesh)Z.wireframe===!0?(xe.setLineWidth(Z.wireframeLinewidth*J()),$e.setMode(1)):$e.setMode(4);else if(ae.isLine){let dt=Z.linewidth;dt===void 0&&(dt=1),xe.setLineWidth(dt*J()),ae.isLineSegments?$e.setMode(1):ae.isLineLoop?$e.setMode(2):$e.setMode(3)}else ae.isPoints?$e.setMode(0):ae.isSprite&&$e.setMode(4);if(ae.isInstancedMesh)$e.renderInstances(St,yn,ae.count);else if(ee.isInstancedBufferGeometry){const dt=Math.min(ee.instanceCount,ee._maxInstanceCount);$e.renderInstances(St,yn,dt)}else $e.render(St,yn)}},this.compile=function(E,X){d=ve.get(E),d.init(),p.push(d),E.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(d.pushLight(ee),ee.castShadow&&d.pushShadow(ee))}),d.setupLights(v.physicallyCorrectLights),E.traverse(function(ee){const Z=ee.material;if(Z)if(Array.isArray(Z))for(let ae=0;ae<Z.length;ae++){const Ve=Z[ae];De(Ve,E,ee)}else De(Z,E,ee)}),p.pop(),d=null};let Qe=null;function vn(E){Qe&&Qe(E)}function Cn(){q.stop()}function rn(){q.start()}const q=new yu;q.setAnimationLoop(vn),typeof window<"u"&&q.setContext(window),this.setAnimationLoop=function(E){Qe=E,Ge.setAnimationLoop(E),E===null?q.stop():q.start()},Ge.addEventListener("sessionstart",Cn),Ge.addEventListener("sessionend",rn),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;E.autoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(X),X=Ge.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,X,S),d=ve.get(E,p.length),d.init(),p.push(d),Ee.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ue.setFromProjectionMatrix(Ee),le=this.localClippingEnabled,K=Fe.init(this.clippingPlanes,le,X),h=pe.get(E,f.length),h.init(),f.push(h),re(E,X,0,v.sortObjects),h.finish(),v.sortObjects===!0&&h.sort(j,z),K===!0&&Fe.beginShadows();const ee=d.state.shadowsArray;if(Se.render(ee,E,X),K===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ie.render(h,E),d.setupLights(v.physicallyCorrectLights),X.isArrayCamera){const Z=X.cameras;for(let ae=0,Ve=Z.length;ae<Ve;ae++){const Oe=Z[ae];we(h,E,Oe,Oe.viewport)}}else we(h,E,X);S!==null&&(D.updateMultisampleRenderTarget(S),D.updateRenderTargetMipmap(S)),E.isScene===!0&&E.onAfterRender(v,E,X),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1),Ae.resetDefaultState(),_=-1,b=null,p.pop(),p.length>0?d=p[p.length-1]:d=null,f.pop(),f.length>0?h=f[f.length-1]:h=null};function re(E,X,ee,Z){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ue.intersectsSprite(E)){Z&&te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ee);const Oe=y.update(E),ke=E.material;ke.visible&&h.push(E,Oe,ke,ee,te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(E.isSkinnedMesh&&E.skeleton.frame!==Be.render.frame&&(E.skeleton.update(),E.skeleton.frame=Be.render.frame),!E.frustumCulled||ue.intersectsObject(E))){Z&&te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ee);const Oe=y.update(E),ke=E.material;if(Array.isArray(ke)){const Ye=Oe.groups;for(let me=0,ye=Ye.length;me<ye;me++){const Ce=Ye[me],$e=ke[Ce.materialIndex];$e&&$e.visible&&h.push(E,Oe,$e,ee,te.z,Ce)}}else ke.visible&&h.push(E,Oe,ke,ee,te.z,null)}}const Ve=E.children;for(let Oe=0,ke=Ve.length;Oe<ke;Oe++)re(Ve[Oe],X,ee,Z)}function we(E,X,ee,Z){const ae=E.opaque,Ve=E.transmissive,Oe=E.transparent;d.setupLightsView(ee),Ve.length>0&&ge(ae,X,ee),Z&&xe.viewport(R.copy(Z)),ae.length>0&&oe(ae,X,ee),Ve.length>0&&oe(Ve,X,ee),Oe.length>0&&oe(Oe,X,ee)}function ge(E,X,ee){if(fe===null){const Oe=o===!0&&ne.isWebGL2===!0?du:Ht;fe=new Oe(1024,1024,{generateMipmaps:!0,type:ie.convert(Ji)!==null?Ji:oi,minFilter:lo,magFilter:At,wrapS:en,wrapT:en})}const Z=v.getRenderTarget();v.setRenderTarget(fe),v.clear();const ae=v.toneMapping;v.toneMapping=Mi,oe(E,X,ee),v.toneMapping=ae,D.updateMultisampleRenderTarget(fe),D.updateRenderTargetMipmap(fe),v.setRenderTarget(Z)}function oe(E,X,ee){const Z=X.isScene===!0?X.overrideMaterial:null;for(let ae=0,Ve=E.length;ae<Ve;ae++){const Oe=E[ae],ke=Oe.object,Ye=Oe.geometry,me=Z===null?Oe.material:Z,ye=Oe.group;ke.layers.test(ee.layers)&&he(ke,X,ee,Ye,me,ye)}}function he(E,X,ee,Z,ae,Ve){E.onBeforeRender(v,X,ee,Z,ae,Ve),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ae.onBeforeRender(v,X,ee,Z,E,Ve),ae.transparent===!0&&ae.side===er?(ae.side=Et,ae.needsUpdate=!0,v.renderBufferDirect(ee,X,Z,ae,E,Ve),ae.side=Or,ae.needsUpdate=!0,v.renderBufferDirect(ee,X,Z,ae,E,Ve),ae.side=er):v.renderBufferDirect(ee,X,Z,ae,E,Ve),E.onAfterRender(v,X,ee,Z,ae,Ve)}function De(E,X,ee){X.isScene!==!0&&(X=I);const Z=H.get(E),ae=d.state.lights,Ve=d.state.shadowsArray,Oe=ae.state.version,ke=$.getParameters(E,ae.state,Ve,X,ee),Ye=$.getProgramCacheKey(ke);let me=Z.programs;Z.environment=E.isMeshStandardMaterial?X.environment:null,Z.fog=X.fog,Z.envMap=(E.isMeshStandardMaterial?w:U).get(E.envMap||Z.environment),me===void 0&&(E.addEventListener("dispose",Je),me=new Map,Z.programs=me);let ye=me.get(Ye);if(ye!==void 0){if(Z.currentProgram===ye&&Z.lightsStateVersion===Oe)return ze(E,ke),ye}else ke.uniforms=$.getUniforms(E),E.onBuild(ee,ke,v),E.onBeforeCompile(ke,v),ye=$.acquireProgram(ke,Ye),me.set(Ye,ye),Z.uniforms=ke.uniforms;const Ce=Z.uniforms;(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=Fe.uniform),ze(E,ke),Z.needsLights=ui(E),Z.lightsStateVersion=Oe,Z.needsLights&&(Ce.ambientLightColor.value=ae.state.ambient,Ce.lightProbe.value=ae.state.probe,Ce.directionalLights.value=ae.state.directional,Ce.directionalLightShadows.value=ae.state.directionalShadow,Ce.spotLights.value=ae.state.spot,Ce.spotLightShadows.value=ae.state.spotShadow,Ce.rectAreaLights.value=ae.state.rectArea,Ce.ltc_1.value=ae.state.rectAreaLTC1,Ce.ltc_2.value=ae.state.rectAreaLTC2,Ce.pointLights.value=ae.state.point,Ce.pointLightShadows.value=ae.state.pointShadow,Ce.hemisphereLights.value=ae.state.hemi,Ce.directionalShadowMap.value=ae.state.directionalShadowMap,Ce.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ce.spotShadowMap.value=ae.state.spotShadowMap,Ce.spotShadowMatrix.value=ae.state.spotShadowMatrix,Ce.pointShadowMap.value=ae.state.pointShadowMap,Ce.pointShadowMatrix.value=ae.state.pointShadowMatrix);const $e=ye.getUniforms(),je=ri.seqWithValue($e.seq,Ce);return Z.currentProgram=ye,Z.uniformsList=je,ye}function ze(E,X){const ee=H.get(E);ee.outputEncoding=X.outputEncoding,ee.instancing=X.instancing,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents}function Ne(E,X,ee,Z,ae){X.isScene!==!0&&(X=I),D.resetTextureUnits();const Ve=X.fog,Oe=Z.isMeshStandardMaterial?X.environment:null,ke=S===null?v.outputEncoding:S.texture.encoding,Ye=(Z.isMeshStandardMaterial?w:U).get(Z.envMap||Oe),me=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ye=!!Z.normalMap&&!!ee.attributes.tangent,Ce=!!ee.morphAttributes.position,$e=!!ee.morphAttributes.normal,je=ee.morphAttributes.position?ee.morphAttributes.position.length:0,Xe=H.get(Z),Lt=d.state.lights;if(K===!0&&(le===!0||E!==b)){const qe=E===b&&Z.id===_;Fe.setState(Z,E,qe)}let nt=!1;Z.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Lt.state.version||Xe.outputEncoding!==ke||ae.isInstancedMesh&&Xe.instancing===!1||!ae.isInstancedMesh&&Xe.instancing===!0||ae.isSkinnedMesh&&Xe.skinning===!1||!ae.isSkinnedMesh&&Xe.skinning===!0||Xe.envMap!==Ye||Z.fog&&Xe.fog!==Ve||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Fe.numPlanes||Xe.numIntersection!==Fe.numIntersection)||Xe.vertexAlphas!==me||Xe.vertexTangents!==ye||Xe.morphTargets!==Ce||Xe.morphNormals!==$e||ne.isWebGL2===!0&&Xe.morphTargetsCount!==je)&&(nt=!0):(nt=!0,Xe.__version=Z.version);let Zt=Xe.currentProgram;nt===!0&&(Zt=De(Z,X,ae));let St=!1,Tt=!1,yn=!1;const dt=Zt.getUniforms(),hi=Xe.uniforms;if(xe.useProgram(Zt.program)&&(St=!0,Tt=!0,yn=!0),Z.id!==_&&(_=Z.id,Tt=!0),St||b!==E){if(dt.setValue(A,"projectionMatrix",E.projectionMatrix),ne.logarithmicDepthBuffer&&dt.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),b!==E&&(b=E,Tt=!0,yn=!0),Z.isShaderMaterial||Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshStandardMaterial||Z.envMap){const qe=dt.map.cameraPosition;qe!==void 0&&qe.setValue(A,te.setFromMatrixPosition(E.matrixWorld))}(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&dt.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial||Z.isShadowMaterial||ae.isSkinnedMesh)&&dt.setValue(A,"viewMatrix",E.matrixWorldInverse)}if(ae.isSkinnedMesh){dt.setOptional(A,ae,"bindMatrix"),dt.setOptional(A,ae,"bindMatrixInverse");const qe=ae.skeleton;qe&&(ne.floatVertexTextures?(qe.boneTexture===null&&qe.computeBoneTexture(),dt.setValue(A,"boneTexture",qe.boneTexture,D),dt.setValue(A,"boneTextureSize",qe.boneTextureSize)):dt.setOptional(A,qe,"boneMatrices"))}return ee&&(ee.morphAttributes.position!==void 0||ee.morphAttributes.normal!==void 0)&&Pe.update(ae,ee,Z,Zt),(Tt||Xe.receiveShadow!==ae.receiveShadow)&&(Xe.receiveShadow=ae.receiveShadow,dt.setValue(A,"receiveShadow",ae.receiveShadow)),Tt&&(dt.setValue(A,"toneMappingExposure",v.toneMappingExposure),Xe.needsLights&&lt(hi,yn),Ve&&Z.fog&&se.refreshFogUniforms(hi,Ve),se.refreshMaterialUniforms(hi,Z,C,F,fe),ri.upload(A,Xe.uniformsList,hi,D)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ri.upload(A,Xe.uniformsList,hi,D),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&dt.setValue(A,"center",ae.center),dt.setValue(A,"modelViewMatrix",ae.modelViewMatrix),dt.setValue(A,"normalMatrix",ae.normalMatrix),dt.setValue(A,"modelMatrix",ae.matrixWorld),Zt}function lt(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function ui(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return m},this.getRenderTarget=function(){return S},this.setRenderTarget=function(E,X=0,ee=0){S=E,g=X,m=ee,E&&H.get(E).__webglFramebuffer===void 0&&D.setupRenderTarget(E);let Z=null,ae=!1,Ve=!1;if(E){const ke=E.texture;(ke.isDataTexture3D||ke.isDataTexture2DArray)&&(Ve=!0);const Ye=H.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Z=Ye[X],ae=!0):E.isWebGLMultisampleRenderTarget?Z=H.get(E).__webglMultisampledFramebuffer:Z=Ye,R.copy(E.viewport),M.copy(E.scissor),P=E.scissorTest}else R.copy(k).multiplyScalar(C).floor(),M.copy(W).multiplyScalar(C).floor(),P=O;if(xe.bindFramebuffer(36160,Z)&&ne.drawBuffers){let ke=!1;if(E)if(E.isWebGLMultipleRenderTargets){const Ye=E.texture;if(Y.length!==Ye.length||Y[0]!==36064){for(let me=0,ye=Ye.length;me<ye;me++)Y[me]=36064+me;Y.length=Ye.length,ke=!0}}else(Y.length!==1||Y[0]!==36064)&&(Y[0]=36064,Y.length=1,ke=!0);else(Y.length!==1||Y[0]!==1029)&&(Y[0]=1029,Y.length=1,ke=!0);ke&&(ne.isWebGL2?A.drawBuffers(Y):ce.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y))}if(xe.viewport(R),xe.scissor(M),xe.setScissorTest(P),ae){const ke=H.get(E.texture);A.framebufferTexture2D(36160,36064,34069+X,ke.__webglTexture,ee)}else if(Ve){const ke=H.get(E.texture),Ye=X||0;A.framebufferTextureLayer(36160,36064,ke.__webglTexture,ee||0,Ye)}_=-1},this.readRenderTargetPixels=function(E,X,ee,Z,ae,Ve,Oe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=H.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke){xe.bindFramebuffer(36160,ke);try{const Ye=E.texture,me=Ye.format,ye=Ye.type;if(me!==Nt&&ie.convert(me)!==A.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ce=ye===Ji&&(ce.has("EXT_color_buffer_half_float")||ne.isWebGL2&&ce.has("EXT_color_buffer_float"));if(ye!==oi&&ie.convert(ye)!==A.getParameter(35738)&&!(ye===Kn&&(ne.isWebGL2||ce.has("OES_texture_float")||ce.has("WEBGL_color_buffer_float")))&&!Ce){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A.checkFramebufferStatus(36160)===36053?X>=0&&X<=E.width-Z&&ee>=0&&ee<=E.height-ae&&A.readPixels(X,ee,Z,ae,ie.convert(me),ie.convert(ye),Ve):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{const Ye=S!==null?H.get(S).__webglFramebuffer:null;xe.bindFramebuffer(36160,Ye)}}},this.copyFramebufferToTexture=function(E,X,ee=0){const Z=Math.pow(2,-ee),ae=Math.floor(X.image.width*Z),Ve=Math.floor(X.image.height*Z);let Oe=ie.convert(X.format);ne.isWebGL2&&(Oe===6407&&(Oe=32849),Oe===6408&&(Oe=32856)),D.setTexture2D(X,0),A.copyTexImage2D(3553,ee,Oe,E.x,E.y,ae,Ve,0),xe.unbindTexture()},this.copyTextureToTexture=function(E,X,ee,Z=0){const ae=X.image.width,Ve=X.image.height,Oe=ie.convert(ee.format),ke=ie.convert(ee.type);D.setTexture2D(ee,0),A.pixelStorei(37440,ee.flipY),A.pixelStorei(37441,ee.premultiplyAlpha),A.pixelStorei(3317,ee.unpackAlignment),X.isDataTexture?A.texSubImage2D(3553,Z,E.x,E.y,ae,Ve,Oe,ke,X.image.data):X.isCompressedTexture?A.compressedTexSubImage2D(3553,Z,E.x,E.y,X.mipmaps[0].width,X.mipmaps[0].height,Oe,X.mipmaps[0].data):A.texSubImage2D(3553,Z,E.x,E.y,Oe,ke,X.image),Z===0&&ee.generateMipmaps&&A.generateMipmap(3553),xe.unbindTexture()},this.copyTextureToTexture3D=function(E,X,ee,Z,ae=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ve=E.max.x-E.min.x+1,Oe=E.max.y-E.min.y+1,ke=E.max.z-E.min.z+1,Ye=ie.convert(Z.format),me=ie.convert(Z.type);let ye;if(Z.isDataTexture3D)D.setTexture3D(Z,0),ye=32879;else if(Z.isDataTexture2DArray)D.setTexture2DArray(Z,0),ye=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}A.pixelStorei(37440,Z.flipY),A.pixelStorei(37441,Z.premultiplyAlpha),A.pixelStorei(3317,Z.unpackAlignment);const Ce=A.getParameter(3314),$e=A.getParameter(32878),je=A.getParameter(3316),Xe=A.getParameter(3315),Lt=A.getParameter(32877),nt=ee.isCompressedTexture?ee.mipmaps[0]:ee.image;A.pixelStorei(3314,nt.width),A.pixelStorei(32878,nt.height),A.pixelStorei(3316,E.min.x),A.pixelStorei(3315,E.min.y),A.pixelStorei(32877,E.min.z),ee.isDataTexture||ee.isDataTexture3D?A.texSubImage3D(ye,ae,X.x,X.y,X.z,Ve,Oe,ke,Ye,me,nt.data):ee.isCompressedTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),A.compressedTexSubImage3D(ye,ae,X.x,X.y,X.z,Ve,Oe,ke,Ye,nt.data)):A.texSubImage3D(ye,ae,X.x,X.y,X.z,Ve,Oe,ke,Ye,me,nt),A.pixelStorei(3314,Ce),A.pixelStorei(32878,$e),A.pixelStorei(3316,je),A.pixelStorei(3315,Xe),A.pixelStorei(32877,Lt),ae===0&&Z.generateMipmaps&&A.generateMipmap(ye),xe.unbindTexture()},this.initTexture=function(E){D.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){g=0,m=0,S=null,xe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}ot.prototype.isWebGLRenderer=!0;class K0 extends ot{}K0.prototype.isWebGL1Renderer=!0;class Wr{constructor(e,t=25e-5){this.name="",this.color=new Le(e),this.density=t}clone(){return new Wr(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}Wr.prototype.isFogExp2=!0;class ur extends rt{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}}ur.prototype.isScene=!0;class Kr{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vr,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}Kr.prototype.isInterleavedBuffer=!0;const xt=new L;class qr{constructor(e,t,n,i=!1){this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xt.x=this.getX(t),xt.y=this.getY(t),xt.z=this.getZ(t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.x=this.getX(t),xt.y=this.getY(t),xt.z=this.getZ(t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.x=this.getX(t),xt.y=this.getY(t),xt.z=this.getZ(t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new qr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}qr.prototype.isInterleavedBufferAttribute=!0;class Du extends Wt{constructor(e){super(),this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}}Du.prototype.isSpriteMaterial=!0;let Gi;const _r=new L,Vi=new L,Wi=new L,qi=new de,wr=new de,Bu=new Ue,Ms=new L,Mr=new L,bs=new L,rc=new de,Zo=new de,sc=new de;class ev extends rt{constructor(e){if(super(),this.type="Sprite",Gi===void 0){Gi=new tt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kr(t,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new qr(n,3,0,!1)),Gi.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=Gi,this.material=e!==void 0?e:new Du,this.center=new de(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vi.setFromMatrixScale(this.matrixWorld),Bu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vi.multiplyScalar(-Wi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Ss(Ms.set(-.5,-.5,0),Wi,o,Vi,i,r),Ss(Mr.set(.5,-.5,0),Wi,o,Vi,i,r),Ss(bs.set(.5,.5,0),Wi,o,Vi,i,r),rc.set(0,0),Zo.set(1,0),sc.set(1,1);let a=e.ray.intersectTriangle(Ms,Mr,bs,!1,_r);if(a===null&&(Ss(Mr.set(-.5,.5,0),Wi,o,Vi,i,r),Zo.set(0,1),a=e.ray.intersectTriangle(Ms,bs,Mr,!1,_r),a===null))return;const l=e.ray.origin.distanceTo(_r);l<e.near||l>e.far||t.push({distance:l,point:_r.clone(),uv:Ct.getUV(_r,Ms,Mr,bs,rc,Zo,sc,new de),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}ev.prototype.isSprite=!0;function Ss(s,e,t,n,i,r){qi.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(wr.x=r*qi.x-i*qi.y,wr.y=i*qi.x+r*qi.y):wr.copy(qi),s.copy(e),s.x+=wr.x,s.y+=wr.y,s.applyMatrix4(Bu)}const oc=new L,ac=new ct,lc=new ct,tv=new L,cc=new Ue;class Fu extends Me{constructor(e,t){super(e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue}copy(e){return super.copy(e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.x=t.getX(n),e.y=t.getY(n),e.z=t.getZ(n),e.w=t.getW(n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){const n=this.skeleton,i=this.geometry;ac.fromBufferAttribute(i.attributes.skinIndex,e),lc.fromBufferAttribute(i.attributes.skinWeight,e),oc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=lc.getComponent(r);if(o!==0){const a=ac.getComponent(r);cc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(tv.copy(oc).applyMatrix4(cc),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}Fu.prototype.isSkinnedMesh=!0;class nv extends rt{constructor(){super(),this.type="Bone"}}nv.prototype.isBone=!0;class iv extends kt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=At,u=At,h,d){super(null,o,a,l,c,u,i,r,h,d),this.image={data:e,width:t,height:n},this.magFilter=c,this.minFilter=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}iv.prototype.isDataTexture=!0;class pa extends mt{constructor(e,t,n,i=1){typeof n=="number"&&(i=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,n),this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}pa.prototype.isInstancedBufferAttribute=!0;const uc=new Ue,hc=new Ue,Ts=[],br=new Me;class rv extends Me{constructor(e,t,n){super(e,t),this.instanceMatrix=new pa(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,i=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0)for(let r=0;r<i;r++){this.getMatrixAt(r,uc),hc.multiplyMatrices(n,uc),br.matrixWorld=hc,br.raycast(e,Ts);for(let o=0,a=Ts.length;o<a;o++){const l=Ts[o];l.instanceId=r,l.object=this,t.push(l)}Ts.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pa(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}rv.prototype.isInstancedMesh=!0;class hr extends Wt{constructor(e){super(),this.type="LineBasicMaterial",this.color=new Le(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this}}hr.prototype.isLineBasicMaterial=!0;const dc=new L,fc=new L,pc=new Ue,Jo=new Si,Es=new ar;class Oa extends rt{constructor(e=new tt,t=new hr){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)dc.fromBufferAttribute(t,i-1),fc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=dc.distanceTo(fc);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(i),Es.radius+=r,e.ray.intersectsSphere(Es)===!1)return;pc.copy(i).invert(),Jo.copy(e.ray).applyMatrix4(pc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new L,u=new L,h=new L,d=new L,f=this.isLineSegments?2:1;if(n.isBufferGeometry){const p=n.index,x=n.attributes.position;if(p!==null){const g=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let S=g,_=m-1;S<_;S+=f){const b=p.getX(S),R=p.getX(S+1);if(c.fromBufferAttribute(x,b),u.fromBufferAttribute(x,R),Jo.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);const P=e.ray.origin.distanceTo(d);P<e.near||P>e.far||t.push({distance:P,point:h.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}else{const g=Math.max(0,o.start),m=Math.min(x.count,o.start+o.count);for(let S=g,_=m-1;S<_;S+=f){if(c.fromBufferAttribute(x,S),u.fromBufferAttribute(x,S+1),Jo.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);const R=e.ray.origin.distanceTo(d);R<e.near||R>e.far||t.push({distance:R,point:h.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Oa.prototype.isLine=!0;const mc=new L,gc=new L;class po extends Oa{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)mc.fromBufferAttribute(t,i),gc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mc.distanceTo(gc);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}}po.prototype.isLineSegments=!0;class sv extends Oa{constructor(e,t){super(e,t),this.type="LineLoop"}}sv.prototype.isLineLoop=!0;class Nu extends Wt{constructor(e){super(),this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this}}Nu.prototype.isPointsMaterial=!0;const vc=new Ue,ma=new Si,As=new ar,Cs=new L;class ku extends rt{constructor(e=new tt,t=new Nu){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(i),As.radius+=r,e.ray.intersectsSphere(As)===!1)return;vc.copy(i).invert(),ma.copy(e.ray).applyMatrix4(vc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a;if(n.isBufferGeometry){const c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const x=c.getX(p);Cs.fromBufferAttribute(h,x),yc(Cs,x,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,v=f;p<v;p++)Cs.fromBufferAttribute(h,p),yc(Cs,p,l,i,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}ku.prototype.isPoints=!0;function yc(s,e,t,n,i,r,o){const a=ma.distanceSqToPoint(s);if(a<t){const l=new L;ma.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class ov extends kt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.format=a!==void 0?a:ni,this.minFilter=o!==void 0?o:bt,this.magFilter=r!==void 0?r:bt,this.generateMipmaps=!1;const u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}ov.prototype.isVideoTexture=!0;class av extends kt{constructor(e,t,n,i,r,o,a,l,c,u,h,d){super(null,o,a,l,c,u,i,r,h,d),this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}av.prototype.isCompressedTexture=!0;class Ha extends kt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.needsUpdate=!0}}Ha.prototype.isCanvasTexture=!0;class lv extends kt{constructor(e,t,n,i,r,o,a,l,c,u){if(u=u!==void 0?u:Qi,u!==Qi&&u!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Qi&&(n=Gs),n===void 0&&u===Gr&&(n=Dr),super(null,i,r,o,a,l,u,n,c),this.image={width:e,height:t},this.magFilter=a!==void 0?a:At,this.minFilter=l!==void 0?l:At,this.flipY=!1,this.generateMipmaps=!1}}lv.prototype.isDepthTexture=!0;class Br extends tt{constructor(e=1,t=1,n=1,i=8,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],f=[];let p=0;const v=[],x=n/2;let g=0;m(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function m(){const _=new L,b=new L;let R=0;const M=(t-e)/n;for(let P=0;P<=r;P++){const V=[],F=P/r,C=F*(t-e)+e;for(let j=0;j<=i;j++){const z=j/i,k=z*l+a,W=Math.sin(k),O=Math.cos(k);b.x=C*W,b.y=-F*n+x,b.z=C*O,h.push(b.x,b.y,b.z),_.set(W,M,O).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-F),V.push(p++)}v.push(V)}for(let P=0;P<i;P++)for(let V=0;V<r;V++){const F=v[V][P],C=v[V+1][P],j=v[V+1][P+1],z=v[V][P+1];u.push(F,C,z),u.push(C,j,z),R+=6}c.addGroup(g,R,0),g+=R}function S(_){const b=p,R=new de,M=new L;let P=0;const V=_===!0?e:t,F=_===!0?1:-1;for(let j=1;j<=i;j++)h.push(0,x*F,0),d.push(0,F,0),f.push(.5,.5),p++;const C=p;for(let j=0;j<=i;j++){const k=j/i*l+a,W=Math.cos(k),O=Math.sin(k);M.x=V*O,M.y=x*F,M.z=V*W,h.push(M.x,M.y,M.z),d.push(0,F,0),R.x=W*.5+.5,R.y=O*.5*F+.5,f.push(R.x,R.y),p++}for(let j=0;j<i;j++){const z=b+j,k=C+j;_===!0?u.push(k,k+1,z):u.push(k+1,k,z),P+=3}c.addGroup(g,P,_===!0?1:2),g+=P}}static fromJSON(e){return new Br(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class an{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new de:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,i=[],r=[],o=[],a=new L,l=new Ue;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Kt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Kt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class mo extends an{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){const n=t||new de,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}mo.prototype.isEllipseCurve=!0;class zu extends mo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.type="ArcCurve"}}zu.prototype.isArcCurve=!0;function Ga(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Ls=new L,Qo=new Ga,Ko=new Ga,ea=new Ga;class Uu extends an{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Ls.subVectors(i[0],i[1]).add(i[0]),c=Ls);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Ls.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ls),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),Qo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,v,x),Ko.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,v,x),ea.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,v,x)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ko.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),ea.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Qo.calc(l),Ko.calc(l),ea.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}Uu.prototype.isCatmullRomCurve3=!0;function xc(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function cv(s,e){const t=1-s;return t*t*e}function uv(s,e){return 2*(1-s)*s*e}function hv(s,e){return s*s*e}function Fr(s,e,t,n){return cv(s,e)+uv(s,t)+hv(s,n)}function dv(s,e){const t=1-s;return t*t*t*e}function fv(s,e){const t=1-s;return 3*t*t*s*e}function pv(s,e){return 3*(1-s)*s*s*e}function mv(s,e){return s*s*s*e}function Nr(s,e,t,n,i){return dv(s,e)+fv(s,t)+pv(s,n)+mv(s,i)}class Va extends an{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(e,i.x,r.x,o.x,a.x),Nr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}Va.prototype.isCubicBezierCurve=!0;class Ou extends an{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(e,i.x,r.x,o.x,a.x),Nr(e,i.y,r.y,o.y,a.y),Nr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}Ou.prototype.isCubicBezierCurve3=!0;class go extends an{constructor(e=new de,t=new de){super(),this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new de;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}go.prototype.isLineCurve=!0;class gv extends an{constructor(e=new L,t=new L){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wa extends an{constructor(e=new de,t=new de,n=new de){super(),this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Fr(e,i.x,r.x,o.x),Fr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Wa.prototype.isQuadraticBezierCurve=!0;class Hu extends an{constructor(e=new L,t=new L,n=new L){super(),this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Fr(e,i.x,r.x,o.x),Fr(e,i.y,r.y,o.y),Fr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Hu.prototype.isQuadraticBezierCurve3=!0;class qa extends an{constructor(e=[]){super(),this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(xc(a,l.x,c.x,u.x,h.x),xc(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new de().fromArray(i))}return this}}qa.prototype.isSplineCurve=!0;var Gu=Object.freeze({__proto__:null,ArcCurve:zu,CatmullRomCurve3:Uu,CubicBezierCurve:Va,CubicBezierCurve3:Ou,EllipseCurve:mo,LineCurve:go,LineCurve3:gv,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Hu,SplineCurve:qa});class vv extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new go(t,e))}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o&&o.isEllipseCurve?e*2:o&&(o.isLineCurve||o.isLineCurve3)?1:o&&o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Gu[i.type]().fromJSON(i))}return this}}class Ys extends vv{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new go(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Wa(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Va(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new qa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new mo(e,t,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class si extends Ys{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Ys().fromJSON(i))}return this}}const yv={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Vu(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=bv(s,e,r,t)),s.length>80*t){a=c=s[0],l=u=s[1];for(let p=t;p<i;p+=t)h=s[p],d=s[p+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?1/f:0}return Xr(r,o,t,a,l,f),o}};function Vu(s,e,t,n,i){let r,o;if(i===Bv(s,e,t,n)>0)for(r=e;r<t;r+=n)o=_c(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=_c(r,s[r],s[r+1],o);return o&&vo(o,o.next)&&(Yr(o),o=o.next),o}function li(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(vo(t,t.next)||gt(t.prev,t,t.next)===0)){if(Yr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Cv(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?_v(s,n,i,r):xv(s)){e.push(l.i/t),e.push(s.i/t),e.push(c.i/t),Yr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=wv(li(s),e,t),Xr(s,e,t,n,i,r,2)):o===2&&Mv(s,e,t,n,i,r):Xr(li(s),e,t,n,i,r,1);break}}}function xv(s){const e=s.prev,t=s,n=s.next;if(gt(e,t,n)>=0)return!1;let i=s.next.next;for(;i!==s.prev;){if(ji(e.x,e.y,t.x,t.y,n.x,n.y,i.x,i.y)&&gt(i.prev,i,i.next)>=0)return!1;i=i.next}return!0}function _v(s,e,t,n){const i=s.prev,r=s,o=s.next;if(gt(i,r,o)>=0)return!1;const a=i.x<r.x?i.x<o.x?i.x:o.x:r.x<o.x?r.x:o.x,l=i.y<r.y?i.y<o.y?i.y:o.y:r.y<o.y?r.y:o.y,c=i.x>r.x?i.x>o.x?i.x:o.x:r.x>o.x?r.x:o.x,u=i.y>r.y?i.y>o.y?i.y:o.y:r.y>o.y?r.y:o.y,h=ga(a,l,e,t,n),d=ga(c,u,e,t,n);let f=s.prevZ,p=s.nextZ;for(;f&&f.z>=h&&p&&p.z<=d;){if(f!==s.prev&&f!==s.next&&ji(i.x,i.y,r.x,r.y,o.x,o.y,f.x,f.y)&&gt(f.prev,f,f.next)>=0||(f=f.prevZ,p!==s.prev&&p!==s.next&&ji(i.x,i.y,r.x,r.y,o.x,o.y,p.x,p.y)&&gt(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;f&&f.z>=h;){if(f!==s.prev&&f!==s.next&&ji(i.x,i.y,r.x,r.y,o.x,o.y,f.x,f.y)&&gt(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;p&&p.z<=d;){if(p!==s.prev&&p!==s.next&&ji(i.x,i.y,r.x,r.y,o.x,o.y,p.x,p.y)&&gt(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function wv(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!vo(i,r)&&Wu(i,n,n.next,r)&&$r(i,r)&&$r(r,i)&&(e.push(i.i/t),e.push(n.i/t),e.push(r.i/t),Yr(n),Yr(n.next),n=s=r),n=n.next}while(n!==s);return li(n)}function Mv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pv(o,a)){let l=qu(o,a);o=li(o,o.next),l=li(l,l.next),Xr(o,e,t,n,i,r),Xr(l,e,t,n,i,r);return}a=a.next}o=o.next}while(o!==s)}function bv(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Vu(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Rv(c));for(i.sort(Sv),r=0;r<i.length;r++)Tv(i[r],t),t=li(t,t.next);return t}function Sv(s,e){return s.x-e.x}function Tv(s,e){if(e=Ev(s,e),e){const t=qu(e,s);li(e,e.next),li(t,t.next)}}function Ev(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;do{if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r){if(r=d,d===n){if(i===t.y)return t;if(i===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(n===r)return o;const a=o,l=o.x,c=o.y;let u=1/0,h;t=o;do n>=t.x&&t.x>=l&&n!==t.x&&ji(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)&&(h=Math.abs(i-t.y)/(n-t.x),$r(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Av(o,t)))&&(o=t,u=h)),t=t.next;while(t!==a);return o}function Av(s,e){return gt(s.prev,s,e.prev)<0&&gt(e.next,s,s.next)<0}function Cv(s,e,t,n){let i=s;do i.z===null&&(i.z=ga(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Lv(i)}function Lv(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function ga(s,e,t,n,i){return s=32767*(s-t)*i,e=32767*(e-n)*i,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Rv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ji(s,e,t,n,i,r,o,a){return(i-o)*(e-a)-(s-o)*(r-a)>=0&&(s-o)*(n-a)-(t-o)*(e-a)>=0&&(t-o)*(r-a)-(i-o)*(n-a)>=0}function Pv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Iv(s,e)&&($r(s,e)&&$r(e,s)&&Dv(s,e)&&(gt(s.prev,s,e.prev)||gt(s,e.prev,e))||vo(s,e)&&gt(s.prev,s,s.next)>0&&gt(e.prev,e,e.next)>0)}function gt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function vo(s,e){return s.x===e.x&&s.y===e.y}function Wu(s,e,t,n){const i=Ps(gt(s,e,t)),r=Ps(gt(s,e,n)),o=Ps(gt(t,n,s)),a=Ps(gt(t,n,e));return!!(i!==r&&o!==a||i===0&&Rs(s,t,e)||r===0&&Rs(s,n,e)||o===0&&Rs(t,s,n)||a===0&&Rs(t,e,n))}function Rs(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ps(s){return s>0?1:s<0?-1:0}function Iv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Wu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function $r(s,e){return gt(s.prev,s,s.next)<0?gt(s,e,s.next)>=0&&gt(s,s.prev,e)>=0:gt(s,e,s.prev)<0||gt(s,s.next,e)<0}function Dv(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function qu(s,e){const t=new va(s.i,s.x,s.y),n=new va(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _c(s,e,t,n){const i=new va(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Yr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function va(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class zn{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return zn.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];wc(e),Mc(n,e);let o=e.length;t.forEach(wc);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Mc(n,t[l]);const a=yv.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function wc(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Mc(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ei extends tt{constructor(e=new si([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new et(i,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1;let h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:Fv;t.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),h=t.amount);let S,_=!1,b,R,M,P;g&&(S=g.getSpacedPoints(u),_=!0,d=!1,b=g.computeFrenetFrames(u,!1),R=new L,M=new L,P=new L),d||(x=0,f=0,p=0,v=0);const V=a.extractPoints(c);let F=V.shape;const C=V.holes;if(!zn.isClockWise(F)){F=F.reverse();for(let H=0,D=C.length;H<D;H++){const U=C[H];zn.isClockWise(U)&&(C[H]=U.reverse())}}const z=zn.triangulateShape(F,C),k=F;for(let H=0,D=C.length;H<D;H++){const U=C[H];F=F.concat(U)}function W(H,D,U){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().multiplyScalar(U).add(H)}const O=F.length,Y=z.length;function ue(H,D,U){let w,N,T;const y=H.x-D.x,$=H.y-D.y,se=U.x-H.x,pe=U.y-H.y,ve=y*y+$*$,Fe=y*pe-$*se;if(Math.abs(Fe)>Number.EPSILON){const Se=Math.sqrt(ve),Ie=Math.sqrt(se*se+pe*pe),Pe=D.x-$/Se,B=D.y+y/Se,_e=U.x-pe/Ie,ie=U.y+se/Ie,Ae=((_e-Pe)*pe-(ie-B)*se)/(y*pe-$*se);w=Pe+y*Ae-H.x,N=B+$*Ae-H.y;const be=w*w+N*N;if(be<=2)return new de(w,N);T=Math.sqrt(be/2)}else{let Se=!1;y>Number.EPSILON?se>Number.EPSILON&&(Se=!0):y<-Number.EPSILON?se<-Number.EPSILON&&(Se=!0):Math.sign($)===Math.sign(pe)&&(Se=!0),Se?(w=-$,N=y,T=Math.sqrt(ve)):(w=y,N=$,T=Math.sqrt(ve/2))}return new de(w/T,N/T)}const K=[];for(let H=0,D=k.length,U=D-1,w=H+1;H<D;H++,U++,w++)U===D&&(U=0),w===D&&(w=0),K[H]=ue(k[H],k[U],k[w]);const le=[];let fe,Ee=K.concat();for(let H=0,D=C.length;H<D;H++){const U=C[H];fe=[];for(let w=0,N=U.length,T=N-1,y=w+1;w<N;w++,T++,y++)T===N&&(T=0),y===N&&(y=0),fe[w]=ue(U[w],U[T],U[y]);le.push(fe),Ee=Ee.concat(fe)}for(let H=0;H<x;H++){const D=H/x,U=f*Math.cos(D*Math.PI/2),w=p*Math.sin(D*Math.PI/2)+v;for(let N=0,T=k.length;N<T;N++){const y=W(k[N],K[N],w);Q(y.x,y.y,-U)}for(let N=0,T=C.length;N<T;N++){const y=C[N];fe=le[N];for(let $=0,se=y.length;$<se;$++){const pe=W(y[$],fe[$],w);Q(pe.x,pe.y,-U)}}}const te=p+v;for(let H=0;H<O;H++){const D=d?W(F[H],Ee[H],te):F[H];_?(M.copy(b.normals[0]).multiplyScalar(D.x),R.copy(b.binormals[0]).multiplyScalar(D.y),P.copy(S[0]).add(M).add(R),Q(P.x,P.y,P.z)):Q(D.x,D.y,0)}for(let H=1;H<=u;H++)for(let D=0;D<O;D++){const U=d?W(F[D],Ee[D],te):F[D];_?(M.copy(b.normals[H]).multiplyScalar(U.x),R.copy(b.binormals[H]).multiplyScalar(U.y),P.copy(S[H]).add(M).add(R),Q(P.x,P.y,P.z)):Q(U.x,U.y,h/u*H)}for(let H=x-1;H>=0;H--){const D=H/x,U=f*Math.cos(D*Math.PI/2),w=p*Math.sin(D*Math.PI/2)+v;for(let N=0,T=k.length;N<T;N++){const y=W(k[N],K[N],w);Q(y.x,y.y,h+U)}for(let N=0,T=C.length;N<T;N++){const y=C[N];fe=le[N];for(let $=0,se=y.length;$<se;$++){const pe=W(y[$],fe[$],w);_?Q(pe.x,pe.y+S[u-1].y,S[u-1].x+U):Q(pe.x,pe.y,h+U)}}}I(),J();function I(){const H=i.length/3;if(d){let D=0,U=O*D;for(let w=0;w<Y;w++){const N=z[w];ce(N[2]+U,N[1]+U,N[0]+U)}D=u+x*2,U=O*D;for(let w=0;w<Y;w++){const N=z[w];ce(N[0]+U,N[1]+U,N[2]+U)}}else{for(let D=0;D<Y;D++){const U=z[D];ce(U[2],U[1],U[0])}for(let D=0;D<Y;D++){const U=z[D];ce(U[0]+O*u,U[1]+O*u,U[2]+O*u)}}n.addGroup(H,i.length/3-H,0)}function J(){const H=i.length/3;let D=0;A(k,D),D+=k.length;for(let U=0,w=C.length;U<w;U++){const N=C[U];A(N,D),D+=N.length}n.addGroup(H,i.length/3-H,1)}function A(H,D){let U=H.length;for(;--U>=0;){const w=U;let N=U-1;N<0&&(N=H.length-1);for(let T=0,y=u+x*2;T<y;T++){const $=O*T,se=O*(T+1),pe=D+w+$,ve=D+N+$,Fe=D+N+se,Se=D+w+se;ne(pe,ve,Fe,Se)}}}function Q(H,D,U){l.push(H),l.push(D),l.push(U)}function ce(H,D,U){xe(H),xe(D),xe(U);const w=i.length/3,N=m.generateTopUV(n,i,w-3,w-2,w-1);Be(N[0]),Be(N[1]),Be(N[2])}function ne(H,D,U,w){xe(H),xe(D),xe(w),xe(D),xe(U),xe(w);const N=i.length/3,T=m.generateSideWallUV(n,i,N-6,N-3,N-2,N-1);Be(T[0]),Be(T[1]),Be(T[3]),Be(T[1]),Be(T[2]),Be(T[3])}function xe(H){i.push(l[H*3+0]),i.push(l[H*3+1]),i.push(l[H*3+2])}function Be(H){r.push(H.x),r.push(H.y)}}}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Nv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Gu[i.type]().fromJSON(i)),new Ei(n,e.options)}}const Fv={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new de(r,o),new de(a,l),new de(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-h),new de(d,1-p),new de(v,1-g)]:[new de(a,1-l),new de(u,1-h),new de(f,1-p),new de(x,1-g)]}};function Nv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Xa extends tt{constructor(e=new si([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new et(i,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function c(u){const h=i.length/3,d=u.extractPoints(t);let f=d.shape;const p=d.holes;zn.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=p.length;x<g;x++){const m=p[x];zn.isClockWise(m)===!0&&(p[x]=m.reverse())}const v=zn.triangulateShape(f,p);for(let x=0,g=p.length;x<g;x++){const m=p[x];f=f.concat(m)}for(let x=0,g=f.length;x<g;x++){const m=f[x];i.push(m.x,m.y,0),r.push(0,0,1),o.push(m.x,m.y)}for(let x=0,g=v.length;x<g;x++){const m=v[x],S=m[0]+h,_=m[1]+h,b=m[2]+h;n.push(S,_,b),l+=3}}}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return kv(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new Xa(n,e.curveSegments)}}function kv(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class $a extends tt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new L,d=new L,f=[],p=[],v=[],x=[];for(let g=0;g<=n;g++){const m=[],S=g/n;let _=0;g==0&&o==0?_=.5/t:g==n&&l==Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const R=b/t;h.x=-e*Math.cos(i+R*r)*Math.sin(o+S*a),h.y=e*Math.cos(o+S*a),h.z=e*Math.sin(i+R*r)*Math.sin(o+S*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),x.push(R+_,1-S),m.push(c++)}u.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){const S=u[g][m+1],_=u[g][m],b=u[g+1][m],R=u[g+1][m+1];(g!==0||o>0)&&f.push(S,_,R),(g!==n-1||l<Math.PI)&&f.push(_,b,R)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(x,2))}static fromJSON(e){return new $a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kr extends tt{constructor(e=1,t=.4,n=8,i=6,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*r,x=f/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(v),h.y=(e+t*Math.cos(x))*Math.sin(v),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,x=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,m=(i+1)*f+p;o.push(v,x,m),o.push(x,g,m)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}static fromJSON(e){return new kr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class zv extends Wt{constructor(e){super(),this.type="ShadowMaterial",this.color=new Le(0),this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this}}zv.prototype.isShadowMaterial=!0;class xi extends Wt{constructor(e){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this}}xi.prototype.isMeshStandardMaterial=!0;class Uv extends xi{constructor(e){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=.01,this.thicknessMap=null,this.attenuationDistance=0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._transmission=0,this.setValues(e)}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}Uv.prototype.isMeshPhysicalMaterial=!0;class Ov extends Wt{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this}}Ov.prototype.isMeshPhongMaterial=!0;class Hv extends Wt{constructor(e){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this}}Hv.prototype.isMeshToonMaterial=!0;class Gv extends Wt{constructor(e){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}Gv.prototype.isMeshNormalMaterial=!0;class Vv extends Wt{constructor(e){super(),this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this}}Vv.prototype.isMeshLambertMaterial=!0;class Wv extends Wt{constructor(e){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Le(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this}}Wv.prototype.isMeshMatcapMaterial=!0;class qv extends hr{constructor(e){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}qv.prototype.isLineDashedMaterial=!0;const pt={arraySlice:function(s,e,t){return pt.isTypedArray(s)?new s.constructor(s.subarray(e,t!==void 0?t:s.length)):s.slice(e,t)},convertArray:function(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)},isTypedArray:function(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)},getKeyframeOrder:function(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n},sortedArray:function(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i},flattenJSON:function(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)},subclip:function(s,e,t,n,i=30){const r=s.clone();r.name=e;const o=[];for(let l=0;l<r.tracks.length;++l){const c=r.tracks[l],u=c.getValueSize(),h=[],d=[];for(let f=0;f<c.times.length;++f){const p=c.times[f]*i;if(!(p<t||p>=n)){h.push(c.times[f]);for(let v=0;v<u;++v)d.push(c.values[f*u+v])}}h.length!==0&&(c.times=pt.convertArray(h,c.times.constructor),c.values=pt.convertArray(d,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r},makeClipAdditive:function(s,e=0,t=s,n=30){n<=0&&(n=30);const i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){const a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;const c=s.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let u=0;const h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let d=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);const p=a.times.length-1;let v;if(r<=a.times[0]){const g=u,m=h-u;v=pt.arraySlice(a.values,g,m)}else if(r>=a.times[p]){const g=p*h+u,m=g+h-u;v=pt.arraySlice(a.values,g,m)}else{const g=a.createInterpolant(),m=u,S=h-u;g.evaluate(r),v=pt.arraySlice(g.resultBuffer,m,S)}l==="quaternion"&&new Xt().fromArray(v).normalize().conjugate().toArray(v);const x=c.times.length;for(let g=0;g<x;++g){const m=g*f+d;if(l==="quaternion")Xt.multiplyQuaternionsFlat(c.values,m,v,0,c.values,m);else{const S=f-d*2;for(let _=0;_<S;++_)c.values[m+_]-=v[_]}}}return s.blendMode=au,s}};class ci{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,e,r)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(i===void 0)return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,r,e)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}ci.prototype.beforeStart_=ci.prototype.copySampleValue_;ci.prototype.afterEnd_=ci.prototype.copySampleValue_;class Xv extends ci{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$i,endingEnd:$i}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yi:r=e,a=2*t-n;break;case qs:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yi:o=e,l=2*n-t;break;case qs:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,x=v*p,g=-d*x+2*d*v-d*p,m=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*p+1,S=(-1-f)*x+(1.5+f)*v+.5*p,_=f*x-f*v;for(let b=0;b!==a;++b)r[b]=g*o[u+b]+m*o[c+b]+S*o[l+b]+_*o[h+b];return r}}class Xu extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}}class $v extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class An{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pt.convertArray(t,this.TimeBufferType),this.values=pt.convertArray(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pt.convertArray(e.times,Array),values:pt.convertArray(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $v(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=pt.arraySlice(n,r,o),this.values=pt.arraySlice(this.values,r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&pt.isTypedArray(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=pt.arraySlice(this.times),t=pt.arraySlice(this.values),n=this.getValueSize(),i=this.getInterpolation()===xo,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{const h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){const v=t[h+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=pt.arraySlice(e,0,o),this.values=pt.arraySlice(t,0,o*n)):(this.times=e,this.values=t),this}clone(){const e=pt.arraySlice(this.times,0),t=pt.arraySlice(this.values,0),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ws;class dr extends An{}dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Vs;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;class $u extends An{}$u.prototype.ValueTypeName="color";class js extends An{}js.prototype.ValueTypeName="number";class Yv extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let u=c+a;c!==u;c+=4)Xt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class es extends An{InterpolantFactoryMethodLinear(e){return new Yv(this.times,this.values,this.getValueSize(),e)}}es.prototype.ValueTypeName="quaternion";es.prototype.DefaultInterpolation=Ws;es.prototype.InterpolantFactoryMethodSmooth=void 0;class fr extends An{}fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Vs;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Zs extends An{}Zs.prototype.ValueTypeName="vector";class bc{constructor(e,t=-1,n,i=Ia){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Zv(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(An.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=pt.getKeyframeOrder(l);l=pt.sortedArray(l,1,u),c=pt.sortedArray(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new js(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,p,v){if(f.length!==0){const x=[],g=[];pt.flattenJSON(f,x,g,p),x.length!==0&&v.push(new h(d,x,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(const v in f){const x=[],g=[];for(let m=0;m!==d[p].morphTargets.length;++m){const S=d[p];x.push(S.time),g.push(S.morphTarget===v?1:0)}i.push(new js(".morphTargetInfluence["+v+"]",x,g))}l=f.length*(o||1)}else{const f=".bones["+t[h].name+"]";n(Zs,f+".position",d,"pos",i),n(es,f+".quaternion",d,"rot",i),n(Zs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function jv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return js;case"vector":case"vector2":case"vector3":case"vector4":return Zs;case"color":return $u;case"quaternion":return es;case"bool":case"boolean":return dr;case"string":return fr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Zv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=jv(s.type);if(s.times===void 0){const t=[],n=[];pt.flattenJSON(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const nr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Yu{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null}}}const Jv=new Yu;class Un{constructor(e){this.manager=e!==void 0?e:Jv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const Fn={};class ju extends Un{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=nr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Fn[e]!==void 0){Fn[e].push({onLoad:t,onProgress:n,onError:i});return}Fn[e]=[],Fn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"});fetch(o).then(a=>{if(a.status===200||a.status===0){a.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received.");const l=Fn[e],c=a.body.getReader(),u=a.headers.get("Content-Length"),h=u?parseInt(u):0,d=h!==0;let f=0;return new ReadableStream({start(p){v();function v(){c.read().then(({done:x,value:g})=>{if(x)p.close();else{f+=g.byteLength;const m=new ProgressEvent("progress",{lengthComputable:d,loaded:f,total:h});for(let S=0,_=l.length;S<_;S++){const b=l[S];b.onProgress&&b.onProgress(m)}p.enqueue(g),v()}})}}})}else throw Error(`fetch for "${a.url}" responded with ${a.status}: ${a.statusText}`)}).then(a=>{const l=new Response(a);switch(this.responseType){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,this.mimeType));case"json":return l.json();default:return l.text()}}).then(a=>{nr.add(e,a);const l=Fn[e];delete Fn[e];for(let c=0,u=l.length;c<u;c++){const h=l[c];h.onLoad&&h.onLoad(a)}this.manager.itemEnd(e)}).catch(a=>{const l=Fn[e];delete Fn[e];for(let c=0,u=l.length;c<u;c++){const h=l[c];h.onError&&h.onError(a)}this.manager.itemError(e),this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Zu extends Un{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=nr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=co("img");function l(){u(),nr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Ju extends Un{constructor(e){super(e)}load(e,t,n,i){const r=new uo,o=new Zu(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(u){r.images[c]=u,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}}class Qu extends Un{constructor(e){super(e)}load(e,t,n,i){const r=new kt,o=new Zu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Sn extends rt{constructor(e,t=1){super(),this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}Sn.prototype.isLight=!0;class Ku extends Sn{constructor(e,t,n){super(e,n),this.type="HemisphereLight",this.position.copy(rt.DefaultUp),this.updateMatrix(),this.groundColor=new Le(t)}copy(e){return Sn.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}}Ku.prototype.isHemisphereLight=!0;const Sc=new Ue,Tc=new L,Ec=new L;class Ya{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),Sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(t.projectionMatrix),n.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class eh extends Ya{constructor(){super(new Ut(50,1,.5,500)),this.focus=1}updateMatrices(e){const t=this.camera,n=da*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}eh.prototype.isSpotLightShadow=!0;class Qv extends Sn{constructor(e,t,n=0,i=Math.PI/3,r=0,o=1){super(e,t),this.type="SpotLight",this.position.copy(rt.DefaultUp),this.updateMatrix(),this.target=new rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}Qv.prototype.isSpotLight=!0;const Ac=new Ue,Sr=new L,ta=new L;class th extends Ya{constructor(){super(new Ut(90,1,.5,500)),this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sr),ta.copy(n.position),ta.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ta),n.updateMatrixWorld(),i.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Ac.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac)}}th.prototype.isPointLightShadow=!0;class ja extends Sn{constructor(e,t,n=0,i=1){super(e,t),this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}ja.prototype.isPointLight=!0;class nh extends Ya{constructor(){super(new Ti(-5,5,5,-5,.5,500))}}nh.prototype.isDirectionalLightShadow=!0;class ya extends Sn{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(rt.DefaultUp),this.updateMatrix(),this.target=new rt,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}ya.prototype.isDirectionalLight=!0;class ih extends Sn{constructor(e,t){super(e,t),this.type="AmbientLight"}}ih.prototype.isAmbientLight=!0;class Kv extends Sn{constructor(e,t,n=10,i=10){super(e,t),this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}Kv.prototype.isRectAreaLight=!0;class rh{constructor(){this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new L)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){const n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){const n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}}rh.prototype.isSphericalHarmonics3=!0;class Za extends Sn{constructor(e=new rh,t=1){super(void 0,t),this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}Za.prototype.isLightProbe=!0;class ey{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.substr(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class ty extends tt{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){const e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}ty.prototype.isInstancedBufferGeometry=!0;class ny extends Un{constructor(e){super(e),typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=nr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){nr.add(e,l),t&&t(l),r.manager.itemEnd(e)}).catch(function(l){i&&i(l),r.manager.itemError(e),r.manager.itemEnd(e)}),r.manager.itemStart(e)}}ny.prototype.isImageBitmapLoader=!0;let Is;const iy={getContext:function(){return Is===void 0&&(Is=new(window.AudioContext||window.webkitAudioContext)),Is},setContext:function(s){Is=s}};class ry extends Un{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new ju(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{const l=a.slice(0);iy.getContext().decodeAudioData(l,function(u){t(u)})}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}}class sy extends Za{constructor(e,t,n=1){super(void 0,n);const i=new Le().set(e),r=new Le().set(t),o=new L(i.r,i.g,i.b),a=new L(r.r,r.g,r.b),l=Math.sqrt(Math.PI),c=l*Math.sqrt(.75);this.sh.coefficients[0].copy(o).add(a).multiplyScalar(l),this.sh.coefficients[1].copy(o).sub(a).multiplyScalar(c)}}sy.prototype.isHemisphereLightProbe=!0;class oy extends Za{constructor(e,t=1){super(void 0,t);const n=new Le().set(e);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}}oy.prototype.isAmbientLightProbe=!0;class sh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Cc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Cc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Cc(){return(typeof performance>"u"?Date:performance).now()}class ay extends rt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}class ly{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Xt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;Xt.multiplyQuaternionsFlat(e,o,e,t,e,n),Xt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Ja="\\[\\]\\.:\\/",cy=new RegExp("["+Ja+"]","g"),Qa="[^"+Ja+"]",uy="[^"+Ja.replace("\\.","")+"]",hy=/((?:WC+[\/:])*)/.source.replace("WC",Qa),dy=/(WCOD+)?/.source.replace("WCOD",uy),fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qa),py=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qa),my=new RegExp("^"+hy+dy+fy+py+"$"),gy=["material","materials","bones"];class vy{constructor(e,t,n){const i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class st{constructor(e,t,n){this.path=t,this.parsedPath=n||st.parseTrackName(t),this.node=st.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new st.Composite(e,t,n):new st(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cy,"")}static parseTrackName(e){const t=my.exec(e);if(!t)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);gy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(!t||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=st.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(e.geometry.isBufferGeometry){if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}st.Composite=vy;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class yy{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:$i,endingEnd:$i};for(let c=0;c!==o;++c){const u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=cf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;if(l<0||n===0)return;this._startTime=null,t=n*l}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case au:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Ia:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===uf;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===lf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Yi,i.endingEnd=Yi):(e?i.endingStart=this.zeroSlopeAtStart?Yi:$i:i.endingStart=qs,t?i.endingEnd=this.zeroSlopeAtEnd?Yi:$i:i.endingEnd=qs)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}class xy extends bi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=i[h],f=d.name;let p=u[f];if(p!==void 0)o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const v=t&&t._propertyBindings[h].binding.parsedPath;p=new ly(st.create(n,f,v),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Xu(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?bc.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ia),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const u=new yy(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?bc.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}xy.prototype._controlInterpolantsResultBuffer=new Float32Array(1);class _y extends Kr{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}_y.prototype.isInstancedInterleavedBuffer=!0;class wy{constructor(e,t,n=0,i=1/0){this.ray=new Si(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new fu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t&&t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t&&t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return xa(e,this,n,t),n.sort(Lc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)xa(e[i],this,n,t);return n.sort(Lc),n}}function Lc(s,e){return s.distance-e.distance}function xa(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)xa(i[r],e,t,!0)}}const Yn=new L,Ds=new Ue,na=new Ue;class My extends po{constructor(e){const t=oh(e),n=new tt,i=[],r=[],o=new Le(0,0,1),a=new Le(0,1,0);for(let c=0;c<t.length;c++){const u=t[c];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(o.r,o.g,o.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new et(i,3)),n.setAttribute("color",new et(r,3));const l=new hr({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");na.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){const a=t[r];a.parent&&a.parent.isBone&&(Ds.multiplyMatrices(na,a.matrixWorld),Yn.setFromMatrixPosition(Ds),i.setXYZ(o,Yn.x,Yn.y,Yn.z),Ds.multiplyMatrices(na,a.parent.matrixWorld),Yn.setFromMatrixPosition(Ds),i.setXYZ(o+1,Yn.x,Yn.y,Yn.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}}function oh(s){const e=[];s&&s.isBone&&e.push(s);for(let t=0;t<s.children.length;t++)e.push.apply(e,oh(s.children[t]));return e}class _a extends po{constructor(e=10,t=10,n=4473924,i=8947848){n=new Le(n),i=new Le(i);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const v=d===r?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const u=new tt;u.setAttribute("position",new et(l,3)),u.setAttribute("color",new et(c,3));const h=new hr({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}}class by extends po{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new tt;i.setAttribute("position",new et(t,3)),i.setAttribute("color",new et(n,3));const r=new hr({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){const i=new Le,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Sy{constructor(){this.type="ShapePath",this.color=new Le,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ys,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e,t){function n(m){const S=[];for(let _=0,b=m.length;_<b;_++){const R=m[_],M=new si;M.curves=R.curves,S.push(M)}return S}function i(m,S){const _=S.length;let b=!1;for(let R=_-1,M=0;M<_;R=M++){let P=S[R],V=S[M],F=V.x-P.x,C=V.y-P.y;if(Math.abs(C)>Number.EPSILON){if(C<0&&(P=S[M],F=-F,V=S[R],C=-C),m.y<P.y||m.y>V.y)continue;if(m.y===P.y){if(m.x===P.x)return!0}else{const j=C*(m.x-P.x)-F*(m.y-P.y);if(j===0)return!0;if(j<0)continue;b=!b}}else{if(m.y!==P.y)continue;if(V.x<=m.x&&m.x<=P.x||P.x<=m.x&&m.x<=V.x)return!0}}return b}const r=zn.isClockWise,o=this.subPaths;if(o.length===0)return[];if(t===!0)return n(o);let a,l,c;const u=[];if(o.length===1)return l=o[0],c=new si,c.curves=l.curves,u.push(c),u;let h=!r(o[0].getPoints());h=e?!h:h;const d=[],f=[];let p=[],v=0,x;f[v]=void 0,p[v]=[];for(let m=0,S=o.length;m<S;m++)l=o[m],x=l.getPoints(),a=r(x),a=e?!a:a,a?(!h&&f[v]&&v++,f[v]={s:new si,p:x},f[v].s.curves=l.curves,h&&v++,p[v]=[]):p[v].push({h:l,p:x[0]});if(!f[0])return n(o);if(f.length>1){let m=!1;const S=[];for(let _=0,b=f.length;_<b;_++)d[_]=[];for(let _=0,b=f.length;_<b;_++){const R=p[_];for(let M=0;M<R.length;M++){const P=R[M];let V=!0;for(let F=0;F<f.length;F++)i(P.p,f[F].p)&&(_!==F&&S.push({froms:_,tos:F,hole:M}),V?(V=!1,d[F].push(P)):m=!0);V&&d[_].push(P)}}S.length>0&&(m||(p=d))}let g;for(let m=0,S=f.length;m<S;m++){c=f[m].s,u.push(c),g=p[m];for(let _=0,b=g.length;_<b;_++)c.holes.push(g[_].h)}return u}}const Ty=new Float32Array(1);new Int32Array(Ty.buffer);an.create=function(s,e){return console.log("THREE.Curve.create() has been deprecated"),s.prototype=Object.create(an.prototype),s.prototype.constructor=s,s.prototype.getPoint=e,s};Ys.prototype.fromPoints=function(s){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(s)};_a.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};My.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};Un.prototype.extractUrlBase=function(s){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),ey.extractUrlBase(s)};Un.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};gn.prototype.center=function(s){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(s)};gn.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};gn.prototype.isIntersectionBox=function(s){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(s)};gn.prototype.isIntersectionSphere=function(s){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(s)};gn.prototype.size=function(s){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(s)};ar.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};ho.prototype.setFromMatrix=function(s){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(s)};Bt.prototype.flattenToArrayOffset=function(s,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(s,e)};Bt.prototype.multiplyVector3=function(s){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),s.applyMatrix3(this)};Bt.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};Bt.prototype.applyToBufferAttribute=function(s){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),s.applyMatrix3(this)};Bt.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};Bt.prototype.getInverse=function(s){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(s).invert()};Ue.prototype.extractPosition=function(s){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(s)};Ue.prototype.flattenToArrayOffset=function(s,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(s,e)};Ue.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new L().setFromMatrixColumn(this,3)};Ue.prototype.setRotationFromQuaternion=function(s){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(s)};Ue.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};Ue.prototype.multiplyVector3=function(s){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),s.applyMatrix4(this)};Ue.prototype.multiplyVector4=function(s){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),s.applyMatrix4(this)};Ue.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};Ue.prototype.rotateAxis=function(s){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),s.transformDirection(this)};Ue.prototype.crossVector=function(s){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),s.applyMatrix4(this)};Ue.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};Ue.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};Ue.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};Ue.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};Ue.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};Ue.prototype.applyToBufferAttribute=function(s){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),s.applyMatrix4(this)};Ue.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};Ue.prototype.makeFrustum=function(s,e,t,n,i,r){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(s,e,n,t,i,r)};Ue.prototype.getInverse=function(s){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(s).invert()};kn.prototype.isIntersectionLine=function(s){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(s)};Xt.prototype.multiplyVector3=function(s){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),s.applyQuaternion(this)};Xt.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};Si.prototype.isIntersectionBox=function(s){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(s)};Si.prototype.isIntersectionPlane=function(s){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(s)};Si.prototype.isIntersectionSphere=function(s){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(s)};Ct.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};Ct.prototype.barycoordFromPoint=function(s,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(s,e)};Ct.prototype.midpoint=function(s){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(s)};Ct.prototypenormal=function(s){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(s)};Ct.prototype.plane=function(s){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(s)};Ct.barycoordFromPoint=function(s,e,t,n,i){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),Ct.getBarycoord(s,e,t,n,i)};Ct.normal=function(s,e,t,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),Ct.getNormal(s,e,t,n)};si.prototype.extractAllPoints=function(s){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(s)};si.prototype.extrude=function(s){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new Ei(this,s)};si.prototype.makeGeometry=function(s){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new Xa(this,s)};de.prototype.fromAttribute=function(s,e,t){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(s,e,t)};de.prototype.distanceToManhattan=function(s){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(s)};de.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};L.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};L.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};L.prototype.getPositionFromMatrix=function(s){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(s)};L.prototype.getScaleFromMatrix=function(s){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(s)};L.prototype.getColumnFromMatrix=function(s,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,s)};L.prototype.applyProjection=function(s){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(s)};L.prototype.fromAttribute=function(s,e,t){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(s,e,t)};L.prototype.distanceToManhattan=function(s){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(s)};L.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};ct.prototype.fromAttribute=function(s,e,t){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(s,e,t)};ct.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};rt.prototype.getChildByName=function(s){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(s)};rt.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};rt.prototype.translate=function(s,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,s)};rt.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};rt.prototype.applyMatrix=function(s){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(s)};Object.defineProperties(rt.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(s){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=s}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});Me.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(Me.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),hf},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});Fu.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};Ut.prototype.setLens=function(s,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),e!==void 0&&(this.filmGauge=e),this.setFocalLength(s)};Object.defineProperties(Sn.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(s){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=s}},shadowCameraLeft:{set:function(s){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=s}},shadowCameraRight:{set:function(s){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=s}},shadowCameraTop:{set:function(s){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=s}},shadowCameraBottom:{set:function(s){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=s}},shadowCameraNear:{set:function(s){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=s}},shadowCameraFar:{set:function(s){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=s}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(s){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=s}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(s){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=s}},shadowMapHeight:{set:function(s){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=s}}});Object.defineProperties(mt.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===Xs},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(Xs)}}});mt.prototype.setDynamic=function(s){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(s===!0?Xs:Vr),this};mt.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},mt.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};tt.prototype.addIndex=function(s){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(s)};tt.prototype.addAttribute=function(s,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(e&&e.isBufferAttribute)&&!(e&&e.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(s,new mt(arguments[1],arguments[2]))):s==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(s,e)};tt.prototype.addDrawCall=function(s,e,t){t!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(s,e)};tt.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};tt.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};tt.prototype.removeAttribute=function(s){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(s)};tt.prototype.applyMatrix=function(s){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(s)};Object.defineProperties(tt.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});Kr.prototype.setDynamic=function(s){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(s===!0?Xs:Vr),this};Kr.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};Ei.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};Ei.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};Ei.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};ur.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};Object.defineProperties(Wt.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new Le}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(s){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=s===iu}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(s){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=s}},vertexTangents:{get:function(){console.warn("THREE."+this.type+": .vertexTangents has been removed.")},set:function(){console.warn("THREE."+this.type+": .vertexTangents has been removed.")}}});Object.defineProperties(Ot.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(s){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=s}}});ot.prototype.clearTarget=function(s,e,t,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(s),this.clear(e,t,n)};ot.prototype.animate=function(s){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(s)};ot.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};ot.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};ot.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};ot.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};ot.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};ot.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};ot.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};ot.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};ot.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};ot.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};ot.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};ot.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};ot.prototype.enableScissorTest=function(s){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(s)};ot.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};ot.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};ot.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};ot.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};ot.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};ot.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};ot.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};ot.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};ot.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};ot.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(ot.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(s){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=s}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(s){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=s}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(s){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=s===!0?bn:Gt}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(Pu.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(Ht.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(s){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=s}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(s){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=s}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(s){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=s}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(s){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=s}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(s){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=s}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(s){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=s}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(s){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=s}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(s){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=s}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(s){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=s}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(s){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=s}}});ay.prototype.load=function(s){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");const e=this;return new ry().load(s,function(n){e.setBuffer(n)}),this};Na.prototype.updateCubeMap=function(s,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(s,e)};Na.prototype.clear=function(s,e,t,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(s,e,t,n)};or.crossOrigin=void 0;or.loadTexture=function(s,e,t,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");const i=new Qu;i.setCrossOrigin(this.crossOrigin);const r=i.load(s,t,void 0,n);return e&&(r.mapping=e),r};or.loadTextureCube=function(s,e,t,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");const i=new Ju;i.setCrossOrigin(this.crossOrigin);const r=i.load(s,t,void 0,n);return e&&(r.mapping=e),r};or.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};or.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tu);let Rc=Date.now();const Ey=()=>{const s=Date.now(),e=s-Rc;return Rc=s,e/1e3};var Js={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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

		}`};class ts{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}}const Ay=new Ti(-1,1,1,-1,0,1),Ka=new tt;Ka.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3));Ka.setAttribute("uv",new et([0,2,0,0,2,0],2));class ah{constructor(e){this._mesh=new Me(Ka,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ay)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Pc extends ts{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ot?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$s.clone(e.uniforms),this.material=new Ot({defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ah(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}}class Ic extends ts{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Cy extends ts{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ly{constructor(e,t){if(this.renderer=e,t===void 0){const n={minFilter:bt,magFilter:bt,format:Nt},i=e.getSize(new de);this._pixelRatio=e.getPixelRatio(),this._width=i.width,this._height=i.height,t=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,n),t.texture.name="EffectComposer.rt1"}else this._pixelRatio=1,this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],Js===void 0&&console.error("THREE.EffectComposer relies on CopyShader"),Pc===void 0&&console.error("THREE.EffectComposer relies on ShaderPass"),this.copyPass=new Pc(Js),this.clock=new sh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ic!==void 0&&(o instanceof Ic?n=!0:o instanceof Cy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}}new Ti(-1,1,1,-1,0,1);const lh=new tt;lh.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3));lh.setAttribute("uv",new et([0,2,0,0,2,0],2));class Ry extends ts{constructor(e,t,n,i,r){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r!==void 0?r:0,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Le}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==void 0&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor&&(e.getClearColor(this._oldClearColor),r=e.getClearAlpha(),e.setClearColor(this.clearColor,this.clearAlpha)),this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor&&e.setClearColor(this._oldClearColor,r),this.overrideMaterial!==void 0&&(this.scene.overrideMaterial=o),e.autoClear=i}}const Dc={shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ir extends ts{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Le(0,0,0);const r={minFilter:bt,magFilter:bt,format:Nt};this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(o,a,r),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Ht(o,a,r);f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new Ht(o,a,r);p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),a=Math.round(a/2)}Dc===void 0&&console.error("THREE.UnrealBloomPass relies on LuminosityHighPassShader");const l=Dc;this.highPassUniforms=$s.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ot({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,defines:{}}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.texSize.value=new de(o,a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1,this.compositeMaterial.needsUpdate=!0;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,Js===void 0&&console.error("THREE.UnrealBloomPass relies on CopyShader");const h=Js;this.copyUniforms=$s.clone(h.uniforms),this.copyUniforms.opacity.value=1,this.materialCopy=new Ot({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Hr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Le,this.oldClearAlpha=1,this.basic=new _t,this.fsQuad=new ah(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.texSize.value=new de(n,i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ir.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ir.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){return new Ot({defines:{KERNEL_RADIUS:e,SIGMA:e},uniforms:{colorTexture:{value:null},texSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 texSize;
				uniform vec2 direction;

				float gaussianPdf(in float x, in float sigma) {
					return 0.39894 * exp( -0.5 * x * x/( sigma * sigma))/sigma;
				}
				void main() {
					vec2 invSize = 1.0 / texSize;
					float fSigma = float(SIGMA);
					float weightSum = gaussianPdf(0.0, fSigma);
					vec3 diffuseSum = texture2D( colorTexture, vUv).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianPdf(x, fSigma);
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Ot({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},dirtTexture:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform sampler2D dirtTexture;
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
				}`})}}ir.BlurDirectionX=new de(1,0);ir.BlurDirectionY=new de(0,1);const wa=`
varying vec2 vUv;
void main()
{
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Py=`#define PI 3.1415926538

#define LINE_SIZE 288.0
#define LINE_STRENGTH 0.032
#define LINE_OFFSET 1.5

#define NOISE_STRENGTH 0.07

uniform sampler2D uDiffuse;
uniform float uTime;
uniform float uProgress;
uniform float uPower;
uniform float uLightMode;
varying vec2 vUv;

float rand(vec2 co){
    return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
}

float squareWave(float x){
    return (
         (4.0/PI * sin(PI*LINE_SIZE*x))
        +(4.0/PI * 1.0/3.0 * sin(3.0*PI*LINE_SIZE*x))
        +(4.0/PI * 1.0/5.0 * sin(5.0*PI*LINE_SIZE*x))
        - LINE_OFFSET
        )*LINE_STRENGTH;
}

vec4 progress(){
     if (vUv.y < uProgress && vUv.y > uProgress - 0.16) {
        return vec4(0.01, 0.06, 0.025, 1.0) * (uProgress - vUv.y);
    } else {
        return vec4(0.0, 0.0, 0.0, 0.0);
    }
}

void main()
{
    float light = clamp(uLightMode, 0.0, 1.0);
    vec4 darkOffGlass = vec4(0.006, 0.013, 0.009, 1.0);
    vec4 lightOffGlass = vec4(0.84, 0.87, 0.85, 1.0);
    vec4 offGlass = mix(darkOffGlass, lightOffGlass, light);
    float power = clamp(uPower, 0.0, 1.0);

    // Completely powered off CRT glass
    if (power <= 0.002) {
        gl_FragColor = offGlass;
        return;
    }

    // Two-stage classic CRT power collapse / expand:
    // Stage 1 (power 1.0 -> 0.42): vertical screen collapses into a glowing horizontal line
    // Stage 2 (power 0.42 -> 0.0): horizontal line shrinks to a fading center phosphor dot
    float vPhase = clamp((power - 0.42) / 0.58, 0.0, 1.0);
    float hPhase = clamp(power / 0.42, 0.0, 1.0);

    // Smooth easing
    float vScale = mix(0.014, 1.0, vPhase * vPhase * (3.0 - 2.0 * vPhase));
    float hScale = mix(0.018, 1.0, hPhase * hPhase);

    vec2 uv = vUv;
    uv.y = (uv.y - 0.5) / vScale + 0.5;
    uv.x = (uv.x - 0.5) / hScale + 0.5;

    // Outside active raster area during collapse/expand -> glass + center beam
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
        float dy = abs(vUv.y - 0.5);
        float dx = abs(vUv.x - 0.5);
        float lineGlow = exp(-dy * 55.0) * smoothstep(hScale * 0.55 + 0.05, 0.0, dx);
        float transitionBoost = sin(power * PI) * 0.45;
        vec4 darkBeam = vec4(0.28, 0.95, 0.52, 1.0) * lineGlow * transitionBoost;
        vec4 lightBeam = vec4(-0.35, -0.1, -0.22, 0.0) * lineGlow * transitionBoost;
        gl_FragColor = offGlass + mix(darkBeam, lightBeam, light);
        return;
    }

    vec4 color = texture2D(uDiffuse, uv);
    float r = rand(uv * uTime);

    vec2 centered = uv - 0.5;
    float vignette = smoothstep(0.92, 0.18, length(centered));

    // Dark phosphor CRT rendering
    vec4 baseGlow = vec4(0.005, 0.02, 0.01, 1.0) * vignette;
    vec4 p = progress();
    vec4 grain = vec4(r * 0.1, r * 0.3, r * 0.15, 0.0) * (p.a + NOISE_STRENGTH);
    vec4 fadedText = color * 0.76;
    float collapseFlash = (1.0 - vPhase) * 0.65 * hPhase;
    vec4 flashTint = vec4(0.35, 1.0, 0.6, 1.0) * collapseFlash;
    vec4 darkCol = (fadedText + baseGlow + p + grain + squareWave(uv.y)) * (0.64 + 0.36 * vignette);
    darkCol = mix(darkOffGlass, darkCol + flashTint, smoothstep(0.0, 0.18, power));

    // Light white-terminal CRT rendering (razor-sharp clean white screen with subtle scanlines)
    float lightScan = squareWave(uv.y) * 0.11;
    float lightGrain = (r - 0.5) * 0.008;
    vec3 lightSweep = vec3(-0.008, 0.004, -0.002) * (p.a * 3.0);
    vec4 lightCol = vec4(
        color.rgb + vec3(lightScan + lightGrain) + lightSweep,
        1.0
    );
    lightCol.rgb *= (0.965 + 0.035 * vignette);
    lightCol.rgb = clamp(lightCol.rgb, 0.0, 1.0);
    lightCol = mix(lightOffGlass, lightCol, smoothstep(0.0, 0.18, power));

    gl_FragColor = mix(darkCol, lightCol, light);
}
`,Iy=`#define LAG 0.8
#define LAG_INVERSE 0.2

uniform sampler2D uDiffuse;
uniform sampler2D uLagTex;
varying vec2 vUv;

void main()
{
    vec4 Diffuse = texture2D(uDiffuse, vUv);
    vec4 LagTex = texture2D(uLagTex, vUv);

    gl_FragColor = (Diffuse * LAG_INVERSE) + (LagTex * LAG);            
}`;class Ma{constructor(e,t,n){Ln(this,"sceneRTT");Ln(this,"cameraRTT");Ln(this,"outputTexture");Ln(this,"shader");const i=t/n;this.sceneRTT=new ur,this.cameraRTT=new Ti(-.5*i,.5*i,.5,-.5,1,3),this.cameraRTT.position.set(0,0,1),this.sceneRTT.add(this.cameraRTT),this.cameraRTT.position.set(0,0,1),this.outputTexture=new Ht(t,n,{format:ni}),this.shader=new Ot(e);const r=new Me(new Yt(1*i,1,1,1),this.shader);this.sceneRTT.add(r),this.sceneRTT.add(new by(0))}render(e,t){e.setRenderTarget(this.outputTexture),e.clear(),e.render(this.sceneRTT,this.cameraRTT)}}class Dy{constructor(e,t,n){Ln(this,"outputCopy");Ln(this,"shaderToScreen1");Ln(this,"outputTexture");Ln(this,"lagMat");this.lagMat=new Ot,this.shaderToScreen1=new Ma({uniforms:{uDiffuse:{value:e.texture},uLagTex:{value:null},uNeedUpdate:{value:!1}},vertexShader:wa,fragmentShader:Iy},t,n),this.outputTexture=this.shaderToScreen1.outputTexture,this.outputCopy=new Ma({uniforms:{uDiffuse:{value:this.outputTexture.texture}},vertexShader:wa,fragmentShader:"uniform sampler2D uDiffuse; varying vec2 vUv; void main() {gl_FragColor = texture2D(uDiffuse, vUv);}"},t,n),this.shaderToScreen1.shader.uniforms.uLagTex.value=this.outputCopy.outputTexture.texture}render(e,t){this.shaderToScreen1.render(e),this.outputCopy.render(e)}}const ch="ps-theme",ba="ps-theme-change";function on(){if(typeof document<"u"){const s=document.documentElement.dataset.theme;if(s==="light"||s==="dark")return s}try{const s=window.localStorage.getItem(ch);if(s==="light"||s==="dark")return s}catch{}return"dark"}function Qs(s){if(typeof document<"u"){document.documentElement.dataset.theme=s;const e=document.querySelector('meta[name="theme-color"]');e&&(e.content=s==="light"?"#f2f5f3":"#050a08")}try{window.localStorage.setItem(ch,s)}catch{}return typeof window<"u"&&window.dispatchEvent(new CustomEvent(ba,{detail:{theme:s}})),s}function uh(){return Qs(on()==="dark"?"light":"dark")}function el(s){const e=t=>{const n=t.detail;n!=null&&n.theme&&s(n.theme)};return window.addEventListener(ba,e),()=>window.removeEventListener(ba,e)}function By(s,e,t){const i=new Ti(-.1,1.496,.1,-1.1,1,3);t.add(i),i.position.set(0,0,1);const r=new Ht(576*1.33,576,{format:ni}),o=new Ly(e,r);o.renderToScreen=!1;const a=new Ry(t,i);o.addPass(a);const l=new ir(new de(128,128),.34,.35,.14);o.addPass(l);const c=new Dy(o.readBuffer,576*1.33,576);let u=1,h=.001;const d=on()==="light"?1:0;let f=d,p=d;const v=V=>{u=V?1:0},x=()=>(u=u>.5?0:1,u>.5),g=()=>u>.5,m=()=>h;let S=1.2;const _=(V,F)=>{if(h!==u){const C=u>h?1.35:2.1,j=V*C;h<u?h=Math.min(u,h+j):h=Math.max(u,h-j)}if(p!==f){const C=V*4.5;p<f?p=Math.min(f,p+C):p=Math.max(f,p-C)}R.shader.uniforms.uTime.value=F,R.shader.uniforms.uProgress.value=S,R.shader.uniforms.uPower.value=h,R.shader.uniforms.uLightMode.value=p,R.render(e),S-=V*.2,S<0&&(S=1.2),c.render(e),o.render()},b=s.environmentMapTexture;b.encoding=bn;const R=new Ma({uniforms:{uDiffuse:{value:c.outputTexture.texture},uTime:{value:1},uProgress:{value:1.2},uPower:{value:h},uLightMode:{value:p}},vertexShader:wa,fragmentShader:Py},576*1.33,576);R.outputTexture.texture.encoding=bn;const M=new xi;M.metalness=.05,M.roughness=.18,M.envMap=b,M.envMapIntensity=.55,M.map=R.outputTexture.texture,M.emissive=new Le(16777215),M.emissiveMap=R.outputTexture.texture,M.emissiveIntensity=0;const P=V=>{const F=V==="light";f=F?1:0,t.background=new Le(F?16448763:0),l.enabled=!F,l.strength=F?0:.34,F?(M.color.setHex(0),M.emissiveIntensity=1,M.metalness=0,M.roughness=.45,M.envMap=null,M.envMapIntensity=0):(M.color.setHex(16777215),M.emissiveIntensity=0,M.metalness=.05,M.roughness=.18,M.envMap=b,M.envMapIntensity=.55),M.needsUpdate=!0};return P(on()),{tick:_,material:M,setPower:v,togglePower:x,isPoweredOn:g,getPowerLevel:m,setTheme:P}}class Bs extends Ei{constructor(e,t={}){const n=t.font;if(!(n&&n.isFont))return console.error("THREE.TextGeometry: font parameter is not an instance of THREE.Font."),new tt;const i=n.generateShapes(e,t.size);t.depth=t.height!==void 0?t.height:50,t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(i,t),this.type="TextGeometry"}}function Rr(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new tt;let c=0;for(let u=0;u<s.length;++u){const h=s[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(l.userData.mergedUserData=l.userData.mergedUserData||[],l.userData.mergedUserData.push(h.userData),e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=s[d].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Bc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][d]);const p=Bc(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function Bc(s){let e,t,n,i=0;for(let a=0;a<s.length;++a){const l=s[a];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;i+=l.array.length}const r=new e(i);let o=0;for(let a=0;a<s.length;++a)r.set(s[a].array,o),o+=s[a].array.length;return new mt(r,t,n)}const Fc="#24b85c",Nc="#1a8a46",kc="#000000",zc="#074d26",Uc="#0a6b36",Oc="#ffffff",Nn=function(){let s=.05,e=s,t=s,n=e*2,i=t*.4;return{font:void 0,size:s,height:e,width:t,leading:n,tracking:i}}(),ht=function(){return{font:void 0,size:.04,height:.04,width:.032,leading:.08,tracking:.00704}}(),ia=function(){return{font:void 0,size:.03,height:.03,width:.024,leading:.075,tracking:.00528}}(),ra=function(){const t=.022000000000000002,n=.0275*2.5,i=t*.22;return{font:void 0,size:.0275,height:.0275,width:t,leading:n,tracking:i}}(),Fy=function(){const t=.020000000000000004,n=.025*1.6;return{font:void 0,size:.025,height:.025,width:t,leading:n,tracking:t}}();function Ny(s,e,t,n){Nn.font=s.publicPixelFont,ht.font=s.chillFont,ia.font=s.chillFont,ra.font=s.chillFont;const i=new qt;e.add(i);let r=on()==="light"?zc:Fc,o=on()==="light"?Oc:kc;const a=new _t({color:r}),l=new _t({color:o}),c=new _t({color:on()==="light"?Uc:Nc}),u=new Me(new Bs("",{font:Nn.font,size:Nn.size,height:1e-4,curveSegments:12,bevelEnabled:!1}),a);i.add(u);const h=new Me(new Bs("",{font:Nn.font,size:Nn.size,height:1e-4,curveSegments:12,bevelEnabled:!1}),l);i.add(h);const d=new Me(new Yt(0,0),c);i.add(d);const f=new Me(new Yt(ht.size,ht.size*1.6),a);f.position.z=-.1,i.add(f);let p;function v(I){p&&(p.material.color=new Le(I?o:r))}function x(I){const J=I==="light";r=J?zc:Fc,o=J?Oc:kc,a.color.set(r),l.color.set(o),c.color.set(J?Uc:Nc);for(const A of S)A.material.color.set(r);v(f.visible)}let g=1;function m(I){const J={x:_.x,y:-_.y};v(!1),p=void 0;const A=ht.width+ht.tracking,Q=Math.floor(screenWidth/A);I!==void 0&&(J.x=_.x+A*((I+V)%Q),J.y=-(_.y+ht.leading*Math.floor((I+V)/Q)),I<S.length&&(J.y=S[I].position.y,v(!1),p=S[I]));let ce=J.x+ht.size/2,ne=J.y-ht.size/1.9;ce>screenWidth&&(ne-=ht.leading,ce=ht.size/2),f.position.x=ce,f.position.y=ne,g=0}let S=[];const _={x:0,y:0};function b(I){I.wrap=I.wrap!==void 0?I.wrap:!1,I.isWord=I.isWord!==void 0?I.isWord:!1,I.updateCharNextLoc=I.updateCharNextLoc!==void 0?I.updateCharNextLoc:!0;const J=(I.font.width+I.font.tracking)*I.str.length,A=I.isWord?(I.font.width+I.font.tracking)*(I.str.length-1):I.font.width*I.str.length;let Q=_.x,ce=_.y;I.wrap&&A+Q>screenWidth&&(ce+=I.font.leading,Q=0);const ne={colorText:void 0,blackText:void 0,bg:void 0},xe=new Bs(I.str,{font:I.font.font,size:I.font.size,height:1e-4,curveSegments:12,bevelEnabled:!1});if(I.updateCharNextLoc?xe.translate(Q,-I.font.height-ce,-.001):xe.translate(0,-I.font.height,-.001),I.highlight){const Be=new Yt(J+I.font.tracking*2,I.font.height+I.font.leading/2,1,1);Be.translate(J/2-I.font.tracking/2+Q,-I.font.height/2-ce,-.01),ne.blackText=xe,ne.bg=Be}else ne.colorText=xe;return I.updateCharNextLoc&&(_.x=J+Q,_.y=ce),ne}function R(I,J){const A=I.geometry;J.push(A),I.geometry=Rr(J),A.dispose()}function M(I){_.x=0,_.y+=I.leading}function P(I){const J=_.y,A=[];let Q;for(let H=0;H<I.length;H++)if(I[H]!=="\r")if(Q===void 0&&I[H]==="#"){let D="h1";H+1<I.length&&I[H+1]==="#"&&(D="h2",H++,H+1<I.length&&I[H+1]==="#"&&(D="h3",H++)),H+1<I.length&&I[H+1]===" "&&H++,Q={type:D,emphasis:!1,value:""}}else I[H]===`
`?(Q!==void 0&&(A.push(Q),Q=void 0),A.push({type:"br",emphasis:!1,value:""})):Q===void 0&&I[H]==="!"?Q={type:"img",emphasis:!1,value:""}:Q===void 0?Q={type:"p",emphasis:!1,value:I[H]}:I[H]==="*"?Q===void 0?Q={type:"p",emphasis:!0,value:""}:(A.push(Q),Q={type:Q.type,emphasis:!Q.emphasis,value:""}):Q.value+=I[H];Q!==void 0&&A.push(Q);const ce=[],ne=[],xe=[];for(let H=0;H<A.length;H++){const D=A[H],U=[];switch(D.type){case"h1":U.push(b({str:D.value,font:Nn,highlight:D.emphasis}));break;case"h2":U.push(b({str:D.value,font:ht,highlight:D.emphasis}));break;case"h3":U.push(b({str:D.value,font:ia,highlight:D.emphasis}));break;case"img":Ee(D.value);break;case"p":const w=D.value.split(" ");for(let T of w)U.push(b({str:T+" ",font:ra,highlight:D.emphasis,wrap:!0,isWord:!0}));break;case"br":let N=Fy;if(H>0)switch(A[H-1].type){case"h1":N=Nn;break;case"h2":N=ht;break;case"h3":N=ia;break;case"p":N=ra;break}M(N);break}for(const w of U)w.colorText&&ce.push(w.colorText),w.blackText&&ne.push(w.blackText),w.bg&&xe.push(w.bg)}return R(u,ce),R(h,ne),R(d,xe),_.y-J}let V=0;function F(I){const J=ht.width+ht.tracking,A=Math.floor(screenWidth/J);let Q=0;const ce=I.split(`
`);for(let ne=0;ne<ce.length;ne++){const xe=[];for(const H of ce[ne]){const D=b({str:H,font:ht,updateCharNextLoc:!1}).colorText;D&&xe.push(D)}V=0,j=0,z(xe,(H,D,U)=>{H.translate(D,U,0)},!1),R(u,xe);const Be=Math.floor(xe.length/A);for(let H=0;H<Be;H++)Q+=1,M(ht);ne<ce.length-1?(M(ht),Q+=1):(V=ce[ne].length+1,m(0))}return Q}function C(I){for(const J of I)i.remove(J),J.geometry.dispose(),J.material.dispose()}let j=0;function z(I,J,A){const Q=ht.width+ht.tracking,ce=Math.floor(screenWidth/Q);for(let ne=0;ne<I.length;ne++){const xe=_.x+Q*((ne+V)%ce),Be=-(_.y+ht.leading*Math.floor((ne+V)/ce));J(I[ne],xe,Be)}if(A){const ne=Math.floor((I.length+V)/ce);ne>j,ue(ne-j,"lines"),j=ne}}function k(I,J){if((I.type==="add"||I.type==="del")&&(t==null||t()),I.type==="add"){if(I.loc==="end"){f.visible=!0;for(const A of I.str){const Q=new Me(b({str:A,font:ht,updateCharNextLoc:!1}).colorText,a.clone());S.push(Q),z(S,(ce,ne,xe)=>{ce=ce,ce.position.set(ne,xe,0),i.add(ce)},!0)}}else if(typeof I.loc=="number"){const A=[];for(const Q of I.str)A.push(new Me(b({str:Q,font:ht,updateCharNextLoc:!1}).colorText,a.clone()));S=[...S.slice(0,I.loc),...A,...S.slice(I.loc,S.length)],z(S,(Q,ce,ne)=>{Q=Q,Q.position.set(ce,ne,0),i.add(Q)},!0)}}else if(I.type==="del"){if(I.loc==="end"){const A=S.slice(-I.str.length);S=S.slice(0,-I.str.length),z(S,(Q,ce,ne)=>{Q=Q,Q.position.set(ce,ne,0)},!0),C(A)}else if(typeof I.loc=="number"){const A=S.slice(I.loc,I.loc+I.str.length);C(A),S=[...S.slice(0,I.loc),...S.slice(I.loc+I.str.length,S.length)],z(S,(Q,ce,ne)=>{Q=Q,Q.position.set(ce,ne,0)},!0)}}m(J)}function W(){const I=[];for(const ce of S)ce.geometry.translate(ce.position.x,ce.position.y,0),I.push(ce.geometry),ce.material.dispose();R(u,I);const J=ht.width+ht.tracking,A=Math.floor(screenWidth/J),Q=Math.floor((S.length+V)/A);_.y+=ht.leading*Q}let O=i.position.y;const Y=[];function ue(I,J,A={updateMaxScroll:!0,moveView:!0}){let Q=I;J==="lines"&&(Q*=ht.leading),A.moveView&&(i.position.y+=Q),A.updateMaxScroll&&(O+=Q),i.position.y<0&&(i.position.y=0),i.position.y>O&&(i.position.y=O)}function K(){i.position.y=0}function le(){i.position.y!==O&&(i.position.y=O)}function fe(){C(S),S=[];for(const J of Y)i.remove(J),J.geometry.dispose(),J.material.dispose();Y.length=0;const I=()=>new Bs("",{font:Nn.font,size:Nn.size,height:1e-4,curveSegments:12,bevelEnabled:!1});u.geometry.dispose(),u.geometry=I(),h.geometry.dispose(),h.geometry=I(),d.geometry.dispose(),d.geometry=new Yt(0,0),_.x=0,_.y=0,V=0,j=0,O=0,i.position.y=0,p=void 0,m(0),n==null||n()}function Ee(I){const J=I.match(/\(.+\)/);if(!J||J.length===0)return;const[A,Q]=J[0].slice(1,-1).split("?"),ce=new URLSearchParams(Q),ne=parseFloat(ce.get("aspect")??"");if(Number.isNaN(ne))throw new Error(`Error for image at: '${A}'. Image must have aspect ratio like this: '/path/to/image?aspect=1.5'`);const xe=parseFloat(ce.get("width")??""),Be=Number.isNaN(xe)?1:xe,H=Be/ne,D=new Me(new Yt(Be,H,1,1),new _t({color:0}));D.position.set(1.4/2,-H*.5-_.y,-.02),ce.get("noflow")||(_.y+=H),i.add(D),Y.push(D);const U=A.startsWith("/")?`./${A.slice(1)}`:A;new Qu().load(U,N=>{N.magFilter=At,D.material=new _t({map:N})})}function te(I,J){g>1&&Math.floor(J*2)%2==0?(f.visible=!1,v(!1)):(f.visible=!0,v(!0)),g+=I}return{rootGroup:i,tick:te,userInput:k,placeMarkdown:P,placeText:F,scroll:ue,scrollToTop:K,scrollToEnd:le,freezeInput:W,clear:fe,setTheme:x}}const ky=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vAlpha = aAlpha;
    vColor = aColor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize;
  }
`,zy=`
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    // Bright core + soft phosphor halo
    float halo = smoothstep(0.5, 0.05, dist);
    float core = smoothstep(0.24, 0.0, dist);
    float intensity = halo * 0.7 + core * 0.55;
    gl_FragColor = vec4(vColor, intensity * vAlpha);
  }
`,Uy=[[.2,1,.42],[.55,1,.7],[0,.9,1],[.14,.82,.38]],Oy=[[.04,.48,.24],[0,.47,.6],[.08,.62,.34],[.07,.36,.22]],Hc=["</>","{ }","01","=>","λ","API","10","::"];function Hy(s){const e=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=new qt,n=1.185,i=-.295,r=.56,o=.64;t.position.set(n,i,0),s.add(t);const a=384,l=448,c=document.createElement("canvas");c.width=a,c.height=l;const u=c.getContext("2d"),h=new Ha(c);h.minFilter=bt,h.magFilter=bt;const d=new Me(new Yt(r,o),new _t({map:h,transparent:!0,depthWrite:!1}));d.position.set(0,0,-.02),t.add(d);const f=Array.from({length:14},(D,U)=>({indent:U%3*10,segments:[{w:18+U*13%26,cyan:U%4===0},{w:12+U*7%22,cyan:U%5===2}]})),p=Array.from({length:12},(D,U)=>({indent:(U+1)%3*8,segments:[{w:14+U*17%24,cyan:U%3===1},{w:16+U*11%20,cyan:!1}]})),v=Array.from({length:7},(D,U)=>({text:Hc[U%Hc.length],x:42+U*53%(a-84),y:75+U*49%225,vy:14+U%4*5,phase:U*1.15,alpha:.65,color:U%3===0?"#00e5ff":"#33ff66"}));let x=on(),g=0,m=0,S=0;function _(){return x==="light"?Oy:Uy}function b(D,U,w,N,T,y){D.beginPath(),D.moveTo(U+y,w),D.lineTo(U+N-y,w),D.quadraticCurveTo(U+N,w,U+N,w+y),D.lineTo(U+N,w+T-y),D.quadraticCurveTo(U+N,w+T,U+N-y,w+T),D.lineTo(U+y,w+T),D.quadraticCurveTo(U,w+T,U,w+T-y),D.lineTo(U,w+y),D.quadraticCurveTo(U,w,U+y,w),D.closePath()}function R(D,U){if(!u)return;const w=u;w.clearRect(0,0,a,l);const N=x==="light",T=a*.5,y=e?0:1,$=1+m*1.4,se=Math.sin(D*2.5)*3*y,pe=Math.sin(D*1.4)*.035*y,ve=N?"#0b7a3e":"#33ff66",Fe=N?"#095c2f":"#66ff99",Se=N?"#0d8c4a":"#8cffb0",Ie=N?"#007799":"#00e5ff",Pe=N?"rgba(235, 246, 240, 0.94)":"rgba(4, 20, 12, 0.78)",B=N?"#e6f2eb":"#081c11",_e=N?"#ddece3":"#06180e",ie=N?"#cfe4d8":"#0b2416",Ae=N?"#f4faf6":"#071a10",be=N?"#dcebe2":"#0d2e1c",Ge=w.createRadialGradient(T,225,16,T,225,175);Ge.addColorStop(0,N?`rgba(11, 122, 62, ${(.12+m*.06).toFixed(3)})`:`rgba(40, 235, 110, ${(.18+m*.08).toFixed(3)})`),Ge.addColorStop(.55,N?"rgba(0, 119, 153, 0.05)":"rgba(0, 210, 240, 0.06)"),Ge.addColorStop(1,"rgba(0, 0, 0, 0)"),w.fillStyle=Ge,w.fillRect(0,0,a,l),w.save(),w.strokeStyle=N?"rgba(11, 122, 62, 0.55)":"rgba(51, 255, 102, 0.45)",w.lineWidth=2;const G=12,Te=18;w.beginPath(),w.moveTo(G,G+Te),w.lineTo(G,G),w.lineTo(G+Te,G),w.moveTo(a-G-Te,G),w.lineTo(a-G,G),w.lineTo(a-G,G+Te),w.moveTo(G,l-G-Te),w.lineTo(G,l-G),w.lineTo(G+Te,l-G),w.moveTo(a-G-Te,l-G),w.lineTo(a-G,l-G),w.lineTo(a-G,l-G-Te),w.stroke();const Je=.55+.45*Math.sin(D*5*y);w.fillStyle=N?`rgba(11, 122, 62, ${Je.toFixed(2)})`:`rgba(51, 255, 102, ${Je.toFixed(2)})`,w.beginPath(),w.arc(30,27,4,0,Math.PI*2),w.fill(),w.font='600 11px "Share Tech Mono", monospace',w.fillStyle=N?"rgba(11, 92, 48, 0.9)":"rgba(130, 255, 175, 0.8)",w.fillText("DEV_NODE // CODING",42,31),w.fillStyle=N?"rgba(0, 119, 153, 0.9)":"rgba(0, 229, 255, 0.72)",w.textAlign="right",w.fillText(m>.25?"BURST":"SYNC",a-22,31),w.textAlign="left",w.restore(),w.save(),w.translate(T,198+se*.4),w.rotate(D*.22*y),w.strokeStyle=N?"rgba(11, 122, 62, 0.28)":"rgba(51, 255, 102, 0.22)",w.lineWidth=1.5,w.setLineDash([12,9]),w.beginPath(),w.arc(0,0,104,0,Math.PI*2),w.stroke(),w.rotate(-D*.48*y),w.strokeStyle=N?"rgba(0, 119, 153, 0.28)":"rgba(0, 229, 255, 0.24)",w.setLineDash([5,11]),w.beginPath(),w.arc(0,0,84,0,Math.PI*2),w.stroke(),w.restore();const We=D*20*$*y%140;w.save(),b(w,16,68,104,96,6),w.fillStyle=Pe,w.fill(),w.strokeStyle=N?"rgba(11, 122, 62, 0.72)":"rgba(51, 255, 102, 0.65)",w.lineWidth=1.5,w.stroke(),w.fillStyle=N?"rgba(11, 122, 62, 0.14)":"rgba(51, 255, 102, 0.22)",w.fillRect(17,69,102,14),w.fillStyle=ve,w.fillRect(23,74,4,4),w.fillStyle=Ie,w.fillRect(31,74,4,4),w.save(),w.beginPath(),w.rect(20,86,96,74),w.clip();for(let oe=0;oe<f.length;oe++){const he=f[oe],De=90+(oe*11-We+154)%154-10;let ze=24+he.indent;for(const Ne of he.segments)w.fillStyle=Ne.cyan?N?"rgba(0, 119, 153, 0.85)":"rgba(0, 229, 255, 0.85)":N?"rgba(11, 122, 62, 0.8)":"rgba(51, 255, 102, 0.8)",w.fillRect(ze,De,Ne.w,4),ze+=Ne.w+5}w.restore(),w.restore(),w.save(),b(w,a-120,62,104,100,6),w.fillStyle=Pe,w.fill(),w.strokeStyle=N?"rgba(0, 119, 153, 0.68)":"rgba(0, 229, 255, 0.62)",w.lineWidth=1.5,w.stroke(),w.fillStyle=N?"rgba(0, 119, 153, 0.14)":"rgba(0, 229, 255, 0.18)",w.fillRect(a-119,63,102,14),w.fillStyle=Ie,w.fillRect(a-113,68,4,4),w.fillStyle=ve,w.fillRect(a-105,68,4,4),w.save(),w.beginPath(),w.rect(a-116,80,96,46),w.clip();const at=D*25*$*y%120;for(let oe=0;oe<p.length;oe++){const he=p[oe],De=84+(oe*10-at+120)%120-10;let ze=a-112+he.indent;for(const Ne of he.segments)w.fillStyle=Ne.cyan?N?"rgba(0, 119, 153, 0.85)":"rgba(0, 229, 255, 0.85)":N?"rgba(11, 122, 62, 0.78)":"rgba(110, 255, 165, 0.8)",w.fillRect(ze,De,Ne.w,3.5),ze+=Ne.w+5}w.restore(),w.strokeStyle=ve,w.lineWidth=1.8,w.beginPath();for(let oe=0;oe<=88;oe+=4){const he=a-112+oe,De=144+Math.sin(oe*.22+D*6.5*y)*(6+m*4)+Math.cos(oe*.45-D*3.5*y)*2.5;oe===0?w.moveTo(he,De):w.lineTo(he,De)}w.stroke(),w.restore(),w.save(),w.font='700 13px "Share Tech Mono", monospace';for(const oe of v){e||(oe.y-=oe.vy*U*(1+m*.7),oe.y<52&&(oe.y=305,oe.x=34+Math.random()*(a-68)));const he=1-(oe.y-52)/253,De=Math.sin(Math.max(0,Math.min(1,he))*Math.PI),ze=oe.x+Math.sin(D*2+oe.phase)*7*y;w.globalAlpha=De*(N?.82:.72),w.fillStyle=oe.color==="#00e5ff"?Ie:ve,w.fillText(oe.text,ze,oe.y)}w.restore(),w.save(),w.translate(T,200+se),w.fillStyle=B,w.strokeStyle=ve,w.lineWidth=2.6,w.beginPath(),w.moveTo(-78,128),w.quadraticCurveTo(-74,52,-40,36),w.lineTo(40,36),w.quadraticCurveTo(74,52,78,128),w.closePath(),w.fill(),w.stroke(),w.strokeStyle=N?"rgba(0, 119, 153, 0.65)":"rgba(0, 229, 255, 0.55)",w.lineWidth=1.8,w.beginPath(),w.moveTo(-26,36),w.quadraticCurveTo(0,62,26,36),w.stroke(),w.strokeStyle=N?"rgba(11, 122, 62, 0.35)":"rgba(51, 255, 102, 0.35)",w.beginPath(),w.moveTo(0,50),w.lineTo(0,96),w.stroke(),w.save(),w.translate(0,-10),w.rotate(pe),w.fillStyle=_e,w.strokeStyle=ve,w.lineWidth=2.6,w.beginPath(),w.arc(0,-8,46,Math.PI*.82,Math.PI*2.18),w.quadraticCurveTo(44,34,24,42),w.lineTo(-24,42),w.quadraticCurveTo(-44,34,-40,14),w.closePath(),w.fill(),w.stroke(),w.fillStyle=ie,w.beginPath(),w.ellipse(0,-2,31,35,0,0,Math.PI*2),w.fill(),w.strokeStyle=Ie,w.lineWidth=3.5,w.beginPath(),w.arc(0,-10,48,Math.PI*1.08,Math.PI*1.92),w.stroke();for(const oe of[-1,1])b(w,oe*44-7,-18,14,30,5),w.fillStyle=_e,w.fill(),w.strokeStyle=Ie,w.lineWidth=2.2,w.stroke(),w.fillStyle=ve,w.fillRect(oe*44-2,-10,4,14);const Qe=.8+.2*Math.sin(D*7*y);w.save(),w.shadowColor=ve,w.shadowBlur=N?4:10;for(const oe of[-24,4]){b(w,oe,-10,20,13,3),w.fillStyle=N?`rgba(11, 122, 62, ${(.2*Qe).toFixed(2)})`:`rgba(38, 245, 120, ${(.28*Qe).toFixed(2)})`,w.fill(),w.strokeStyle=Fe,w.lineWidth=2.2,w.stroke();const he=D*18*y%9;w.fillStyle=N?"#095c2f":"#b8ffd2",w.fillRect(oe+3,-7+he%6,11,2),w.fillStyle=Ie,w.fillRect(oe+4,-3+(he+3)%5,8,2)}w.strokeStyle=Fe,w.lineWidth=2,w.beginPath(),w.moveTo(-4,-4),w.lineTo(4,-4),w.stroke(),w.restore(),w.restore();const vn=Math.sin(D*14*$*y)>.15?-4:0,Cn=Math.sin(D*14*$*y+2.1)>.15?-4:0;for(const[oe,he]of[[-72,vn],[72,Cn]])w.fillStyle=B,w.strokeStyle=ve,w.lineWidth=2.2,b(w,oe-12,128+he,24,16,6),w.fill(),w.stroke();w.restore(),w.save();const rn=w.createLinearGradient(T,330,T,215);rn.addColorStop(0,N?`rgba(11, 122, 62, ${(.18+m*.1).toFixed(2)})`:`rgba(51, 255, 102, ${(.34+m*.16).toFixed(2)})`),rn.addColorStop(1,"rgba(51, 255, 102, 0)"),w.fillStyle=rn,w.beginPath(),w.moveTo(T-56,326),w.lineTo(T-88,218),w.lineTo(T+88,218),w.lineTo(T+56,326),w.closePath(),w.fill(),w.fillStyle=Ae,w.strokeStyle=ve,w.lineWidth=2.8,b(w,T-64,276,128,76,8),w.fill(),w.stroke(),b(w,T-56,284,112,60,5),w.strokeStyle=N?"rgba(0, 119, 153, 0.5)":"rgba(0, 229, 255, 0.45)",w.lineWidth=1.4,w.stroke(),w.save(),w.shadowColor=ve,w.shadowBlur=N?4:10,w.strokeStyle=Fe,w.lineWidth=3.2,w.lineCap="round",w.lineJoin="round",w.beginPath(),w.moveTo(T-18,304),w.lineTo(T-5,314),w.lineTo(T-18,324),w.stroke(),(Math.floor(D*2.5)%2===0||m>.2)&&(w.fillStyle=Ie,w.fillRect(T+2,320,18,4.5)),w.restore(),b(w,T-78,352,156,12,4),w.fillStyle=be,w.fill(),w.strokeStyle=ve,w.lineWidth=2,w.stroke();for(let oe=0;oe<12;oe++){const he=Math.sin(D*(10+oe%5*3)*$+oe*1.9)>.45;w.fillStyle=he?oe%3===0?Ie:Se:N?"rgba(11, 122, 62, 0.28)":"rgba(51, 255, 102, 0.28)",w.fillRect(T-68+oe*11.5,356,7,4)}const re=316,we=336;b(w,re,we,24,28,4),w.fillStyle=Ae,w.fill(),w.strokeStyle=ve,w.lineWidth=2,w.stroke(),w.beginPath(),w.arc(re+24,we+14,7,-Math.PI*.5,Math.PI*.5),w.stroke(),w.strokeStyle=N?"rgba(11, 122, 62, 0.5)":"rgba(130, 255, 185, 0.55)",w.lineWidth=1.6;for(let oe=0;oe<2;oe++){const he=re+7+oe*10;w.beginPath();for(let De=0;De<=18;De+=3){const ze=Math.sin(D*3.5*y+De*.35+oe*2)*2.8;De===0?w.moveTo(he+ze,we-4):w.lineTo(he+ze,we-4-De)}w.stroke()}const ge=w.createLinearGradient(16,366,a-16,366);ge.addColorStop(0,N?"rgba(11, 122, 62, 0.2)":"rgba(51, 255, 102, 0.15)"),ge.addColorStop(.5,N?"rgba(11, 122, 62, 0.9)":"rgba(51, 255, 102, 0.95)"),ge.addColorStop(1,N?"rgba(0, 119, 153, 0.45)":"rgba(0, 229, 255, 0.35)"),w.strokeStyle=ge,w.lineWidth=2.5,w.beginPath(),w.moveTo(18,366),w.lineTo(a-18,366),w.stroke(),w.strokeStyle=N?"rgba(11, 122, 62, 0.24)":"rgba(51, 255, 102, 0.22)",w.lineWidth=1.2;for(let oe=1;oe<=3;oe++){const he=366+oe*16;w.beginPath(),w.moveTo(28-oe*4,he),w.lineTo(a-28+oe*4,he),w.stroke()}for(let oe=-4;oe<=4;oe++)w.beginPath(),w.moveTo(T+oe*32,366),w.lineTo(T+oe*52,418),w.stroke();w.restore(),h.needsUpdate=!0}const M=72,P=48,V=26,F=M+P+V,C=new Float32Array(F*3),j=new Float32Array(F*3),z=new Float32Array(F),k=new Float32Array(F),W=[];function O(D,U=!1){const w=_(),N=w[Math.floor(Math.random()*w.length)];D.x=(Math.random()-.5)*(r*1.02),D.y=U?(Math.random()-.5)*o:-o*.44+Math.random()*.14,D.vx=(Math.random()-.5)*.035,D.vy=.055+Math.random()*.09,D.maxLife=2.6+Math.random()*3,D.life=U?Math.random()*D.maxLife:0,D.size=4+Math.random()*6.5,D.phase=Math.random()*Math.PI*2,D.color=N}for(let D=0;D<M;D++){const U={x:0,y:0,vx:0,vy:0,life:0,maxLife:3,size:5,phase:0,color:_()[0]};O(U,!0),W.push(U)}const Y=Array.from({length:P},()=>({active:!1,x:0,y:-.18,vx:0,vy:0,life:0,maxLife:1,size:6,color:_()[1]}));let ue=0;function K(D,U=!1){const w=_(),N=x==="light";for(let T=0;T<D;T++){const y=Y[ue];ue=(ue+1)%P,y.active=!0,y.x=(Math.random()-.5)*.18,y.y=-.17+(Math.random()-.5)*.04;const $=Math.PI*.18+Math.random()*Math.PI*.64,se=(U?.18:.11)+Math.random()*.16;y.vx=Math.cos($)*se*(Math.random()>.5?1:-1)*.75,y.vy=Math.abs(Math.sin($))*se+.05,y.life=0,y.maxLife=.65+Math.random()*.75,y.size=(U?7.5:5.5)+Math.random()*5,y.color=U?N?Math.random()>.45?[0,.47,.6]:[.04,.48,.24]:Math.random()>.45?[0,.95,1]:[.6,1,.78]:w[Math.floor(Math.random()*w.length)]}}const le=Array.from({length:V},(D,U)=>({angle:U/V*Math.PI*2,speed:(U%2===0?1:-1)*(.45+U%4*.14),rx:.19+U%3*.032,ry:.095+U%3*.022,tilt:U%2===0?.28:-.24,size:4.5+U%4*1.4,phase:U*.7,color:x==="light"?U%3===0?[0,.47,.6]:[.05,.52,.26]:U%3===0?[0,.92,1]:[.28,1,.52]})),fe=new tt,Ee=new mt(C,3),te=new mt(j,3),I=new mt(z,1),J=new mt(k,1);fe.setAttribute("position",Ee),fe.setAttribute("aColor",te),fe.setAttribute("aSize",I),fe.setAttribute("aAlpha",J);const A=new Ot({vertexShader:ky,fragmentShader:zy,transparent:!0,depthWrite:!1,blending:x==="light"?wi:Hr}),Q=new ku(fe,A);Q.position.set(0,0,-.012),t.add(Q);let ce=0;function ne(D,U){const w=e?0:D;let N=0;for(let T=0;T<M;T++){const y=W[T];e||(y.life+=w,y.x+=(y.vx+Math.sin(U*1.8+y.phase)*.025)*w,y.y+=y.vy*(1+m*.55)*w,(y.life>=y.maxLife||y.y>o*.52)&&O(y,!1));const $=Math.max(0,Math.min(1,y.life/y.maxLife)),se=Math.sin($*Math.PI);C[N*3]=y.x,C[N*3+1]=y.y,C[N*3+2]=0,j[N*3]=y.color[0],j[N*3+1]=y.color[1],j[N*3+2]=y.color[2],z[N]=y.size*(.75+.35*se),k[N]=se*.75,N++}e||(ce+=w*(1+m*2),ce>=.22&&(ce=0,K(2,!1)));for(let T=0;T<P;T++){const y=Y[T];y.active&&!e&&(y.life+=w,y.x+=y.vx*w,y.y+=y.vy*w,y.vy-=.16*w,y.life>=y.maxLife&&(y.active=!1));const $=y.active?Math.max(0,Math.min(1,y.life/y.maxLife)):1,se=y.active?(1-$)*(1-$)*.95:0;C[N*3]=y.x,C[N*3+1]=y.y,C[N*3+2]=.002,j[N*3]=y.color[0],j[N*3+1]=y.color[1],j[N*3+2]=y.color[2],z[N]=y.size*(1-$*.45),k[N]=se,N++}for(let T=0;T<V;T++){const y=le[T];e||(y.angle+=y.speed*(1+m*.9)*w);const $=Math.cos(y.angle)*y.rx,se=Math.sin(y.angle)*y.ry,pe=Math.cos(y.tilt),ve=Math.sin(y.tilt),Fe=$*pe-se*ve,Se=$*ve+se*pe+.025,Ie=.45+.55*(.5+.5*Math.sin(U*3.5+y.phase));C[N*3]=Fe,C[N*3+1]=Se,C[N*3+2]=.001,j[N*3]=y.color[0],j[N*3+1]=y.color[1],j[N*3+2]=y.color[2],z[N]=y.size*(.85+m*.35),k[N]=Ie*.72,N++}Ee.needsUpdate=!0,te.needsUpdate=!0,I.needsUpdate=!0,J.needsUpdate=!0}R(0,0),ne(0,0);function xe(D){x=D;const U=D==="light";A.blending=U?wi:Hr,A.needsUpdate=!0;const w=_();for(let N=0;N<W.length;N++)W[N].color=w[N%w.length];for(let N=0;N<le.length;N++)le[N].color=U?N%3===0?[0,.47,.6]:[.05,.52,.26]:N%3===0?[0,.92,1]:[.28,1,.52];R(g,0),ne(0,g)}function Be(){m=Math.min(1,m+.45),e||K(5,!0)}function H(D,U){g=U;const w=Math.min(.05,Math.max(0,D));m=Math.max(0,m-w*1.15),ne(w,U),S+=w,!e&&S>=1/30&&(R(U,S),S=0)}return{group:t,tick:H,triggerKeystroke:Be,setTheme:xe}}const Dt=[{id:"synthwave",name:"01 // NEON MAINFRAME",bpm:112,genre:"Synthwave"},{id:"lofi",name:"02 // MIDNIGHT CODE",bpm:84,genre:"Lofi Chill"},{id:"arcade",name:"03 // 8-BIT OVERDRIVE",bpm:136,genre:"Chiptune"},{id:"space",name:"04 // ORBITAL DRIFT",bpm:92,genre:"Ambient Synth"}],hh="ps-volume",dh="ps-muted",fh="ps-bass",ph="ps-treble",Sa="ps-audio-change";let wt=70,vt=!1,Tn=3,En=1,nn=!1,Ft=0,Ta=0,mh=0,It=null,Zn=null,Jn=null,Zi=null,Qn=null,Pr=null,rr=null;try{const s=window.localStorage.getItem(hh);if(s!==null){const n=parseInt(s,10);Number.isNaN(n)||(wt=Math.max(0,Math.min(100,n)))}window.localStorage.getItem(dh)==="true"&&(vt=!0);const e=window.localStorage.getItem(fh);if(e!==null){const n=parseInt(e,10);Number.isNaN(n)||(Tn=Math.max(-12,Math.min(12,n)))}const t=window.localStorage.getItem(ph);if(t!==null){const n=parseInt(t,10);Number.isNaN(n)||(En=Math.max(-12,Math.min(12,n)))}}catch{}function tl(){if(typeof window>"u")return null;if(!It){const s=window.AudioContext||window.webkitAudioContext;if(!s)return null;It=new s,Zn=It.createBiquadFilter(),Zn.type="lowshelf",Zn.frequency.value=190,Zn.gain.value=Tn,Jn=It.createBiquadFilter(),Jn.type="highshelf",Jn.frequency.value=3e3,Jn.gain.value=En,Zi=It.createGain(),Zi.gain.value=vt?0:wt/100*.42,Qn=It.createAnalyser(),Qn.fftSize=128,Qn.smoothingTimeConstant=.72,Pr=new Uint8Array(new ArrayBuffer(Qn.frequencyBinCount)),Zn.connect(Jn),Jn.connect(Zi),Zi.connect(Qn),Qn.connect(It.destination);const e=It.sampleRate;rr=It.createBuffer(1,Math.floor(e*.5),e);const t=rr.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1}return It.state==="suspended"&&It.resume().catch(()=>{}),{ctx:It,input:Zn}}function Gy(){if(!It)return;const s=It.currentTime;if(Zn&&Zn.gain.setTargetAtTime(Tn,s,.025),Jn&&Jn.gain.setTargetAtTime(En,s,.025),Zi){const e=vt||wt<=0?0:wt/100*.42;Zi.gain.setTargetAtTime(e,s,.025)}}function gh(s=.85){Ta=Math.min(1,Math.max(Ta,s)),mh=performance.now()}function On(){Gy();try{window.localStorage.setItem(hh,String(wt)),window.localStorage.setItem(dh,String(vt)),window.localStorage.setItem(fh,String(Tn)),window.localStorage.setItem(ph,String(En))}catch{}window.dispatchEvent(new CustomEvent(Sa,{detail:{volume:wt,muted:vt,bass:Tn,treble:En,musicPlaying:nn,trackIndex:Ft,track:Dt[Ft]}}))}function tn(){const s=(performance.now()-mh)/1e3,e=Math.max(0,Ta-s*2.8);let t=0,n=0;if(!vt&&wt>0&&Qn&&Pr&&(It==null?void 0:It.state)==="running"){Qn.getByteFrequencyData(Pr);let r=0;for(let a=0;a<6;a++)r+=Pr[a];t=Math.min(1,r/(6*255)*1.65);let o=0;for(let a=12;a<36;a++)o+=Pr[a];n=Math.min(1,o/(24*255)*2.2)}const i=vt||wt===0?0:Math.max(e,t*.95,n*.75);return{volume:wt,muted:vt,bass:Tn,treble:En,musicPlaying:nn,trackIndex:Ft,track:Dt[Ft],activity:i,bassEnergy:vt||wt===0?0:Math.max(t,e*.6),trebleEnergy:vt||wt===0?0:Math.max(n,e*.5)}}function nl(s,e=!0){const t=Math.max(0,Math.min(100,Math.round(s)));return wt=t,t>0&&vt&&(vt=!1),On(),e&&!vt&&t>0&&!nn&&wh(t),wt}function ei(s,e=!0){return nl(wt+s,e)}function Ea(s,e=!0){return vt=s,On(),e&&!vt&&wt>0&&!nn&&wh(wt),vt}function Ks(s=!0){return Ea(!vt,s)}function eo(s){return Tn=Math.max(-12,Math.min(12,Math.round(s))),On(),!nn&&!vt&&wt>0&&yt(110,.09,"sine",.55),Tn}function to(s){return eo(Tn+s)}function no(s){return En=Math.max(-12,Math.min(12,Math.round(s))),On(),!nn&&!vt&&wt>0&&yt(2600,.055,"triangle",.35),En}function io(s){return no(En+s)}function vh(){Tn=0,En=0,On()}function yh(s){const e=t=>{const n=t.detail;n&&s(n)};return window.addEventListener(Sa,e),()=>window.removeEventListener(Sa,e)}let _i,jr=0;function Vy(s){return 440*Math.pow(2,(s-69)/12)}function dn(s,e,t,n,i,r,o,a=2800,l=0){const c=s.createOscillator(),u=s.createBiquadFilter(),h=s.createGain();c.type=r,c.frequency.setValueAtTime(Vy(t),n),l!==0&&c.detune.setValueAtTime(l,n),u.type="lowpass",u.frequency.setValueAtTime(a,n),u.frequency.exponentialRampToValueAtTime(Math.max(220,a*.45),n+i),h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(o,n+.012),h.gain.exponentialRampToValueAtTime(1e-4,n+i),c.connect(u),u.connect(h),h.connect(e),c.start(n),c.stop(n+i+.02)}function Fs(s,e,t,n=.48){const i=s.createOscillator(),r=s.createGain();i.type="sine",i.frequency.setValueAtTime(145,t),i.frequency.exponentialRampToValueAtTime(42,t+.14),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(n,t+.006),r.gain.exponentialRampToValueAtTime(1e-4,t+.22),i.connect(r),r.connect(e),i.start(t),i.stop(t+.24)}function sa(s,e,t,n=.16){if(!rr)return;const i=s.createBufferSource();i.buffer=rr;const r=s.createBiquadFilter();r.type="bandpass",r.frequency.value=1800,r.Q.value=.9;const o=s.createGain();o.gain.setValueAtTime(n,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.13),i.connect(r),r.connect(o),o.connect(e),i.start(t),i.stop(t+.15)}function Ns(s,e,t,n=.065){if(!rr)return;const i=s.createBufferSource();i.buffer=rr;const r=s.createBiquadFilter();r.type="highpass",r.frequency.value=6200;const o=s.createGain();o.gain.setValueAtTime(n,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.045),i.connect(r),r.connect(o),o.connect(e),i.start(t),i.stop(t+.055)}function Gc(){if(!nn)return;const s=tl();if(!s)return;const{ctx:e,input:t}=s,n=e.currentTime+.015,i=Dt[Ft],r=60/i.bpm/4,o=jr%64,a=Math.floor(o/16),l=o%16;if(i.id==="synthwave"){const c=[38,34,36,33],u=[[50,53,57],[46,50,53],[48,52,55],[45,48,52]],h=[62,65,69,74,69,65,62,69];if(l%2===0){const d=l%4===2?12:0;dn(e,t,c[a]+d,n,r*1.75,"sawtooth",.24,620)}if(l===0)for(const d of u[a])dn(e,t,d,n,r*14,"triangle",.075,1600,4);if(l%2===1){const d=h[(l+a*2)%h.length]+(a===1?-4:a===2?-2:0);dn(e,t,d,n,r*1.4,"square",.065,3600)}l%4===0&&Fs(e,t,n,.5),(l===4||l===12)&&sa(e,t,n,.16),l%2===0&&Ns(e,t,n,l%4===2?.08:.045)}else if(i.id==="lofi"){const c=[41,38,43,36],u=[[53,57,60,64],[50,53,57,64],[55,58,62,65],[48,52,55,62]],h=[72,0,69,0,67,65,0,69,0,64,0,67,65,0,62,0];if(l===0||l===10)for(const f of u[a])dn(e,t,f,n,r*8,"triangle",.07,1300,-5);(l===0||l===6||l===10)&&dn(e,t,c[a],n,r*3.5,"sine",.34,420);const d=h[(l+a*4)%h.length];d>0&&l%2===0&&dn(e,t,d,n,r*2.4,"sine",.09,2600),(l===0||l===7||l===10)&&Fs(e,t,n,.42),(l===4||l===12)&&sa(e,t,n,.11),l%2===0&&Ns(e,t,n,.045)}else if(i.id==="arcade"){const c=[48,44,46,43],u=[72,75,79,75,84,79,75,72,70,74,77,74,82,77,74,70];if(l%2===0){const d=l%4===2?12:0;dn(e,t,c[a]-12+d,n,r*1.4,"triangle",.3,1200)}const h=u[l]+(a===1?-4:a===2?-2:a===3?-5:0);(l%2===0||l===15)&&dn(e,t,h,n,r*1.3,"square",.095,4200),l%4===0&&Fs(e,t,n,.44),(l===4||l===12)&&sa(e,t,n,.14),Ns(e,t,n,l%2===0?.06:.03)}else{const c=[33,29,36,31],u=[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,67]],h=[76,0,0,72,0,79,0,0,74,0,0,71,0,76,0,0];if(l===0){dn(e,t,c[a],n,r*14,"sine",.34,380);for(const f of u[a])dn(e,t,f,n,r*15,"sawtooth",.045,950,6)}const d=h[l];d>0&&dn(e,t,d,n,r*4.5,"sine",.085,3800),(l===0||l===8)&&Fs(e,t,n,.32),l%4===2&&Ns(e,t,n,.035)}jr++,gh(.32)}function il(){if(_i!==void 0&&(window.clearInterval(_i),_i=void 0),!nn)return;const s=Dt[Ft],e=Math.round(60/s.bpm/4*1e3);Gc(),_i=window.setInterval(Gc,e)}function Zr(s){if(typeof s=="number")Ft=(s%Dt.length+Dt.length)%Dt.length;else if(typeof s=="string"){const e=Dt.findIndex(t=>t.id===s.toLowerCase());e!==-1&&(Ft=e)}return tl(),vt&&(vt=!1),wt===0&&(wt=60),nn=!0,jr=0,On(),il(),Dt[Ft]}function ro(){nn=!1,_i!==void 0&&(window.clearInterval(_i),_i=void 0),On()}function Aa(){return nn?(ro(),!1):(Zr(),!0)}function xh(){return Ft=(Ft+1)%Dt.length,jr=0,nn?(On(),il(),Dt[Ft]):Zr(Ft)}function _h(){return Ft=(Ft-1+Dt.length)%Dt.length,jr=0,nn?(On(),il(),Dt[Ft]):Zr(Ft)}function yt(s,e=.08,t="square",n=1,i){if(vt||wt<=0)return;const r=tl();if(!r)return;const{ctx:o,input:a}=r,l=o.currentTime,c=o.createOscillator(),u=o.createGain(),h=.45*n;c.type=t,c.frequency.setValueAtTime(s,l),i!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,i),l+e),u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(h,l+.008),u.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(u),u.connect(a),c.start(l),c.stop(l+e+.02),gh(Math.min(1,.45+n*.45))}function wh(s){const e=280+s/100*520;yt(e,.065,"triangle",.75)}function Vc(){yt(620+Math.random()*110,.022,"square",.14)}function Wc(){yt(520,.06,"square",.65,780),window.setTimeout(()=>yt(880,.08,"square",.55),55)}function ks(){yt(587,.07,"square",.65),window.setTimeout(()=>yt(880,.07,"square",.65),65),window.setTimeout(()=>yt(1174,.11,"triangle",.7),130)}function zs(){yt(340,.055,"square",.65,420)}function Tr(){yt(230,.04,"triangle",.45)}function Wy(s=0){const e=420+(5-Math.min(5,s))*75;yt(e,.075,"square",.7,e*1.18)}function qy(){yt(920,.08,"sawtooth",.45,240)}function Us(){yt(170,.14,"sawtooth",.75,48)}function Xy(){yt(392,.07,"square",.6),window.setTimeout(()=>yt(523,.07,"square",.6),75),window.setTimeout(()=>yt(659,.12,"square",.7),150)}function Er(){yt(392,.12,"sawtooth",.7,330),window.setTimeout(()=>yt(311,.12,"sawtooth",.7,261),130),window.setTimeout(()=>yt(233,.24,"sawtooth",.75,130),260)}function $y(s){s?yt(160,.18,"sine",.55,520):yt(460,.18,"sine",.55,95)}const gi=768,Ar=576,it=24,Ke=54,ft=720,Mt=472;function Ir(s){try{const e=window.localStorage.getItem(`ps-hi-${s}`),t=e?parseInt(e,10):0;return Number.isNaN(t)?0:t}catch{return 0}}function fn(s,e){const t=Math.max(e,Ir(s));try{window.localStorage.setItem(`ps-hi-${s}`,String(t))}catch{}return t}function Yy(s,e){const t=document.createElement("canvas");t.width=gi,t.height=Ar;const n=t.getContext("2d"),i=new Ha(t);i.minFilter=bt,i.magFilter=bt;const r=new Me(new Yt(1.596,1.2),new _t({map:i}));r.position.set(.698,-.5,-.05),r.visible=!1,s.add(r);let o=on(),a=null,l=!1,c=!1,u="",h=0,d=0,f=3,p=1,v=[];const x=new Set;function g(q,re,we,ge=10,oe=150){for(let he=0;he<ge;he++){const De=Math.random()*Math.PI*2,ze=oe*(.35+Math.random()*.85);v.push({x:q,y:re,vx:Math.cos(De)*ze,vy:Math.sin(De)*ze,life:0,maxLife:.25+Math.random()*.35,size:2.5+Math.random()*3.5,color:we})}}function m(q){for(let re=v.length-1;re>=0;re--){const we=v[re];we.life+=q,we.x+=we.vx*q,we.y+=we.vy*q,we.vx*=.96,we.vy*=.96,we.life>=we.maxLife&&v.splice(re,1)}}function S(){for(const q of v){const re=Math.max(0,1-q.life/q.maxLife);n.globalAlpha=re,n.fillStyle=q.color,n.fillRect(q.x-q.size*.5,q.y-q.size*.5,q.size,q.size)}n.globalAlpha=1}function _(){const q=o==="light";return{isLight:q,bg:q?"#f6faf7":"#020805",arenaBg:q?"#edf5f0":"#04100a",grid:q?"rgba(11, 122, 62, 0.09)":"rgba(51, 255, 102, 0.08)",primary:q?"#0b7a3e":"#33ff66",bright:q?"#075329":"#96f2b4",cyan:q?"#007799":"#00e5ff",amber:q?"#d97706":"#ffb000",danger:q?"#dc2626":"#ff4d4f",muted:q?"#4b6557":"#5da87a",overlay:q?"rgba(246, 250, 247, 0.86)":"rgba(2, 10, 6, 0.82)"}}const b=24,R=Math.floor(ft/b),M=Math.floor(Mt/b),P=it+Math.floor((ft-R*b)/2),V=Ke+Math.floor((Mt-M*b)/2);let F=[],C={x:1,y:0},j=[],z={x:20,y:9},k=null,W=0;function O(){for(let q=0;q<200;q++){const re=Math.floor(Math.random()*R),we=Math.floor(Math.random()*M);if(!(F.some(oe=>oe.x===re&&oe.y===we)||z.x===re&&z.y===we||k&&k.x===re&&k.y===we))return{x:re,y:we}}return{x:0,y:0}}function Y(){h=0,p=1,f=1,l=!1,c=!1,u="",d=Ir("snake"),v=[];const q=Math.floor(M/2);F=[{x:10,y:q},{x:9,y:q},{x:8,y:q},{x:7,y:q}],C={x:1,y:0},j=[],k=null,z=O(),W=0}function ue(q,re){const we=j.length>0?j[j.length-1]:C;we.x===-q&&we.y===-re||we.x===q&&we.y===re||j.length<2&&j.push({x:q,y:re})}function K(q){k&&(k.ttl-=q,k.ttl<=0&&(k=null));const re=Math.max(.062,.132-Math.floor(h/40)*.008);if(W+=q,W<re)return;W-=re,j.length>0&&(C=j.shift());const we=F[0],ge={x:we.x+C.x,y:we.y+C.y};if(ge.x<0||ge.x>=R||ge.y<0||ge.y>=M||F.some(he=>he.x===ge.x&&he.y===ge.y)){c=!0,u="COLLISION DETECTED",d=fn("snake",h),g(P+we.x*b+b/2,V+we.y*b+b/2,_().danger,22,220),Er();return}F.unshift(ge);let oe=!1;if(ge.x===z.x&&ge.y===z.y){if(oe=!0,h+=10,p=1+Math.floor(h/60),d=fn("snake",h),g(P+ge.x*b+b/2,V+ge.y*b+b/2,_().primary,14,170),Wc(),z=O(),!k&&h%40===0){const he=O();k={x:he.x,y:he.y,ttl:8}}}else k&&ge.x===k.x&&ge.y===k.y&&(oe=!0,h+=30,p=1+Math.floor(h/60),d=fn("snake",h),g(P+ge.x*b+b/2,V+ge.y*b+b/2,_().cyan,20,210),ks(),k=null);oe||F.pop()}function le(q){const re=_();n.strokeStyle=re.grid,n.lineWidth=1;for(let he=0;he<=R;he++){const De=P+he*b;n.beginPath(),n.moveTo(De,V),n.lineTo(De,V+M*b),n.stroke()}for(let he=0;he<=M;he++){const De=V+he*b;n.beginPath(),n.moveTo(P,De),n.lineTo(P+R*b,De),n.stroke()}const we=.78+.22*Math.sin(q*7),ge=P+z.x*b+b/2,oe=V+z.y*b+b/2;if(n.fillStyle=re.amber,n.beginPath(),n.arc(ge,oe,b*.36*we,0,Math.PI*2),n.fill(),k){const he=P+k.x*b+b/2,De=V+k.y*b+b/2;n.strokeStyle=re.cyan,n.fillStyle=re.cyan,n.lineWidth=2;const ze=b*.36*(.85+.15*Math.sin(q*12));n.beginPath(),n.moveTo(he,De-ze),n.lineTo(he+ze,De),n.lineTo(he,De+ze),n.lineTo(he-ze,De),n.closePath(),n.fill()}for(let he=F.length-1;he>=0;he--){const De=F[he],ze=P+De.x*b+2,Ne=V+De.y*b+2,lt=b-4,ui=1-he/Math.max(12,F.length)*.45;if(n.globalAlpha=ui,n.fillStyle=he===0?re.bright:re.primary,n.fillRect(ze,Ne,lt,lt),n.globalAlpha=1,he===0){n.fillStyle=re.bg;const E=ze+(C.x>=0?lt-6:3),X=Ne+(C.y>=0?4:lt-7),ee=ze+(C.x!==0?C.x>0?lt-6:3:lt-6),Z=Ne+(C.y!==0?C.y>0?lt-7:4:lt-7);n.fillRect(E,X,3,3),n.fillRect(ee,Z,3,3)}}}let fe=[],Ee=it+ft/2;const te=116,I=14,J=Ke+Mt-30;let A={x:0,y:0,vx:0,vy:0,r:8,stuck:!0};function Q(q){fe=[];const re=5,we=10,ge=6,oe=18,he=Math.floor((ft-oe*2-ge*(we-1))/we),De=22;for(let ze=0;ze<re;ze++)for(let Ne=0;Ne<we;Ne++){const lt=ze===0||ze===1&&q>=2?2:1;fe.push({x:it+oe+Ne*(he+ge),y:Ke+34+ze*(De+ge),w:he,h:De,hp:lt,maxHp:lt,row:ze})}}function ce(){A.stuck=!0,A.x=Ee,A.y=J-A.r-2;const q=340+(p-1)*45,re=-Math.PI/2+(Math.random()-.5)*.65;A.vx=Math.cos(re)*q,A.vy=Math.sin(re)*q}function ne(){h=0,p=1,f=3,l=!1,c=!1,u="",d=Ir("bricks"),v=[],Ee=it+ft/2,Q(p),ce()}function xe(q){if((x.has("ArrowLeft")||x.has("KeyA"))&&(Ee-=540*q),(x.has("ArrowRight")||x.has("KeyD"))&&(Ee+=540*q),Ee=Math.max(it+te/2+4,Math.min(it+ft-te/2-4,Ee)),A.stuck){A.x=Ee,A.y=J-A.r-2,(x.has("Space")||x.has("ArrowUp")||x.has("KeyW"))&&(A.stuck=!1,zs());return}if(A.x+=A.vx*q,A.y+=A.vy*q,A.x-A.r<it?(A.x=it+A.r,A.vx=Math.abs(A.vx),Tr()):A.x+A.r>it+ft&&(A.x=it+ft-A.r,A.vx=-Math.abs(A.vx),Tr()),A.y-A.r<Ke&&(A.y=Ke+A.r,A.vy=Math.abs(A.vy),Tr()),A.vy>0&&A.y+A.r>=J&&A.y-A.r<=J+I&&A.x>=Ee-te/2-A.r&&A.x<=Ee+te/2+A.r){const we=Math.max(-1,Math.min(1,(A.x-Ee)/(te/2))),ge=Math.min(620,Math.hypot(A.vx,A.vy)*1.015),oe=we*(Math.PI*.36);A.vx=Math.sin(oe)*ge,A.vy=-Math.cos(oe)*ge,A.y=J-A.r-1,g(A.x,J,_().primary,8,120),zs()}for(let we=fe.length-1;we>=0;we--){const ge=fe[we];if(A.x+A.r>ge.x&&A.x-A.r<ge.x+ge.w&&A.y+A.r>ge.y&&A.y-A.r<ge.y+ge.h){const oe=A.x+A.r-ge.x,he=ge.x+ge.w-(A.x-A.r),De=A.y+A.r-ge.y,ze=ge.y+ge.h-(A.y-A.r),Ne=Math.min(oe,he,De,ze);Ne===oe||Ne===he?A.vx=-A.vx:A.vy=-A.vy,ge.hp-=1;const lt=_(),ui=ge.row===0?lt.amber:ge.row===1?lt.cyan:lt.primary;g(ge.x+ge.w/2,ge.y+ge.h/2,ui,ge.hp<=0?12:6,170),Wy(ge.row),ge.hp<=0&&(fe.splice(we,1),h+=(5-ge.row)*10,d=fn("bricks",h));break}}if(fe.length===0){p+=1,h+=100,d=fn("bricks",h),Q(p),ce(),ks();return}A.y-A.r>Ke+Mt&&(f-=1,f<=0?(c=!0,u="ALL LIVES LOST",d=fn("bricks",h),Er()):(Us(),ce()))}function Be(){const q=_();for(const re of fe){const we=re.row===0?q.amber:re.row===1?q.cyan:re.row===2?q.primary:q.bright;n.fillStyle=we,n.globalAlpha=re.hp<re.maxHp?.55:.92,n.fillRect(re.x,re.y,re.w,re.h),n.globalAlpha=1,re.hp>=2&&(n.strokeStyle=q.bg,n.lineWidth=2,n.strokeRect(re.x+3,re.y+3,re.w-6,re.h-6))}n.fillStyle=q.primary,n.fillRect(Ee-te/2,J,te,I),n.fillStyle=q.cyan,n.fillRect(Ee-18,J+3,36,I-6),n.fillStyle=q.bright,n.beginPath(),n.arc(A.x,A.y,A.r,0,Math.PI*2),n.fill(),A.stuck&&!c&&(n.fillStyle=q.cyan,n.font='600 14px "Share Tech Mono", monospace',n.textAlign="center",n.fillText("PRESS SPACE TO LAUNCH BALL",it+ft/2,J-34),n.textAlign="left")}const H=14,D=84;let U=Ke+Mt/2,w=Ke+Mt/2,N=0,T=0,y={x:0,y:0,vx:0,vy:0,r:8},$=0;function se(q){y.x=it+ft/2,y.y=Ke+Mt/2;const re=(Math.random()-.5)*.7,we=360;y.vx=(q?1:-1)*Math.cos(re)*we,y.vy=Math.sin(re)*we,$=.55}function pe(){h=0,p=1,f=7,N=0,T=0,l=!1,c=!1,u="",d=Ir("pong"),v=[],U=Ke+Mt/2,w=Ke+Mt/2,se(!0)}function ve(q){(x.has("ArrowUp")||x.has("KeyW"))&&(U-=440*q),(x.has("ArrowDown")||x.has("KeyS"))&&(U+=440*q),U=Math.max(Ke+D/2+6,Math.min(Ke+Mt-D/2-6,U));const we=y.vx>0?y.y:Ke+Mt/2,ge=290+N*22,oe=we-w;if(Math.abs(oe)>6&&(w+=Math.sign(oe)*Math.min(Math.abs(oe),ge*q)),w=Math.max(Ke+D/2+6,Math.min(Ke+Mt-D/2-6,w)),$>0){$-=q;return}y.x+=y.vx*q,y.y+=y.vy*q,y.y-y.r<Ke?(y.y=Ke+y.r,y.vy=Math.abs(y.vy),Tr()):y.y+y.r>Ke+Mt&&(y.y=Ke+Mt-y.r,y.vy=-Math.abs(y.vy),Tr());const he=it+26,De=it+ft-26-H;if(y.vx<0&&y.x-y.r<=he+H&&y.x+y.r>=he&&Math.abs(y.y-U)<=D/2+y.r){const ze=(y.y-U)/(D/2),Ne=Math.min(640,Math.hypot(y.vx,y.vy)*1.05),lt=ze*(Math.PI*.34);y.vx=Math.cos(lt)*Ne,y.vy=Math.sin(lt)*Ne,y.x=he+H+y.r,g(y.x,y.y,_().primary,10,150),zs()}if(y.vx>0&&y.x+y.r>=De&&y.x-y.r<=De+H&&Math.abs(y.y-w)<=D/2+y.r){const ze=(y.y-w)/(D/2),Ne=Math.min(640,Math.hypot(y.vx,y.vy)*1.05),lt=ze*(Math.PI*.34);y.vx=-Math.cos(lt)*Ne,y.vy=Math.sin(lt)*Ne,y.x=De-y.r,g(y.x,y.y,_().cyan,10,150),zs()}y.x<it?(T+=1,Us(),T>=7?(c=!0,u="MAINFRAME AI WINS",Er()):se(!1)):y.x>it+ft&&(N+=1,h=N*100,d=fn("pong",h),Wc(),N>=7?(c=!0,u="YOU BEAT THE MAINFRAME!",ks()):se(!0))}function Fe(){const q=_(),re=it+ft/2;n.strokeStyle=q.grid,n.lineWidth=3,n.setLineDash([12,12]),n.beginPath(),n.moveTo(re,Ke+8),n.lineTo(re,Ke+Mt-8),n.stroke(),n.setLineDash([]),n.font='700 44px "Orbitron", "Share Tech Mono", monospace',n.textAlign="center",n.fillStyle=q.primary,n.fillText(String(N),re-80,Ke+62),n.fillStyle=q.cyan,n.fillText(String(T),re+80,Ke+62),n.font='600 12px "Share Tech Mono", monospace',n.fillStyle=q.muted,n.fillText("YOU",re-80,Ke+82),n.fillText("CPU",re+80,Ke+82),n.textAlign="left",n.fillStyle=q.primary,n.fillRect(it+26,U-D/2,H,D),n.fillStyle=q.cyan,n.fillRect(it+ft-26-H,w-D/2,H,D),n.fillStyle=q.bright,n.beginPath(),n.arc(y.x,y.y,y.r,0,Math.PI*2),n.fill()}let Se=it+ft/2;const Ie=Ke+Mt-32;let Pe=0,B=[],_e=1,ie=.8,Ae=[],be=[];function Ge(q){B=[];const re=4,we=9,ge=58,oe=40,he=it+(ft-(we-1)*ge)/2,De=Ke+48;for(let ze=0;ze<re;ze++)for(let Ne=0;Ne<we;Ne++)B.push({x:he+Ne*ge,y:De+ze*oe+Math.min(28,(q-1)*8),row:ze,alive:!0});_e=1,Ae=[]}function G(){be=[];const q=4,re=68,we=(ft-q*re)/(q+1);for(let ge=0;ge<q;ge++)be.push({x:it+we+ge*(re+we),y:Ie-56,w:re,h:18,hp:6})}function Te(){h=0,p=1,f=3,l=!1,c=!1,u="",d=Ir("invaders"),v=[],Se=it+ft/2,Pe=0,ie=.9,G(),Ge(p)}function Je(q){(x.has("ArrowLeft")||x.has("KeyA"))&&(Se-=380*q),(x.has("ArrowRight")||x.has("KeyD"))&&(Se+=380*q),Se=Math.max(it+26,Math.min(it+ft-26,Se)),Pe=Math.max(0,Pe-q),(x.has("Space")||x.has("ArrowUp")||x.has("KeyW"))&&Pe<=0&&(Ae.push({x:Se,y:Ie-14,vy:-520,fromPlayer:!0}),Pe=.28,qy());const we=B.filter(he=>he.alive);if(we.length===0){p+=1,h+=150,d=fn("invaders",h),Ge(p),ks();return}const ge=(42+(p-1)*14)*(1+(36-we.length)*.045);let oe=!1;for(const he of we)he.x+=_e*ge*q,(he.x<it+28||he.x>it+ft-28)&&(oe=!0);if(oe){_e=-_e;for(const he of we)if(he.y+=18,he.y>=Ie-22){c=!0,u="MAINFRAME BREACHED",d=fn("invaders",h),Er();return}}if(ie-=q,ie<=0&&we.length>0){const he=we[Math.floor(Math.random()*we.length)];Ae.push({x:he.x,y:he.y+14,vy:230+p*22,fromPlayer:!1}),ie=Math.max(.32,.95-p*.08)}for(let he=Ae.length-1;he>=0;he--){const De=Ae[he];if(De.y+=De.vy*q,De.y<Ke||De.y>Ke+Mt){Ae.splice(he,1);continue}let ze=!1;for(const Ne of be)if(Ne.hp>0&&De.x>=Ne.x&&De.x<=Ne.x+Ne.w&&De.y>=Ne.y&&De.y<=Ne.y+Ne.h){Ne.hp-=1,g(De.x,De.y,_().primary,6,100),Ae.splice(he,1),ze=!0;break}if(!ze)if(De.fromPlayer){for(const Ne of we)if(Math.abs(De.x-Ne.x)<18&&Math.abs(De.y-Ne.y)<14){Ne.alive=!1,Ae.splice(he,1),h+=(4-Ne.row)*15,d=fn("invaders",h),g(Ne.x,Ne.y,Ne.row===0?_().amber:_().cyan,14,180),Us();break}}else Math.abs(De.x-Se)<20&&Math.abs(De.y-Ie)<14&&(Ae.splice(he,1),f-=1,g(Se,Ie,_().danger,18,210),f<=0?(c=!0,u="DEFENSE CANNON DESTROYED",d=fn("invaders",h),Er()):Us())}}function We(q){const re=_(),we=Math.floor(q*3.5)%2;for(const ge of be)ge.hp<=0||(n.globalAlpha=.35+ge.hp/6*.65,n.fillStyle=re.primary,n.fillRect(ge.x,ge.y,ge.w,ge.h),n.globalAlpha=1);for(const ge of B){if(!ge.alive)continue;n.fillStyle=ge.row===0?re.amber:ge.row===1?re.cyan:re.primary;const oe=Math.round(ge.x),he=Math.round(ge.y);n.fillRect(oe-12,he-6,24,10),n.fillRect(oe-8,he-10,16,4),n.fillStyle=re.bg,n.fillRect(oe-6,he-4,4,4),n.fillRect(oe+2,he-4,4,4),n.fillStyle=ge.row===0?re.amber:ge.row===1?re.cyan:re.primary,we===0?(n.fillRect(oe-14,he+4,5,5),n.fillRect(oe+9,he+4,5,5)):(n.fillRect(oe-9,he+4,5,5),n.fillRect(oe+4,he+4,5,5))}n.fillStyle=re.bright,n.fillRect(Se-18,Ie,36,10),n.fillRect(Se-10,Ie-6,20,6),n.fillStyle=re.cyan,n.fillRect(Se-3,Ie-12,6,8);for(const ge of Ae)n.fillStyle=ge.fromPlayer?re.cyan:re.danger,n.fillRect(ge.x-2,ge.y-7,4,14)}function at(q){if(!a)return;const re=_(),we=tn();n.fillStyle=re.bg,n.fillRect(0,0,gi,Ar),n.fillStyle=re.arenaBg,n.fillRect(it,Ke,ft,Mt),n.strokeStyle=re.primary,n.lineWidth=2,n.strokeRect(it,Ke,ft,Mt),n.font='700 16px "Share Tech Mono", monospace',n.fillStyle=re.primary,n.fillText(`PS-ARCADE // ${a.toUpperCase()}`,it,34),n.textAlign="center",n.fillStyle=re.bright,n.fillText(`SCORE ${String(h).padStart(4,"0")}   HI ${String(d).padStart(4,"0")}`,gi/2,34),n.textAlign="right";const ge=a==="pong"?"FIRST TO 7":a==="snake"?`SPD ${p}`:`LVL ${p}  ♥${f}`,oe=we.muted||we.volume===0?"SPK:MUTE":`SPK:${we.volume}%`;n.fillStyle=re.cyan,n.fillText(`${ge}  [${oe}]`,it+ft,34),n.textAlign="left",a==="snake"?le(q):a==="bricks"?Be():a==="pong"?Fe():a==="invaders"&&We(q),S(),n.font='600 13px "Share Tech Mono", monospace',n.fillStyle=re.muted,n.textAlign="center";const he=a==="snake"?"ARROWS / WASD: MOVE  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT":a==="bricks"?"←/→ or A/D: PADDLE  ·  SPACE: LAUNCH  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT":a==="pong"?"↑/↓ or W/S: PADDLE  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT":"←/→ or A/D: MOVE  ·  SPACE: FIRE  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT";n.fillText(he,gi/2,556),n.textAlign="left",(l||c)&&(n.fillStyle=re.overlay,n.fillRect(it+2,Ke+2,ft-4,Mt-4),n.textAlign="center",n.font='800 32px "Orbitron", "Share Tech Mono", monospace',n.fillStyle=c?re.amber:re.cyan,n.fillText(c?u||"GAME OVER":"PAUSED",gi/2,Ar/2-22),n.font='600 18px "Share Tech Mono", monospace',n.fillStyle=re.primary,n.fillText(`FINAL SCORE: ${h}   ·   BEST: ${d}`,gi/2,Ar/2+16),n.font='600 15px "Share Tech Mono", monospace',n.fillStyle=re.bright,n.fillText(c?"PRESS [SPACE] OR [R] TO PLAY AGAIN   ·   [ESC] TO RETURN":"PRESS [P] OR [SPACE] TO RESUME   ·   [ESC] TO EXIT",gi/2,Ar/2+56),n.textAlign="left"),i.needsUpdate=!0}function Qe(q){a=q,x.clear(),q==="snake"?Y():q==="bricks"?ne():q==="pong"?pe():q==="invaders"&&Te(),e.visible=!1,r.visible=!0,document.documentElement.dataset.gameActive="true";const re=document.getElementById("textarea");(re instanceof HTMLInputElement||re instanceof HTMLTextAreaElement)&&re.blur(),Xy(),at(0)}function vn(){a&&(a=null,l=!1,c=!1,x.clear(),r.visible=!1,e.visible=!0,document.documentElement.dataset.gameActive="false")}window.addEventListener("keydown",q=>{if(a){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(q.code)&&q.preventDefault(),q.key==="Escape"||q.key==="q"||q.key==="Q"){q.preventDefault(),vn();return}if(q.key==="r"||q.key==="R"){q.preventDefault(),Qe(a);return}if(q.key==="p"||q.key==="P"){c||(l=!l);return}if(c&&q.code==="Space"){Qe(a);return}if(l&&q.code==="Space"){l=!1;return}x.add(q.code),a==="snake"&&!l&&!c&&(q.code==="ArrowUp"||q.code==="KeyW"?ue(0,-1):q.code==="ArrowDown"||q.code==="KeyS"?ue(0,1):q.code==="ArrowLeft"||q.code==="KeyA"?ue(-1,0):(q.code==="ArrowRight"||q.code==="KeyD")&&ue(1,0))}}),window.addEventListener("keyup",q=>{x.delete(q.code)}),window.addEventListener("crt-game-command",q=>{const re=q.detail;re&&(re.action==="start"?Qe(re.game):re.action==="stop"&&vn())});function Cn(q){o=q,a&&at(0)}function rn(q,re){if(!a)return;const we=Math.min(.04,Math.max(0,q));!l&&!c&&(a==="snake"?K(we):a==="bricks"?xe(we):a==="pong"?ve(we):a==="invaders"&&Je(we)),m(we),at(re)}return{start:Qe,stop:vn,isActive:()=>a!==null,setTheme:Cn,tick:rn}}const Mh=`

##  Hi there, I'm

#  *Pushpender*

##  • Full Stack Engineer
##  • Fintech & APIs





### Welcome to PS-Linux 1.0 LTS
### →→ Scroll or type "help" to get started
`,jy=`



# About Me

I'm Pushpender Singh Shekhavat, a Senior Backend-Focused Full Stack Engineer based in Bangalore, India with 7+ years of experience building high-scale fintech systems.

I specialize in designing scalable APIs, optimizing databases, and improving system performance—regularly handling 100k+ daily API traffic, 4Cr+ user bases, and reducing infrastructure costs by 30–40%.

Currently serving as Associate Technical Manager at Buddy Loan, leading architecture revamps, cloud migrations (AWS → GCP), and mentoring engineers.

Type "ls" to explore folders:
• cd ~/experience → work history
• cd ~/skills → technical stack
• cd ~/education → degrees
• cd ~/contact → get in touch
`,Zy=`



# Contact

## *Email*
pshekhavat95@gmail.com

## *Phone*
+91-9632752617

## *LinkedIn*
linkedin.com/in/pushpendershekhavat

## *GitHub*
github.com/pushpendraSS

## *Location*
Bangalore, India
`,Jy=`



# Education

## *MCA (2015 – 2018)*
### Acharya Institute of Technology
Master of Computer Applications – Bangalore, India

## *BCA (2011 – 2014)*
### Rajasthan University
Bachelor of Computer Applications – Jaipur, India
`,Qy=`



## *Associate Technical Manager*
### Buddy Loan – Bangalore, India
### Feb 2025 – Present

### • PHP (Slim), Node.js, MySQL, Redis,
### • AWS → GCP, Architecture, Mentorship

• Leading architecture revamp for systems handling 100k+ daily API requests and a 4Cr+ user base.

• Improved API latency by ~40–50% through caching, DB optimisation, and code refactoring.

• Reduced infrastructure cost by ~30–40% via schema optimisation, log cleanup, data partitioning, and purging.

• Migrated legacy Core PHP system to Slim framework, improving maintainability and performance.

• Executed AWS → GCP infrastructure migration aligning with business strategy.

• Worked on bureau report systems including offline report generation.

• Contributed as both individual contributor and mentor for a team of 2–3 engineers.
`,Ky=`



## *Sr. Software Developer*
### BankSathi – Bangalore, India
### Nov 2022 – Jan 2025

### • Node.js, ExpressJs, React.js, Next.js,
### • Redis, MySQL, Fintech APIs

• Built fintech APIs handling 100k+ daily requests and supporting 20–30L users.

• Integrated multiple banking systems (Axis, SBI, Kotak, SCB) for lending and payments.

• Designed secure APIs for credit checks, OTP auth, and payouts.

• Improved performance using Redis caching and query optimization.

• Increased user engagement by 40% via event-driven notification systems.

• Contributed to React/Next.js frontend improving conversion flows.
`,ex=`



## *Software Engineer*
### BYJU'S – Bangalore, India
### Dec 2021 – Nov 2022

### • Laravel, React.js, PHP, JavaScript,
### • Scalable APIs, Location Services

• Developed scalable backend APIs for high-traffic systems.

• Migrated legacy systems to Laravel + React improving scalability.

• Built production modules including location-based services.

• Built and deployed an info and registration module with centre locator for Byju's (Byju's BTC).
`,tx=`



## *Software Developer*
### Siliconindia – Bangalore, India
### June 2019 – Nov 2021

### • PHP, CodeIgniter, WordPress, MySQL,
### • JavaScript, CMS, Monitoring Tools

• Delivered 10+ end-to-end projects and 36+ deployments.

• Improved performance by ~90% via frontend and backend optimization.

• Built CMS systems and monitoring tools.
`,nx=`



# Skills

## *Programming Languages*
Node.js, JavaScript, TypeScript, PHP, Java, HTML5, CSS3

## *Backend*
ExpressJs, Laravel, CodeIgniter, WordPress, Spring Boot, Slim

## *Frontend*
React.js, Next.js, jQuery, Tailwind

## *Databases*
MySQL, ClickHouse, Redis, MongoDB, PostgreSQL

## *Architecture*
Scalable APIs, Microservices, Caching, Async Processing

## *Tools & Cloud*
AWS, GCP, Docker, Jenkins, Git, Netlify, Cloudflare
`,zr={name:"/",children:[{name:"bin",children:[]},{name:"dev",children:[]},{name:"lib64",children:[]},{name:"media",children:[]}]};function bh(s){for(const e in s){const t=e.split("/").slice(2);let n=zr;t.forEach((i,r,o)=>{if(r===o.length-1)n.children.push({name:i,data:s[e]});else{let l=n.children.find(c=>c.name===i);l||(l={name:i,children:[]},n.children.push(l)),n=l}})}}bh(Object.assign({"../file-system/home/user/about/about.md":jy,"../file-system/home/user/contact/contact.md":Zy,"../file-system/home/user/education/education.md":Jy,"../file-system/home/user/experience/01-buddy-loan.md":Qy,"../file-system/home/user/experience/02-banksathi.md":Ky,"../file-system/home/user/experience/03-byjus.md":ex,"../file-system/home/user/experience/04-siliconindia.md":tx,"../file-system/home/user/skills/skills.md":nx,"../file-system/home/user/title/title.md":Mh}));bh(Object.assign({}));console.log(zr);function pr(){function s(o){const a=o.split("/");return a.length>0&&a.at(-1)===""&&a.pop(),a}function e(o,a){for(const l of a)switch(l){case"":o=[zr];break;case"..":o.length>1&&o.pop();break;case"~":o=n();break;case".":break;default:const c=o.at(-1);if(!c||!("children"in c))return;const u=c.children.find(h=>h.name===l);if(!u)return;o.push(u);break}return o}function t(o){return o[o.length-1].children}function n(){const o=zr.children.find(l=>l.name==="home"),a=o.children.find(l=>l.name==="user");return[zr,o,a]}function i(o,a){return e([...o],s(a))}function r(o,a,l){const c=s(a),u=c.pop();if(u===void 0)return"bad_args";const h=e([...o],c),d=h==null?void 0:h.at(-1);return!d||!("children"in d)?"bad_path":d.children.find(f=>f.name===u)?"file_exists":(d.children.push(l==="folder"?{name:u,children:[]}:{name:u,data:""}),"ok")}return{getChildren:t,goHome:n,goto:i,make:r}}function ix(s,e){const t=pr(),n={name:"cd",short:"change directory",long:""};return{docs:n,app:(r,o)=>{var l;if(o.find(c=>c==="-h"||c==="-help")){s(`
${n.name} – ${n.short}`);return}if(r.length===0||r[0]===""){e.p=t.goHome();return}const a=t.goto(e.p,r[0]);if(console.log(a),!a){s(`
No such file or directory`);return}if(!("children"in a.at(-1))){s(`
${(l=a.at(-1))==null?void 0:l.name}:not a directory`);return}e.p=a}}}function rx(s,e){const t={name:"echo",short:"display a line of text",long:""};return{docs:t,app:(i,r)=>{if(r.find(a=>a==="-h"||a==="-help")){s(`
${t.name} – ${t.short}`);return}const o=i.join(" ");s(`
${o}`)}}}function sx(s,e){const t={name:"hello",short:"friendly greeting program",long:""};return{docs:t,app:(i,r)=>{if(r.find(o=>o==="-h"||o==="-help")){s(`
${t.name} – ${t.short}`);return}s(`
Hello, world!`)}}}function ox(s,e){const t=pr(),n={name:"ls",short:"list directory contents",long:""};return{docs:n,app:(r,o)=>{if(o.find(c=>c==="-h"||c==="-help")){s(`
${n.name} – ${n.short}`);return}let a=`
`;const l=t.getChildren(e.p);for(const c of l)a+=`${c.name}
`;s(a)}}}function ax(s,e){const t=pr(),n={name:"mkdir",short:"make directory",long:""};return{docs:n,app:(r,o)=>{if(o.find(l=>l==="-h"||l==="-help")){s(`
${n.name} – ${n.short}`);return}if(r.length===0){s(`
Missing directory name`);return}const a=t.make(e.p,r[0],"folder");a==="bad_args"?s(`
Missing directory name`):a==="bad_path"?s(`
No such file or directory`):a==="file_exists"&&s(`
File or directory already exists`)}}}function lx(s,e){const t={name:"pwd",short:"print name of current directory",long:""};return{docs:t,app:(i,r)=>{if(r.find(a=>a==="-h"||a==="-help")){s(`
${t.name} – ${t.short}`);return}let o="";for(let a=0;a<e.p.length;a++)o+=e.p[a].name,a!==0&&a<e.p.length-1&&(o+="/");s(`
${o}`)}}}function cx(s,e){const t=pr(),n={name:"show",short:"render markdown (.md) files",long:""};return{docs:n,app:(r,o)=>{var l;if(o.find(c=>c==="-h"||c==="-help")){s(`
${n.name} – ${n.short}`);return}if(o.find(c=>c==="-a"||c==="-all")){let c="";const u=t.goHome().at(-1);if(!u||!("children"in u))return;const h=["about","experience","skills","education","contact"],d=[...u.children].sort((p,v)=>{const x=h.indexOf(p.name),g=h.indexOf(v.name);return(x===-1?99:x)-(g===-1?99:g)}),f=p=>{p&&p.forEach(v=>{if(v.name!=="title"){if(v.name==="experience"&&(c+=`



# Experience`),v.name.match(".md")){c+=v.data;return}f(v.children)}})};f(d),s(c,!0);return}if(r.length===0){s(`
Missing filename`);return}const a=(l=t.goto(e.p,r[0]))==null?void 0:l.at(-1);if(!a){s(`
No such file or directory`);return}if(!("data"in a)){s(`
${a.name}:not a file`);return}s(a.data,!0)}}}function ux(s,e){const t=pr(),n={name:"touch",short:"create file",long:""};return{docs:n,app:(r,o)=>{if(o.find(l=>l==="-h"||l==="-help")){s(`
${n.name} – ${n.short}`);return}if(r.length===0){s(`
Missing file name`);return}const a=t.make(e.p,r[0],"file");a==="bad_args"?s(`
Missing file name`):a==="bad_path"&&s(`
No such file or directory`)}}}const so=[{key:"lofi",label:"LOFI",videoId:"jfKfPfyJRdk",title:"Lofi Beats to Code / Study"},{key:"synth",label:"SYNTH",videoId:"4xDzrJKXOOY",title:"Synthwave Radio — Chill Beats"},{key:"chill",label:"CHILL",videoId:"5yx6BWlEVcY",title:"Chillhop Radio — Jazzy Beats"},{key:"nasa",label:"NASA",videoId:"xRPjKQtRXR8",title:"Earth Live from Space (ISS)"}];function qc(s){if(!s)return;if(/^\d+$/.test(s))return parseInt(s,10);const e=s.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/i);if(!e)return;const t=parseInt(e[1]||"0",10),n=parseInt(e[2]||"0",10),i=parseInt(e[3]||"0",10),r=t*3600+n*60+i;return r>0?r:void 0}function Sh(s){const e=s.trim().replace(/^["']|["']$/g,"");if(!e)return null;const t=so.find(n=>n.key===e.toLowerCase());if(t)return{videoId:t.videoId,label:t.title};if(/^[A-Za-z0-9_-]{11}$/.test(e))return{videoId:e};try{const n=/^https?:\/\//i.test(e)?e:`https://${e}`,i=new URL(n),r=i.hostname.replace(/^www\./i,"").toLowerCase(),o=qc(i.searchParams.get("t"))??qc(i.searchParams.get("start"));if(r==="youtu.be"){const a=i.pathname.split("/").filter(Boolean)[0];if(a&&/^[A-Za-z0-9_-]{11}$/.test(a))return{videoId:a,startSeconds:o}}if(r==="youtube.com"||r==="m.youtube.com"||r==="music.youtube.com"||r==="youtube-nocookie.com"){const a=i.searchParams.get("v");if(a&&/^[A-Za-z0-9_-]{11}$/.test(a))return{videoId:a,startSeconds:o};const l=i.pathname.split("/").filter(Boolean);if(l.length>=2&&["embed","shorts","live","v"].includes(l[0])&&/^[A-Za-z0-9_-]{11}$/.test(l[1]))return{videoId:l[1],startSeconds:o}}}catch{}return null}function oa(s){window.dispatchEvent(new CustomEvent("crt-youtube-command",{detail:s}))}function hx(s,e){const t={name:"youtube",short:"play YouTube video on the CRT screen",long:""},n=()=>{s(["","youtube / yt - stream YouTube on the CRT screen","Usage:","  youtube <url | videoId>  play any YouTube video","  youtube [preset]         play preset (lofi/synth/chill/nasa)","  youtube list             show built-in presets","  youtube stop             close player & return"].join(`
`))};return{docs:t,app:(r,o)=>{var u,h;if(o.find(d=>d==="-h"||d==="-help"||d==="--help")){n();return}if(o.find(d=>d==="-l"||d==="-list"||d==="--list")||((u=r[0])==null?void 0:u.toLowerCase())==="list"){const d=["","YouTube Presets:"];for(const f of so)d.push(`  youtube ${f.key.padEnd(6)} - ${f.title}`);d.push("Or pass any URL / 11-char video ID."),s(d.join(`
`));return}const a=(h=r[0])==null?void 0:h.toLowerCase();if(a==="stop"||a==="close"||a==="exit"||a==="off"){oa({action:"stop"}),s(`
Stopping YouTube CRT stream...`);return}let l=r[0];if(!l){const d=o.find(f=>/^-[A-Za-z0-9_-]{10}$/.test(f));d&&(l=d)}if(!l){const d=so[0];oa({action:"play",videoId:d.videoId,label:d.title}),s(`
Launching YouTube: ${d.title}
Tip: press ESC or click EXIT to return.`);return}const c=Sh(l);if(!c){s(`
Invalid YouTube URL or ID: ${l}
Try: youtube lofi  or  youtube <url>`);return}oa({action:"play",videoId:c.videoId,startSeconds:c.startSeconds,label:c.label}),s(`
Streaming YouTube [${c.videoId}] on CRT...
Tip: press ESC or click EXIT to return.`)}}}function Th(s){window.dispatchEvent(new CustomEvent("crt-game-command",{detail:s}))}const dx=[{id:"snake",name:"snake",desc:"classic phosphor grid snake"},{id:"bricks",name:"bricks",desc:"arcade brick breaker (breakout)"},{id:"pong",name:"pong",desc:"1vCPU mainframe pong"},{id:"invaders",name:"invaders",desc:"retro cyber space invaders"}];function fx(s){if(!s)return null;const e=s.toLowerCase();return e==="snake"?"snake":e==="bricks"||e==="brick"||e==="breakout"?"bricks":e==="pong"?"pong":e==="invaders"||e==="space"||e==="shooter"?"invaders":null}function Os(s,e,t){return(n,i)=>({docs:{name:e,short:t,long:""},app:(a,l)=>{if(l.find(c=>c==="-h"||c==="-help"||c==="--help")){n(`
${e} - ${t}
Controls: Arrows/WASD, Space, P pause, R restart, Esc/Q exit`);return}n(`
Booting PS-ARCADE :: ${e.toUpperCase()}...`),window.setTimeout(()=>{Th({action:"start",game:s})},120)}})}function px(s,e){return{docs:{name:"games",short:"list & launch CRT arcade games",long:""},app:(i,r)=>{if(r.find(l=>l==="-h"||l==="-help"||l==="--help")){s(`
games [name] - list or launch CRT arcade games`);return}const o=fx(i[0]);if(o){s(`
Booting PS-ARCADE :: ${o.toUpperCase()}...`),window.setTimeout(()=>{Th({action:"start",game:o})},120);return}if(i[0]){s(`
Unknown game: ${i[0]}
Available: snake, bricks, pong, invaders`);return}const a=["","PS-ARCADE // Built-in CRT Games:",...dx.map(l=>`  ${l.name.padEnd(10)} - ${l.desc}`),"","Type a game name (e.g. 'snake' or 'bricks') to play!"];s(a.join(`
`))}}}function mx(s,e){return{docs:{name:"vol",short:"control stereo speaker volume (0-100)",long:""},app:(i,r)=>{var l;if(r.find(c=>c==="-h"||c==="-help"||c==="--help")){s(`
vol [0-100 | + | - | mute | unmute] - adjust CRT speaker volume`);return}const o=((l=i[0])==null?void 0:l.toLowerCase())??(r.includes("-")||r.includes("-down")?"-":void 0);if(!o){const c=tn(),u=Math.round((c.muted?0:c.volume)/10),h="#".repeat(u)+"-".repeat(10-u);s(`
Speaker Volume: [${h}] ${c.muted?"MUTED":`${c.volume}%`}`);return}if(o==="mute"||o==="off"){Ea(!0,!1),s(`
Speakers MUTED.`);return}if(o==="unmute"||o==="on"){Ea(!1,!0);const c=tn();s(`
Speakers UNMUTED (${c.volume}%).`);return}if(o==="toggle"){const c=Ks(!0);s(c?`
Speakers MUTED.`:`
Speakers UNMUTED (${tn().volume}%).`);return}if(o==="+"||o==="up"){const c=ei(10,!0);s(`
Speaker Volume: ${c}%`);return}if(o==="-"||o==="down"){const c=ei(-10,!0);s(`
Speaker Volume: ${c}%`);return}const a=parseInt(o.replace("%",""),10);if(!Number.isNaN(a)){const c=nl(a,!0);s(`
Speaker Volume set to ${c}%`);return}s(`
Usage: vol [0-100 | + | - | mute | unmute]`)}}}function jt(s){return`${s>0?"+":""}${s}dB`}function gx(s,e){return{docs:{name:"music",short:"play built-in synth music (with bass/treble EQ)",long:""},app:(i,r)=>{var c;if(r.find(u=>u==="-h"||u==="-help"||u==="--help")){s(["","music [play|stop|next|prev|list|<track>]","Tracks: synthwave, lofi, arcade, space","Tip: use 'bass', 'treble', or 'eq' to tune sound."].join(`
`));return}const o=(c=i[0])==null?void 0:c.toLowerCase();if(o==="list"||r.includes("-l")||r.includes("-list")){const u=["","PS-AUDIO Synth Tracks:"];for(const h of Dt)u.push(`  music ${h.id.padEnd(10)} - ${h.name} (${h.genre})`);s(u.join(`
`));return}if(o==="stop"||o==="pause"||o==="off"){ro(),s(`
Synth music paused.`);return}if(o==="next"){const u=xh();s(`
Now playing: ${u.name} (${u.genre})`);return}if(o==="prev"||o==="back"){const u=_h();s(`
Now playing: ${u.name} (${u.genre})`);return}if(o==="play"||o==="on"){const u=Zr();s(`
Now playing: ${u.name} (${u.genre})`);return}if(o){const u=Dt.find(d=>d.id===o);if(!u){s(`
Unknown track: ${o}
Available: ${Dt.map(d=>d.id).join(", ")}`);return}const h=Zr(u.id);s(`
Now playing: ${h.name} (${h.genre})`);return}const a=Aa(),l=tn();s(a?`
Now playing: ${l.track.name} (${l.track.genre})
EQ: BASS ${jt(l.bass)} | TREBLE ${jt(l.treble)}`:`
Synth music paused.`)}}}function Eh(s,e){if(s[0])return s[0].toLowerCase();const t=e.find(n=>/^-\d+(?:db)?$/i.test(n));if(t)return t.toLowerCase();if(e.includes("-"))return"-"}function vx(s,e){return{docs:{name:"bass",short:"adjust speaker bass EQ (-12 to +12 dB)",long:""},app:(i,r)=>{if(r.find(l=>l==="-h"||l==="-help"||l==="--help")){s(`
bass [-12..12 | + | - | flat] - adjust low-shelf bass EQ`);return}const o=Eh(i,r);if(!o){s(`
Bass EQ: ${jt(tn().bass)} (-12..+12 dB)`);return}if(o==="+"||o==="up"){s(`
Bass EQ: ${jt(to(2))}`);return}if(o==="-"||o==="down"){s(`
Bass EQ: ${jt(to(-2))}`);return}if(o==="flat"||o==="reset"){s(`
Bass EQ: ${jt(eo(0))}`);return}const a=parseInt(o.replace(/db$/i,""),10);if(!Number.isNaN(a)){s(`
Bass EQ set to ${jt(eo(a))}`);return}s(`
Usage: bass [-12..12 | + | - | flat]`)}}}function yx(s,e){return{docs:{name:"treble",short:"adjust speaker treble EQ (-12 to +12 dB)",long:""},app:(i,r)=>{if(r.find(l=>l==="-h"||l==="-help"||l==="--help")){s(`
treble [-12..12 | + | - | flat] - adjust high-shelf treble EQ`);return}const o=Eh(i,r);if(!o){s(`
Treble EQ: ${jt(tn().treble)} (-12..+12 dB)`);return}if(o==="+"||o==="up"){s(`
Treble EQ: ${jt(io(2))}`);return}if(o==="-"||o==="down"){s(`
Treble EQ: ${jt(io(-2))}`);return}if(o==="flat"||o==="reset"){s(`
Treble EQ: ${jt(no(0))}`);return}const a=parseInt(o.replace(/db$/i,""),10);if(!Number.isNaN(a)){s(`
Treble EQ set to ${jt(no(a))}`);return}s(`
Usage: treble [-12..12 | + | - | flat]`)}}}function xx(s,e){return{docs:{name:"eq",short:"show or toggle Bass/Treble EQ audio deck",long:""},app:(i,r)=>{var l;if(r.find(c=>c==="-h"||c==="-help"||c==="--help")){s(`
eq [open|close|flat] - show or control Bass/Treble EQ deck`);return}const o=(l=i[0])==null?void 0:l.toLowerCase();if(o==="flat"||o==="reset"){vh(),s(`
EQ reset to FLAT (BASS 0dB | TREBLE 0dB).`);return}if(o==="open"||o==="show"){window.dispatchEvent(new CustomEvent("crt-eq-toggle",{detail:{open:!0}})),s(`
Opened PS-AUDIO EQ deck.`);return}if(o==="close"||o==="hide"){window.dispatchEvent(new CustomEvent("crt-eq-toggle",{detail:{open:!1}})),s(`
Closed PS-AUDIO EQ deck.`);return}const a=tn();window.dispatchEvent(new CustomEvent("crt-eq-toggle",{detail:{open:!0}})),s(["",`PS-AUDIO EQ // ${a.musicPlaying?`PLAYING ${a.track.name}`:"PAUSED"}`,`  VOL:    ${a.muted?"MUTED":`${a.volume}%`}`,`  BASS:   ${jt(a.bass)}`,`  TREBLE: ${jt(a.treble)}`].join(`
`))}}}const Ah="ps-cmd-history",Ca=60;let mn=[];try{const s=window.localStorage.getItem(Ah);if(s){const e=JSON.parse(s);Array.isArray(e)&&(mn=e.filter(t=>typeof t=="string"&&t.trim().length>0).slice(-Ca))}}catch{}function Ch(){try{window.localStorage.setItem(Ah,JSON.stringify(mn))}catch{}}function La(){return mn}function _x(s){const e=s.trim();e&&(mn.length>0&&mn[mn.length-1]===e||(mn.push(e),mn.length>Ca&&(mn=mn.slice(-Ca)),Ch()))}function wx(){mn=[],Ch()}function Mx(s,e){return{docs:{name:"history",short:"show or clear cached commands (↑/↓ recall)",long:""},app:(i,r)=>{var u;if(r.find(h=>h==="-h"||h==="-help"||h==="--help")){s(`
history [-c | clear] - view or clear command history cache`);return}if(r.includes("-c")||r.includes("-clear")||((u=i[0])==null?void 0:u.toLowerCase())==="clear"){wx(),s(`
Command history cache cleared.`);return}const o=La();if(o.length===0){s(`
Command history is empty.`);return}const a=o.slice(-20),l=o.length-a.length+1,c=["",...a.map((h,d)=>`  ${String(l+d).padStart(2," ")}  ${h}`)];s(c.join(`
`))}}}const bx=`



# Help
### PSSH is like BASH, only much more limited.

## • Type *ls* to list directory files

## • Type *cd* to change directory

## • Type *show* or *cat* on .md files

## • Type *youtube* or *yt <url>* to watch video

## • Type *games*, *snake*, *bricks*, *pong*, *invaders*

## • Type *music*, *bass*, *treble*, *eq*, *vol* for audio

## • Type *clear* (or Ctrl+L) to wipe terminal

## • ↑ / ↓ recall cached commands · Shift+↑ / ↓ scrolls

### Tip: use PageUp/Down, Shift+Scroll, or TERM ▲/▼ buttons


## All commands
### PSSH, version 1.0.0
`;function Sx(s,e,t){const n=(u,h)=>{let d=bx;Object.entries(l).forEach(f=>{const[p,v]=f;d+=`### ${v.docs.name} - ${v.docs.short}
`}),console.log(d),s(d,!0)},i={docs:{name:"poweroff",short:"turn off the CRT monitor",long:""},app:(u,h)=>{if(h.find(d=>d==="-h"||d==="-help")){s(`
poweroff – turn off the CRT monitor`);return}s(`
Powering down CRT display...`),window.setTimeout(()=>{window.dispatchEvent(new CustomEvent("crt-power-command",{detail:{action:"off"}}))},280)}},r={docs:{name:"reboot",short:"cycle monitor power off and on",long:""},app:(u,h)=>{if(h.find(d=>d==="-h"||d==="-help")){s(`
reboot – cycle monitor power off and on`);return}s(`
Cycling CRT display power...`),window.setTimeout(()=>{window.dispatchEvent(new CustomEvent("crt-power-command",{detail:{action:"reboot"}}))},250)}},o={docs:{name:"theme",short:"switch light (white) / dark terminal",long:""},app:(u,h)=>{var f;if(h.find(p=>p==="-h"||p==="-help")){s(`
theme [light|dark] – switch between white and dark terminal`);return}const d=(f=u[0])==null?void 0:f.toLowerCase();if(d==="light"||d==="white")Qs("light"),s(`
Switched to WHITE TERMINAL (light) mode.`);else if(d==="dark")Qs("dark"),s(`
Switched to DARK PHOSPHOR (dark) mode.`);else if(!d||d==="toggle"){const p=uh();s(p==="light"?`
Switched to WHITE TERMINAL (light) mode.`:`
Switched to DARK PHOSPHOR (dark) mode.`)}else s(`
Current theme: ${on()}. Use: theme light | theme dark`)}},a={docs:{name:"clear",short:"clear the terminal screen (or Ctrl+L)",long:""},app:(u,h)=>{if(h.find(d=>d==="-h"||d==="-help"||d==="--help")){s(`
clear / cls - clear the CRT terminal window`);return}t==null||t()}},l={ls:ox(s,e),cd:ix(s,e),show:cx(s,e),echo:rx(s),pwd:lx(s,e),mkdir:ax(s,e),touch:ux(s,e),clear:a,hello:sx(s),youtube:hx(s),games:px(s),snake:Os("snake","snake","play CRT snake game")(s,e),bricks:Os("bricks","bricks","play CRT brick breaker")(s,e),pong:Os("pong","pong","play 1vCPU CRT pong")(s,e),invaders:Os("invaders","invaders","play cyber space invaders")(s,e),vol:mx(s),music:gx(s),bass:vx(s),treble:yx(s),eq:xx(s),history:Mx(s),theme:o,poweroff:i,reboot:r};return u=>{const h=l[u];return h?h.app:u==="cat"?l.show.app:u==="cls"?l.clear.app:u==="yt"?l.youtube.app:u==="play"?l.games.app:u==="breakout"||u==="brick"?l.bricks.app:u==="space"||u==="shooter"?l.invaders.app:u==="volume"?l.vol.app:u==="radio"||u==="bgm"?l.music.app:u==="troble"?l.treble.app:u==="base"?l.bass.app:u==="mute"?()=>l.vol.app(["toggle"],[]):u==="shutdown"?l.poweroff.app:u==="help"?n:null}}function Tx(s,e){let n={p:pr().goHome()},i=!1;const r=()=>{e==null||e(),i=!0},o=Sx(s,n,r);function a(d){const f=[],p=[];return d.forEach(v=>{if(v!==""){if(v.charAt(0)==="-"){p.push(v);return}f.push(v)}}),[f,p]}function l(d){s(`
${d}:command not found`)}function c(d=!0){let f="";for(let p=0;p<n.p.length;p++)f+=n.p[p].name,p!==0&&p<n.p.length-1&&(f+="/");f=f.replace(/^\/home\/user/,"~"),f!=="~"&&(f+=" "),s(`${d?`
`:""}user:${f}$`)}function u(d){i=!1,d=d.replaceAll(/\s+/g," ");const f=d.split(" "),p=f[0],v=f.slice(1);if(console.log("cmd",p,v),d){const x=o(p);if(x){const[g,m]=a(v);x(g,m)}else l(p)}c(!i)}function h(){r(),c(!1)}return{input:u,clearScreen:h}}function Ex(s){const e=document.querySelector("canvas.webgl"),t=document.getElementById("textarea");t.value="",t.readOnly=!0,t.blur(),s.placeMarkdown(Mh),s.placeText("user:~$");const n=Tx((f,p=!1)=>{if(p){const v=s.placeMarkdown(f);s.scroll(v,"px",{updateMaxScroll:!0,moveView:!1}),s.scroll(12,"lines",{updateMaxScroll:!1,moveView:!0})}else{const v=s.placeText(f);s.scroll(v,"lines")}},()=>{s.clear()});let i="",r=-1,o="",a=0;function l(f){i.length>0&&s.userInput({type:"del",loc:"end",str:i},0),i=f,t.value=f,f.length>0&&s.userInput({type:"add",loc:"end",str:f},f.length),a=f.length,t.readOnly=!1,t.focus(),t.setSelectionRange(a,a),s.scrollToEnd(),Vc()}function c(){r=-1;const f=d(i,t.value);i=t.value,f&&((f.type==="add"||f.type==="del")&&Vc(),s.userInput(f,t.selectionStart)),s.scrollToEnd()}t.addEventListener("input",c,!1);function u(){return document.documentElement.dataset.youtubeOpen==="true"||document.documentElement.dataset.gameActive==="true"}function h(){const f=document.activeElement;if(!f||f===t)return!1;const p=f.tagName;return p==="INPUT"||p==="TEXTAREA"||f.isContentEditable}e.addEventListener("pointerup",f=>{u()||(f.pointerType==="mouse"?(t.readOnly=!1,t.focus(),t.setSelectionRange(a,a)):(t.readOnly=!0,t.blur()))}),window.addEventListener("keypress",f=>{var p;if(!(u()||h())&&((t.readOnly===!0||((p=document.activeElement)==null?void 0:p.id)!=="textarea")&&(t.readOnly=!1,t.focus(),f.key.length===1&&(t.value=t.value.slice(0,a)+f.key+t.value.slice(a),a+=1,c()),t.setSelectionRange(a,a)),f.key==="Enter")){const v=t.value;_x(v),r=-1,o="",s.freezeInput(),n.input(v),t.value="";const x=d(i,t.value);i=t.value,a=0,x&&s.userInput(x,t.selectionStart)}}),window.addEventListener("keydown",f=>{if(!(u()||h())){if(f.ctrlKey&&!f.metaKey&&f.key.toLowerCase()==="l"){f.preventDefault(),t.value="",i="",a=0,r=-1,o="",n.clearScreen();return}if(f.key==="PageUp"||f.key==="ArrowUp"&&f.shiftKey){f.preventDefault(),s.scroll(f.key==="PageUp"?-5:-1,"lines",{moveView:!0,updateMaxScroll:!1});return}if(f.key==="PageDown"||f.key==="ArrowDown"&&f.shiftKey){f.preventDefault(),s.scroll(f.key==="PageDown"?5:1,"lines",{moveView:!0,updateMaxScroll:!1});return}if(f.shiftKey&&f.key==="Home"){f.preventDefault(),s.scrollToTop();return}if(f.shiftKey&&f.key==="End"){f.preventDefault(),s.scrollToEnd();return}if(f.key==="ArrowUp"){f.preventDefault();const p=La();if(p.length===0)return;r===-1?(o=t.value,r=p.length-1):r>0&&(r-=1),l(p[r]);return}if(f.key==="ArrowDown"){f.preventDefault();const p=La();if(r===-1)return;r<p.length-1?(r+=1,l(p[r])):(r=-1,l(o))}}}),e.addEventListener("wheel",f=>{if(!f.shiftKey||u())return;f.preventDefault();const p=f.deltaY>0?2:-2;s.scroll(p,"lines",{moveView:!0,updateMaxScroll:!1})},{passive:!1}),window.addEventListener("crt-terminal-scroll",f=>{if(u())return;const p=f.detail;p&&(p.action==="top"?s.scrollToTop():p.action==="bottom"?s.scrollToEnd():typeof p.lines=="number"&&s.scroll(p.lines,"lines",{moveView:!0,updateMaxScroll:!1}))}),document.addEventListener("selectionchange",()=>{document.activeElement===t&&(t.selectionStart!==t.selectionEnd&&t.setSelectionRange(a,a),a=t.selectionStart,s.userInput({type:"none",loc:"none",str:""},t.selectionStart))});function d(f,p){const v=f.length-p.length;let x={type:"none",loc:"none",str:""},g=0,m=0;if(v!==0){if(v>0)for(x.type="del";g<f.length||m<p.length;){if(g>=f.length){console.error("add and del");return}f.charAt(g)!==p.charAt(m)?(x.loc==="none"&&(x.loc=m===p.length?"end":m),x.str+=f.charAt(g),g++):(g++,m++)}else if(v<0)for(x.type="add";g<f.length||m<p.length;){if(m>=p.length){console.error("add and del");return}f.charAt(g)!==p.charAt(m)?(x.loc==="none"&&(x.loc=g===f.length?"end":g),x.str+=p.charAt(m),m++):(g++,m++)}}return x}}function Ax(s,e){const t=new ur;new Me(new Yt(1,1,1,1),new _t({color:"red"})).position.set(.5,-.5,-.01);let i;const r=Ny(s,t,()=>{i==null||i.triggerKeystroke()},()=>{i&&(i.group.visible=!1)});i=Hy(r.rootGroup);const o=Yy(t,r.rootGroup),a=By(s,e,t);return Ex(r),{tick:(u,h)=>{o.isActive()?o.tick(u,h):(i==null||i.tick(u,h),r.tick(u,h)),a.tick(u,h)},screenRenderEngine:a,screenTextEngine:r,gameEngine:o,setTheme:u=>{r.setTheme(u),i==null||i.setTheme(u),o.setTheme(u),a.setTheme(u)}}}var Cx=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Lx(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Lh={exports:{}};(function(s,e){(function(t,n){s.exports=n()})(Cx,function(){var t=function(){function n(f){return o.appendChild(f.dom),f}function i(f){for(var p=0;p<o.children.length;p++)o.children[p].style.display=p===f?"block":"none";r=f}var r=0,o=document.createElement("div");o.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",o.addEventListener("click",function(f){f.preventDefault(),i(++r%o.children.length)},!1);var a=(performance||Date).now(),l=a,c=0,u=n(new t.Panel("FPS","#0ff","#002")),h=n(new t.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var d=n(new t.Panel("MB","#f08","#201"));return i(0),{REVISION:16,dom:o,addPanel:n,showPanel:i,begin:function(){a=(performance||Date).now()},end:function(){c++;var f=(performance||Date).now();if(h.update(f-a,200),f>l+1e3&&(u.update(1e3*c/(f-l),100),l=f,c=0,d)){var p=performance.memory;d.update(p.usedJSHeapSize/1048576,p.jsHeapSizeLimit/1048576)}return f},update:function(){a=this.end()},domElement:o,setMode:i}};return t.Panel=function(n,i,r){var o=1/0,a=0,l=Math.round,c=l(window.devicePixelRatio||1),u=80*c,h=48*c,d=3*c,f=2*c,p=3*c,v=15*c,x=74*c,g=30*c,m=document.createElement("canvas");m.width=u,m.height=h,m.style.cssText="width:80px;height:48px";var S=m.getContext("2d");return S.font="bold "+9*c+"px Helvetica,Arial,sans-serif",S.textBaseline="top",S.fillStyle=r,S.fillRect(0,0,u,h),S.fillStyle=i,S.fillText(n,d,f),S.fillRect(p,v,x,g),S.fillStyle=r,S.globalAlpha=.9,S.fillRect(p,v,x,g),{dom:m,update:function(_,b){o=Math.min(o,_),a=Math.max(a,_),S.fillStyle=r,S.globalAlpha=1,S.fillRect(0,0,u,v),S.fillStyle=i,S.fillText(l(_)+" "+n+" ("+l(o)+"-"+l(a)+")",d,f),S.drawImage(m,p+c,v,x-c,g,p,v,x-c,g),S.fillRect(p+x-c,v,c,g),S.fillStyle=r,S.globalAlpha=.9,S.fillRect(p+x-c,v,c,l((1-_/b)*g))}}},t})})(Lh);var Rx=Lh.exports;const Px=Lx(Rx);class Ix extends Un{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new ju(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){let l;try{l=JSON.parse(a)}catch{console.warn("THREE.FontLoader: typeface.js support is being deprecated. Use typeface.json instead."),l=JSON.parse(a.substring(65,a.length-2))}const c=r.parse(l);t&&t(c)},n,i)}parse(e){return new Rh(e)}}class Rh{constructor(e){this.type="Font",this.data=e}generateShapes(e,t=100){const n=[],i=Dx(e,t,this.data);for(let r=0,o=i.length;r<o;r++)Array.prototype.push.apply(n,i[r].toShapes());return n}}function Dx(s,e,t){const n=Array.from(s),i=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*i,o=[];let a=0,l=0;for(let c=0;c<n.length;c++){const u=n[c];if(u===`
`)a=0,l-=r;else{const h=Bx(u,i,a,l,t);a+=h.offsetX,o.push(h.path)}}return o}function Bx(s,e,t,n,i){const r=i.glyphs[s]||i.glyphs["?"];if(!r){console.error('THREE.Font: character "'+s+'" does not exists in font family '+i.familyName+".");return}const o=new Sy;let a,l,c,u,h,d,f,p;if(r.o){const v=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let x=0,g=v.length;x<g;)switch(v[x++]){case"m":a=v[x++]*e+t,l=v[x++]*e+n,o.moveTo(a,l);break;case"l":a=v[x++]*e+t,l=v[x++]*e+n,o.lineTo(a,l);break;case"q":c=v[x++]*e+t,u=v[x++]*e+n,h=v[x++]*e+t,d=v[x++]*e+n,o.quadraticCurveTo(h,d,c,u);break;case"b":c=v[x++]*e+t,u=v[x++]*e+n,h=v[x++]*e+t,d=v[x++]*e+n,f=v[x++]*e+t,p=v[x++]*e+n,o.bezierCurveTo(h,d,f,p,c,u);break}}return{offsetX:r.ha*e,path:o}}Rh.prototype.isFont=!0;function Fx(s){const e={},t=document.querySelector("#loading"),n=document.querySelector("#loading-items"),i=document.querySelector("#loading-bar-progress"),r=new Yu;r.onLoad=function(){n&&(n.textContent="PS-LINUX MAINFRAME READY // LINK ESTABLISHED");const c=document.getElementById("hero-backup");c&&(c.style.display="none"),window.setTimeout(()=>{s(e),document.documentElement.classList.remove("is-loading"),window.requestAnimationFrame(()=>{t&&(t.style.opacity="0")})},220),window.setTimeout(()=>{t&&(t.style.display="none")},620)},r.onProgress=function(c,u,h){if(!n||!i)return;i.style.transform=`scaleX(${u/h})`;const d=c.split("/").pop()||c;n.textContent=`[${u}/${h}] MOUNTING MODULE :: ${d}`};const o="./",a=new Ix(r);a.load(`${o}fonts/public-pixel.json`,c=>{e.publicPixelFont=c}),a.load(`${o}fonts/chill.json`,c=>{e.chillFont=c}),new Ju(r).load([`${o}textures/environmentMap/px.jpg`,`${o}textures/environmentMap/nx.jpg`,`${o}textures/environmentMap/py.jpg`,`${o}textures/environmentMap/ny.jpg`,`${o}textures/environmentMap/pz.jpg`,`${o}textures/environmentMap/nz.jpg`],c=>{e.environmentMapTexture=c})}function Nx(s,e){const t=new qt,n=new xi({color:1383706,metalness:.65,roughness:.38,envMap:e,envMapIntensity:.9}),i=new xi({color:725006,metalness:.5,roughness:.55,envMap:e,envMapIntensity:.5}),r=new xi({color:2503727,metalness:.85,roughness:.28,envMap:e,envMapIntensity:1.1}),o=new xi({color:1778721,metalness:.35,roughness:.5,envMap:e,envMapIntensity:.6}),a=new _t({color:3407718}),l=new _t({color:875563}),c=new _t({color:58879}),u=new _t({color:16756736}),h=2.12,d=1.6,f=new Yt(h,d,24,18),p=f.attributes.position;for(let me=0;me<p.count;me++){const ye=p.getX(me)/(h*.5),Ce=p.getY(me)/(d*.5),$e=Math.max(0,1-(ye*ye*.45+Ce*Ce*.45))*.065;p.setZ(me,$e)}f.computeVertexNormals();const v=new Me(f,s);v.rotation.y=Math.PI,v.position.set(0,0,.02),t.add(v);const x=new qt,g=.24,m=.14,S=h+m*2,_=d+m*2,b=new Me(new He(S,m,g),n);b.position.set(0,d/2+m/2,.04),x.add(b);const R=new Me(new He(S,m+.06,g),n);R.position.set(0,-d/2-(m+.06)/2,.04),x.add(R);const M=new Me(new He(m,_+.06,g),n);M.position.set(h/2+m/2,-.03,.04),x.add(M);const P=new Me(new He(m,_+.06,g),n);P.position.set(-h/2-m/2,-.03,.04),x.add(P);const V=.12,F=.035,C=new Me(new He(h+.05,F,V),i);C.position.set(0,d/2+.015,.02),x.add(C);const j=C.clone();j.position.y=-d/2-.015,x.add(j);const z=new Me(new He(F,d+.06,V),i);z.position.set(h/2+.015,0,.02),x.add(z);const k=z.clone();k.position.x=-h/2-.015,x.add(k);const W=new Me(new He(.7,.012,.01),a);W.position.set(-.2,-d/2-.11,-.085),x.add(W);const O=new Me(new He(.11,.068,.055),r);O.name="VolMuteButton",O.position.set(.94,-d/2-.11,-.085),x.add(O);const Y=new _t({color:58879}),ue=new Me(new He(.028,.028,.02),Y);ue.position.set(.94,-d/2-.11,-.112),x.add(ue);const K=new Me(new He(.11,.068,.055),r);K.name="VolDownButton",K.position.set(.78,-d/2-.11,-.085),x.add(K);const le=new Me(new He(.052,.012,.012),a);le.position.set(.78,-d/2-.11,-.114),x.add(le);const fe=new Me(new He(.11,.068,.055),r);fe.name="VolUpButton",fe.position.set(.62,-d/2-.11,-.085),x.add(fe);const Ee=new Me(new He(.052,.012,.012),a);Ee.position.set(.62,-d/2-.11,-.114),x.add(Ee);const te=new Me(new He(.012,.052,.012),a);te.position.set(.62,-d/2-.11,-.114),x.add(te);const I=[];for(let me=0;me<5;me++){const ye=new _t({color:3407718}),Ce=new Me(new He(.036,.022+me*.007,.018),ye);Ce.position.set(.49-me*.056,-d/2-.118+me*.0035,-.088),x.add(Ce),I.push(ye)}const J=new Me(new He(.15,.072,.055),r);J.name="PowerButton",J.position.set(-h/2+.14,-d/2-.11,-.085),x.add(J);const A=new _t({color:3407718}),Q=new Me(new He(.036,.036,.025),A);Q.position.set(-h/2+.28,-d/2-.11,-.088),x.add(Q);const ce=new Me(new He(S+.04,_+.08,.9),n);ce.position.set(0,-.02,.61),x.add(ce);const ne=new Me(new He(S*.74,_*.72,.65),i);ne.position.set(0,.02,1.32),x.add(ne);const xe=[];for(let me=0;me<12;me++){const ye=new He(.04,.06,.68);ye.translate(-.92+me*.168,_/2+.05,.62),xe.push(ye)}const Be=new Me(Rr(xe),r);x.add(Be);for(const me of[-1,1]){const ye=me*(S/2+.08),Ce=new Me(new He(.04,.92,.05),r);Ce.position.set(ye,0,-.06),x.add(Ce);for(const $e of[-.44,.44]){const je=new Me(new He(.1,.06,.14),r);je.position.set(ye-me*.04,$e,0),x.add(je)}}t.add(x);const H=[],D=new qt;D.position.set(S/2+.62,-.06,.36),D.rotation.y=-.28;const U=new Me(new He(.86,1.88,.78),n);D.add(U);const w=new Me(new He(.74,1.72,.04),i);w.position.z=-.39,D.add(w);const N=[];for(const me of[-.17,.17]){const ye=new qt;ye.position.set(me,.42,-.43);const Ce=new Me(new kr(.13,.022,8,24),r);ye.add(Ce);const $e=new Me(new Br(.045,.045,.03,12),a);$e.rotation.x=Math.PI/2,ye.add($e);for(let je=0;je<3;je++){const Xe=new Me(new He(.018,.24,.015),r);Xe.rotation.z=je*Math.PI/3,ye.add(Xe)}D.add(ye),N.push(ye)}const T=new He(.055,.032,.025);for(let me=0;me<6;me++)for(let ye=0;ye<4;ye++){const Ce=me===0&&ye<2,$e=me===5&&ye===3,je=new Le(Ce?58879:$e?16756736:3407718),Xe=new _t({color:je.clone()}),Lt=new Me(T,Xe);Lt.position.set(-.22+ye*.145,-.04-me*.115,-.415),D.add(Lt),H.push({mesh:Lt,phase:me*1.37+ye*2.13,speed:1.5+(me*3+ye)%5*.85,baseColor:je})}t.add(D);const y=new qt;y.position.set(-(S/2+.62),-.06,.36),y.rotation.y=.28;const $=new Me(new He(.86,1.88,.78),n);y.add($);const se=new Me(new He(.74,1.72,.04),i);se.position.z=-.39,y.add(se);const pe=new Me(new He(.62,.68,.05),n);pe.position.set(0,.38,-.4),y.add(pe);const ve=new _t({color:199174}),Fe=new Me(new Yt(.56,.6),ve);Fe.rotation.y=Math.PI,Fe.position.set(0,.38,-.428),y.add(Fe);const Se=[],Ie=new He(.042,.48,.015);for(let me=0;me<8;me++){const ye=me>=6?c:a,Ce=new Me(Ie,ye);Ce.position.set(-.22+me*.063,.38,-.435),y.add(Ce),Se.push({mesh:Ce,phase:me*.85,speed:2.2+me%3*.9})}const Pe=[];for(let me=0;me<2;me++)for(let ye=0;ye<5;ye++){const Ce=new He(.075,.09,.04);Ce.translate(-.22+ye*.11,-.22-me*.24,-.41),Pe.push(Ce);const $e=new He(.025,.07,.06);$e.rotateX((me+ye)%2===0?.35:-.35),$e.translate(-.22+ye*.11,-.22-me*.24,-.445),Pe.push($e)}const B=new Me(Rr(Pe),r);y.add(B);const _e=new Me(new He(.56,.025,.02),u);_e.position.set(0,-.72,-.415),y.add(_e),t.add(y);const ie=new Me(new He(3.85,.32,1.95),n);ie.position.set(0,-1.18,.15),t.add(ie);const Ae=new Me(new He(3.6,.022,.02),l);Ae.position.set(0,-1.24,-.83),t.add(Ae);const be=new qt;be.position.set(.15,-1.12,-.95),be.rotation.x=.24;const Ge=new Me(new He(2.35,.14,.82),i);be.add(Ge);const G=[],Te=5,Je=15;for(let me=0;me<Te;me++)for(let ye=0;ye<Je;ye++){if(me===Te-1&&ye>=4&&ye<=10){if(ye===4){const $e=new He(.84,.055,.095);$e.translate(-.98+7*.14,.09,-.26+me*.13),G.push($e)}continue}const Ce=new He(.11,.055,.095);Ce.translate(-.98+ye*.14,.09,-.26+me*.13),G.push(Ce)}const We=new Me(Rr(G),o);be.add(We);const at=new Me(new He(.115,.06,.098),u);at.position.set(.98,.092,-.26),be.add(at);const Qe=new Me(new He(.14,.06,.098),a);Qe.position.set(-.98,.092,0),be.add(Qe);const vn=new Me(new He(.55,.14,.82),n);vn.position.set(-1.55,0,0),be.add(vn);const Cn=new Me(new $a(.13,16,16),r);Cn.position.set(-1.55,.08,.08),be.add(Cn);const rn=new Me(new kr(.14,.015,8,24),a);rn.rotation.x=Math.PI/2,rn.position.set(-1.55,.075,.08),be.add(rn),t.add(be);const q=[],re=[],we=[];for(const me of[-1,1]){const ye=new qt;ye.position.set(me*1.98,-.92,-.58),ye.rotation.y=-me*.26;const Ce=new Me(new He(.56,.66,.44),n);ye.add(Ce);const $e=new Me(new He(.46,.56,.04),i);$e.position.z=-.21,ye.add($e);const je=new Me(new kr(.145,.014,8,28),a);je.position.set(0,.06,-.235),ye.add(je),re.push(je);const Xe=new Me(new Br(.065,.125,.045,20),r);Xe.rotation.x=Math.PI/2,Xe.position.set(0,.06,-.232),ye.add(Xe),q.push(Xe);const Lt=new Me(new Br(.032,.032,.02,16),c);Lt.rotation.x=Math.PI/2,Lt.position.set(0,.225,-.232),ye.add(Lt);const nt=[];for(let St=0;St<5;St++){const Tt=new He(.42,.012,.012);Tt.translate(0,-.06+St*.06,-.252),nt.push(Tt)}const Zt=new Me(Rr(nt),r);ye.add(Zt);for(let St=0;St<4;St++){const Tt=new Me(new He(.065,.025,.014),St===3?c:a);Tt.position.set(-.12+St*.08,-.205,-.236),ye.add(Tt),we.push({mesh:Tt,phase:(me>0?0:1.7)+St*.9})}t.add(ye)}const ge=new Me(new He(2.6,.55,1.5),i);ge.position.set(0,-1.62,.25),t.add(ge);const oe=new _a(18,28,2280533,732698);oe.position.set(0,-1.9,0),t.add(oe);const he=new _a(18,28,new Le(9741240).convertSRGBToLinear(),new Le(14015973).convertSRGBToLinear());he.position.set(0,-1.9,0),he.visible=!1,t.add(he);const De=new ja(3407718,2.2,6.5,1.6);De.position.set(0,.05,-.85),t.add(De);let ze=!1;const Ne=new Le(399886),lt=new Le(3407718),ui=new Le(16726832),E=new Le(5902348),X=new Le;let ee=0,Z=0;const ae=me=>{ze=me==="light",ze?(n.color.setHex(4674921).convertSRGBToLinear(),n.metalness=.18,n.roughness=.42,n.envMap=null,n.envMapIntensity=0,n.needsUpdate=!0,i.color.setHex(1581355).convertSRGBToLinear(),i.metalness=.14,i.roughness=.52,i.envMap=null,i.envMapIntensity=0,i.needsUpdate=!0,r.color.setHex(12372180).convertSRGBToLinear(),r.metalness=.25,r.roughness=.3,r.envMap=null,r.envMapIntensity=0,r.needsUpdate=!0,o.color.setHex(15857145).convertSRGBToLinear(),o.metalness=.03,o.roughness=.46,o.envMap=null,o.envMapIntensity=0,o.needsUpdate=!0,a.color.setHex(1096065).convertSRGBToLinear(),l.color.setHex(366185).convertSRGBToLinear(),c.color.setHex(959977).convertSRGBToLinear(),u.color.setHex(16347926).convertSRGBToLinear(),ve.color.setHex(988970).convertSRGBToLinear(),Ne.setHex(2635077).convertSRGBToLinear(),lt.setHex(1096065).convertSRGBToLinear(),De.color.setHex(16777215).convertSRGBToLinear(),oe.visible=!1,he.visible=!0):(n.color.setHex(1383706),n.metalness=.65,n.roughness=.38,n.envMap=e,n.envMapIntensity=.9,n.needsUpdate=!0,i.color.setHex(725006),i.metalness=.5,i.roughness=.55,i.envMap=e,i.envMapIntensity=.5,i.needsUpdate=!0,r.color.setHex(2503727),r.metalness=.85,r.roughness=.28,r.envMap=e,r.envMapIntensity=1.1,r.needsUpdate=!0,o.color.setHex(1778721),o.metalness=.35,o.roughness=.5,o.envMap=e,o.envMapIntensity=.6,o.needsUpdate=!0,a.color.setHex(3407718),l.color.setHex(875563),c.color.setHex(58879),u.color.setHex(16756736),ve.color.setHex(199174),Ne.setHex(399886),lt.setHex(3407718),De.color.setHex(3407718),oe.visible=!0,he.visible=!1)},Ve=new Le,Oe=new Le,ke=new Le(16726832);return{group:t,screenMesh:v,powerBtnMesh:J,volDownBtnMesh:K,volUpBtnMesh:fe,muteBtnMesh:O,screenLight:De,tick:(me,ye,Ce)=>{const $e=Math.min(.05,Math.max(0,me-Z));Z=me;const je=Math.max(0,Math.min(1,ye)),Xe=(Ce==null?void 0:Ce.volume)??70,Lt=(Ce==null?void 0:Ce.muted)??!1,nt=Lt?0:Xe/100,Zt=Ce!=null&&Ce.streaming&&nt>0&&je>.35?(.28+.28*Math.abs(Math.sin(me*5.2))+.18*Math.abs(Math.cos(me*9.3)))*nt:0,St=je>.35?Math.max((Ce==null?void 0:Ce.activity)??0,Zt):0,Tt=je>.35?Math.max((Ce==null?void 0:Ce.bassEnergy)??0,Zt*.9):0,yn=je>.35?Math.max((Ce==null?void 0:Ce.trebleEnergy)??0,Zt*.75):0;if(J.position.z=-.085+(1-je)*.015,je>.35)A.color.copy(lt);else{const qe=.5+.5*Math.sin(me*2.4);A.color.copy(E).lerp(ui,qe)}const dt=Lt?0:Math.ceil(Xe/100*5);ze?(Oe.setHex(1096065).convertSRGBToLinear(),ke.setHex(14427686).convertSRGBToLinear()):(Oe.setHex(3407718),ke.setHex(16726832)),O.position.z=-.085+(Lt?.012:0),Y.color.copy(je<=.2?Ne:Lt||Xe===0?ke:c.color);for(let qe=0;qe<I.length;qe++)je>.2&&qe<dt?I[qe].color.copy(qe===4?c.color:Oe):I[qe].color.copy(Ne);for(let qe=0;qe<q.length;qe++){const di=Tt>.01?(.012+Math.abs(Math.sin(me*(22+qe*3)))*.018)*Tt:0;q[qe].position.z=-.232-di;const ln=1+Tt*.075;re[qe].scale.set(ln,ln,1)}for(let qe=0;qe<we.length;qe++){const di=we[qe],ln=qe%4,ns=ln<=1?Tt:ln===2?St:yn,Nh=ns>.01?.25+.75*(.45+.55*Math.abs(Math.sin(me*8.5+di.phase)))*Math.min(1.2,ns*1.45):.12*nt*je;di.mesh.scale.y=Math.max(.15,Nh*2.5)}for(const qe of H){const ln=Math.sin(me*qe.speed+qe.phase)*Math.cos(me*(qe.speed*.43)+qe.phase*1.7)>.15&&je>.2,ns=qe.mesh.material;ze&&ln?(Ve.copy(qe.baseColor).convertSRGBToLinear(),X.copy(Ne).lerp(Ve,je)):X.copy(Ne).lerp(ln?qe.baseColor:Ne,je),ns.color.copy(X)}for(const qe of Se){const ln=.06+(.22+.78*(.5+.35*Math.sin(me*qe.speed+qe.phase)+.15*Math.cos(me*qe.speed*2.1-qe.phase))-.06)*je;qe.mesh.scale.y=ln,qe.mesh.position.y=.14+ln*.24}ee+=$e*(.1+.9*je),N[0].rotation.z=ee*.55,N[1].rotation.z=-ee*.42;const hi=ze?.08:1;De.intensity=je*hi*(1.45+Math.sin(me*11)*.05+Math.sin(me*3.7)*.08)},setTheme:ae}}const Xc=new L,kx=new Xt,$c=new L;class rl extends rt{constructor(e=document.createElement("div")){super(),this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element instanceof Element&&t.element.parentNode!==null&&t.element.parentNode.removeChild(t.element)})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}}rl.prototype.isCSS3DObject=!0;class zx extends rl{constructor(e){super(e),this.rotation2D=0}copy(e,t){return super.copy(e,t),this.rotation2D=e.rotation2D,this}}zx.prototype.isCSS3DSprite=!0;const xn=new Ue,Ux=new Ue;class Ox{constructor(e={}){const t=this;let n,i,r,o;const a={camera:{fov:0,style:""},objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l;const c=document.createElement("div");c.style.transformStyle="preserve-3d",c.style.pointerEvents="none",l.appendChild(c),this.getSize=function(){return{width:n,height:i}},this.render=function(p,v){const x=v.projectionMatrix.elements[5]*o;a.camera.fov!==x&&(l.style.perspective=v.isPerspectiveCamera?x+"px":"",a.camera.fov=x),p.autoUpdate===!0&&p.updateMatrixWorld(),v.parent===null&&v.updateMatrixWorld();let g,m;v.isOrthographicCamera&&(g=-(v.right+v.left)/2,m=(v.top+v.bottom)/2);const _=(v.isOrthographicCamera?"scale("+x+")translate("+u(g)+"px,"+u(m)+"px)"+h(v.matrixWorldInverse):"translateZ("+x+"px)"+h(v.matrixWorldInverse))+"translate("+r+"px,"+o+"px)";a.camera.style!==_&&(c.style.transform=_,a.camera.style=_),f(p,p,v)},this.setSize=function(p,v){n=p,i=v,r=n/2,o=i/2,l.style.width=p+"px",l.style.height=v+"px",c.style.width=p+"px",c.style.height=v+"px"};function u(p){return Math.abs(p)<1e-10?0:p}function h(p){const v=p.elements;return"matrix3d("+u(v[0])+","+u(-v[1])+","+u(v[2])+","+u(v[3])+","+u(v[4])+","+u(-v[5])+","+u(v[6])+","+u(v[7])+","+u(v[8])+","+u(-v[9])+","+u(v[10])+","+u(v[11])+","+u(v[12])+","+u(-v[13])+","+u(v[14])+","+u(v[15])+")"}function d(p){const v=p.elements;return"translate(-50%,-50%)"+("matrix3d("+u(v[0])+","+u(v[1])+","+u(v[2])+","+u(v[3])+","+u(-v[4])+","+u(-v[5])+","+u(-v[6])+","+u(-v[7])+","+u(v[8])+","+u(v[9])+","+u(v[10])+","+u(v[11])+","+u(v[12])+","+u(v[13])+","+u(v[14])+","+u(v[15])+")")}function f(p,v,x,g){if(p.isCSS3DObject){p.onBeforeRender(t,v,x);let m;p.isCSS3DSprite?(xn.copy(x.matrixWorldInverse),xn.transpose(),p.rotation2D!==0&&xn.multiply(Ux.makeRotationZ(p.rotation2D)),p.matrixWorld.decompose(Xc,kx,$c),xn.setPosition(Xc),xn.scale($c),xn.elements[3]=0,xn.elements[7]=0,xn.elements[11]=0,xn.elements[15]=1,m=d(xn)):m=d(p.matrixWorld);const S=p.element,_=a.objects.get(p);if(_===void 0||_.style!==m){S.style.transform=m;const b={style:m};a.objects.set(p,b)}S.style.display=p.visible?"":"none",S.parentNode!==c&&c.appendChild(S),p.onAfterRender(t,v,x)}for(let m=0,S=p.children.length;m<S;m++)f(p.children[m],v,x)}}}const yi=400,Hx=Math.round(2.08*yi),Gx=Math.round(1.56*yi);function Vx(s,e,t,n){const i=new ur,r=new Ut(48,s/e,.1*yi,100*yi),o=new Ox;o.setSize(s,e),o.domElement.className="crt-youtube-layer",o.domElement.style.display="none",document.body.appendChild(o.domElement);const a=new qt;i.add(a);const l=document.createElement("div");l.className="crt-yt-shell",l.style.width=`${Hx}px`,l.style.height=`${Gx}px`;const c=document.createElement("div");c.className="crt-yt-header";const u=document.createElement("div");u.className="crt-yt-status";const h=document.createElement("span");h.className="crt-yt-led";const d=document.createElement("span");d.className="crt-yt-title",d.textContent="YT_CRT // READY",u.append(h,d);const f=document.createElement("div");f.className="crt-yt-controls";const p=document.createElement("div");p.className="crt-yt-presets";for(const K of so){const le=document.createElement("button");le.type="button",le.className="crt-yt-chip",le.textContent=K.label,le.title=K.title,le.addEventListener("click",fe=>{fe.stopPropagation(),W(K.videoId,void 0,K.title)}),p.appendChild(le)}const v=document.createElement("form");v.className="crt-yt-form";const x=document.createElement("input");x.type="text",x.className="crt-yt-input",x.placeholder="Paste YouTube URL / ID...",x.setAttribute("aria-label","YouTube URL or video ID"),x.addEventListener("keydown",K=>{K.stopPropagation(),K.key==="Escape"&&O()}),v.addEventListener("submit",K=>{K.preventDefault(),K.stopPropagation();const le=Sh(x.value);le?(W(le.videoId,le.startSeconds,le.label),x.value="",x.blur()):(x.classList.add("is-invalid"),window.setTimeout(()=>x.classList.remove("is-invalid"),700))}),v.appendChild(x);const g=document.createElement("button");g.type="button",g.className="crt-yt-close",g.textContent="× EXIT",g.title="Close YouTube and return to terminal (Esc)",g.addEventListener("click",K=>{K.stopPropagation(),O()});const m=document.createElement("div");m.className="crt-yt-vol";const S=document.createElement("button");S.type="button",S.className="crt-yt-chip",S.title="Mute / Unmute speakers",S.addEventListener("click",K=>{K.stopPropagation(),Ks(!1)});const _=document.createElement("button");_.type="button",_.className="crt-yt-chip",_.textContent="−",_.title="Volume Down",_.addEventListener("click",K=>{K.stopPropagation(),ei(-10,!1)});const b=document.createElement("span");b.className="crt-yt-vol-readout";const R=document.createElement("button");R.type="button",R.className="crt-yt-chip",R.textContent="+",R.title="Volume Up",R.addEventListener("click",K=>{K.stopPropagation(),ei(10,!1)}),m.append(S,_,b,R),f.append(p,m,v,g),c.append(u,f);const M=document.createElement("div");M.className="crt-yt-viewport";const P=document.createElement("iframe");P.className="crt-yt-iframe",P.title="YouTube player on supercomputer CRT screen",P.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",P.allowFullscreen=!0,P.referrerPolicy="strict-origin-when-cross-origin";const V=document.createElement("div");V.className="crt-yt-scanlines",V.setAttribute("aria-hidden","true"),M.append(P,V),l.append(c,M);const F=new rl(l);F.rotation.y=Math.PI,F.position.set(0,0,-.05*yi),F.visible=!1,a.add(F);let C=!1;function j(K,le=[]){if(!(!C||!P.contentWindow))try{P.contentWindow.postMessage(JSON.stringify({event:"command",func:K,args:le}),"*")}catch{}}function z(K,le){S.textContent=le||K===0?"MUTE":"SPK",S.classList.toggle("is-muted",le||K===0),b.textContent=`${le?0:K}%`,C&&(le||K===0?j("mute"):(j("unMute"),j("setVolume",[K])))}const k=tn();z(k.volume,k.muted),yh(({volume:K,muted:le})=>z(K,le)),P.addEventListener("load",()=>{if(!C)return;const K=tn();window.setTimeout(()=>{z(K.volume,K.muted)},650),window.setTimeout(()=>{z(K.volume,K.muted)},1500)});function W(K,le,fe){const Ee=tn(),te=new URLSearchParams({autoplay:"1",rel:"0",modestbranding:"1",playsinline:"1",enablejsapi:"1",origin:window.location.origin});(Ee.muted||Ee.volume===0)&&te.set("mute","1"),le&&le>0&&te.set("start",String(le)),P.src=`https://www.youtube.com/embed/${encodeURIComponent(K)}?${te.toString()}`,d.textContent=fe?`YT_CRT // ${fe.toUpperCase()}`:`YT_CRT // ${K}`,C=!0,F.visible=!0,o.domElement.style.display="block",document.documentElement.dataset.youtubeOpen="true";const I=document.getElementById("textarea");(I instanceof HTMLInputElement||I instanceof HTMLTextAreaElement)&&I.blur(),t==null||t()}function O(){C&&(C=!1,P.src="about:blank",F.visible=!1,o.domElement.style.display="none",document.documentElement.dataset.youtubeOpen="false",n==null||n())}window.addEventListener("crt-youtube-command",K=>{const le=K.detail;le&&(le.action==="play"?W(le.videoId,le.startSeconds,le.label):le.action==="stop"&&O())}),window.addEventListener("keydown",K=>{C&&K.key==="Escape"&&(K.preventDefault(),O())});function Y(K,le){r.aspect=K/le,r.updateProjectionMatrix(),o.setSize(K,le)}function ue(K,le,fe,Ee){if(!C)return;const te=Math.max(0,Math.min(1,Ee)),I=fe>.05&&te>.04;if(o.domElement.style.opacity=`${fe}`,o.domElement.style.visibility=I?"visible":"hidden",l.style.pointerEvents=I?"auto":"none",!!I){if(te<.995){const J=Math.max(0,Math.min(1,(te-.42)/.58)),A=Math.max(0,Math.min(1,te/.42)),Q=.02+.98*(J*J*(3-2*J)),ce=.02+.98*(A*A);M.style.transform=`scale(${ce.toFixed(3)}, ${Q.toFixed(3)})`,c.style.opacity=`${Math.min(1,J*1.4)}`}else M.style.transform="",c.style.opacity="1";r.fov=K.fov,r.aspect=K.aspect,r.position.copy(K.position).multiplyScalar(yi),r.quaternion.copy(K.quaternion),r.updateProjectionMatrix(),a.position.copy(le.position).multiplyScalar(yi),a.quaternion.copy(le.quaternion),o.render(i,r)}}return{play:W,stop:O,isActive:()=>C,resize:Y,tick:ue}}function pn(s,e,t){const n=(s-e[0])/(e[1]-e[0])*(t[1]-t[0])+t[0];if(t[0]<t[1]){if(n<t[0])return t[0];if(n>t[1])return t[1]}else{if(n>t[0])return t[0];if(n<t[1])return t[1]}return n}let Ph=document.documentElement.clientHeight,jn=window.scrollY/document.documentElement.clientHeight;window.addEventListener("scroll",()=>{jn=window.scrollY/Ph},{passive:!0});function Wx(){Fx(s=>{const e=new Px,t=window.location.hash;if(t&&t.toLowerCase()==="#debug"){e.showPanel(0),document.body.appendChild(e.dom);const G=document.getElementById("textarea");G.style.zIndex="3",G.style.opacity="1"}const n=document.querySelector("canvas.webgl");n||console.error("no canvas");const i={width:document.documentElement.clientWidth,height:window.innerHeight,portraitOffset:pn(window.innerHeight/document.documentElement.clientWidth,[.75,1.75],[0,2.2])},r=new ur;r.fog=new Wr(264455,.055);const o=new ih(8978384,.42);r.add(o);const a=new Ku(16777215,6056819,0);r.add(a);const l=new ya(14221294,1.15);l.position.set(2.5,4,-3.5),r.add(l);const c=new ya(58879,.85);c.position.set(-4,2,3),r.add(c);const u=new ja(1483594,.85,9);u.position.set(0,-2.1,-1.5),r.add(u);const h=new Ut(48,i.width/i.height,.1,100);h.position.set(0,0,-2.6),h.rotation.set(-Math.PI,0,Math.PI),r.add(h);const d={computerHeight:.75,computerAngle:-Math.PI*.18,computerHorizontal:-.35};let f=null,p=null;function v(G){G.pointerType!=="mouse"&&(f=null,x.x=0,x.y=0)}const x={x:0,y:0},g=new wy,m=new de;function S(G){const Te=n.getBoundingClientRect();m.x=(G.clientX-Te.left)/Te.width*2-1,m.y=-((G.clientY-Te.top)/Te.height)*2+1}const _=new ot({canvas:n,alpha:!0,antialias:!0});_.setClearColor(0,0),_.setSize(i.width,i.height),_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputEncoding=bn;let b;function R(G,Te){h.aspect=G/Te,h.updateProjectionMatrix(),_.setSize(G,Te),b==null||b.resize(G,Te)}window.addEventListener("resize",()=>{Ph=document.documentElement.clientHeight,i.width=document.documentElement.clientWidth,i.height=window.innerHeight,R(i.width,i.height),i.portraitOffset=pn(i.height/i.width,[.8,1.8],[0,2.5])},{passive:!0});const M=Ax(s,_),P=Nx(M.screenRenderEngine.material,s.environmentMapTexture);r.add(P.group),b=Vx(i.width,i.height,()=>{ro(),window.dispatchEvent(new CustomEvent("crt-game-command",{detail:{action:"stop"}})),M.screenRenderEngine.isPoweredOn()||B(!0)}),window.addEventListener("crt-game-command",G=>{const Te=G.detail;(Te==null?void 0:Te.action)==="start"&&(b!=null&&b.isActive()&&b.stop(),M.screenRenderEngine.isPoweredOn()||B(!0))});function V(G){const Te=G==="light";r.fog=new Wr(Te?15922675:264455,Te?.032:.055),Te?(o.color.setHex(16777215),o.intensity=.18,a.color.setHex(16777215),a.groundColor.setHex(6583435),a.intensity=.72,l.color.setHex(16777215),l.intensity=.85,c.color.setHex(14412542),c.intensity=.48,u.color.setHex(9741240),u.intensity=.12):(o.color.setHex(8978384),o.intensity=.42,a.intensity=0,l.color.setHex(14221294),l.intensity=1.15,c.color.setHex(58879),c.intensity=.85,u.color.setHex(1483594),u.intensity=.85),P.setTheme(G),M.setTheme(G)}V(on()),el(V);const F=document.getElementById("crt-hardware-hud"),C=document.getElementById("crt-term-scroll-hud"),j=document.getElementById("term-scroll-up"),z=document.getElementById("term-scroll-down");function k(G,Te){if(!G)return;let Je;const We=()=>{window.dispatchEvent(new CustomEvent("crt-terminal-scroll",{detail:{lines:Te}}))},at=()=>{Je!==void 0&&(window.clearInterval(Je),Je=void 0)};G.addEventListener("pointerdown",Qe=>{Qe.stopPropagation(),We(),at(),Je=window.setInterval(We,95)}),G.addEventListener("pointerup",at),G.addEventListener("pointerleave",at),G.addEventListener("pointercancel",at),G.addEventListener("click",Qe=>Qe.stopPropagation())}k(j,-2),k(z,2);const W=document.getElementById("crt-power-btn"),O=document.getElementById("crt-power-label"),Y=document.getElementById("crt-speaker-hud"),ue=document.getElementById("spk-mute-btn"),K=document.getElementById("spk-vol-down"),le=document.getElementById("spk-vol-up"),fe=document.getElementById("spk-vol-label"),Ee=document.getElementById("spk-music-btn"),te=document.getElementById("spk-music-icon"),I=document.getElementById("spk-eq-btn"),J=document.getElementById("crt-eq-drawer"),A=document.getElementById("eq-reset-btn"),Q=document.getElementById("eq-close-btn"),ce=document.getElementById("music-prev-btn"),ne=document.getElementById("music-toggle-btn"),xe=document.getElementById("music-next-btn"),Be=document.getElementById("music-play-icon"),H=document.getElementById("music-track-name"),D=document.getElementById("eq-bass-slider"),U=document.getElementById("eq-treble-slider"),w=document.getElementById("eq-bass-val"),N=document.getElementById("eq-treble-val"),T=document.getElementById("eq-bass-down"),y=document.getElementById("eq-bass-up"),$=document.getElementById("eq-treble-down"),se=document.getElementById("eq-treble-up"),pe=Array.from(document.querySelectorAll("#spk-vol-bars .spk-bar"));let ve;function Fe(G){return`${G>0?"+":""}${G}dB`}function Se(G){J&&(J.dataset.open=G?"true":"false"),I&&I.setAttribute("aria-expanded",G?"true":"false")}function Ie(G){const Te=G.muted||G.volume===0;Y&&(Y.dataset.muted=Te?"true":"false",Y.dataset.playing=G.musicPlaying?"true":"false"),ue&&ue.setAttribute("aria-pressed",Te?"true":"false"),fe&&(fe.textContent=Te?"MUTE":`${G.volume}%`);const Je=Te?0:Math.ceil(G.volume/100*5);pe.forEach((at,Qe)=>{at.classList.toggle("is-lit",Qe<Je)});const We=G.musicPlaying?"❚❚":"▶";te&&(te.textContent=We),Be&&(Be.textContent=We),Ee&&Ee.setAttribute("aria-pressed",G.musicPlaying?"true":"false"),ne&&ne.setAttribute("aria-pressed",G.musicPlaying?"true":"false"),H&&(H.textContent=G.track.name),D&&(D.value=String(G.bass)),U&&(U.value=String(G.treble)),w&&(w.textContent=Fe(G.bass)),N&&(N.textContent=Fe(G.treble))}Ie(tn()),yh(G=>Ie(G)),Ee==null||Ee.addEventListener("click",G=>{G.stopPropagation(),Aa()}),I==null||I.addEventListener("click",G=>{G.stopPropagation();const Te=(J==null?void 0:J.dataset.open)==="true";Se(!Te)}),Q==null||Q.addEventListener("click",G=>{G.stopPropagation(),Se(!1)}),A==null||A.addEventListener("click",G=>{G.stopPropagation(),vh()}),ce==null||ce.addEventListener("click",G=>{G.stopPropagation(),_h()}),ne==null||ne.addEventListener("click",G=>{G.stopPropagation(),Aa()}),xe==null||xe.addEventListener("click",G=>{G.stopPropagation(),xh()}),D==null||D.addEventListener("input",()=>{eo(Number(D.value))}),U==null||U.addEventListener("input",()=>{no(Number(U.value))}),T==null||T.addEventListener("click",G=>{G.stopPropagation(),to(-2)}),y==null||y.addEventListener("click",G=>{G.stopPropagation(),to(2)}),$==null||$.addEventListener("click",G=>{G.stopPropagation(),io(-2)}),se==null||se.addEventListener("click",G=>{G.stopPropagation(),io(2)}),window.addEventListener("crt-eq-toggle",G=>{const Te=G.detail,Je=(J==null?void 0:J.dataset.open)==="true";Se((Te==null?void 0:Te.open)??!Je)}),ue==null||ue.addEventListener("click",G=>{G.stopPropagation(),Ks(!0)}),K==null||K.addEventListener("click",G=>{G.stopPropagation(),ei(-10,!0)}),le==null||le.addEventListener("click",G=>{G.stopPropagation(),ei(10,!0)}),pe.forEach(G=>{G.addEventListener("click",Te=>{Te.stopPropagation();const Je=Number(G.dataset.level||"0");nl(Je,!0)})});function Pe(G){W&&(W.dataset.power=G?"on":"off",W.setAttribute("aria-pressed",G?"true":"false")),O&&(O.textContent=G?"CRT PWR: ON":"CRT PWR: OFF")}function B(G,Te=!1){ve&&(window.clearTimeout(ve),ve=void 0),Te||$y(G),M.screenRenderEngine.setPower(G),Pe(G),G||(ro(),b!=null&&b.isActive()&&window.setTimeout(()=>{M.screenRenderEngine.isPoweredOn()||b==null||b.stop()},360))}function _e(){const G=!M.screenRenderEngine.isPoweredOn();B(G)}function ie(){B(!1),ve=window.setTimeout(()=>{B(!0)},750)}Pe(!0),W&&W.addEventListener("click",G=>{G.stopPropagation(),_e()}),window.addEventListener("crt-power-command",G=>{const Te=G.detail;Te&&(Te.action==="off"?B(!1):Te.action==="on"?B(!0):Te.action==="toggle"?_e():Te.action==="reboot"&&ie())});const Ae=[P.powerBtnMesh,P.volDownBtnMesh,P.volUpBtnMesh,P.muteBtnMesh];n.addEventListener("pointermove",G=>{if(v(G),f)x.x+=(G.clientX-f.x)/(window.innerWidth*.5),x.x=pn(x.x,[-1,1],[-1,1]),x.y+=(G.clientY-f.y)/(window.innerHeight*.5),x.y=pn(x.y,[-1,1],[-1,1]),f={x:G.clientX,y:G.clientY};else if(G.pointerType==="mouse"){S(G),g.setFromCamera(m,h);const Te=g.intersectObjects(Ae,!1);n.style.cursor=Te.length>0?"pointer":"default"}},{passive:!0}),n.addEventListener("pointerdown",G=>{p={x:G.clientX,y:G.clientY},v(G),f={x:G.clientX,y:G.clientY}},{passive:!0}),n.addEventListener("pointerup",G=>{if(p&&Math.hypot(G.clientX-p.x,G.clientY-p.y)<8){S(G),g.setFromCamera(m,h);const Je=g.intersectObjects(Ae,!1);if(Je.length>0){const We=Je[0].object;We===P.powerBtnMesh?_e():We===P.volDownBtnMesh?ei(-10,!0):We===P.volUpBtnMesh?ei(10,!0):We===P.muteBtnMesh&&Ks(!0)}}p=null}),document.addEventListener("pointerup",G=>{v(G),f=null},{passive:!0});const be=new sh,Ge=()=>{e.begin();const G=Ey(),Te=be.getElapsedTime(),Je=pn(jn,[0,1],[0,1]);h.position.z=pn(jn,[0,1],[-2.55-i.portraitOffset,-7.2-i.portraitOffset]),P.group.position.x=d.computerHorizontal*Je,P.group.position.y=pn(jn,[0,1],[0,d.computerHeight]),P.group.rotation.y=d.computerAngle*Je+Math.sin(Te*.35)*.03*Je,P.group.rotation.x=pn(jn,[0,1],[0,.14]),h.position.x=x.x*pn(jn,[0,1],[.25,3.2])*.1+h.position.x*.9,h.position.y=x.y*pn(jn,[0,1],[.25,1.2])*.1+h.position.y*.9,h.lookAt(new L(0,-.1*Je,0));const We=pn(jn,[1.2,1.75],[1,0]);n.style.opacity=`${We}`,n.style.pointerEvents=We<=.05?"none":"auto",F&&(F.style.opacity=`${We}`,F.style.pointerEvents=We<=.05?"none":"auto"),C&&(C.style.opacity=`${We}`,C.style.pointerEvents=We<=.05?"none":"auto");const at=M.screenRenderEngine.getPowerLevel(),Qe=tn();M.tick(G,Te),P.tick(Te,at,{volume:Qe.volume,muted:Qe.muted,activity:Qe.activity,bassEnergy:Qe.bassEnergy,trebleEnergy:Qe.trebleEnergy,streaming:!!(b!=null&&b.isActive())}),b==null||b.tick(h,P.group,We,at),_.setRenderTarget(null),_.render(r,h),e.end(),window.requestAnimationFrame(Ge)};window.requestAnimationFrame(Ge)})}function qx(){const s=document.getElementById("binary-bg");if(!s)return;const e=s.getContext("2d");if(!e)return;let t=on();const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=15,r=22,o=["0","1","0","1","0","1","1","0","0","1","01","10","11","00","A","F","E","C"];let a=0,l=0,c=[];function u(){return o[Math.floor(Math.random()*o.length)]}function h(){if(!s||!e)return;const g=Math.min(window.devicePixelRatio||1,2);a=window.innerWidth,l=window.innerHeight,s.width=Math.floor(a*g),s.height=Math.floor(l*g),s.style.width=`${a}px`,s.style.height=`${l}px`,e.setTransform(g,0,0,g,0,0);const m=Math.ceil(a/r),S=Math.ceil(l/i)+12;c=Array.from({length:m},()=>{const _=10+Math.floor(Math.random()*18);return{y:Math.random()*(S+_)-_,speed:.14+Math.random()*.28,length:_,bright:Math.random()>.65,chars:Array.from({length:S+24},u)}})}h(),window.addEventListener("resize",h,{passive:!0});let d=1;function f(){const g=window.scrollY/Math.max(1,window.innerHeight);d=Math.max(.28,Math.min(1,1-(g-1.1)*.65))}f(),window.addEventListener("scroll",f,{passive:!0});let p=performance.now(),v=0;function x(g){if(!e)return;const m=Math.min(.05,(g-p)/1e3);p=g,v++,e.clearRect(0,0,a,l),e.font=`500 ${i}px "Share Tech Mono", "IBM Plex Mono", monospace`,e.textAlign="center",e.textBaseline="top";const S=m*60;for(let _=0;_<c.length;_++){const b=c[_],R=_*r+r*.5,M=Math.floor(b.y);for(let P=0;P<b.length;P++){const V=M-P,F=V*i;if(F<-i||F>l+i)continue;const C=(V%b.chars.length+b.chars.length)%b.chars.length;!n&&v%9===0&&Math.random()<.035&&(b.chars[C]=u());const j=1-P/b.length;let z=j*j*(b.bright?.42:.24)*d;if(t==="light"){const k=j*j*(b.bright?.26:.14)*d;P===0?e.fillStyle=`rgba(0, 119, 153, ${(.52*d).toFixed(3)})`:P===1?e.fillStyle=`rgba(11, 122, 62, ${(.36*d).toFixed(3)})`:e.fillStyle=`rgba(15, 95, 52, ${k.toFixed(3)})`}else P===0?e.fillStyle=`rgba(175, 255, 205, ${(.72*d).toFixed(3)})`:P===1?e.fillStyle=`rgba(51, 255, 102, ${(.52*d).toFixed(3)})`:e.fillStyle=`rgba(34, 197, 94, ${z.toFixed(3)})`;e.fillText(b.chars[C],R,F)}n||(b.y+=b.speed*S,(b.y-b.length)*i>l+40&&(b.y=-Math.random()*14,b.speed=.14+Math.random()*.28,b.length=10+Math.floor(Math.random()*18),b.bright=Math.random()>.65))}n||window.requestAnimationFrame(x)}el(g=>{t=g,n&&window.requestAnimationFrame(x)}),window.requestAnimationFrame(x)}const Ih=on();Qs(Ih);const Ur=document.getElementById("theme-toggle-btn"),Yc=document.getElementById("theme-toggle-label");function Dh(s){const e=s==="light";Ur&&(Ur.setAttribute("aria-pressed",e?"true":"false"),Ur.setAttribute("title",e?"Switch to Dark Terminal mode":"Switch to White Terminal mode")),Yc&&(Yc.textContent=e?"DARK TERM":"WHITE TERM")}Dh(Ih);el(Dh);Ur&&Ur.addEventListener("click",s=>{s.stopPropagation(),uh()});qx();Wx();const jc=document.documentElement,Zc=document.getElementById("scroll-progress-bar"),Jc=document.getElementById("hud-percent"),Qc=document.getElementById("hud-section"),Xx=Array.from(document.querySelectorAll("section[data-section]")),yo=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let Ra=!1;function Bh(){Ra=!1;const s=window.scrollY;jc.dataset.scroll=s>10?"true":"false";const e=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),t=Math.min(1,Math.max(0,s/e));if(Zc&&(Zc.style.transform=`scaleX(${t})`),Jc&&(Jc.textContent=`${String(Math.round(t*100)).padStart(2,"0")}%`),yo||jc.style.setProperty("--scroll-bg-y",`${-(s*.12).toFixed(1)}px`),Qc){let n="TERMINAL";const i=window.innerHeight*.45;for(const r of Xx)r.getBoundingClientRect().top<=i&&(n=r.dataset.section||n);Qc.textContent=n}}function Fh(){Ra||(Ra=!0,window.requestAnimationFrame(Bh))}Bh();window.addEventListener("scroll",Fh,{passive:!0});window.addEventListener("resize",Fh,{passive:!0});document.querySelectorAll(".cascade-skills").forEach(s=>{s.querySelectorAll("li").forEach((e,t)=>{e.style.setProperty("--i",String(t))})});const Kc="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>";function $x(s){const e=s.dataset.text||s.textContent||"";if(yo||!e)return;let t=0;const n=e.length*2.5,i=window.setInterval(()=>{const r=Math.floor(t/2.5);let o="";for(let a=0;a<e.length;a++)a<r||e[a]===" "?o+=e[a]:o+=Kc[Math.floor(Math.random()*Kc.length)];s.textContent=o,t++,t>=n&&(s.textContent=e,window.clearInterval(i))},26)}function Yx(s){const e=Number(s.dataset.countTarget),t=s.dataset.prefix||"",n=s.dataset.suffix||"";if(yo||Number.isNaN(e))return;const i=700,r=performance.now();function o(a){const l=Math.min(1,(a-r)/i),c=1-Math.pow(1-l,3),u=Math.max(1,Math.round(e*c));s.textContent=`${t}${u}${n}`,l<1?window.requestAnimationFrame(o):s.textContent=`${t}${e}${n}`}window.requestAnimationFrame(o)}const eu=document.querySelectorAll(".reveal, .reveal-left, .reveal-scale");if(yo||!("IntersectionObserver"in window))eu.forEach(s=>s.classList.add("is-visible"));else{const s=new IntersectionObserver(e=>{for(const t of e){if(!t.isIntersecting)continue;const n=t.target;n.classList.add("is-visible"),n.classList.contains("decode-heading")&&$x(n);const i=n.querySelector("[data-count-target]");i&&Yx(i),s.unobserve(n)}},{threshold:.14,rootMargin:"0px 0px -40px 0px"});eu.forEach(e=>s.observe(e))}

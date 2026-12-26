var Oh=Object.defineProperty;var Hh=(s,e,t)=>e in s?Oh(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Rn=(s,e,t)=>(Hh(s,typeof e!="symbol"?e+"":e,t),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ru="134",Gh=0,ol=1,Vh=2,su=1,Wh=2,Cr=3,Hr=0,Lt=1,er=2,ou=1,ni=0,wi=1,Gr=2,al=3,ll=4,qh=5,Xi=100,Xh=101,jh=102,cl=103,ul=104,$h=200,Yh=201,Jh=202,Zh=203,au=204,lu=205,Qh=206,Kh=207,ed=208,td=209,nd=210,id=0,rd=1,sd=2,ca=3,od=4,ad=5,ld=6,cd=7,lo=0,ud=1,hd=2,bi=0,dd=1,fd=2,pd=3,md=4,gd=5,cu=300,Qr=301,Kr=302,ua=303,ha=304,co=306,Da=307,da=1e3,rn=1001,fa=1002,Rt=1003,hl=1004,dl=1005,Et=1006,vd=1007,uo=1008,ai=1009,yd=1010,xd=1011,qs=1012,_d=1013,Gs=1014,ei=1015,Zi=1016,wd=1017,bd=1018,Md=1019,Dr=1020,Sd=1021,ii=1022,Ut=1023,Td=1024,Ed=1025,Ad=Ut,Qi=1026,Vr=1027,Cd=1028,Ld=1029,Rd=1030,Pd=1031,Id=1032,Dd=1033,fl=33776,pl=33777,ml=33778,gl=33779,vl=35840,yl=35841,xl=35842,_l=35843,Bd=36196,wl=37492,bl=37496,Nd=37808,Fd=37809,kd=37810,zd=37811,Ud=37812,Od=37813,Hd=37814,Gd=37815,Vd=37816,Wd=37817,qd=37818,Xd=37819,jd=37820,$d=37821,Yd=36492,Jd=37840,Zd=37841,Qd=37842,Kd=37843,ef=37844,tf=37845,nf=37846,rf=37847,sf=37848,of=37849,af=37850,lf=37851,cf=37852,uf=37853,hf=2200,df=2201,ff=2202,Xs=2300,js=2301,wo=2302,ji=2400,$i=2401,$s=2402,Ba=2500,uu=2501,pf=0,qt=3e3,Sn=3001,Na=3007,Fa=3002,mf=3003,hu=3004,du=3005,fu=3006,gf=3200,vf=3201,sr=0,yf=1,bo=7680,xf=519,Wr=35044,Ys=35048,Ml="300 es";class Mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Mo=Math.PI/180,pa=180/Math.PI,Bt=[];for(let s=0;s<256;s++)Bt[s]=(s<16?"0":"")+s.toString(16);const _f=typeof crypto<"u"&&"randomUUID"in crypto;function Mn(){if(_f)return crypto.randomUUID().toUpperCase();const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[s&255]+Bt[s>>8&255]+Bt[s>>16&255]+Bt[s>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toUpperCase()}function nn(s,e,t){return Math.max(e,Math.min(t,s))}function wf(s,e){return(s%e+e)%e}function So(s,e,t){return(1-t)*s+t*e}function Sl(s){return(s&s-1)===0&&s!==0}function bf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}class pe{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}pe.prototype.isVector2=!0;class kt{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],v=i[0],x=i[3],g=i[6],m=i[1],S=i[4],_=i[7],M=i[2],P=i[5],b=i[8];return r[0]=o*v+a*m+l*M,r[3]=o*x+a*S+l*P,r[6]=o*g+a*_+l*b,r[1]=c*v+u*m+h*M,r[4]=c*x+u*S+h*P,r[7]=c*g+u*_+h*b,r[2]=d*v+f*m+p*M,r[5]=d*x+f*S+p*P,r[8]=d*g+f*_+p*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=t,n[4]*=t,n[7]*=t,this}rotate(e){const t=Math.cos(e),n=Math.sin(e),i=this.elements,r=i[0],o=i[3],a=i[6],l=i[1],c=i[4],u=i[7];return i[0]=t*r+n*l,i[3]=t*o+n*c,i[6]=t*a+n*u,i[1]=-n*r+t*l,i[4]=-n*o+t*c,i[7]=-n*a+t*u,this}translate(e,t){const n=this.elements;return n[0]+=e*n[2],n[3]+=e*n[5],n[6]+=e*n[8],n[1]+=t*n[2],n[4]+=t*n[5],n[7]+=t*n[8],this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}kt.prototype.isMatrix3=!0;function pu(s){if(s.length===0)return-1/0;let e=s[0];for(let t=1,n=s.length;t<n;++t)s[t]>e&&(e=s[t]);return e}function ho(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tl(s,e=0){let t=3735928559^e,n=1103547991^e;for(let i=0,r;i<s.length;i++)r=s.charCodeAt(i),t=Math.imul(t^r,2654435761),n=Math.imul(n^r,1597334677);return t=Math.imul(t^t>>>16,2246822507)^Math.imul(n^n>>>13,3266489909),n=Math.imul(n^n>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),4294967296*(2097151&n)+(t>>>0)}let Ai;class or{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ai===void 0&&(Ai=ho("canvas")),Ai.width=e.width,Ai.height=e.height;const n=Ai.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ai}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}}let Mf=0;class Ot extends Mi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=rn,i=rn,r=Et,o=uo,a=Ut,l=ai,c=1,u=qt){super(),Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Mn(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){const i=this.image;if(i.uuid===void 0&&(i.uuid=Mn()),!t&&e.images[i.uuid]===void 0){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(To(i[o].image)):r.push(To(i[o]))}else r=To(i);e.images[i.uuid]={uuid:i.uuid,url:r}}n.image=i.uuid}return JSON.stringify(this.userData)!=="{}"&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case da:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case da:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}}Ot.DEFAULT_IMAGE=void 0;Ot.DEFAULT_MAPPING=cu;Ot.prototype.isTexture=!0;function To(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?or.getDataURL(s):s.data?{data:Array.prototype.slice.call(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}class ht{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],x=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,_=(f+1)/2,M=(g+1)/2,P=(u+d)/4,b=(h+v)/4,I=(p+x)/4;return S>_&&S>M?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=P/n,r=b/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=P/i,r=I/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=b/r,i=I/r),this.set(n,i,r,t),this}let m=Math.sqrt((x-p)*(x-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(m)<.001&&(m=1),this.x=(x-p)/m,this.y=(h-v)/m,this.z=(d-u)/m,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}ht.prototype.isVector4=!0;class Wt extends Mi{constructor(e,t,n={}){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.texture=new Ot(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.image={width:e,height:t,depth:1},this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Et,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.image={...this.texture.image},this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}Wt.prototype.isWebGLRenderTarget=!0;class Sf extends Wt{constructor(e,t,n){super(e,t);const i=this.texture;this.texture=[];for(let r=0;r<n;r++)this.texture[r]=i.clone()}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.texture.length;i<r;i++)this.texture[i].image.width=e,this.texture[i].image.height=t,this.texture[i].image.depth=n;this.dispose()}return this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t),this}copy(e){this.dispose(),this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.set(0,0,this.width,this.height),this.scissor.set(0,0,this.width,this.height),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this.texture.length=0;for(let t=0,n=e.texture.length;t<n;t++)this.texture[t]=e.texture[t].clone();return this}}Sf.prototype.isWebGLMultipleRenderTargets=!0;class mu extends Wt{constructor(e,t,n){super(e,t,n),this.samples=4}copy(e){return super.copy.call(this,e),this.samples=e.samples,this}}mu.prototype.isWebGLMultisampleRenderTarget=!0;class Yt{constructor(e=0,t=0,n=0,i=1){this._x=e,this._y=t,this._z=n,this._w=i}static slerp(e,t,n,i){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(e,t,i)}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==p){let x=1-a;const g=l*d+c*f+u*p+h*v,m=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){const M=Math.sqrt(S),P=Math.atan2(M,g*m);x=Math.sin(x*P)/M,a=Math.sin(a*P)/M}const _=a*m;if(l=l*x+d*_,c=c*x+f*_,u=u*x+p*_,h=h*x+v*_,x===1-a){const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}Yt.prototype.isQuaternion=!0;class R{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(El.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(El.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*i-a*n,u=l*n+a*t-r*i,h=l*i+r*n-o*t,d=-r*t-o*n-a*i;return this.x=c*l+d*-r+u*-a-h*-o,this.y=u*l+d*-o+h*-r-c*-a,this.z=h*l+d*-a+c*-o-u*-r,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eo.copy(this).projectOnVector(e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}R.prototype.isVector3=!0;const Eo=new R,El=new Yt;class yn{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){const u=e[l],h=e[l+1],d=e[l+2];u<t&&(t=u),h<n&&(n=h),d<i&&(i=d),u>r&&(r=u),h>o&&(o=h),d>a&&(a=d)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){const u=e.getX(l),h=e.getY(l),d=e.getZ(l);u<t&&(t=u),h<n&&(n=h),d<i&&(i=d),u>r&&(r=u),h>o&&(o=h),d>a&&(a=d)}return this.min.set(t,n,i),this.max.set(r,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);const t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox),Ao.applyMatrix4(e.matrixWorld),this.union(Ao));const n=e.children;for(let i=0,r=n.length;i<r;i++)this.expandByObject(n[i]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,mr),mr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),rs.subVectors(this.max,gr),Ci.subVectors(e.a,gr),Li.subVectors(e.b,gr),Ri.subVectors(e.c,gr),Gn.subVectors(Li,Ci),Vn.subVectors(Ri,Li),fi.subVectors(Ci,Ri);let t=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-fi.z,fi.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,fi.z,0,-fi.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-fi.y,fi.x,0];return!Co(t,Ci,Li,Ri,rs)||(t=[1,0,0,0,1,0,0,0,1],!Co(t,Ci,Li,Ri,rs))?!1:(ss.crossVectors(Gn,Vn),t=[ss.x,ss.y,ss.z],Co(t,Ci,Li,Ri,rs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return mr.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(mr).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}yn.prototype.isBox3=!0;const Pn=[new R,new R,new R,new R,new R,new R,new R,new R],mr=new R,Ao=new yn,Ci=new R,Li=new R,Ri=new R,Gn=new R,Vn=new R,fi=new R,gr=new R,rs=new R,ss=new R,pi=new R;function Co(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){pi.fromArray(s,r);const a=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=e.dot(pi),c=t.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Tf=new yn,Al=new R,Lo=new R,Ro=new R;class ar{constructor(e=new R,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Tf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){Ro.subVectors(e,this.center);const t=Ro.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.add(Ro.multiplyScalar(i/n)),this.radius+=i}return this}union(e){return Lo.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(Al.copy(e.center).add(Lo)),this.expandByPoint(Al.copy(e.center).sub(Lo)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new R,Po=new R,os=new R,Wn=new R,Io=new R,as=new R,Do=new R;class Si{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.direction).multiplyScalar(t).add(this.origin),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Po.copy(e).add(t).multiplyScalar(.5),os.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Po);const r=e.distanceTo(t)*.5,o=-this.direction.dot(os),a=Wn.dot(this.direction),l=-Wn.dot(os),c=Wn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(h).add(this.origin),i&&i.copy(os).multiplyScalar(d).add(Po),f}intersectSphere(e,t){In.subVectors(e.center,this.origin);const n=In.dot(this.direction),i=In.dot(In)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return a<0&&l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||n!==n)&&(n=r),(o<i||i!==i)&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,r){Io.subVectors(t,e),as.subVectors(n,e),Do.crossVectors(Io,as);let o=this.direction.dot(Do),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,e);const l=a*this.direction.dot(as.crossVectors(Wn,as));if(l<0)return null;const c=a*this.direction.dot(Io.cross(Wn));if(c<0||l+c>o)return null;const u=-a*Wn.dot(Do);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,r,o,a,l,c,u,h,d,f,p,v,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),o=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,p=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-v*h}else if(e.order==="XZY"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ef,e,Af)}lookAt(e,t,n){const i=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),qn.crossVectors(n,en),qn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),qn.crossVectors(n,en)),qn.normalize(),ls.crossVectors(en,qn),i[0]=qn.x,i[4]=ls.x,i[8]=en.x,i[1]=qn.y,i[5]=ls.y,i[9]=en.y,i[2]=qn.z,i[6]=ls.z,i[10]=en.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],v=n[6],x=n[10],g=n[14],m=n[3],S=n[7],_=n[11],M=n[15],P=i[0],b=i[4],I=i[8],X=i[12],z=i[1],L=i[5],Z=i[9],U=i[13],O=i[2],$=i[6],W=i[10],J=i[14],oe=i[3],Ee=i[7],Ne=i[11],ce=i[15];return r[0]=o*P+a*z+l*O+c*oe,r[4]=o*b+a*L+l*$+c*Ee,r[8]=o*I+a*Z+l*W+c*Ne,r[12]=o*X+a*U+l*J+c*ce,r[1]=u*P+h*z+d*O+f*oe,r[5]=u*b+h*L+d*$+f*Ee,r[9]=u*I+h*Z+d*W+f*Ne,r[13]=u*X+h*U+d*J+f*ce,r[2]=p*P+v*z+x*O+g*oe,r[6]=p*b+v*L+x*$+g*Ee,r[10]=p*I+v*Z+x*W+g*Ne,r[14]=p*X+v*U+x*J+g*ce,r[3]=m*P+S*z+_*O+M*oe,r[7]=m*b+S*L+_*$+M*Ee,r[11]=m*I+S*Z+_*W+M*Ne,r[15]=m*X+S*U+_*J+M*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],v=e[7],x=e[11],g=e[15];return p*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+x*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+g*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],v=e[13],x=e[14],g=e[15],m=h*x*c-v*d*c+v*l*f-a*x*f-h*l*g+a*d*g,S=p*d*c-u*x*c-p*l*f+o*x*f+u*l*g-o*d*g,_=u*v*c-p*h*c+p*a*f-o*v*f-u*a*g+o*h*g,M=p*h*l-u*v*l-p*a*d+o*v*d+u*a*x-o*h*x,P=t*m+n*S+i*_+r*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/P;return e[0]=m*b,e[1]=(v*d*r-h*x*r-v*i*f+n*x*f+h*i*g-n*d*g)*b,e[2]=(a*x*r-v*l*r+v*i*c-n*x*c-a*i*g+n*l*g)*b,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*b,e[4]=S*b,e[5]=(u*x*r-p*d*r+p*i*f-t*x*f-u*i*g+t*d*g)*b,e[6]=(p*l*r-o*x*r-p*i*c+t*x*c+o*i*g-t*l*g)*b,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*f+t*l*f)*b,e[8]=_*b,e[9]=(p*h*r-u*v*r-p*n*f+t*v*f+u*n*g-t*h*g)*b,e[10]=(o*v*r-p*a*r+p*n*c-t*v*c-o*n*g+t*a*g)*b,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*b,e[12]=M*b,e[13]=(u*v*i-p*h*i+p*n*d-t*v*d-u*n*x+t*h*x)*b,e[14]=(p*a*i-o*v*i-p*n*l+t*v*l+o*n*x-t*a*x)*b,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*b,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,v=o*u,x=o*h,g=a*h,m=l*c,S=l*u,_=l*h,M=n.x,P=n.y,b=n.z;return i[0]=(1-(v+g))*M,i[1]=(f+_)*M,i[2]=(p-S)*M,i[3]=0,i[4]=(f-_)*P,i[5]=(1-(d+g))*P,i[6]=(x+m)*P,i[7]=0,i[8]=(p+S)*b,i[9]=(x-m)*b,i[10]=(1-(d+v))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Pi.set(i[0],i[1],i[2]).length();const o=Pi.set(i[4],i[5],i[6]).length(),a=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],hn.copy(this);const c=1/r,u=1/o,h=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,t.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o){o===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");const a=this.elements,l=2*r/(t-e),c=2*r/(n-i),u=(t+e)/(t-e),h=(n+i)/(n-i),d=-(o+r)/(o-r),f=-2*o*r/(o-r);return a[0]=l,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=c,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,r,o){const a=this.elements,l=1/(t-e),c=1/(n-i),u=1/(o-r),h=(t+e)*l,d=(n+i)*c,f=(o+r)*u;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=-2*u,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}We.prototype.isMatrix4=!0;const Pi=new R,hn=new We,Ef=new R(0,0,0),Af=new R(1,1,1),qn=new R,ls=new R,en=new R,Cl=new We,Ll=new Yt;class lr{constructor(e=0,t=0,n=0,i=lr.DefaultOrder){this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new R(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}lr.prototype.isEuler=!0;lr.DefaultOrder="XYZ";lr.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class gu{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}}let Cf=0;const Rl=new R,Ii=new Yt,Dn=new We,cs=new R,vr=new R,Lf=new R,Rf=new Yt,Pl=new R(1,0,0),Il=new R(0,1,0),Dl=new R(0,0,1),Pf={type:"added"},Bl={type:"removed"};class at extends Mi{constructor(){super(),Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=at.DefaultUp.clone();const e=new R,t=new lr,n=new Yt,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new kt}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=at.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(Pl,e)}rotateY(e){return this.rotateOnAxis(Il,e)}rotateZ(e){return this.rotateOnAxis(Dl,e)}translateOnAxis(e,t){return Rl.copy(e).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pl,e)}translateY(e){return this.translateOnAxis(Il,e)}translateZ(e){return this.translateOnAxis(Dl,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cs.copy(e):cs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(vr,cs,this.up):Dn.lookAt(cs,vr,this.up),this.quaternion.setFromRotationMatrix(Dn),i&&(Dn.extractRotation(i.matrixWorld),Ii.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Pf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bl)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(Bl)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Lf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}at.DefaultUp=new R(0,1,0);at.DefaultMatrixAutoUpdate=!0;at.prototype.isObject3D=!0;const dn=new R,Bn=new R,Bo=new R,Nn=new R,Di=new R,Bi=new R,Nl=new R,No=new R,Fo=new R,ko=new R;class Pt{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){dn.subVectors(i,t),Bn.subVectors(n,t),Bo.subVectors(e,t);const o=dn.dot(dn),a=dn.dot(Bn),l=dn.dot(Bo),c=Bn.dot(Bn),u=Bn.dot(Bo),h=o*c-a*a;if(h===0)return r.set(-2,-1,-1);const d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Nn),Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getUV(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Nn),l.set(0,0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),Bn.subVectors(e,t),dn.cross(Bn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),dn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pt.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Pt.getUV(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Pt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Di.subVectors(i,n),Bi.subVectors(r,n),No.subVectors(e,n);const l=Di.dot(No),c=Bi.dot(No);if(l<=0&&c<=0)return t.copy(n);Fo.subVectors(e,i);const u=Di.dot(Fo),h=Bi.dot(Fo);if(u>=0&&h<=u)return t.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Di,o);ko.subVectors(e,r);const f=Di.dot(ko),p=Bi.dot(ko);if(p>=0&&f<=p)return t.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Bi,a);const x=u*p-f*h;if(x<=0&&h-u>=0&&f-p>=0)return Nl.subVectors(r,i),a=(h-u)/(h-u+(f-p)),t.copy(i).addScaledVector(Nl,a);const g=1/(x+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(Di,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let If=0;class jt extends Mi{constructor(){super(),Object.defineProperty(this,"id",{value:If++}),this.uuid=Mn(),this.name="",this.type="Material",this.fog=!0,this.blending=wi,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.format=Ut,this.transparent=!1,this.blendSrc=au,this.blendDst=lu,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}if(t==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=n===ou;continue}const i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Hr&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.format!==Ut&&(n.format=this.format),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.fog=e.fog,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.format=e.format,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}jt.prototype.isMaterial=!0;const vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},us={h:0,s:0,l:0};function zo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function Uo(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Oo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}class Pe{constructor(e,t,n){return t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,n){return this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n){if(e=wf(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+t):n+t-n*t,r=2*n-i;this.r=zo(r,i,e+1/3),this.g=zo(r,i,e),this.b=zo(r,i,e-1/3)}return this}setStyle(e){function t(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let i;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(i[1],10))/255,this.g=Math.min(255,parseInt(i[2],10))/255,this.b=Math.min(255,parseInt(i[3],10))/255,t(i[4]),this;if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(i[1],10))/100,this.g=Math.min(100,parseInt(i[2],10))/100,this.b=Math.min(100,parseInt(i[3],10))/100,t(i[4]),this;break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const a=parseFloat(i[1])/360,l=parseInt(i[2],10)/100,c=parseInt(i[3],10)/100;return t(i[4]),this.setHSL(a,l,c)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const i=n[1],r=i.length;if(r===3)return this.r=parseInt(i.charAt(0)+i.charAt(0),16)/255,this.g=parseInt(i.charAt(1)+i.charAt(1),16)/255,this.b=parseInt(i.charAt(2)+i.charAt(2),16)/255,this;if(r===6)return this.r=parseInt(i.charAt(0)+i.charAt(1),16)/255,this.g=parseInt(i.charAt(2)+i.charAt(3),16)/255,this.b=parseInt(i.charAt(4)+i.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){const t=vu[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){const n=t>0?1/t:1;return this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){const t=this.r,n=this.g,i=this.b,r=Math.max(t,n,i),o=Math.min(t,n,i);let a,l;const c=(o+r)/2;if(o===r)a=0,l=0;else{const u=r-o;switch(l=c<=.5?u/(r+o):u/(2-r-o),r){case t:a=(n-i)/u+(n<i?6:0);break;case n:a=(i-t)/u+2;break;case i:a=(t-n)/u+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,n){return this.getHSL(fn),fn.h+=e,fn.s+=t,fn.l+=n,this.setHSL(fn.h,fn.s,fn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fn),e.getHSL(us);const n=So(fn.h,us.h,t),i=So(fn.s,us.s,t),r=So(fn.l,us.l,t);return this.setHSL(n,i,r),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}Pe.NAMES=vu;Pe.prototype.isColor=!0;Pe.prototype.r=1;Pe.prototype.g=1;Pe.prototype.b=1;class Mt extends jt{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this}}Mt.prototype.isMeshBasicMaterial=!0;const ft=new R,hs=new pe;class yt{constructor(e,t,n){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n===!0,this.usage=Wr,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){const t=this.array;let n=0;for(let i=0,r=e.length;i<r;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",i),o=new Pe),t[n++]=o.r,t[n++]=o.g,t[n++]=o.b}return this}copyVector2sArray(e){const t=this.array;let n=0;for(let i=0,r=e.length;i<r;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",i),o=new pe),t[n++]=o.x,t[n++]=o.y}return this}copyVector3sArray(e){const t=this.array;let n=0;for(let i=0,r=e.length;i<r;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",i),o=new R),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z}return this}copyVector4sArray(e){const t=this.array;let n=0;for(let i=0,r=e.length;i<r;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",i),o=new ht),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z,t[n++]=o.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hs.fromBufferAttribute(this,t),hs.applyMatrix3(e),this.setXY(t,hs.x,hs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.x=this.getX(t),ft.y=this.getY(t),ft.z=this.getZ(t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.x=this.getX(t),ft.y=this.getY(t),ft.z=this.getZ(t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.x=this.getX(t),ft.y=this.getY(t),ft.z=this.getZ(t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wr&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}yt.prototype.isBufferAttribute=!0;class yu extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xu extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Df extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}Df.prototype.isFloat16BufferAttribute=!0;class nt extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Bf=0;const an=new We,Ho=new at,Ni=new R,tn=new yn,yr=new yn,Dt=new R;class it extends Mi{constructor(){super(),Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pu(e)>65535?xu:yu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new kt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Ho.lookAt(e),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new nt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(tn.min,yr.min),tn.expandByPoint(Dt),Dt.addVectors(tn.max,yr.max),tn.expandByPoint(Dt)):(tn.expandByPoint(yr.min),tn.expandByPoint(yr.max))}tn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Dt.fromBufferAttribute(a,c),l&&(Ni.fromBufferAttribute(e,c),Dt.add(Ni)),i=Math.max(i,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;t.tangent===void 0&&this.setAttribute("tangent",new yt(new Float32Array(4*a),4));const l=t.tangent.array,c=[],u=[];for(let z=0;z<a;z++)c[z]=new R,u[z]=new R;const h=new R,d=new R,f=new R,p=new pe,v=new pe,x=new pe,g=new R,m=new R;function S(z,L,Z){h.fromArray(i,z*3),d.fromArray(i,L*3),f.fromArray(i,Z*3),p.fromArray(o,z*2),v.fromArray(o,L*2),x.fromArray(o,Z*2),d.sub(h),f.sub(h),v.sub(p),x.sub(p);const U=1/(v.x*x.y-x.x*v.y);isFinite(U)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(U),m.copy(f).multiplyScalar(v.x).addScaledVector(d,-x.x).multiplyScalar(U),c[z].add(g),c[L].add(g),c[Z].add(g),u[z].add(m),u[L].add(m),u[Z].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let z=0,L=_.length;z<L;++z){const Z=_[z],U=Z.start,O=Z.count;for(let $=U,W=U+O;$<W;$+=3)S(n[$+0],n[$+1],n[$+2])}const M=new R,P=new R,b=new R,I=new R;function X(z){b.fromArray(r,z*3),I.copy(b);const L=c[z];M.copy(L),M.sub(b.multiplyScalar(b.dot(L))).normalize(),P.crossVectors(I,L);const U=P.dot(u[z])<0?-1:1;l[z*4]=M.x,l[z*4+1]=M.y,l[z*4+2]=M.z,l[z*4+3]=U}for(let z=0,L=_.length;z<L;++z){const Z=_[z],U=Z.start,O=Z.count;for(let $=U,W=U+O;$<W;$+=3)X(n[$+0]),X(n[$+1]),X(n[$+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,u=new R,h=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));const n=this.attributes;for(const i in n){if(e.attributes[i]===void 0)continue;const o=n[i].array,a=e.attributes[i],l=a.array,c=a.itemSize*t,u=Math.min(l.length,o.length-c);for(let h=0,d=c;h<u;h++,d++)o[d]=l[h]}return this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,p=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new yt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new it,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}it.prototype.isBufferGeometry=!0;const Fl=new We,Fi=new Si,Go=new ar,Xn=new R,jn=new R,$n=new R,Vo=new R,Wo=new R,qo=new R,ds=new R,fs=new R,ps=new R,ms=new pe,gs=new pe,vs=new pe,Xo=new R,ys=new R;class Te extends at{constructor(e=new it,t=new Mt){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),e.ray.intersectsSphere(Go)===!1)||(Fl.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Fl),n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1))return;let o;if(n.isBufferGeometry){const a=n.index,l=n.attributes.position,c=n.morphAttributes.position,u=n.morphTargetsRelative,h=n.attributes.uv,d=n.attributes.uv2,f=n.groups,p=n.drawRange;if(a!==null)if(Array.isArray(i))for(let v=0,x=f.length;v<x;v++){const g=f[v],m=i[g.materialIndex],S=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=S,P=_;M<P;M+=3){const b=a.getX(M),I=a.getX(M+1),X=a.getX(M+2);o=xs(this,m,e,Fi,l,c,u,h,d,b,I,X),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){const S=a.getX(g),_=a.getX(g+1),M=a.getX(g+2);o=xs(this,i,e,Fi,l,c,u,h,d,S,_,M),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let v=0,x=f.length;v<x;v++){const g=f[v],m=i[g.materialIndex],S=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=S,P=_;M<P;M+=3){const b=M,I=M+1,X=M+2;o=xs(this,m,e,Fi,l,c,u,h,d,b,I,X),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){const S=g,_=g+1,M=g+2;o=xs(this,i,e,Fi,l,c,u,h,d,S,_,M),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}Te.prototype.isMesh=!0;function Nf(s,e,t,n,i,r,o,a){let l;if(e.side===Lt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side!==er,a),l===null)return null;ys.copy(a),ys.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ys);return c<t.near||c>t.far?null:{distance:c,point:ys.clone(),object:s}}function xs(s,e,t,n,i,r,o,a,l,c,u,h){Xn.fromBufferAttribute(i,c),jn.fromBufferAttribute(i,u),$n.fromBufferAttribute(i,h);const d=s.morphTargetInfluences;if(r&&d){ds.set(0,0,0),fs.set(0,0,0),ps.set(0,0,0);for(let p=0,v=r.length;p<v;p++){const x=d[p],g=r[p];x!==0&&(Vo.fromBufferAttribute(g,c),Wo.fromBufferAttribute(g,u),qo.fromBufferAttribute(g,h),o?(ds.addScaledVector(Vo,x),fs.addScaledVector(Wo,x),ps.addScaledVector(qo,x)):(ds.addScaledVector(Vo.sub(Xn),x),fs.addScaledVector(Wo.sub(jn),x),ps.addScaledVector(qo.sub($n),x)))}Xn.add(ds),jn.add(fs),$n.add(ps)}s.isSkinnedMesh&&(s.boneTransform(c,Xn),s.boneTransform(u,jn),s.boneTransform(h,$n));const f=Nf(s,e,t,n,Xn,jn,$n,Xo);if(f){a&&(ms.fromBufferAttribute(a,c),gs.fromBufferAttribute(a,u),vs.fromBufferAttribute(a,h),f.uv=Pt.getUV(Xo,Xn,jn,$n,ms,gs,vs,new pe)),l&&(ms.fromBufferAttribute(l,c),gs.fromBufferAttribute(l,u),vs.fromBufferAttribute(l,h),f.uv2=Pt.getUV(Xo,Xn,jn,$n,ms,gs,vs,new pe));const p={a:c,b:u,c:h,normal:new R,materialIndex:0};Pt.getNormal(Xn,jn,$n,p.normal),f.face=p}return f}class Xe extends it{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function p(v,x,g,m,S,_,M,P,b,I,X){const z=_/b,L=M/I,Z=_/2,U=M/2,O=P/2,$=b+1,W=I+1;let J=0,oe=0;const Ee=new R;for(let Ne=0;Ne<W;Ne++){const ce=Ne*L-U;for(let Me=0;Me<$;Me++){const ne=Me*z-Z;Ee[v]=ne*m,Ee[x]=ce*S,Ee[g]=O,c.push(Ee.x,Ee.y,Ee.z),Ee[v]=0,Ee[x]=0,Ee[g]=P>0?1:-1,u.push(Ee.x,Ee.y,Ee.z),h.push(Me/b),h.push(1-Ne/I),J+=1}}for(let Ne=0;Ne<I;Ne++)for(let ce=0;ce<b;ce++){const Me=d+ce+$*Ne,ne=d+ce+$*(Ne+1),B=d+(ce+1)+$*(Ne+1),ee=d+(ce+1)+$*Ne;l.push(Me,ne,ee),l.push(ne,B,ee),oe+=6}a.addGroup(f,oe,X),f+=oe,d+=J}}static fromJSON(e){return new Xe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function tr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ht(s){const e={};for(let t=0;t<s.length;t++){const n=tr(s[t]);for(const i in n)e[i]=n[i]}return e}const Js={clone:tr,merge:Ht};var Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends jt{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=Ff,this.fragmentShader=kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}Vt.prototype.isShaderMaterial=!0;class ka extends at{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}ka.prototype.isCamera=!0;class Gt extends ka{constructor(e=50,t=1,n=.1,i=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}Gt.prototype.isPerspectiveCamera=!0;const ki=90,zi=1;class za extends at{constructor(e,t,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;const i=new Gt(ki,zi,e,t);i.layers=this.layers,i.up.set(0,-1,0),i.lookAt(new R(1,0,0)),this.add(i);const r=new Gt(ki,zi,e,t);r.layers=this.layers,r.up.set(0,-1,0),r.lookAt(new R(-1,0,0)),this.add(r);const o=new Gt(ki,zi,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(new R(0,1,0)),this.add(o);const a=new Gt(ki,zi,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(new R(0,-1,0)),this.add(a);const l=new Gt(ki,zi,e,t);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new R(0,0,1)),this.add(l);const c=new Gt(ki,zi,e,t);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new R(0,0,-1)),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,o,a,l,c]=this.children,u=e.xr.enabled,h=e.getRenderTarget();e.xr.enabled=!1;const d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,r),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=d,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(h),e.xr.enabled=u}}class fo extends Ot{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Qr,super(e,t,n,i,r,o,a,l,c,u),this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}fo.prototype.isCubeTexture=!0;class _u extends Wt{constructor(e,t,n){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=n),super(e,e,t),t=t||{},this.texture=new fo(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Et,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=Ut,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xe(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:ni});r.uniforms.tEquirect.value=t;const o=new Te(i,r),a=t.minFilter;return t.minFilter===uo&&(t.minFilter=Et),new za(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}_u.prototype.isWebGLCubeRenderTarget=!0;const jo=new R,zf=new R,Uf=new kt;class zn{constructor(e=new R(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=jo.subVectors(n,t).cross(zf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){const n=e.delta(jo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(n).multiplyScalar(r).add(e.start)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Uf.getNormalMatrix(e),i=this.coplanarPoint(jo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}zn.prototype.isPlane=!0;const Ui=new ar,_s=new R;class po{constructor(e=new zn,t=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],h=n[7],d=n[8],f=n[9],p=n[10],v=n[11],x=n[12],g=n[13],m=n[14],S=n[15];return t[0].setComponents(a-i,h-l,v-d,S-x).normalize(),t[1].setComponents(a+i,h+l,v+d,S+x).normalize(),t[2].setComponents(a+r,h+c,v+f,S+g).normalize(),t[3].setComponents(a-r,h-c,v-f,S-g).normalize(),t[4].setComponents(a-o,h-u,v-p,S-m).normalize(),t[5].setComponents(a+o,h+u,v+p,S+m).normalize(),this}intersectsObject(e){const t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSprite(e){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(_s.x=i.normal.x>0?e.max.x:e.min.x,_s.y=i.normal.y>0?e.max.y:e.min.y,_s.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_s)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function wu(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Of(s,e){const t=e.isWebGL2,n=new WeakMap;function i(c,u){const h=c.array,d=c.usage,f=s.createBuffer();s.bindBuffer(u,f),s.bufferData(u,h,d),c.onUploadCallback();let p=5126;return h instanceof Float32Array?p=5126:h instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):h instanceof Uint16Array?c.isFloat16BufferAttribute?t?p=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):p=5123:h instanceof Int16Array?p=5122:h instanceof Uint32Array?p=5125:h instanceof Int32Array?p=5124:h instanceof Int8Array?p=5120:(h instanceof Uint8Array||h instanceof Uint8ClampedArray)&&(p=5121),{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version}}function r(c,u,h){const d=u.array,f=u.updateRange;s.bindBuffer(h,c),f.count===-1?s.bufferSubData(h,0,d):(t?s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1)}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(s.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h===void 0?n.set(c,i(c,u)):h.version<c.version&&(r(h.buffer,c,u),h.version=c.version)}return{get:o,remove:a,update:l}}class Zt extends it{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],v=[],x=[];for(let g=0;g<u;g++){const m=g*d-o;for(let S=0;S<c;S++){const _=S*h-r;p.push(_,-m,0),v.push(0,0,1),x.push(S/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let m=0;m<a;m++){const S=m+c*g,_=m+c*(g+1),M=m+1+c*(g+1),P=m+1+c*g;f.push(S,_,P),f.push(_,M,P)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(x,2))}static fromJSON(e){return new Zt(e.width,e.height,e.widthSegments,e.heightSegments)}}var Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf="vec3 transformed = vec3( position );",$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,Jf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,sp=`#define PI 3.141592653589793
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
}`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`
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
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		lightMapIrradiance *= PI;
	#endif
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`vec3 diffuse = vec3( 1.0 );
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
#endif`,Ap=`uniform bool receiveShadow;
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
#endif`,Cp=`#if defined( USE_ENVMAP )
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
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define Material_LightProbeLOD( material )	(0)`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define Material_LightProbeLOD( material )	(0)`,Dp=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,Np=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,zp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Hp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Gp=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,Vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_MORPHNORMALS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,Qp=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#ifdef USE_SHADOWMAP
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
#endif`,mm=`#ifdef USE_SHADOWMAP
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
#endif`,gm=`#ifdef USE_SHADOWMAP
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
#endif`,vm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Lm=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Rm=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Pm=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Im=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Dm=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#include <envmap_common_pars_fragment>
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
}`,Um=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,qm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Zm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,ng=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,og=`#define TOON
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
}`,ag=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,Ke={alphamap_fragment:Hf,alphamap_pars_fragment:Gf,alphatest_fragment:Vf,alphatest_pars_fragment:Wf,aomap_fragment:qf,aomap_pars_fragment:Xf,begin_vertex:jf,beginnormal_vertex:$f,bsdfs:Yf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:rp,common:sp,cube_uv_reflection_fragment:op,defaultnormal_vertex:ap,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:up,emissivemap_pars_fragment:hp,encodings_fragment:dp,encodings_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:vp,envmap_physical_pars_fragment:Cp,envmap_vertex:yp,fog_vertex:xp,fog_pars_vertex:_p,fog_fragment:wp,fog_pars_fragment:bp,gradientmap_pars_fragment:Mp,lightmap_fragment:Sp,lightmap_pars_fragment:Tp,lights_lambert_vertex:Ep,lights_pars_begin:Ap,lights_toon_fragment:Lp,lights_toon_pars_fragment:Rp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Dp,lights_physical_pars_fragment:Bp,lights_fragment_begin:Np,lights_fragment_maps:Fp,lights_fragment_end:kp,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:Hp,map_fragment:Gp,map_pars_fragment:Vp,map_particle_fragment:Wp,map_particle_pars_fragment:qp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:jp,morphnormal_vertex:$p,morphtarget_pars_vertex:Yp,morphtarget_vertex:Jp,normal_fragment_begin:Zp,normal_fragment_maps:Qp,normal_pars_fragment:Kp,normal_pars_vertex:em,normal_vertex:tm,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:sm,output_fragment:om,packing:am,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:um,dithering_pars_fragment:hm,roughnessmap_fragment:dm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:vm,skinbase_vertex:ym,skinning_pars_vertex:xm,skinning_vertex:_m,skinnormal_vertex:wm,specularmap_fragment:bm,specularmap_pars_fragment:Mm,tonemapping_fragment:Sm,tonemapping_pars_fragment:Tm,transmission_fragment:Em,transmission_pars_fragment:Am,uv_pars_fragment:Cm,uv_pars_vertex:Lm,uv_vertex:Rm,uv2_pars_fragment:Pm,uv2_pars_vertex:Im,uv2_vertex:Dm,worldpos_vertex:Bm,background_vert:Nm,background_frag:Fm,cube_vert:km,cube_frag:zm,depth_vert:Um,depth_frag:Om,distanceRGBA_vert:Hm,distanceRGBA_frag:Gm,equirect_vert:Vm,equirect_frag:Wm,linedashed_vert:qm,linedashed_frag:Xm,meshbasic_vert:jm,meshbasic_frag:$m,meshlambert_vert:Ym,meshlambert_frag:Jm,meshmatcap_vert:Zm,meshmatcap_frag:Qm,meshnormal_vert:Km,meshnormal_frag:eg,meshphong_vert:tg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:rg,meshtoon_vert:sg,meshtoon_frag:og,points_vert:ag,points_frag:lg,shadow_vert:cg,shadow_frag:ug,sprite_vert:hg,sprite_frag:dg},Be={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new kt},uv2Transform:{value:new kt},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new kt}}},bn={basic:{uniforms:Ht([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Ht([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.fog,Be.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Ht([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Ht([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Ht([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Ht([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Ht([Be.points,Be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Ht([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Ht([Be.common,Be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Ht([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Ht([Be.sprite,Be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},cube:{uniforms:Ht([Be.envmap,{opacity:{value:1}}]),vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Ht([Be.common,Be.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Ht([Be.lights,Be.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};bn.physical={uniforms:Ht([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new pe(1,1)},clearcoatNormalMap:{value:null},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenRoughness:{value:0},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularIntensity:{value:0},specularIntensityMap:{value:null},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};function fg(s,e,t,n,i){const r=new Pe(0);let o=0,a,l,c=null,u=0,h=null;function d(p,v){let x=!1,g=v.isScene===!0?v.background:null;g&&g.isTexture&&(g=e.get(g));const m=s.xr,S=m.getSession&&m.getSession();S&&S.environmentBlendMode==="additive"&&(g=null),g===null?f(r,o):g&&g.isColor&&(f(g,1),x=!0),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),g&&(g.isCubeTexture||g.mapping===co)?(l===void 0&&(l=new Te(new Xe(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:tr(bn.cube.uniforms),vertexShader:bn.cube.vertexShader,fragmentShader:bn.cube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,M,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,(c!==g||u!==g.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,c=g,u=g.version,h=s.toneMapping),p.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(a===void 0&&(a=new Te(new Zt(2,2),new Vt({name:"BackgroundMaterial",uniforms:tr(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=g,g.matrixAutoUpdate===!0&&g.updateMatrix(),a.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||u!==g.version||h!==s.toneMapping)&&(a.material.needsUpdate=!0,c=g,u=g.version,h=s.toneMapping),p.unshift(a,a.geometry,a.material,0,0,null))}function f(p,v){t.buffers.color.setClear(p.r,p.g,p.b,v,i)}return{getClearColor:function(){return r},setClearColor:function(p,v=1){r.set(p),o=v,f(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,f(r,o)},render:d}}function pg(s,e,t,n){const i=s.getParameter(34921),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=v(null);let c=l;function u(U,O,$,W,J){let oe=!1;if(o){const Ee=p(W,$,O);c!==Ee&&(c=Ee,d(c.object)),oe=x(W,J),oe&&g(W,J)}else{const Ee=O.wireframe===!0;(c.geometry!==W.id||c.program!==$.id||c.wireframe!==Ee)&&(c.geometry=W.id,c.program=$.id,c.wireframe=Ee,oe=!0)}U.isInstancedMesh===!0&&(oe=!0),J!==null&&t.update(J,34963),oe&&(b(U,O,$,W),J!==null&&s.bindBuffer(34963,t.get(J).buffer))}function h(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(U){return n.isWebGL2?s.bindVertexArray(U):r.bindVertexArrayOES(U)}function f(U){return n.isWebGL2?s.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function p(U,O,$){const W=$.wireframe===!0;let J=a[U.id];J===void 0&&(J={},a[U.id]=J);let oe=J[O.id];oe===void 0&&(oe={},J[O.id]=oe);let Ee=oe[W];return Ee===void 0&&(Ee=v(h()),oe[W]=Ee),Ee}function v(U){const O=[],$=[],W=[];for(let J=0;J<i;J++)O[J]=0,$[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:$,attributeDivisors:W,object:U,attributes:{},index:null}}function x(U,O){const $=c.attributes,W=U.attributes;let J=0;for(const oe in W){const Ee=$[oe],Ne=W[oe];if(Ee===void 0||Ee.attribute!==Ne||Ee.data!==Ne.data)return!0;J++}return c.attributesNum!==J||c.index!==O}function g(U,O){const $={},W=U.attributes;let J=0;for(const oe in W){const Ee=W[oe],Ne={};Ne.attribute=Ee,Ee.data&&(Ne.data=Ee.data),$[oe]=Ne,J++}c.attributes=$,c.attributesNum=J,c.index=O}function m(){const U=c.newAttributes;for(let O=0,$=U.length;O<$;O++)U[O]=0}function S(U){_(U,0)}function _(U,O){const $=c.newAttributes,W=c.enabledAttributes,J=c.attributeDivisors;$[U]=1,W[U]===0&&(s.enableVertexAttribArray(U),W[U]=1),J[U]!==O&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,O),J[U]=O)}function M(){const U=c.newAttributes,O=c.enabledAttributes;for(let $=0,W=O.length;$<W;$++)O[$]!==U[$]&&(s.disableVertexAttribArray($),O[$]=0)}function P(U,O,$,W,J,oe){n.isWebGL2===!0&&($===5124||$===5125)?s.vertexAttribIPointer(U,O,$,J,oe):s.vertexAttribPointer(U,O,$,W,J,oe)}function b(U,O,$,W){if(n.isWebGL2===!1&&(U.isInstancedMesh||W.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();const J=W.attributes,oe=$.getAttributes(),Ee=O.defaultAttributeValues;for(const Ne in oe){const ce=oe[Ne];if(ce.location>=0){let Me=J[Ne];if(Me===void 0&&(Ne==="instanceMatrix"&&U.instanceMatrix&&(Me=U.instanceMatrix),Ne==="instanceColor"&&U.instanceColor&&(Me=U.instanceColor)),Me!==void 0){const ne=Me.normalized,B=Me.itemSize,ee=t.get(Me);if(ee===void 0)continue;const C=ee.buffer,K=ee.type,ue=ee.bytesPerElement;if(Me.isInterleavedBufferAttribute){const se=Me.data,xe=se.stride,Fe=Me.offset;if(se&&se.isInstancedInterleavedBuffer){for(let G=0;G<ce.locationSize;G++)_(ce.location+G,se.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let G=0;G<ce.locationSize;G++)S(ce.location+G);s.bindBuffer(34962,C);for(let G=0;G<ce.locationSize;G++)P(ce.location+G,B/ce.locationSize,K,ne,xe*ue,(Fe+B/ce.locationSize*G)*ue)}else{if(Me.isInstancedBufferAttribute){for(let se=0;se<ce.locationSize;se++)_(ce.location+se,Me.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let se=0;se<ce.locationSize;se++)S(ce.location+se);s.bindBuffer(34962,C);for(let se=0;se<ce.locationSize;se++)P(ce.location+se,B/ce.locationSize,K,ne,B*ue,B/ce.locationSize*se*ue)}}else if(Ee!==void 0){const ne=Ee[Ne];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(ce.location,ne);break;case 3:s.vertexAttrib3fv(ce.location,ne);break;case 4:s.vertexAttrib4fv(ce.location,ne);break;default:s.vertexAttrib1fv(ce.location,ne)}}}}M()}function I(){L();for(const U in a){const O=a[U];for(const $ in O){const W=O[$];for(const J in W)f(W[J].object),delete W[J];delete O[$]}delete a[U]}}function X(U){if(a[U.id]===void 0)return;const O=a[U.id];for(const $ in O){const W=O[$];for(const J in W)f(W[J].object),delete W[J];delete O[$]}delete a[U.id]}function z(U){for(const O in a){const $=a[O];if($[U.id]===void 0)continue;const W=$[U.id];for(const J in W)f(W[J].object),delete W[J];delete $[U.id]}}function L(){Z(),c!==l&&(c=l,d(c.object))}function Z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:L,resetDefaultState:Z,dispose:I,releaseStatesOfGeometry:X,releaseStatesOfProgram:z,initAttributes:m,enableAttribute:S,disableUnusedAttributes:M}}function mg(s,e,t,n){const i=n.isWebGL2;let r;function o(c){r=c}function a(c,u){s.drawArrays(r,c,u),t.update(u,r,1)}function l(c,u,h){if(h===0)return;let d,f;if(i)d=s,f="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[f](r,c,u,h),t.update(u,r,h)}this.setMode=o,this.render=a,this.renderInstances=l}function gg(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(b){if(b==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&s instanceof WebGL2ComputeRenderingContext;let a=t.precision!==void 0?t.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(34930),d=s.getParameter(35660),f=s.getParameter(3379),p=s.getParameter(34076),v=s.getParameter(34921),x=s.getParameter(36347),g=s.getParameter(36348),m=s.getParameter(36349),S=d>0,_=o||e.has("OES_texture_float"),M=S&&_,P=o?s.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:x,maxVaryings:g,maxFragmentUniforms:m,vertexTextures:S,floatFragmentTextures:_,floatVertexTextures:M,maxSamples:P}}function vg(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new zn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d,f){const p=h.length!==0||d||n!==0||i;return i=d,t=u(h,f,0),n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1,c()},this.setState=function(h,d,f){const p=h.clippingPlanes,v=h.clipIntersection,x=h.clipShadows,g=s.get(h);if(!i||p===null||p.length===0||r&&!x)r?u(null):c();else{const m=r?0:n,S=m*4;let _=g.clippingState||null;l.value=_,_=u(p,d,S,f);for(let M=0;M!==S;++M)_[M]=t[M];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){const v=h!==null?h.length:0;let x=null;if(v!==0){if(x=l.value,p!==!0||x===null){const g=f+v*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,_=f;S!==v;++S,_+=4)o.copy(h[S]).applyMatrix4(m,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function yg(s){let e=new WeakMap;function t(o,a){return a===ua?o.mapping=Qr:a===ha&&(o.mapping=Kr),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===ua||a===ha)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=s.getRenderTarget(),u=new _u(l.height/2);return u.fromEquirectangularTexture(s,o),e.set(o,u),s.setRenderTarget(c),o.addEventListener("dispose",i),t(u.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Ti extends ka{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}Ti.prototype.isOrthographicCamera=!0;class mo extends Vt{constructor(e){super(e),this.type="RawShaderMaterial"}}mo.prototype.isRawShaderMaterial=!0;const Ki=4,ri=8,wn=Math.pow(2,ri),bu=[.125,.215,.35,.446,.526,.582],Mu=ri-Ki+1+bu.length,Oi=20,li={[qt]:0,[Sn]:1,[Fa]:2,[hu]:3,[du]:4,[fu]:5,[Na]:6},$o=new Ti,{_lodPlanes:xr,_sizeLods:kl,_sigmas:ws}=wg(),zl=new Pe;let Yo=null;const vi=(1+Math.sqrt(5))/2,Hi=1/vi,Ul=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,vi,Hi),new R(0,vi,-Hi),new R(Hi,0,vi),new R(-Hi,0,vi),new R(vi,Hi,0),new R(-vi,Hi,0)];class xg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._blurMaterial=bg(Oi),this._equirectShader=null,this._cubemapShader=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Yo=this._renderer.getRenderTarget();const r=this._allocateTargets();return this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e){return this._fromTexture(e)}fromCubemap(e){return this._fromTexture(e)}compileCubemapShader(){this._cubemapShader===null&&(this._cubemapShader=Gl(),this._compileMaterial(this._cubemapShader))}compileEquirectangularShader(){this._equirectShader===null&&(this._equirectShader=Hl(),this._compileMaterial(this._equirectShader))}dispose(){this._blurMaterial.dispose(),this._cubemapShader!==null&&this._cubemapShader.dispose(),this._equirectShader!==null&&this._equirectShader.dispose();for(let e=0;e<xr.length;e++)xr[e].dispose()}_cleanup(e){this._pingPongRenderTarget.dispose(),this._renderer.setRenderTarget(Yo),e.scissorTest=!1,bs(e,0,0,e.width,e.height)}_fromTexture(e){Yo=this._renderer.getRenderTarget();const t=this._allocateTargets(e);return this._textureToCubeUV(e,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(e){const t={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:ai,format:Ad,encoding:_g(e)?e.encoding:Fa,depthBuffer:!1},n=Ol(t);return n.depthBuffer=!e,this._pingPongRenderTarget=Ol(t),n}_compileMaterial(e){const t=new Te(xr[0],e);this._renderer.compile(t,$o)}_sceneToCubeUV(e,t,n,i){const a=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.outputEncoding,f=u.toneMapping;u.getClearColor(zl),u.toneMapping=bi,u.outputEncoding=qt,u.autoClear=!1;const p=new Mt({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),v=new Te(new Xe,p);let x=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,x=!0):(p.color.copy(zl),x=!0);for(let m=0;m<6;m++){const S=m%3;S==0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S==1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m])),bs(i,S*wn,m>2?wn:0,wn,wn),u.setRenderTarget(i),x&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.outputEncoding=d,u.autoClear=h,e.background=g}_setEncoding(e,t){this._renderer.capabilities.isWebGL2===!0&&t.format===Ut&&t.type===ai&&t.encoding===Sn?e.value=li[qt]:e.value=li[t.encoding]}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Qr||e.mapping===Kr;i?this._cubemapShader==null&&(this._cubemapShader=Gl()):this._equirectShader==null&&(this._equirectShader=Hl());const r=i?this._cubemapShader:this._equirectShader,o=new Te(xr[0],r),a=r.uniforms;a.envMap.value=e,i||a.texelSize.value.set(1/e.image.width,1/e.image.height),this._setEncoding(a.inputEncoding,e),this._setEncoding(a.outputEncoding,t.texture),bs(t,0,0,3*wn,2*wn),n.setRenderTarget(t),n.render(o,$o)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<Mu;i++){const r=Math.sqrt(ws[i]*ws[i]-ws[i-1]*ws[i-1]),o=Ul[(i-1)%Ul.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Te(xr[i],c),d=c.uniforms,f=kl[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),v=r/p,x=isFinite(r)?1+Math.floor(u*v):Oi;x>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Oi}`);const g=[];let m=0;for(let P=0;P<Oi;++P){const b=P/v,I=Math.exp(-b*b/2);g.push(I),P==0?m+=I:P<x&&(m+=2*I)}for(let P=0;P<g.length;P++)g[P]=g[P]/m;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a),d.dTheta.value=p,d.mipInt.value=ri-n,this._setEncoding(d.inputEncoding,e.texture),this._setEncoding(d.outputEncoding,e.texture);const S=kl[i],_=3*Math.max(0,wn-2*S),M=(i===0?0:2*wn)+2*S*(i>ri-Ki?i-ri+Ki:0);bs(t,_,M,3*S,2*S),l.setRenderTarget(t),l.render(h,$o)}}function _g(s){return s===void 0||s.type!==ai?!1:s.encoding===qt||s.encoding===Sn||s.encoding===Na}function wg(){const s=[],e=[],t=[];let n=ri;for(let i=0;i<Mu;i++){const r=Math.pow(2,n);e.push(r);let o=1/r;i>ri-Ki?o=bu[i-ri+Ki-1]:i==0&&(o=0),t.push(o);const a=1/(r-1),l=-a/2,c=1+a/2,u=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,d=6,f=3,p=2,v=1,x=new Float32Array(f*d*h),g=new Float32Array(p*d*h),m=new Float32Array(v*d*h);for(let _=0;_<h;_++){const M=_%3*2/3-1,P=_>2?0:-1,b=[M,P,0,M+2/3,P,0,M+2/3,P+1,0,M,P,0,M+2/3,P+1,0,M,P+1,0];x.set(b,f*d*_),g.set(u,p*d*_);const I=[_,_,_,_,_,_];m.set(I,v*d*_)}const S=new it;S.setAttribute("position",new yt(x,f)),S.setAttribute("uv",new yt(g,p)),S.setAttribute("faceIndex",new yt(m,v)),s.push(S),n>Ki&&n--}return{_lodPlanes:s,_sizeLods:e,_sigmas:t}}function Ol(s){const e=new Wt(3*wn,3*wn,s);return e.texture.mapping=co,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function bs(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function bg(s){const e=new Float32Array(s),t=new R(0,1,0);return new mo({name:"SphericalGaussianBlur",defines:{n:s},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t},inputEncoding:{value:li[qt]},outputEncoding:{value:li[qt]}},vertexShader:Ua(),fragmentShader:`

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

			${Oa()}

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Hl(){const s=new pe(1,1);return new mo({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null},texelSize:{value:s},inputEncoding:{value:li[qt]},outputEncoding:{value:li[qt]}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform vec2 texelSize;

			${Oa()}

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Gl(){return new mo({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},inputEncoding:{value:li[qt]},outputEncoding:{value:li[qt]}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			${Oa()}

			void main() {

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb = envMapTexelToLinear( textureCube( envMap, vec3( - vOutputDirection.x, vOutputDirection.yz ) ) ).rgb;
				gl_FragColor = linearToOutputTexel( gl_FragColor );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Ua(){return`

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
	`}function Oa(){return`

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
	`}function Mg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const l=a.mapping,c=l===ua||l===ha,u=l===Qr||l===Kr;if(c||u){if(e.has(a))return e.get(a).texture;{const h=a.image;if(c&&h&&h.height>0||u&&h&&i(h)){const d=s.getRenderTarget();t===null&&(t=new xg(s));const f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),s.setRenderTarget(d),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sg(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Tg(s,e,t,n){const i={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)e.update(d[p],34962);const f=h.morphAttributes;for(const p in f){const v=f[p];for(let x=0,g=v.length;x<g;x++)e.update(v[x],34962)}}function c(h){const d=[],f=h.index,p=h.attributes.position;let v=0;if(f!==null){const m=f.array;v=f.version;for(let S=0,_=m.length;S<_;S+=3){const M=m[S+0],P=m[S+1],b=m[S+2];d.push(M,P,P,b,b,M)}}else{const m=p.array;v=p.version;for(let S=0,_=m.length/3-1;S<_;S+=3){const M=S+0,P=S+1,b=S+2;d.push(M,P,P,b,b,M)}}const x=new(pu(d)>65535?xu:yu)(d,1);x.version=v;const g=r.get(h);g&&e.remove(g),r.set(h,x)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Eg(s,e,t,n){const i=n.isWebGL2;let r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function u(d,f){s.drawElements(r,f,a,d*l),t.update(f,r,1)}function h(d,f,p){if(p===0)return;let v,x;if(i)v=s,x="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[x](r,f,a,d*l,p),t.update(f,r,p)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h}function Ag(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(r/3);break;case 1:t.lines+=a*(r/2);break;case 3:t.lines+=a*(r-1);break;case 2:t.lines+=a*r;break;case 0:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}class Ha extends Ot{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Ha.prototype.isDataTexture2DArray=!0;function Cg(s,e){return s[0]-e[0]}function Lg(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Vl(s,e){let t=1;const n=e.isInterleavedBufferAttribute?e.data.array:e.array;n instanceof Int8Array?t=127:n instanceof Int16Array?t=32767:n instanceof Int32Array?t=2147483647:console.error("THREE.WebGLMorphtargets: Unsupported morph attribute data type: ",n),s.divideScalar(t)}function Rg(s,e,t){const n={},i=new Float32Array(8),r=new WeakMap,o=new R,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h,d){const f=c.morphTargetInfluences;if(e.isWebGL2===!0){const p=u.morphAttributes.position.length;let v=r.get(u);if(v===void 0||v.count!==p){v!==void 0&&v.texture.dispose();const m=u.morphAttributes.normal!==void 0,S=u.morphAttributes.position,_=u.morphAttributes.normal||[],M=u.attributes.position.count,P=m===!0?2:1;let b=M*P,I=1;b>e.maxTextureSize&&(I=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const X=new Float32Array(b*I*4*p),z=new Ha(X,b,I,p);z.format=Ut,z.type=ei;const L=P*4;for(let Z=0;Z<p;Z++){const U=S[Z],O=_[Z],$=b*I*4*Z;for(let W=0;W<U.count;W++){o.fromBufferAttribute(U,W),U.normalized===!0&&Vl(o,U);const J=W*L;X[$+J+0]=o.x,X[$+J+1]=o.y,X[$+J+2]=o.z,X[$+J+3]=0,m===!0&&(o.fromBufferAttribute(O,W),O.normalized===!0&&Vl(o,O),X[$+J+4]=o.x,X[$+J+5]=o.y,X[$+J+6]=o.z,X[$+J+7]=0)}}v={count:p,texture:z,size:new pe(b,I)},r.set(u,v)}let x=0;for(let m=0;m<f.length;m++)x+=f[m];const g=u.morphTargetsRelative?1:1-x;d.getUniforms().setValue(s,"morphTargetBaseInfluence",g),d.getUniforms().setValue(s,"morphTargetInfluences",f),d.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{const p=f===void 0?0:f.length;let v=n[u.id];if(v===void 0||v.length!==p){v=[];for(let _=0;_<p;_++)v[_]=[_,0];n[u.id]=v}for(let _=0;_<p;_++){const M=v[_];M[0]=_,M[1]=f[_]}v.sort(Lg);for(let _=0;_<8;_++)_<p&&v[_][1]?(a[_][0]=v[_][0],a[_][1]=v[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Cg);const x=u.morphAttributes.position,g=u.morphAttributes.normal;let m=0;for(let _=0;_<8;_++){const M=a[_],P=M[0],b=M[1];P!==Number.MAX_SAFE_INTEGER&&b?(x&&u.getAttribute("morphTarget"+_)!==x[P]&&u.setAttribute("morphTarget"+_,x[P]),g&&u.getAttribute("morphNormal"+_)!==g[P]&&u.setAttribute("morphNormal"+_,g[P]),i[_]=b,m+=b):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),g&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),i[_]=0)}const S=u.morphTargetsRelative?1:1-m;d.getUniforms().setValue(s,"morphTargetBaseInfluence",S),d.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Pg(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);return i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Su extends Ot{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}Su.prototype.isDataTexture3D=!0;const Tu=new Ot,Ig=new Ha,Dg=new Su,Eu=new fo,Wl=[],ql=[],Xl=new Float32Array(16),jl=new Float32Array(9),$l=new Float32Array(4);function cr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Wl[i];if(r===void 0&&(r=new Float32Array(i),Wl[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Xt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Au(s,e){let t=ql[e];t===void 0&&(t=new Int32Array(e),ql[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Bg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ng(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2fv(this.addr,e),Xt(t,e)}}function Fg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;s.uniform3fv(this.addr,e),Xt(t,e)}}function kg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4fv(this.addr,e),Xt(t,e)}}function zg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Jt(t,n))return;$l.set(n),s.uniformMatrix2fv(this.addr,!1,$l),Xt(t,n)}}function Ug(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Jt(t,n))return;jl.set(n),s.uniformMatrix3fv(this.addr,!1,jl),Xt(t,n)}}function Og(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Jt(t,n))return;Xl.set(n),s.uniformMatrix4fv(this.addr,!1,Xl),Xt(t,n)}}function Hg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Gg(s,e){const t=this.cache;Jt(t,e)||(s.uniform2iv(this.addr,e),Xt(t,e))}function Vg(s,e){const t=this.cache;Jt(t,e)||(s.uniform3iv(this.addr,e),Xt(t,e))}function Wg(s,e){const t=this.cache;Jt(t,e)||(s.uniform4iv(this.addr,e),Xt(t,e))}function qg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Xg(s,e){const t=this.cache;Jt(t,e)||(s.uniform2uiv(this.addr,e),Xt(t,e))}function jg(s,e){const t=this.cache;Jt(t,e)||(s.uniform3uiv(this.addr,e),Xt(t,e))}function $g(s,e){const t=this.cache;Jt(t,e)||(s.uniform4uiv(this.addr,e),Xt(t,e))}function Yg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.safeSetTexture2D(e||Tu,i)}function Jg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Dg,i)}function Zg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.safeSetTextureCube(e||Eu,i)}function Qg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ig,i)}function Kg(s){switch(s){case 5126:return Bg;case 35664:return Ng;case 35665:return Fg;case 35666:return kg;case 35674:return zg;case 35675:return Ug;case 35676:return Og;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return qg;case 36294:return Xg;case 36295:return jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Qg}}function e0(s,e){s.uniform1fv(this.addr,e)}function t0(s,e){const t=cr(e,this.size,2);s.uniform2fv(this.addr,t)}function n0(s,e){const t=cr(e,this.size,3);s.uniform3fv(this.addr,t)}function i0(s,e){const t=cr(e,this.size,4);s.uniform4fv(this.addr,t)}function r0(s,e){const t=cr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function s0(s,e){const t=cr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function o0(s,e){const t=cr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function a0(s,e){s.uniform1iv(this.addr,e)}function l0(s,e){s.uniform2iv(this.addr,e)}function c0(s,e){s.uniform3iv(this.addr,e)}function u0(s,e){s.uniform4iv(this.addr,e)}function h0(s,e){s.uniform1uiv(this.addr,e)}function d0(s,e){s.uniform2uiv(this.addr,e)}function f0(s,e){s.uniform3uiv(this.addr,e)}function p0(s,e){s.uniform4uiv(this.addr,e)}function m0(s,e,t){const n=e.length,i=Au(t,n);s.uniform1iv(this.addr,i);for(let r=0;r!==n;++r)t.safeSetTexture2D(e[r]||Tu,i[r])}function g0(s,e,t){const n=e.length,i=Au(t,n);s.uniform1iv(this.addr,i);for(let r=0;r!==n;++r)t.safeSetTextureCube(e[r]||Eu,i[r])}function v0(s){switch(s){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return i0;case 35674:return r0;case 35675:return s0;case 35676:return o0;case 5124:case 35670:return a0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return u0;case 5125:return h0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35680:case 36300:case 36308:case 36293:return g0}}function y0(s,e,t){this.id=s,this.addr=t,this.cache=[],this.setValue=Kg(e.type)}function Cu(s,e,t){this.id=s,this.addr=t,this.cache=[],this.size=e.size,this.setValue=v0(e.type)}Cu.prototype.updateCache=function(s){const e=this.cache;s instanceof Float32Array&&e.length!==s.length&&(this.cache=new Float32Array(s.length)),Xt(e,s)};function Lu(s){this.id=s,this.seq=[],this.map={}}Lu.prototype.setValue=function(s,e,t){const n=this.seq;for(let i=0,r=n.length;i!==r;++i){const o=n[i];o.setValue(s,e[o.id],t)}};const Jo=/(\w+)(\])?(\[|\.)?/g;function Yl(s,e){s.seq.push(e),s.map[e.id]=e}function x0(s,e,t){const n=s.name,i=n.length;for(Jo.lastIndex=0;;){const r=Jo.exec(n),o=Jo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Yl(t,c===void 0?new y0(a,s,e):new Cu(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Lu(a),Yl(t,h)),t=h}}}function si(s,e){this.seq=[],this.map={};const t=s.getProgramParameter(e,35718);for(let n=0;n<t;++n){const i=s.getActiveUniform(e,n),r=s.getUniformLocation(e,i.name);x0(i,r,this)}}si.prototype.setValue=function(s,e,t,n){const i=this.map[e];i!==void 0&&i.setValue(s,t,n)};si.prototype.setOptional=function(s,e,t){const n=e[t];n!==void 0&&this.setValue(s,t,n)};si.upload=function(s,e,t,n){for(let i=0,r=e.length;i!==r;++i){const o=e[i],a=t[o.id];a.needsUpdate!==!1&&o.setValue(s,a.value,n)}};si.seqWithValue=function(s,e){const t=[];for(let n=0,i=s.length;n!==i;++n){const r=s[n];r.id in e&&t.push(r)}return t};function Jl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}let _0=0;function w0(s){const e=s.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function Ru(s){switch(s){case qt:return["Linear","( value )"];case Sn:return["sRGB","( value )"];case Fa:return["RGBE","( value )"];case hu:return["RGBM","( value, 7.0 )"];case du:return["RGBM","( value, 16.0 )"];case fu:return["RGBD","( value, 256.0 )"];case Na:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case mf:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function Zl(s,e,t){const n=s.getShaderParameter(e,35713),i=s.getShaderInfoLog(e).trim();return n&&i===""?"":t.toUpperCase()+`

`+i+`

`+w0(s.getShaderSource(e))}function mi(s,e){const t=Ru(e);return"vec4 "+s+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function b0(s,e){const t=Ru(e);return"vec4 "+s+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function M0(s,e){let t;switch(e){case dd:t="Linear";break;case fd:t="Reinhard";break;case pd:t="OptimizedCineon";break;case md:t="ACESFilmic";break;case gd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function S0(s){return[s.extensionDerivatives||s.envMapCubeUV||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Lr).join(`
`)}function T0(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E0(s,e){const t={},n=s.getProgramParameter(e,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===35674&&(a=2),r.type===35675&&(a=3),r.type===35676&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Lr(s){return s!==""}function Ql(s,e){return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ma(s){return s.replace(A0,C0)}function C0(s,e){const t=Ke[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return ma(t)}const L0=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,R0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ec(s){return s.replace(R0,Pu).replace(L0,P0)}function P0(s,e,t,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),Pu(s,e,t,n)}function Pu(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function tc(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function I0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===su?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Cr&&(e="SHADOWMAP_TYPE_VSM"),e}function D0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qr:case Kr:e="ENVMAP_TYPE_CUBE";break;case co:case Da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Kr:case Da:e="ENVMAP_MODE_REFRACTION";break}return e}function N0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case lo:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case hd:e="ENVMAP_BLENDING_ADD";break}return e}function F0(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=I0(t),c=D0(t),u=B0(t),h=N0(t),d=s.gammaFactor>0?s.gammaFactor:1,f=t.isWebGL2?"":S0(t),p=T0(r),v=i.createProgram();let x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=[p].filter(Lr).join(`
`),x.length>0&&(x+=`
`),g=[f,p].filter(Lr).join(`
`),g.length>0&&(g+=`
`)):(x=[tc(t),"#define SHADER_NAME "+t.shaderName,p,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+d,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphTargets&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargets&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),g=[f,tc(t),"#define SHADER_NAME "+t.shaderName,p,"#define GAMMA_FACTOR "+d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==bi?M0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.format===ii?"#define OPAQUE":"",Ke.encodings_pars_fragment,t.map?mi("mapTexelToLinear",t.mapEncoding):"",t.matcap?mi("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?mi("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?mi("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.specularColorMap?mi("specularColorMapTexelToLinear",t.specularColorMapEncoding):"",t.sheenColorMap?mi("sheenColorMapTexelToLinear",t.sheenColorMapEncoding):"",t.lightMap?mi("lightMapTexelToLinear",t.lightMapEncoding):"",b0("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),o=ma(o),o=Ql(o,t),o=Kl(o,t),a=ma(a),a=Ql(a,t),a=Kl(a,t),o=ec(o),a=ec(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Ml?"":"out highp vec4 pc_fragColor;",t.glslVersion===Ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+x+o,_=m+g+a,M=Jl(i,35633,S),P=Jl(i,35632,_);if(i.attachShader(v,M),i.attachShader(v,P),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v),s.debug.checkShaderErrors){const X=i.getProgramInfoLog(v).trim(),z=i.getShaderInfoLog(M).trim(),L=i.getShaderInfoLog(P).trim();let Z=!0,U=!0;if(i.getProgramParameter(v,35714)===!1){Z=!1;const O=Zl(i,M,"vertex"),$=Zl(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,35715)+`

Program Info Log: `+X+`
`+O+`
`+$)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(z===""||L==="")&&(U=!1);U&&(this.diagnostics={runnable:Z,programLog:X,vertexShader:{log:z,prefix:x},fragmentShader:{log:L,prefix:g}})}i.deleteShader(M),i.deleteShader(P);let b;this.getUniforms=function(){return b===void 0&&(b=new si(i,v)),b};let I;return this.getAttributes=function(){return I===void 0&&(I=E0(i,v)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.name=t.shaderName,this.id=_0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=P,this}function k0(s,e,t,n,i,r,o){const a=[],l=i.isWebGL2,c=i.logarithmicDepthBuffer,u=i.floatVertexTextures,h=i.maxVertexUniforms,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},v=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoat","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap",,"roughnessMap","metalnessMap","gradientMap","alphaMap","alphaTest","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","morphTargetsCount","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","format","specularIntensityMap","specularColorMap","specularColorMapEncoding","transmission","transmissionMap","thicknessMap","sheen","sheenColorMap","sheenColorMapEncoding","sheenRoughnessMap"];function x(b){const X=b.skeleton.bones;if(u)return 1024;{const L=Math.floor((h-20)/4),Z=Math.min(L,X.length);return Z<X.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+X.length+" bones. This GPU supports "+Z+"."),0):Z}}function g(b){let I;return b&&b.isTexture?I=b.encoding:b&&b.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),I=b.texture.encoding):I=qt,l&&b&&b.isTexture&&b.format===Ut&&b.type===ai&&b.encoding===Sn&&(I=qt),I}function m(b,I,X,z,L){const Z=z.fog,U=b.isMeshStandardMaterial?z.environment:null,O=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),$=p[b.type],W=L.isSkinnedMesh?x(L):0;b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let J,oe;if($){const ne=bn[$];J=ne.vertexShader,oe=ne.fragmentShader}else J=b.vertexShader,oe=b.fragmentShader;const Ee=s.getRenderTarget(),Ne=b.alphaTest>0,ce=b.clearcoat>0;return{isWebGL2:l,shaderID:$,shaderName:b.type,vertexShader:J,fragmentShader:oe,defines:b.defines,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,instancing:L.isInstancedMesh===!0,instancingColor:L.isInstancedMesh===!0&&L.instanceColor!==null,supportsVertexTextures:d,outputEncoding:Ee!==null?g(Ee.texture):s.outputEncoding,map:!!b.map,mapEncoding:g(b.map),matcap:!!b.matcap,matcapEncoding:g(b.matcap),envMap:!!O,envMapMode:O&&O.mapping,envMapEncoding:g(O),envMapCubeUV:!!O&&(O.mapping===co||O.mapping===Da),lightMap:!!b.lightMap,lightMapEncoding:g(b.lightMap),aoMap:!!b.aoMap,emissiveMap:!!b.emissiveMap,emissiveMapEncoding:g(b.emissiveMap),bumpMap:!!b.bumpMap,normalMap:!!b.normalMap,objectSpaceNormalMap:b.normalMapType===yf,tangentSpaceNormalMap:b.normalMapType===sr,clearcoat:ce,clearcoatMap:ce&&!!b.clearcoatMap,clearcoatRoughnessMap:ce&&!!b.clearcoatRoughnessMap,clearcoatNormalMap:ce&&!!b.clearcoatNormalMap,displacementMap:!!b.displacementMap,roughnessMap:!!b.roughnessMap,metalnessMap:!!b.metalnessMap,specularMap:!!b.specularMap,specularIntensityMap:!!b.specularIntensityMap,specularColorMap:!!b.specularColorMap,specularColorMapEncoding:g(b.specularColorMap),alphaMap:!!b.alphaMap,alphaTest:Ne,gradientMap:!!b.gradientMap,sheen:b.sheen>0,sheenColorMap:!!b.sheenColorMap,sheenColorMapEncoding:g(b.sheenColorMap),sheenRoughnessMap:!!b.sheenRoughnessMap,transmission:b.transmission>0,transmissionMap:!!b.transmissionMap,thicknessMap:!!b.thicknessMap,combine:b.combine,vertexTangents:!!b.normalMap&&!!L.geometry&&!!L.geometry.attributes.tangent,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.geometry&&!!L.geometry.attributes.color&&L.geometry.attributes.color.itemSize===4,vertexUvs:!!b.map||!!b.bumpMap||!!b.normalMap||!!b.specularMap||!!b.alphaMap||!!b.emissiveMap||!!b.roughnessMap||!!b.metalnessMap||!!b.clearcoatMap||!!b.clearcoatRoughnessMap||!!b.clearcoatNormalMap||!!b.displacementMap||!!b.transmissionMap||!!b.thicknessMap||!!b.specularIntensityMap||!!b.specularColorMap||!!b.sheenColorMap||b.sheenRoughnessMap,uvsVertexOnly:!(b.map||b.bumpMap||b.normalMap||b.specularMap||b.alphaMap||b.emissiveMap||b.roughnessMap||b.metalnessMap||b.clearcoatNormalMap||b.transmission>0||b.transmissionMap||b.thicknessMap||b.specularIntensityMap||b.specularColorMap||!!b.sheen>0||b.sheenColorMap||b.sheenRoughnessMap)&&!!b.displacementMap,fog:!!Z,useFog:b.fog,fogExp2:Z&&Z.isFogExp2,flatShading:!!b.flatShading,sizeAttenuation:b.sizeAttenuation,logarithmicDepthBuffer:c,skinning:L.isSkinnedMesh===!0&&W>0,maxBones:W,useVertexTexture:u,morphTargets:!!L.geometry&&!!L.geometry.morphAttributes.position,morphNormals:!!L.geometry&&!!L.geometry.morphAttributes.normal,morphTargetsCount:L.geometry&&L.geometry.morphAttributes.position?L.geometry.morphAttributes.position.length:0,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,format:b.format,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&X.length>0,shadowMapType:s.shadowMap.type,toneMapping:b.toneMapped?s.toneMapping:bi,physicallyCorrectLights:s.physicallyCorrectLights,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===er,flipSided:b.side===Lt,depthPacking:b.depthPacking!==void 0?b.depthPacking:!1,index0AttributeName:b.index0AttributeName,extensionDerivatives:b.extensions&&b.extensions.derivatives,extensionFragDepth:b.extensions&&b.extensions.fragDepth,extensionDrawBuffers:b.extensions&&b.extensions.drawBuffers,extensionShaderTextureLOD:b.extensions&&b.extensions.shaderTextureLOD,rendererExtensionFragDepth:l||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||n.has("EXT_shader_texture_lod"),customProgramCacheKey:b.customProgramCacheKey()}}function S(b){const I=[];if(b.shaderID?I.push(b.shaderID):(I.push(Tl(b.fragmentShader)),I.push(Tl(b.vertexShader))),b.defines!==void 0)for(const X in b.defines)I.push(X),I.push(b.defines[X]);if(b.isRawShaderMaterial===!1){for(let X=0;X<v.length;X++)I.push(b[v[X]]);I.push(s.outputEncoding),I.push(s.gammaFactor)}return I.push(b.customProgramCacheKey),I.join()}function _(b){const I=p[b.type];let X;if(I){const z=bn[I];X=Js.clone(z.uniforms)}else X=b.uniforms;return X}function M(b,I){let X;for(let z=0,L=a.length;z<L;z++){const Z=a[z];if(Z.cacheKey===I){X=Z,++X.usedTimes;break}}return X===void 0&&(X=new F0(s,I,b,r),a.push(X)),X}function P(b){if(--b.usedTimes===0){const I=a.indexOf(b);a[I]=a[a.length-1],a.pop(),b.destroy()}}return{getParameters:m,getProgramCacheKey:S,getUniforms:_,acquireProgram:M,releaseProgram:P,programs:a}}function z0(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function U0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.program!==e.program?s.program.id-e.program.id:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function nc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ic(s){const e=[];let t=0;const n=[],i=[],r=[],o={id:-1};function a(){t=0,n.length=0,i.length=0,r.length=0}function l(f,p,v,x,g,m){let S=e[t];const _=s.get(v);return S===void 0?(S={id:f.id,object:f,geometry:p,material:v,program:_.program||o,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},e[t]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=v,S.program=_.program||o,S.groupOrder=x,S.renderOrder=f.renderOrder,S.z=g,S.group=m),t++,S}function c(f,p,v,x,g,m){const S=l(f,p,v,x,g,m);v.transmission>0?i.push(S):v.transparent===!0?r.push(S):n.push(S)}function u(f,p,v,x,g,m){const S=l(f,p,v,x,g,m);v.transmission>0?i.unshift(S):v.transparent===!0?r.unshift(S):n.unshift(S)}function h(f,p){n.length>1&&n.sort(f||U0),i.length>1&&i.sort(p||nc),r.length>1&&r.sort(p||nc)}function d(){for(let f=t,p=e.length;f<p;f++){const v=e[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.program=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:c,unshift:u,finish:d,sort:h}}function O0(s){let e=new WeakMap;function t(i,r){let o;return e.has(i)===!1?(o=new ic(s),e.set(i,[o])):r>=e.get(i).length?(o=new ic(s),e.get(i).push(o)):o=e.get(i)[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function H0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Pe};break;case"SpotLight":t={position:new R,direction:new R,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function G0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let V0=0;function W0(s,e){return(e.castShadow?1:0)-(s.castShadow?1:0)}function q0(s,e){const t=new H0,n=G0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let u=0;u<9;u++)i.probe.push(new R);const r=new R,o=new We,a=new We;function l(u,h){let d=0,f=0,p=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let v=0,x=0,g=0,m=0,S=0,_=0,M=0,P=0;u.sort(W0);const b=h!==!0?Math.PI:1;for(let X=0,z=u.length;X<z;X++){const L=u[X],Z=L.color,U=L.intensity,O=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=Z.r*U*b,f+=Z.g*U*b,p+=Z.b*U*b;else if(L.isLightProbe)for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],U);else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity*b),L.castShadow){const J=L.shadow,oe=n.get(L);oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,i.directionalShadow[v]=oe,i.directionalShadowMap[v]=$,i.directionalShadowMatrix[v]=L.shadow.matrix,_++}i.directional[v]=W,v++}else if(L.isSpotLight){const W=t.get(L);if(W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(Z).multiplyScalar(U*b),W.distance=O,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,L.castShadow){const J=L.shadow,oe=n.get(L);oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,i.spotShadow[g]=oe,i.spotShadowMap[g]=$,i.spotShadowMatrix[g]=L.shadow.matrix,P++}i.spot[g]=W,g++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(Z).multiplyScalar(U),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=W,m++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity*b),W.distance=L.distance,W.decay=L.decay,L.castShadow){const J=L.shadow,oe=n.get(L);oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,oe.shadowCameraNear=J.camera.near,oe.shadowCameraFar=J.camera.far,i.pointShadow[x]=oe,i.pointShadowMap[x]=$,i.pointShadowMatrix[x]=L.shadow.matrix,M++}i.point[x]=W,x++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(U*b),W.groundColor.copy(L.groundColor).multiplyScalar(U*b),i.hemi[S]=W,S++}}m>0&&(e.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=p;const I=i.hash;(I.directionalLength!==v||I.pointLength!==x||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==S||I.numDirectionalShadows!==_||I.numPointShadows!==M||I.numSpotShadows!==P)&&(i.directional.length=v,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=S,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=P,i.spotShadowMap.length=P,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotShadowMatrix.length=P,I.directionalLength=v,I.pointLength=x,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=S,I.numDirectionalShadows=_,I.numPointShadows=M,I.numSpotShadows=P,i.version=V0++)}function c(u,h){let d=0,f=0,p=0,v=0,x=0;const g=h.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const _=u[m];if(_.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),d++}else if(_.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),a.identity(),o.copy(_.matrixWorld),o.premultiply(g),a.extractRotation(o),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),M.direction.normalize(),x++}}}return{setup:l,setupView:c,state:i}}function rc(s,e){const t=new q0(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(h){n.push(h)}function a(h){i.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function X0(s,e){let t=new WeakMap;function n(r,o=0){let a;return t.has(r)===!1?(a=new rc(s,e),t.set(r,[a])):o>=t.get(r).length?(a=new rc(s,e),t.get(r).push(a)):a=t.get(r)[o],a}function i(){t=new WeakMap}return{get:n,dispose:i}}class Iu extends jt{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}Iu.prototype.isMeshDepthMaterial=!0;class Du extends jt{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new R,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}Du.prototype.isMeshDistanceMaterial=!0;const j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$0=`uniform sampler2D shadow_pass;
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
}`;function Bu(s,e,t){let n=new po;const i=new pe,r=new pe,o=new ht,a=new Iu({depthPacking:vf}),l=new Du,c={},u=t.maxTextureSize,h={0:Lt,1:Hr,2:er},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:j0,fragmentShader:$0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new it;p.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Te(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su,this.render=function(_,M,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;const b=s.getRenderTarget(),I=s.getActiveCubeFace(),X=s.getActiveMipmapLevel(),z=s.state;z.setBlending(ni),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);for(let L=0,Z=_.length;L<Z;L++){const U=_[L],O=U.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const $=O.getFrameExtents();if(i.multiply($),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/$.x),i.x=r.x*$.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/$.y),i.y=r.y*$.y,O.mapSize.y=r.y)),O.map===null&&!O.isPointLightShadow&&this.type===Cr){const J={minFilter:Et,magFilter:Et,format:Ut};O.map=new Wt(i.x,i.y,J),O.map.texture.name=U.name+".shadowMap",O.mapPass=new Wt(i.x,i.y,J),O.camera.updateProjectionMatrix()}if(O.map===null){const J={minFilter:Rt,magFilter:Rt,format:Ut};O.map=new Wt(i.x,i.y,J),O.map.texture.name=U.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const W=O.getViewportCount();for(let J=0;J<W;J++){const oe=O.getViewport(J);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),z.viewport(o),O.updateMatrices(U,J),n=O.getFrustum(),S(M,P,O.camera,U,this.type)}!O.isPointLightShadow&&this.type===Cr&&g(O,P),O.needsUpdate=!1}x.needsUpdate=!1,s.setRenderTarget(b,I,X)};function g(_,M){const P=e.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(M,null,P,d,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(M,null,P,f,v,null)}function m(_,M,P,b,I,X,z){let L=null;const Z=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(Z!==void 0?L=Z:L=b.isPointLight===!0?l:a,s.localClippingEnabled&&P.clipShadows===!0&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0){const U=L.uuid,O=P.uuid;let $=c[U];$===void 0&&($={},c[U]=$);let W=$[O];W===void 0&&(W=L.clone(),$[O]=W),L=W}return L.visible=P.visible,L.wireframe=P.wireframe,z===Cr?L.side=P.shadowSide!==null?P.shadowSide:P.side:L.side=P.shadowSide!==null?P.shadowSide:h[P.side],L.alphaMap=P.alphaMap,L.alphaTest=P.alphaTest,L.clipShadows=P.clipShadows,L.clippingPlanes=P.clippingPlanes,L.clipIntersection=P.clipIntersection,L.displacementMap=P.displacementMap,L.displacementScale=P.displacementScale,L.displacementBias=P.displacementBias,L.wireframeLinewidth=P.wireframeLinewidth,L.linewidth=P.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(L.referencePosition.setFromMatrixPosition(b.matrixWorld),L.nearDistance=I,L.farDistance=X),L}function S(_,M,P,b,I){if(_.visible===!1)return;if(_.layers.test(M.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&I===Cr)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,_.matrixWorld);const L=e.update(_),Z=_.material;if(Array.isArray(Z)){const U=L.groups;for(let O=0,$=U.length;O<$;O++){const W=U[O],J=Z[W.materialIndex];if(J&&J.visible){const oe=m(_,L,J,b,P.near,P.far,I);s.renderBufferDirect(P,null,L,oe,_,W)}}}else if(Z.visible){const U=m(_,L,Z,b,P.near,P.far,I);s.renderBufferDirect(P,null,L,U,_,null)}}const z=_.children;for(let L=0,Z=z.length;L<Z;L++)S(z[L],M,P,b,I)}}function Y0(s,e,t){const n=t.isWebGL2;function i(){let N=!1;const ve=new ht;let re=null;const be=new ht(0,0,0,0);return{setMask:function(we){re!==we&&!N&&(s.colorMask(we,we,we,we),re=we)},setLocked:function(we){N=we},setClear:function(we,Ge,j,ye,Ve){Ve===!0&&(we*=ye,Ge*=ye,j*=ye),ve.set(we,Ge,j,ye),be.equals(ve)===!1&&(s.clearColor(we,Ge,j,ye),be.copy(ve))},reset:function(){N=!1,re=null,be.set(-1,0,0,0)}}}function r(){let N=!1,ve=null,re=null,be=null;return{setTest:function(we){we?B(2929):ee(2929)},setMask:function(we){ve!==we&&!N&&(s.depthMask(we),ve=we)},setFunc:function(we){if(re!==we){if(we)switch(we){case id:s.depthFunc(512);break;case rd:s.depthFunc(519);break;case sd:s.depthFunc(513);break;case ca:s.depthFunc(515);break;case od:s.depthFunc(514);break;case ad:s.depthFunc(518);break;case ld:s.depthFunc(516);break;case cd:s.depthFunc(517);break;default:s.depthFunc(515)}else s.depthFunc(515);re=we}},setLocked:function(we){N=we},setClear:function(we){be!==we&&(s.clearDepth(we),be=we)},reset:function(){N=!1,ve=null,re=null,be=null}}}function o(){let N=!1,ve=null,re=null,be=null,we=null,Ge=null,j=null,ye=null,Ve=null;return{setTest:function(ke){N||(ke?B(2960):ee(2960))},setMask:function(ke){ve!==ke&&!N&&(s.stencilMask(ke),ve=ke)},setFunc:function(ke,je,qe){(re!==ke||be!==je||we!==qe)&&(s.stencilFunc(ke,je,qe),re=ke,be=je,we=qe)},setOp:function(ke,je,qe){(Ge!==ke||j!==je||ye!==qe)&&(s.stencilOp(ke,je,qe),Ge=ke,j=je,ye=qe)},setLocked:function(ke){N=ke},setClear:function(ke){Ve!==ke&&(s.clearStencil(ke),Ve=ke)},reset:function(){N=!1,ve=null,re=null,be=null,we=null,Ge=null,j=null,ye=null,Ve=null}}}const a=new i,l=new r,c=new o;let u={},h=null,d={},f=null,p=!1,v=null,x=null,g=null,m=null,S=null,_=null,M=null,P=!1,b=null,I=null,X=null,z=null,L=null;const Z=s.getParameter(35661);let U=!1,O=0;const $=s.getParameter(7938);$.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec($)[1]),U=O>=1):$.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),U=O>=2);let W=null,J={};const oe=s.getParameter(3088),Ee=s.getParameter(2978),Ne=new ht().fromArray(oe),ce=new ht().fromArray(Ee);function Me(N,ve,re){const be=new Uint8Array(4),we=s.createTexture();s.bindTexture(N,we),s.texParameteri(N,10241,9728),s.texParameteri(N,10240,9728);for(let Ge=0;Ge<re;Ge++)s.texImage2D(ve+Ge,0,6408,1,1,0,6408,5121,be);return we}const ne={};ne[3553]=Me(3553,3553,1),ne[34067]=Me(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),B(2929),l.setFunc(ca),D(!1),H(ol),B(2884),Fe(ni);function B(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function ee(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function C(N){N!==h&&(s.bindFramebuffer(36160,N),h=N)}function K(N,ve){return ve===null&&h!==null&&(ve=h),d[N]!==ve?(s.bindFramebuffer(N,ve),d[N]=ve,n&&(N===36009&&(d[36160]=ve),N===36160&&(d[36009]=ve)),!0):!1}function ue(N){return f!==N?(s.useProgram(N),f=N,!0):!1}const se={[Xi]:32774,[Xh]:32778,[jh]:32779};if(n)se[cl]=32775,se[ul]=32776;else{const N=e.get("EXT_blend_minmax");N!==null&&(se[cl]=N.MIN_EXT,se[ul]=N.MAX_EXT)}const xe={[$h]:0,[Yh]:1,[Jh]:768,[au]:770,[nd]:776,[ed]:774,[Qh]:772,[Zh]:769,[lu]:771,[td]:775,[Kh]:773};function Fe(N,ve,re,be,we,Ge,j,ye){if(N===ni){p===!0&&(ee(3042),p=!1);return}if(p===!1&&(B(3042),p=!0),N!==qh){if(N!==v||ye!==P){if((x!==Xi||S!==Xi)&&(s.blendEquation(32774),x=Xi,S=Xi),ye)switch(N){case wi:s.blendFuncSeparate(1,771,1,771);break;case Gr:s.blendFunc(1,1);break;case al:s.blendFuncSeparate(0,0,769,771);break;case ll:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case wi:s.blendFuncSeparate(770,771,1,771);break;case Gr:s.blendFunc(770,1);break;case al:s.blendFunc(0,769);break;case ll:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}g=null,m=null,_=null,M=null,v=N,P=ye}return}we=we||ve,Ge=Ge||re,j=j||be,(ve!==x||we!==S)&&(s.blendEquationSeparate(se[ve],se[we]),x=ve,S=we),(re!==g||be!==m||Ge!==_||j!==M)&&(s.blendFuncSeparate(xe[re],xe[be],xe[Ge],xe[j]),g=re,m=be,_=Ge,M=j),v=N,P=null}function G(N,ve){N.side===er?ee(2884):B(2884);let re=N.side===Lt;ve&&(re=!re),D(re),N.blending===wi&&N.transparent===!1?Fe(ni):Fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);const be=N.stencilWrite;c.setTest(be),be&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),F(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?B(32926):ee(32926)}function D(N){b!==N&&(N?s.frontFace(2304):s.frontFace(2305),b=N)}function H(N){N!==Gh?(B(2884),N!==I&&(N===ol?s.cullFace(1029):N===Vh?s.cullFace(1028):s.cullFace(1032))):ee(2884),I=N}function w(N){N!==X&&(U&&s.lineWidth(N),X=N)}function F(N,ve,re){N?(B(32823),(z!==ve||L!==re)&&(s.polygonOffset(ve,re),z=ve,L=re)):ee(32823)}function T(N){N?B(3089):ee(3089)}function y(N){N===void 0&&(N=33984+Z-1),W!==N&&(s.activeTexture(N),W=N)}function Y(N,ve){W===null&&y();let re=J[W];re===void 0&&(re={type:void 0,texture:void 0},J[W]=re),(re.type!==N||re.texture!==ve)&&(s.bindTexture(N,ve||ne[N]),re.type=N,re.texture=ve)}function ie(){const N=J[W];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function he(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(N){Ne.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Ne.copy(N))}function De(N){ce.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ce.copy(N))}function Ae(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},W=null,J={},h=null,d={},f=null,p=!1,v=null,x=null,g=null,m=null,S=null,_=null,M=null,P=!1,b=null,I=null,X=null,z=null,L=null,Ne.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:B,disable:ee,bindFramebuffer:K,bindXRFramebuffer:C,useProgram:ue,setBlending:Fe,setMaterial:G,setFlipSided:D,setCullFace:H,setLineWidth:w,setPolygonOffset:F,setScissorTest:T,activeTexture:y,bindTexture:Y,unbindTexture:ie,compressedTexImage2D:he,texImage2D:me,texImage3D:Ie,scissor:Se,viewport:De,reset:Ae}}function J0(s,e,t,n,i,r,o){const a=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,u=i.maxTextureSize,h=i.maxSamples,d=new WeakMap;let f,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,y){return p?new OffscreenCanvas(T,y):ho("canvas")}function x(T,y,Y,ie){let he=1;if((T.width>ie||T.height>ie)&&(he=ie/Math.max(T.width,T.height)),he<1||y===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const me=y?bf:Math.floor,Ie=me(he*T.width),Se=me(he*T.height);f===void 0&&(f=v(Ie,Se));const De=Y?v(Ie,Se):f;return De.width=Ie,De.height=Se,De.getContext("2d").drawImage(T,0,0,Ie,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ie+"x"+Se+")."),De}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function g(T){return Sl(T.width)&&Sl(T.height)}function m(T){return a?!1:T.wrapS!==rn||T.wrapT!==rn||T.minFilter!==Rt&&T.minFilter!==Et}function S(T,y){return T.generateMipmaps&&y&&T.minFilter!==Rt&&T.minFilter!==Et}function _(T,y,Y,ie,he=1){s.generateMipmap(T);const me=n.get(y);me.__maxMipLevel=Math.log2(Math.max(Y,ie,he))}function M(T,y,Y,ie){if(a===!1)return y;if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he=y;return y===6403&&(Y===5126&&(he=33326),Y===5131&&(he=33325),Y===5121&&(he=33321)),y===6407&&(Y===5126&&(he=34837),Y===5131&&(he=34843),Y===5121&&(he=32849)),y===6408&&(Y===5126&&(he=34836),Y===5131&&(he=34842),Y===5121&&(he=ie===Sn?35907:32856)),(he===33325||he===33326||he===34842||he===34836)&&e.get("EXT_color_buffer_float"),he}function P(T){return T===Rt||T===hl||T===dl?9728:9729}function b(T){const y=T.target;y.removeEventListener("dispose",b),X(y),y.isVideoTexture&&d.delete(y),o.memory.textures--}function I(T){const y=T.target;y.removeEventListener("dispose",I),z(y)}function X(T){const y=n.get(T);y.__webglInit!==void 0&&(s.deleteTexture(y.__webglTexture),n.remove(T))}function z(T){const y=T.texture,Y=n.get(T),ie=n.get(y);if(T){if(ie.__webglTexture!==void 0&&(s.deleteTexture(ie.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let he=0;he<6;he++)s.deleteFramebuffer(Y.__webglFramebuffer[he]),Y.__webglDepthbuffer&&s.deleteRenderbuffer(Y.__webglDepthbuffer[he]);else s.deleteFramebuffer(Y.__webglFramebuffer),Y.__webglDepthbuffer&&s.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer&&s.deleteRenderbuffer(Y.__webglColorRenderbuffer),Y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(Y.__webglDepthRenderbuffer);if(T.isWebGLMultipleRenderTargets)for(let he=0,me=y.length;he<me;he++){const Ie=n.get(y[he]);Ie.__webglTexture&&(s.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(y[he])}n.remove(y),n.remove(T)}}let L=0;function Z(){L=0}function U(){const T=L;return T>=l&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+l),L+=1,T}function O(T,y){const Y=n.get(T);if(T.isVideoTexture&&G(T),T.version>0&&Y.__version!==T.version){const ie=T.image;if(ie===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(Y,T,y);return}}t.activeTexture(33984+y),t.bindTexture(3553,Y.__webglTexture)}function $(T,y){const Y=n.get(T);if(T.version>0&&Y.__version!==T.version){Me(Y,T,y);return}t.activeTexture(33984+y),t.bindTexture(35866,Y.__webglTexture)}function W(T,y){const Y=n.get(T);if(T.version>0&&Y.__version!==T.version){Me(Y,T,y);return}t.activeTexture(33984+y),t.bindTexture(32879,Y.__webglTexture)}function J(T,y){const Y=n.get(T);if(T.version>0&&Y.__version!==T.version){ne(Y,T,y);return}t.activeTexture(33984+y),t.bindTexture(34067,Y.__webglTexture)}const oe={[da]:10497,[rn]:33071,[fa]:33648},Ee={[Rt]:9728,[hl]:9984,[dl]:9986,[Et]:9729,[vd]:9985,[uo]:9987};function Ne(T,y,Y){if(Y?(s.texParameteri(T,10242,oe[y.wrapS]),s.texParameteri(T,10243,oe[y.wrapT]),(T===32879||T===35866)&&s.texParameteri(T,32882,oe[y.wrapR]),s.texParameteri(T,10240,Ee[y.magFilter]),s.texParameteri(T,10241,Ee[y.minFilter])):(s.texParameteri(T,10242,33071),s.texParameteri(T,10243,33071),(T===32879||T===35866)&&s.texParameteri(T,32882,33071),(y.wrapS!==rn||y.wrapT!==rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(T,10240,P(y.magFilter)),s.texParameteri(T,10241,P(y.minFilter)),y.minFilter!==Rt&&y.minFilter!==Et&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const ie=e.get("EXT_texture_filter_anisotropic");if(y.type===ei&&e.has("OES_texture_float_linear")===!1||a===!1&&y.type===Zi&&e.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(s.texParameterf(T,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function ce(T,y){T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",b),T.__webglTexture=s.createTexture(),o.memory.textures++)}function Me(T,y,Y){let ie=3553;y.isDataTexture2DArray&&(ie=35866),y.isDataTexture3D&&(ie=32879),ce(T,y),t.activeTexture(33984+Y),t.bindTexture(ie,T.__webglTexture),s.pixelStorei(37440,y.flipY),s.pixelStorei(37441,y.premultiplyAlpha),s.pixelStorei(3317,y.unpackAlignment),s.pixelStorei(37443,0);const he=m(y)&&g(y.image)===!1,me=x(y.image,he,!1,u),Ie=g(me)||a,Se=r.convert(y.format);let De=r.convert(y.type),Ae=M(y.internalFormat,Se,De,y.encoding);Ne(ie,y,Ie);let N;const ve=y.mipmaps;if(y.isDepthTexture)Ae=6402,a?y.type===ei?Ae=36012:y.type===Gs?Ae=33190:y.type===Dr?Ae=35056:Ae=33189:y.type===ei&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Qi&&Ae===6402&&y.type!==qs&&y.type!==Gs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=qs,De=r.convert(y.type)),y.format===Vr&&Ae===6402&&(Ae=34041,y.type!==Dr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Dr,De=r.convert(y.type))),t.texImage2D(3553,0,Ae,me.width,me.height,0,Se,De,null);else if(y.isDataTexture)if(ve.length>0&&Ie){for(let re=0,be=ve.length;re<be;re++)N=ve[re],t.texImage2D(3553,re,Ae,N.width,N.height,0,Se,De,N.data);y.generateMipmaps=!1,T.__maxMipLevel=ve.length-1}else t.texImage2D(3553,0,Ae,me.width,me.height,0,Se,De,me.data),T.__maxMipLevel=0;else if(y.isCompressedTexture){for(let re=0,be=ve.length;re<be;re++)N=ve[re],y.format!==Ut&&y.format!==ii?Se!==null?t.compressedTexImage2D(3553,re,Ae,N.width,N.height,0,N.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(3553,re,Ae,N.width,N.height,0,Se,De,N.data);T.__maxMipLevel=ve.length-1}else if(y.isDataTexture2DArray)t.texImage3D(35866,0,Ae,me.width,me.height,me.depth,0,Se,De,me.data),T.__maxMipLevel=0;else if(y.isDataTexture3D)t.texImage3D(32879,0,Ae,me.width,me.height,me.depth,0,Se,De,me.data),T.__maxMipLevel=0;else if(ve.length>0&&Ie){for(let re=0,be=ve.length;re<be;re++)N=ve[re],t.texImage2D(3553,re,Ae,Se,De,N);y.generateMipmaps=!1,T.__maxMipLevel=ve.length-1}else t.texImage2D(3553,0,Ae,Se,De,me),T.__maxMipLevel=0;S(y,Ie)&&_(ie,y,me.width,me.height),T.__version=y.version,y.onUpdate&&y.onUpdate(y)}function ne(T,y,Y){if(y.image.length!==6)return;ce(T,y),t.activeTexture(33984+Y),t.bindTexture(34067,T.__webglTexture),s.pixelStorei(37440,y.flipY),s.pixelStorei(37441,y.premultiplyAlpha),s.pixelStorei(3317,y.unpackAlignment),s.pixelStorei(37443,0);const ie=y&&(y.isCompressedTexture||y.image[0].isCompressedTexture),he=y.image[0]&&y.image[0].isDataTexture,me=[];for(let re=0;re<6;re++)!ie&&!he?me[re]=x(y.image[re],!1,!0,c):me[re]=he?y.image[re].image:y.image[re];const Ie=me[0],Se=g(Ie)||a,De=r.convert(y.format),Ae=r.convert(y.type),N=M(y.internalFormat,De,Ae,y.encoding);Ne(34067,y,Se);let ve;if(ie){for(let re=0;re<6;re++){ve=me[re].mipmaps;for(let be=0;be<ve.length;be++){const we=ve[be];y.format!==Ut&&y.format!==ii?De!==null?t.compressedTexImage2D(34069+re,be,N,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(34069+re,be,N,we.width,we.height,0,De,Ae,we.data)}}T.__maxMipLevel=ve.length-1}else{ve=y.mipmaps;for(let re=0;re<6;re++)if(he){t.texImage2D(34069+re,0,N,me[re].width,me[re].height,0,De,Ae,me[re].data);for(let be=0;be<ve.length;be++){const Ge=ve[be].image[re].image;t.texImage2D(34069+re,be+1,N,Ge.width,Ge.height,0,De,Ae,Ge.data)}}else{t.texImage2D(34069+re,0,N,De,Ae,me[re]);for(let be=0;be<ve.length;be++){const we=ve[be];t.texImage2D(34069+re,be+1,N,De,Ae,we.image[re])}}T.__maxMipLevel=ve.length}S(y,Se)&&_(34067,y,Ie.width,Ie.height),T.__version=y.version,y.onUpdate&&y.onUpdate(y)}function B(T,y,Y,ie,he){const me=r.convert(Y.format),Ie=r.convert(Y.type),Se=M(Y.internalFormat,me,Ie,Y.encoding);he===32879||he===35866?t.texImage3D(he,0,Se,y.width,y.height,y.depth,0,me,Ie,null):t.texImage2D(he,0,Se,y.width,y.height,0,me,Ie,null),t.bindFramebuffer(36160,T),s.framebufferTexture2D(36160,ie,he,n.get(Y).__webglTexture,0),t.bindFramebuffer(36160,null)}function ee(T,y,Y){if(s.bindRenderbuffer(36161,T),y.depthBuffer&&!y.stencilBuffer){let ie=33189;if(Y){const he=y.depthTexture;he&&he.isDepthTexture&&(he.type===ei?ie=36012:he.type===Gs&&(ie=33190));const me=Fe(y);s.renderbufferStorageMultisample(36161,me,ie,y.width,y.height)}else s.renderbufferStorage(36161,ie,y.width,y.height);s.framebufferRenderbuffer(36160,36096,36161,T)}else if(y.depthBuffer&&y.stencilBuffer){if(Y){const ie=Fe(y);s.renderbufferStorageMultisample(36161,ie,35056,y.width,y.height)}else s.renderbufferStorage(36161,34041,y.width,y.height);s.framebufferRenderbuffer(36160,33306,36161,T)}else{const ie=y.isWebGLMultipleRenderTargets===!0?y.texture[0]:y.texture,he=r.convert(ie.format),me=r.convert(ie.type),Ie=M(ie.internalFormat,he,me,ie.encoding);if(Y){const Se=Fe(y);s.renderbufferStorageMultisample(36161,Se,Ie,y.width,y.height)}else s.renderbufferStorage(36161,Ie,y.width,y.height)}s.bindRenderbuffer(36161,null)}function C(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),O(y.depthTexture,0);const ie=n.get(y.depthTexture).__webglTexture;if(y.depthTexture.format===Qi)s.framebufferTexture2D(36160,36096,3553,ie,0);else if(y.depthTexture.format===Vr)s.framebufferTexture2D(36160,33306,3553,ie,0);else throw new Error("Unknown depthTexture format")}function K(T){const y=n.get(T),Y=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");C(y.__webglFramebuffer,T)}else if(Y){y.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)t.bindFramebuffer(36160,y.__webglFramebuffer[ie]),y.__webglDepthbuffer[ie]=s.createRenderbuffer(),ee(y.__webglDepthbuffer[ie],T,!1)}else t.bindFramebuffer(36160,y.__webglFramebuffer),y.__webglDepthbuffer=s.createRenderbuffer(),ee(y.__webglDepthbuffer,T,!1);t.bindFramebuffer(36160,null)}function ue(T){const y=T.texture,Y=n.get(T),ie=n.get(y);T.addEventListener("dispose",I),T.isWebGLMultipleRenderTargets!==!0&&(ie.__webglTexture=s.createTexture(),ie.__version=y.version,o.memory.textures++);const he=T.isWebGLCubeRenderTarget===!0,me=T.isWebGLMultipleRenderTargets===!0,Ie=T.isWebGLMultisampleRenderTarget===!0,Se=y.isDataTexture3D||y.isDataTexture2DArray,De=g(T)||a;if(a&&y.format===ii&&(y.type===ei||y.type===Zi)&&(y.format=Ut,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),he){Y.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)Y.__webglFramebuffer[Ae]=s.createFramebuffer()}else if(Y.__webglFramebuffer=s.createFramebuffer(),me)if(i.drawBuffers){const Ae=T.texture;for(let N=0,ve=Ae.length;N<ve;N++){const re=n.get(Ae[N]);re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");else if(Ie)if(a){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=s.createRenderbuffer(),s.bindRenderbuffer(36161,Y.__webglColorRenderbuffer);const Ae=r.convert(y.format),N=r.convert(y.type),ve=M(y.internalFormat,Ae,N,y.encoding),re=Fe(T);s.renderbufferStorageMultisample(36161,re,ve,T.width,T.height),t.bindFramebuffer(36160,Y.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064,36161,Y.__webglColorRenderbuffer),s.bindRenderbuffer(36161,null),T.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),ee(Y.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(he){t.bindTexture(34067,ie.__webglTexture),Ne(34067,y,De);for(let Ae=0;Ae<6;Ae++)B(Y.__webglFramebuffer[Ae],T,y,36064,34069+Ae);S(y,De)&&_(34067,y,T.width,T.height),t.unbindTexture()}else if(me){const Ae=T.texture;for(let N=0,ve=Ae.length;N<ve;N++){const re=Ae[N],be=n.get(re);t.bindTexture(3553,be.__webglTexture),Ne(3553,re,De),B(Y.__webglFramebuffer,T,re,36064+N,3553),S(re,De)&&_(3553,re,T.width,T.height)}t.unbindTexture()}else{let Ae=3553;Se&&(a?Ae=y.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(Ae,ie.__webglTexture),Ne(Ae,y,De),B(Y.__webglFramebuffer,T,y,36064,Ae),S(y,De)&&_(Ae,y,T.width,T.height,T.depth),t.unbindTexture()}T.depthBuffer&&K(T)}function se(T){const y=g(T)||a,Y=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ie=0,he=Y.length;ie<he;ie++){const me=Y[ie];if(S(me,y)){const Ie=T.isWebGLCubeRenderTarget?34067:3553,Se=n.get(me).__webglTexture;t.bindTexture(Ie,Se),_(Ie,me,T.width,T.height),t.unbindTexture()}}}function xe(T){if(T.isWebGLMultisampleRenderTarget)if(a){const y=T.width,Y=T.height;let ie=16384;T.depthBuffer&&(ie|=256),T.stencilBuffer&&(ie|=1024);const he=n.get(T);t.bindFramebuffer(36008,he.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,he.__webglFramebuffer),s.blitFramebuffer(0,0,y,Y,0,0,y,Y,ie,9728),t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,he.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function Fe(T){return a&&T.isWebGLMultisampleRenderTarget?Math.min(h,T.samples):0}function G(T){const y=o.render.frame;d.get(T)!==y&&(d.set(T,y),T.update())}let D=!1,H=!1;function w(T,y){T&&T.isWebGLRenderTarget&&(D===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),D=!0),T=T.texture),O(T,y)}function F(T,y){T&&T.isWebGLCubeRenderTarget&&(H===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),H=!0),T=T.texture),J(T,y)}this.allocateTextureUnit=U,this.resetTextureUnits=Z,this.setTexture2D=O,this.setTexture2DArray=$,this.setTexture3D=W,this.setTextureCube=J,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=xe,this.safeSetTexture2D=w,this.safeSetTextureCube=F}function Z0(s,e,t){const n=t.isWebGL2;function i(r){let o;if(r===ai)return 5121;if(r===wd)return 32819;if(r===bd)return 32820;if(r===Md)return 33635;if(r===yd)return 5120;if(r===xd)return 5122;if(r===qs)return 5123;if(r===_d)return 5124;if(r===Gs)return 5125;if(r===ei)return 5126;if(r===Zi)return n?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Sd)return 6406;if(r===ii)return 6407;if(r===Ut)return 6408;if(r===Td)return 6409;if(r===Ed)return 6410;if(r===Qi)return 6402;if(r===Vr)return 34041;if(r===Cd)return 6403;if(r===Ld)return 36244;if(r===Rd)return 33319;if(r===Pd)return 33320;if(r===Id)return 36248;if(r===Dd)return 36249;if(r===fl||r===pl||r===ml||r===gl)if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===fl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===pl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ml)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===gl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===vl||r===yl||r===xl||r===_l)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===vl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===xl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_l)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Bd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if((r===wl||r===bl)&&(o=e.get("WEBGL_compressed_texture_etc"),o!==null)){if(r===wl)return o.COMPRESSED_RGB8_ETC2;if(r===bl)return o.COMPRESSED_RGBA8_ETC2_EAC}if(r===Nd||r===Fd||r===kd||r===zd||r===Ud||r===Od||r===Hd||r===Gd||r===Vd||r===Wd||r===qd||r===Xd||r===jd||r===$d||r===Jd||r===Zd||r===Qd||r===Kd||r===ef||r===tf||r===nf||r===rf||r===sf||r===of||r===af||r===lf||r===cf||r===uf)return o=e.get("WEBGL_compressed_texture_astc"),o!==null?r:null;if(r===Yd)return o=e.get("EXT_texture_compression_bptc"),o!==null?r:null;if(r===Dr)return n?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:i}}class Nu extends Gt{constructor(e=[]){super(),this.cameras=e}}Nu.prototype.isArrayCamera=!0;class $t extends at{constructor(){super(),this.type="Group"}}$t.prototype.isGroup=!0;const Q0={type:"move"};class Zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(a!==null&&(i=t.getPose(e.targetRaySpace,n),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q0))),c&&e.hand){o=!0;for(const v of e.hand.values()){const x=t.getJointPose(v,n);if(c.joints[v.jointName]===void 0){const m=new $t;m.matrixAutoUpdate=!1,m.visible=!1,c.joints[v.jointName]=m,c.add(m)}const g=c.joints[v.jointName];x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=x.radius),g.visible=x!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}}class K0 extends Mi{constructor(e,t){super();const n=this,i=e.state;let r=null,o=1,a=null,l="local-floor",c=null,u=null,h=null,d=null,f=null,p=!1,v=null,x=null,g=null,m=null,S=null,_=null;const M=[],P=new Map,b=new Gt;b.layers.enable(1),b.viewport=new ht;const I=new Gt;I.layers.enable(2),I.viewport=new ht;const X=[b,I],z=new Nu;z.layers.enable(1),z.layers.enable(2);let L=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let B=M[ne];return B===void 0&&(B=new Zo,M[ne]=B),B.getTargetRaySpace()},this.getControllerGrip=function(ne){let B=M[ne];return B===void 0&&(B=new Zo,M[ne]=B),B.getGripSpace()},this.getHand=function(ne){let B=M[ne];return B===void 0&&(B=new Zo,M[ne]=B),B.getHandSpace()};function U(ne){const B=P.get(ne.inputSource);B&&B.dispatchEvent({type:ne.type,data:ne.inputSource})}function O(){P.forEach(function(ne,B){ne.disconnect(B)}),P.clear(),L=null,Z=null,i.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),h&&t.deleteFramebuffer(h),v&&t.deleteFramebuffer(v),x&&t.deleteRenderbuffer(x),g&&t.deleteRenderbuffer(g),h=null,v=null,x=null,g=null,f=null,d=null,u=null,r=null,Me.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){o=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){l=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",O),r.addEventListener("inputsourceschange",$);const B=t.getContextAttributes();if(B.xrCompatible!==!0&&await t.makeXRCompatible(),r.renderState.layers===void 0){const ee={antialias:B.antialias,alpha:B.alpha,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:f})}else if(t instanceof WebGLRenderingContext){const ee={antialias:!0,alpha:B.alpha,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,ee),r.updateRenderState({layers:[f]})}else{p=B.antialias;let ee=null;B.depth&&(_=256,B.stencil&&(_|=1024),S=B.stencil?33306:36096,ee=B.stencil?35056:33190);const C={colorFormat:B.alpha?32856:32849,depthFormat:ee,scaleFactor:o};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(C),h=t.createFramebuffer(),r.updateRenderState({layers:[d]}),p&&(v=t.createFramebuffer(),x=t.createRenderbuffer(),t.bindRenderbuffer(36161,x),t.renderbufferStorageMultisample(36161,4,32856,d.textureWidth,d.textureHeight),i.bindFramebuffer(36160,v),t.framebufferRenderbuffer(36160,36064,36161,x),t.bindRenderbuffer(36161,null),ee!==null&&(g=t.createRenderbuffer(),t.bindRenderbuffer(36161,g),t.renderbufferStorageMultisample(36161,4,ee,d.textureWidth,d.textureHeight),t.framebufferRenderbuffer(36160,S,36161,g),t.bindRenderbuffer(36161,null)),i.bindFramebuffer(36160,null))}a=await r.requestReferenceSpace(l),Me.setContext(r),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function $(ne){const B=r.inputSources;for(let ee=0;ee<M.length;ee++)P.set(B[ee],M[ee]);for(let ee=0;ee<ne.removed.length;ee++){const C=ne.removed[ee],K=P.get(C);K&&(K.dispatchEvent({type:"disconnected",data:C}),P.delete(C))}for(let ee=0;ee<ne.added.length;ee++){const C=ne.added[ee],K=P.get(C);K&&K.dispatchEvent({type:"connected",data:C})}}const W=new R,J=new R;function oe(ne,B,ee){W.setFromMatrixPosition(B.matrixWorld),J.setFromMatrixPosition(ee.matrixWorld);const C=W.distanceTo(J),K=B.projectionMatrix.elements,ue=ee.projectionMatrix.elements,se=K[14]/(K[10]-1),xe=K[14]/(K[10]+1),Fe=(K[9]+1)/K[5],G=(K[9]-1)/K[5],D=(K[8]-1)/K[0],H=(ue[8]+1)/ue[0],w=se*D,F=se*H,T=C/(-D+H),y=T*-D;B.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(y),ne.translateZ(T),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert();const Y=se+T,ie=xe+T,he=w-y,me=F+(C-y),Ie=Fe*xe/ie*Y,Se=G*xe/ie*Y;ne.projectionMatrix.makePerspective(he,me,Ie,Se,Y,ie)}function Ee(ne,B){B===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(B.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;z.near=I.near=b.near=ne.near,z.far=I.far=b.far=ne.far,(L!==z.near||Z!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,Z=z.far);const B=ne.parent,ee=z.cameras;Ee(z,B);for(let K=0;K<ee.length;K++)Ee(ee[K],B);z.matrixWorld.decompose(z.position,z.quaternion,z.scale),ne.position.copy(z.position),ne.quaternion.copy(z.quaternion),ne.scale.copy(z.scale),ne.matrix.copy(z.matrix),ne.matrixWorld.copy(z.matrixWorld);const C=ne.children;for(let K=0,ue=C.length;K<ue;K++)C[K].updateMatrixWorld(!0);ee.length===2?oe(z,b,I):z.projectionMatrix.copy(b.projectionMatrix)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null)return d.fixedFoveation;if(f!==null)return f.fixedFoveation},this.setFoveation=function(ne){d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)};let Ne=null;function ce(ne,B){if(c=B.getViewerPose(a),m=B,c!==null){const C=c.views;f!==null&&i.bindXRFramebuffer(f.framebuffer);let K=!1;C.length!==z.cameras.length&&(z.cameras.length=0,K=!0);for(let ue=0;ue<C.length;ue++){const se=C[ue];let xe=null;if(f!==null)xe=f.getViewport(se);else{const G=u.getViewSubImage(d,se);i.bindXRFramebuffer(h),G.depthStencilTexture!==void 0&&t.framebufferTexture2D(36160,S,3553,G.depthStencilTexture,0),t.framebufferTexture2D(36160,36064,3553,G.colorTexture,0),xe=G.viewport}const Fe=X[ue];Fe.matrix.fromArray(se.transform.matrix),Fe.projectionMatrix.fromArray(se.projectionMatrix),Fe.viewport.set(xe.x,xe.y,xe.width,xe.height),ue===0&&z.matrix.copy(Fe.matrix),K===!0&&z.cameras.push(Fe)}p&&(i.bindXRFramebuffer(v),_!==null&&t.clear(_))}const ee=r.inputSources;for(let C=0;C<M.length;C++){const K=M[C],ue=ee[C];K.update(ue,B,a)}if(Ne&&Ne(ne,B),p){const C=d.textureWidth,K=d.textureHeight;i.bindFramebuffer(36008,v),i.bindFramebuffer(36009,h),t.invalidateFramebuffer(36008,[S]),t.invalidateFramebuffer(36009,[S]),t.blitFramebuffer(0,0,C,K,0,0,C,K,16384,9728),t.invalidateFramebuffer(36008,[36064]),i.bindFramebuffer(36008,null),i.bindFramebuffer(36009,null),i.bindFramebuffer(36160,v)}m=null}const Me=new wu;Me.setAnimationLoop(ce),this.setAnimationLoop=function(ne){Ne=ne},this.dispose=function(){}}}function ev(s){function e(g,m){g.fogColor.value.copy(m.color),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function t(g,m,S,_,M){m.isMeshBasicMaterial?n(g,m):m.isMeshLambertMaterial?(n(g,m),l(g,m)):m.isMeshToonMaterial?(n(g,m),u(g,m)):m.isMeshPhongMaterial?(n(g,m),c(g,m)):m.isMeshStandardMaterial?(n(g,m),m.isMeshPhysicalMaterial?d(g,m,M):h(g,m)):m.isMeshMatcapMaterial?(n(g,m),f(g,m)):m.isMeshDepthMaterial?(n(g,m),p(g,m)):m.isMeshDistanceMaterial?(n(g,m),v(g,m)):m.isMeshNormalMaterial?(n(g,m),x(g,m)):m.isLineBasicMaterial?(i(g,m),m.isLineDashedMaterial&&r(g,m)):m.isPointsMaterial?o(g,m,S,_):m.isSpriteMaterial?a(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap),m.specularMap&&(g.specularMap.value=m.specularMap),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=s.get(m).envMap;if(S){g.envMap.value=S,g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio;const P=s.get(S).__maxMipLevel;P!==void 0&&(g.maxMipLevel.value=P)}m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity);let _;m.map?_=m.map:m.specularMap?_=m.specularMap:m.displacementMap?_=m.displacementMap:m.normalMap?_=m.normalMap:m.bumpMap?_=m.bumpMap:m.roughnessMap?_=m.roughnessMap:m.metalnessMap?_=m.metalnessMap:m.alphaMap?_=m.alphaMap:m.emissiveMap?_=m.emissiveMap:m.clearcoatMap?_=m.clearcoatMap:m.clearcoatNormalMap?_=m.clearcoatNormalMap:m.clearcoatRoughnessMap?_=m.clearcoatRoughnessMap:m.specularIntensityMap?_=m.specularIntensityMap:m.specularColorMap?_=m.specularColorMap:m.transmissionMap?_=m.transmissionMap:m.thicknessMap?_=m.thicknessMap:m.sheenColorMap?_=m.sheenColorMap:m.sheenRoughnessMap&&(_=m.sheenRoughnessMap),_!==void 0&&(_.isWebGLRenderTarget&&(_=_.texture),_.matrixAutoUpdate===!0&&_.updateMatrix(),g.uvTransform.value.copy(_.matrix));let M;m.aoMap?M=m.aoMap:m.lightMap&&(M=m.lightMap),M!==void 0&&(M.isWebGLRenderTarget&&(M=M.texture),M.matrixAutoUpdate===!0&&M.updateMatrix(),g.uv2Transform.value.copy(M.matrix))}function i(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity}function r(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,S,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=_*.5,m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M;m.map?M=m.map:m.alphaMap&&(M=m.alphaMap),M!==void 0&&(M.matrixAutoUpdate===!0&&M.updateMatrix(),g.uvTransform.value.copy(M.matrix))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map),m.alphaMap&&(g.alphaMap.value=m.alphaMap),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S;m.map?S=m.map:m.alphaMap&&(S=m.alphaMap),S!==void 0&&(S.matrixAutoUpdate===!0&&S.updateMatrix(),g.uvTransform.value.copy(S.matrix))}function l(g,m){m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Lt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Lt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Lt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Lt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function h(g,m){g.roughness.value=m.roughness,g.metalness.value=m.metalness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Lt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Lt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),s.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,S){h(g,m),g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap)),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),g.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===Lt&&g.clearcoatNormalScale.value.negate())),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap)}function f(g,m){m.matcap&&(g.matcap.value=m.matcap),m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Lt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Lt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function p(g,m){m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}function v(g,m){m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),g.referencePosition.value.copy(m.referencePosition),g.nearDistance.value=m.nearDistance,g.farDistance.value=m.farDistance}function x(g,m){m.bumpMap&&(g.bumpMap.value=m.bumpMap,g.bumpScale.value=m.bumpScale,m.side===Lt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,g.normalScale.value.copy(m.normalScale),m.side===Lt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function tv(){const s=ho("canvas");return s.style.display="block",s}function ut(s={}){const e=s.canvas!==void 0?s.canvas:tv(),t=s.context!==void 0?s.context:null,n=s.alpha!==void 0?s.alpha:!1,i=s.depth!==void 0?s.depth:!0,r=s.stencil!==void 0?s.stencil:!0,o=s.antialias!==void 0?s.antialias:!1,a=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,l=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,c=s.powerPreference!==void 0?s.powerPreference:"default",u=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let h=null,d=null;const f=[],p=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=qt,this.physicallyCorrectLights=!1,this.toneMapping=bi,this.toneMappingExposure=1;const v=this;let x=!1,g=0,m=0,S=null,_=-1,M=null;const P=new ht,b=new ht;let I=null,X=e.width,z=e.height,L=1,Z=null,U=null;const O=new ht(0,0,X,z),$=new ht(0,0,X,z);let W=!1;const J=[],oe=new po;let Ee=!1,Ne=!1,ce=null;const Me=new We,ne=new R,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ee(){return S===null?L:1}let C=t;function K(A,E){for(let k=0;k<A.length;k++){const q=A[k],te=e.getContext(q,E);if(te!==null)return te}return null}try{const A={alpha:n,depth:i,stencil:r,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if(e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ye,!1),C===null){const E=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&E.shift(),C=K(E,A),C===null)throw K(E)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ue,se,xe,Fe,G,D,H,w,F,T,y,Y,ie,he,me,Ie,Se,De,Ae,N,ve,re,be;function we(){ue=new Sg(C),se=new gg(C,ue,s),ue.init(se),re=new Z0(C,ue,se),xe=new Y0(C,ue,se),J[0]=1029,Fe=new Ag,G=new z0,D=new J0(C,ue,xe,G,se,re,Fe),H=new yg(v),w=new Mg(v),F=new Of(C,se),be=new pg(C,ue,F,se),T=new Tg(C,F,Fe,be),y=new Pg(C,T,F,Fe),Ae=new Rg(C,se,D),Ie=new vg(G),Y=new k0(v,H,w,ue,se,be,Ie),ie=new ev(G),he=new O0(G),me=new X0(ue,se),De=new fg(v,H,xe,y,a),Se=new Bu(v,y,se),N=new mg(C,ue,Fe,se),ve=new Eg(C,ue,Fe,se),Fe.programs=Y.programs,v.capabilities=se,v.extensions=ue,v.properties=G,v.renderLists=he,v.shadowMap=Se,v.state=xe,v.info=Fe}we();const Ge=new K0(v,C);this.xr=Ge,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(A){A!==void 0&&(L=A,this.setSize(X,z,!1))},this.getSize=function(A){return A.set(X,z)},this.setSize=function(A,E,k){if(Ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,z=E,e.width=Math.floor(A*L),e.height=Math.floor(E*L),k!==!1&&(e.style.width=A+"px",e.style.height=E+"px"),this.setViewport(0,0,A,E)},this.getDrawingBufferSize=function(A){return A.set(X*L,z*L).floor()},this.setDrawingBufferSize=function(A,E,k){X=A,z=E,L=k,e.width=Math.floor(A*k),e.height=Math.floor(E*k),this.setViewport(0,0,A,E)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(O)},this.setViewport=function(A,E,k,q){A.isVector4?O.set(A.x,A.y,A.z,A.w):O.set(A,E,k,q),xe.viewport(P.copy(O).multiplyScalar(L).floor())},this.getScissor=function(A){return A.copy($)},this.setScissor=function(A,E,k,q){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,E,k,q),xe.scissor(b.copy($).multiplyScalar(L).floor())},this.getScissorTest=function(){return W},this.setScissorTest=function(A){xe.setScissorTest(W=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){U=A},this.getClearColor=function(A){return A.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(A,E,k){let q=0;(A===void 0||A)&&(q|=16384),(E===void 0||E)&&(q|=256),(k===void 0||k)&&(q|=1024),C.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ye,!1),he.dispose(),me.dispose(),G.dispose(),H.dispose(),w.dispose(),y.dispose(),be.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",dt),Ge.removeEventListener("sessionend",lt),ce&&(ce.dispose(),ce=null),V.stop()};function j(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const A=Fe.autoReset,E=Se.enabled,k=Se.autoUpdate,q=Se.needsUpdate,te=Se.type;we(),Fe.autoReset=A,Se.enabled=E,Se.autoUpdate=k,Se.needsUpdate=q,Se.type=te}function Ve(A){const E=A.target;E.removeEventListener("dispose",Ve),ke(E)}function ke(A){je(A),G.remove(A)}function je(A){const E=G.get(A).programs;E!==void 0&&E.forEach(function(k){Y.releaseProgram(k)})}this.renderBufferDirect=function(A,E,k,q,te,Le){E===null&&(E=B);const ze=te.isMesh&&te.matrixWorld.determinant()<0,Ue=He(A,E,k,q,te);xe.setMaterial(q,ze);let Ze=k.index;const ge=k.attributes.position;if(Ze===null){if(ge===void 0||ge.count===0)return}else if(Ze.count===0)return;let _e=1;q.wireframe===!0&&(Ze=T.getWireframeAttribute(k),_e=2),be.setup(te,q,Ue,k,Ze);let Re,Je=N;Ze!==null&&(Re=F.get(Ze),Je=ve,Je.setIndex(Re));const Qe=Ze!==null?Ze.count:ge.count,Ye=k.drawRange.start*_e,It=k.drawRange.count*_e,rt=Le!==null?Le.start*_e:0,Kt=Le!==null?Le.count*_e:1/0,At=Math.max(Ye,rt),Ct=Math.min(Qe,Ye+It,rt+Kt)-1,xn=Math.max(0,Ct-At+1);if(xn!==0){if(te.isMesh)q.wireframe===!0?(xe.setLineWidth(q.wireframeLinewidth*ee()),Je.setMode(1)):Je.setMode(4);else if(te.isLine){let mt=q.linewidth;mt===void 0&&(mt=1),xe.setLineWidth(mt*ee()),te.isLineSegments?Je.setMode(1):te.isLineLoop?Je.setMode(2):Je.setMode(3)}else te.isPoints?Je.setMode(0):te.isSprite&&Je.setMode(4);if(te.isInstancedMesh)Je.renderInstances(At,xn,te.count);else if(k.isInstancedBufferGeometry){const mt=Math.min(k.instanceCount,k._maxInstanceCount);Je.renderInstances(At,xn,mt)}else Je.render(At,xn)}},this.compile=function(A,E){d=me.get(A),d.init(),p.push(d),A.traverseVisible(function(k){k.isLight&&k.layers.test(E.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights(v.physicallyCorrectLights),A.traverse(function(k){const q=k.material;if(q)if(Array.isArray(q))for(let te=0;te<q.length;te++){const Le=q[te];Ce(Le,A,k)}else Ce(q,A,k)}),p.pop(),d=null};let qe=null;function et(A){qe&&qe(A)}function dt(){V.stop()}function lt(){V.start()}const V=new wu;V.setAnimationLoop(et),typeof window<"u"&&V.setContext(window),this.setAnimationLoop=function(A){qe=A,Ge.setAnimationLoop(A),A===null?V.stop():V.start()},Ge.addEventListener("sessionstart",dt),Ge.addEventListener("sessionend",lt),this.render=function(A,E){if(E!==void 0&&E.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;A.autoUpdate===!0&&A.updateMatrixWorld(),E.parent===null&&E.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(E),E=Ge.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,E,S),d=me.get(A,p.length),d.init(),p.push(d),Me.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),oe.setFromProjectionMatrix(Me),Ne=this.localClippingEnabled,Ee=Ie.init(this.clippingPlanes,Ne,E),h=he.get(A,f.length),h.init(),f.push(h),Q(A,E,0,v.sortObjects),h.finish(),v.sortObjects===!0&&h.sort(Z,U),Ee===!0&&Ie.beginShadows();const k=d.state.shadowsArray;if(Se.render(k,A,E),Ee===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),De.render(h,A),d.setupLights(v.physicallyCorrectLights),E.isArrayCamera){const q=E.cameras;for(let te=0,Le=q.length;te<Le;te++){const ze=q[te];de(h,A,ze,ze.viewport)}}else de(h,A,E);S!==null&&(D.updateMultisampleRenderTarget(S),D.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(v,A,E),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1),be.resetDefaultState(),_=-1,M=null,p.pop(),p.length>0?d=p[p.length-1]:d=null,f.pop(),f.length>0?h=f[f.length-1]:h=null};function Q(A,E,k,q){if(A.visible===!1)return;if(A.layers.test(E.layers)){if(A.isGroup)k=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(E);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||oe.intersectsSprite(A)){q&&ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Me);const ze=y.update(A),Ue=A.material;Ue.visible&&h.push(A,ze,Ue,k,ne.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(A.isSkinnedMesh&&A.skeleton.frame!==Fe.render.frame&&(A.skeleton.update(),A.skeleton.frame=Fe.render.frame),!A.frustumCulled||oe.intersectsObject(A))){q&&ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Me);const ze=y.update(A),Ue=A.material;if(Array.isArray(Ue)){const Ze=ze.groups;for(let ge=0,_e=Ze.length;ge<_e;ge++){const Re=Ze[ge],Je=Ue[Re.materialIndex];Je&&Je.visible&&h.push(A,ze,Je,k,ne.z,Re)}}else Ue.visible&&h.push(A,ze,Ue,k,ne.z,null)}}const Le=A.children;for(let ze=0,Ue=Le.length;ze<Ue;ze++)Q(Le[ze],E,k,q)}function de(A,E,k,q){const te=A.opaque,Le=A.transmissive,ze=A.transparent;d.setupLightsView(k),Le.length>0&&fe(te,E,k),q&&xe.viewport(P.copy(q)),te.length>0&&ae(te,E,k),Le.length>0&&ae(Le,E,k),ze.length>0&&ae(ze,E,k)}function fe(A,E,k){if(ce===null){const ze=o===!0&&se.isWebGL2===!0?mu:Wt;ce=new ze(1024,1024,{generateMipmaps:!0,type:re.convert(Zi)!==null?Zi:ai,minFilter:uo,magFilter:Rt,wrapS:rn,wrapT:rn})}const q=v.getRenderTarget();v.setRenderTarget(ce),v.clear();const te=v.toneMapping;v.toneMapping=bi,ae(A,E,k),v.toneMapping=te,D.updateMultisampleRenderTarget(ce),D.updateRenderTargetMipmap(ce),v.setRenderTarget(q)}function ae(A,E,k){const q=E.isScene===!0?E.overrideMaterial:null;for(let te=0,Le=A.length;te<Le;te++){const ze=A[te],Ue=ze.object,Ze=ze.geometry,ge=q===null?ze.material:q,_e=ze.group;Ue.layers.test(k.layers)&&le(Ue,E,k,Ze,ge,_e)}}function le(A,E,k,q,te,Le){A.onBeforeRender(v,E,k,q,te,Le),A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(v,E,k,q,A,Le),te.transparent===!0&&te.side===er?(te.side=Lt,te.needsUpdate=!0,v.renderBufferDirect(k,E,q,te,A,Le),te.side=Hr,te.needsUpdate=!0,v.renderBufferDirect(k,E,q,te,A,Le),te.side=er):v.renderBufferDirect(k,E,q,te,A,Le),A.onAfterRender(v,E,k,q,te,Le)}function Ce(A,E,k){E.isScene!==!0&&(E=B);const q=G.get(A),te=d.state.lights,Le=d.state.shadowsArray,ze=te.state.version,Ue=Y.getParameters(A,te.state,Le,E,k),Ze=Y.getProgramCacheKey(Ue);let ge=q.programs;q.environment=A.isMeshStandardMaterial?E.environment:null,q.fog=E.fog,q.envMap=(A.isMeshStandardMaterial?w:H).get(A.envMap||q.environment),ge===void 0&&(A.addEventListener("dispose",Ve),ge=new Map,q.programs=ge);let _e=ge.get(Ze);if(_e!==void 0){if(q.currentProgram===_e&&q.lightsStateVersion===ze)return Oe(A,Ue),_e}else Ue.uniforms=Y.getUniforms(A),A.onBuild(k,Ue,v),A.onBeforeCompile(Ue,v),_e=Y.acquireProgram(Ue,Ze),ge.set(Ze,_e),q.uniforms=Ue.uniforms;const Re=q.uniforms;(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=Ie.uniform),Oe(A,Ue),q.needsLights=Ln(A),q.lightsStateVersion=ze,q.needsLights&&(Re.ambientLightColor.value=te.state.ambient,Re.lightProbe.value=te.state.probe,Re.directionalLights.value=te.state.directional,Re.directionalLightShadows.value=te.state.directionalShadow,Re.spotLights.value=te.state.spot,Re.spotLightShadows.value=te.state.spotShadow,Re.rectAreaLights.value=te.state.rectArea,Re.ltc_1.value=te.state.rectAreaLTC1,Re.ltc_2.value=te.state.rectAreaLTC2,Re.pointLights.value=te.state.point,Re.pointLightShadows.value=te.state.pointShadow,Re.hemisphereLights.value=te.state.hemi,Re.directionalShadowMap.value=te.state.directionalShadowMap,Re.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Re.spotShadowMap.value=te.state.spotShadowMap,Re.spotShadowMatrix.value=te.state.spotShadowMatrix,Re.pointShadowMap.value=te.state.pointShadowMap,Re.pointShadowMatrix.value=te.state.pointShadowMatrix);const Je=_e.getUniforms(),Qe=si.seqWithValue(Je.seq,Re);return q.currentProgram=_e,q.uniformsList=Qe,_e}function Oe(A,E){const k=G.get(A);k.outputEncoding=E.outputEncoding,k.instancing=E.instancing,k.skinning=E.skinning,k.morphTargets=E.morphTargets,k.morphNormals=E.morphNormals,k.morphTargetsCount=E.morphTargetsCount,k.numClippingPlanes=E.numClippingPlanes,k.numIntersection=E.numClipIntersection,k.vertexAlphas=E.vertexAlphas,k.vertexTangents=E.vertexTangents}function He(A,E,k,q,te){E.isScene!==!0&&(E=B),D.resetTextureUnits();const Le=E.fog,ze=q.isMeshStandardMaterial?E.environment:null,Ue=S===null?v.outputEncoding:S.texture.encoding,Ze=(q.isMeshStandardMaterial?w:H).get(q.envMap||ze),ge=q.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,_e=!!q.normalMap&&!!k.attributes.tangent,Re=!!k.morphAttributes.position,Je=!!k.morphAttributes.normal,Qe=k.morphAttributes.position?k.morphAttributes.position.length:0,Ye=G.get(q),It=d.state.lights;if(Ee===!0&&(Ne===!0||A!==M)){const $e=A===M&&q.id===_;Ie.setState(q,A,$e)}let rt=!1;q.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==It.state.version||Ye.outputEncoding!==Ue||te.isInstancedMesh&&Ye.instancing===!1||!te.isInstancedMesh&&Ye.instancing===!0||te.isSkinnedMesh&&Ye.skinning===!1||!te.isSkinnedMesh&&Ye.skinning===!0||Ye.envMap!==Ze||q.fog&&Ye.fog!==Le||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ie.numPlanes||Ye.numIntersection!==Ie.numIntersection)||Ye.vertexAlphas!==ge||Ye.vertexTangents!==_e||Ye.morphTargets!==Re||Ye.morphNormals!==Je||se.isWebGL2===!0&&Ye.morphTargetsCount!==Qe)&&(rt=!0):(rt=!0,Ye.__version=q.version);let Kt=Ye.currentProgram;rt===!0&&(Kt=Ce(q,E,te));let At=!1,Ct=!1,xn=!1;const mt=Kt.getUniforms(),hi=Ye.uniforms;if(xe.useProgram(Kt.program)&&(At=!0,Ct=!0,xn=!0),q.id!==_&&(_=q.id,Ct=!0),At||M!==A){if(mt.setValue(C,"projectionMatrix",A.projectionMatrix),se.logarithmicDepthBuffer&&mt.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),M!==A&&(M=A,Ct=!0,xn=!0),q.isShaderMaterial||q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshStandardMaterial||q.envMap){const $e=mt.map.cameraPosition;$e!==void 0&&$e.setValue(C,ne.setFromMatrixPosition(A.matrixWorld))}(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&mt.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial||q.isShadowMaterial||te.isSkinnedMesh)&&mt.setValue(C,"viewMatrix",A.matrixWorldInverse)}if(te.isSkinnedMesh){mt.setOptional(C,te,"bindMatrix"),mt.setOptional(C,te,"bindMatrixInverse");const $e=te.skeleton;$e&&(se.floatVertexTextures?($e.boneTexture===null&&$e.computeBoneTexture(),mt.setValue(C,"boneTexture",$e.boneTexture,D),mt.setValue(C,"boneTextureSize",$e.boneTextureSize)):mt.setOptional(C,$e,"boneMatrices"))}return k&&(k.morphAttributes.position!==void 0||k.morphAttributes.normal!==void 0)&&Ae.update(te,k,q,Kt),(Ct||Ye.receiveShadow!==te.receiveShadow)&&(Ye.receiveShadow=te.receiveShadow,mt.setValue(C,"receiveShadow",te.receiveShadow)),Ct&&(mt.setValue(C,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&ot(hi,xn),Le&&q.fog&&ie.refreshFogUniforms(hi,Le),ie.refreshMaterialUniforms(hi,q,L,z,ce),si.upload(C,Ye.uniformsList,hi,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(si.upload(C,Ye.uniformsList,hi,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&mt.setValue(C,"center",te.center),mt.setValue(C,"modelViewMatrix",te.modelViewMatrix),mt.setValue(C,"normalMatrix",te.normalMatrix),mt.setValue(C,"modelMatrix",te.matrixWorld),Kt}function ot(A,E){A.ambientLightColor.needsUpdate=E,A.lightProbe.needsUpdate=E,A.directionalLights.needsUpdate=E,A.directionalLightShadows.needsUpdate=E,A.pointLights.needsUpdate=E,A.pointLightShadows.needsUpdate=E,A.spotLights.needsUpdate=E,A.spotLightShadows.needsUpdate=E,A.rectAreaLights.needsUpdate=E,A.hemisphereLights.needsUpdate=E}function Ln(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return m},this.getRenderTarget=function(){return S},this.setRenderTarget=function(A,E=0,k=0){S=A,g=E,m=k,A&&G.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A);let q=null,te=!1,Le=!1;if(A){const Ue=A.texture;(Ue.isDataTexture3D||Ue.isDataTexture2DArray)&&(Le=!0);const Ze=G.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(q=Ze[E],te=!0):A.isWebGLMultisampleRenderTarget?q=G.get(A).__webglMultisampledFramebuffer:q=Ze,P.copy(A.viewport),b.copy(A.scissor),I=A.scissorTest}else P.copy(O).multiplyScalar(L).floor(),b.copy($).multiplyScalar(L).floor(),I=W;if(xe.bindFramebuffer(36160,q)&&se.drawBuffers){let Ue=!1;if(A)if(A.isWebGLMultipleRenderTargets){const Ze=A.texture;if(J.length!==Ze.length||J[0]!==36064){for(let ge=0,_e=Ze.length;ge<_e;ge++)J[ge]=36064+ge;J.length=Ze.length,Ue=!0}}else(J.length!==1||J[0]!==36064)&&(J[0]=36064,J.length=1,Ue=!0);else(J.length!==1||J[0]!==1029)&&(J[0]=1029,J.length=1,Ue=!0);Ue&&(se.isWebGL2?C.drawBuffers(J):ue.get("WEBGL_draw_buffers").drawBuffersWEBGL(J))}if(xe.viewport(P),xe.scissor(b),xe.setScissorTest(I),te){const Ue=G.get(A.texture);C.framebufferTexture2D(36160,36064,34069+E,Ue.__webglTexture,k)}else if(Le){const Ue=G.get(A.texture),Ze=E||0;C.framebufferTextureLayer(36160,36064,Ue.__webglTexture,k||0,Ze)}_=-1},this.readRenderTargetPixels=function(A,E,k,q,te,Le,ze){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(Ue=Ue[ze]),Ue){xe.bindFramebuffer(36160,Ue);try{const Ze=A.texture,ge=Ze.format,_e=Ze.type;if(ge!==Ut&&re.convert(ge)!==C.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Re=_e===Zi&&(ue.has("EXT_color_buffer_half_float")||se.isWebGL2&&ue.has("EXT_color_buffer_float"));if(_e!==ai&&re.convert(_e)!==C.getParameter(35738)&&!(_e===ei&&(se.isWebGL2||ue.has("OES_texture_float")||ue.has("WEBGL_color_buffer_float")))&&!Re){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C.checkFramebufferStatus(36160)===36053?E>=0&&E<=A.width-q&&k>=0&&k<=A.height-te&&C.readPixels(E,k,q,te,re.convert(ge),re.convert(_e),Le):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{const Ze=S!==null?G.get(S).__webglFramebuffer:null;xe.bindFramebuffer(36160,Ze)}}},this.copyFramebufferToTexture=function(A,E,k=0){const q=Math.pow(2,-k),te=Math.floor(E.image.width*q),Le=Math.floor(E.image.height*q);let ze=re.convert(E.format);se.isWebGL2&&(ze===6407&&(ze=32849),ze===6408&&(ze=32856)),D.setTexture2D(E,0),C.copyTexImage2D(3553,k,ze,A.x,A.y,te,Le,0),xe.unbindTexture()},this.copyTextureToTexture=function(A,E,k,q=0){const te=E.image.width,Le=E.image.height,ze=re.convert(k.format),Ue=re.convert(k.type);D.setTexture2D(k,0),C.pixelStorei(37440,k.flipY),C.pixelStorei(37441,k.premultiplyAlpha),C.pixelStorei(3317,k.unpackAlignment),E.isDataTexture?C.texSubImage2D(3553,q,A.x,A.y,te,Le,ze,Ue,E.image.data):E.isCompressedTexture?C.compressedTexSubImage2D(3553,q,A.x,A.y,E.mipmaps[0].width,E.mipmaps[0].height,ze,E.mipmaps[0].data):C.texSubImage2D(3553,q,A.x,A.y,ze,Ue,E.image),q===0&&k.generateMipmaps&&C.generateMipmap(3553),xe.unbindTexture()},this.copyTextureToTexture3D=function(A,E,k,q,te=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Le=A.max.x-A.min.x+1,ze=A.max.y-A.min.y+1,Ue=A.max.z-A.min.z+1,Ze=re.convert(q.format),ge=re.convert(q.type);let _e;if(q.isDataTexture3D)D.setTexture3D(q,0),_e=32879;else if(q.isDataTexture2DArray)D.setTexture2DArray(q,0),_e=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(37440,q.flipY),C.pixelStorei(37441,q.premultiplyAlpha),C.pixelStorei(3317,q.unpackAlignment);const Re=C.getParameter(3314),Je=C.getParameter(32878),Qe=C.getParameter(3316),Ye=C.getParameter(3315),It=C.getParameter(32877),rt=k.isCompressedTexture?k.mipmaps[0]:k.image;C.pixelStorei(3314,rt.width),C.pixelStorei(32878,rt.height),C.pixelStorei(3316,A.min.x),C.pixelStorei(3315,A.min.y),C.pixelStorei(32877,A.min.z),k.isDataTexture||k.isDataTexture3D?C.texSubImage3D(_e,te,E.x,E.y,E.z,Le,ze,Ue,Ze,ge,rt.data):k.isCompressedTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D(_e,te,E.x,E.y,E.z,Le,ze,Ue,Ze,rt.data)):C.texSubImage3D(_e,te,E.x,E.y,E.z,Le,ze,Ue,Ze,ge,rt),C.pixelStorei(3314,Re),C.pixelStorei(32878,Je),C.pixelStorei(3316,Qe),C.pixelStorei(3315,Ye),C.pixelStorei(32877,It),te===0&&q.generateMipmaps&&C.generateMipmap(_e),xe.unbindTexture()},this.initTexture=function(A){D.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){g=0,m=0,S=null,xe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}ut.prototype.isWebGLRenderer=!0;class nv extends ut{}nv.prototype.isWebGL1Renderer=!0;class qr{constructor(e,t=25e-5){this.name="",this.color=new Pe(e),this.density=t}clone(){return new qr(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}qr.prototype.isFogExp2=!0;class ur extends at{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}}ur.prototype.isScene=!0;class es{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wr,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}es.prototype.isInterleavedBuffer=!0;const bt=new R;class Xr{constructor(e,t,n,i=!1){this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bt.x=this.getX(t),bt.y=this.getY(t),bt.z=this.getZ(t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.x=this.getX(t),bt.y=this.getY(t),bt.z=this.getZ(t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.x=this.getX(t),bt.y=this.getY(t),bt.z=this.getZ(t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Xr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}Xr.prototype.isInterleavedBufferAttribute=!0;class Fu extends jt{constructor(e){super(),this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}}Fu.prototype.isSpriteMaterial=!0;let Gi;const _r=new R,Vi=new R,Wi=new R,qi=new pe,wr=new pe,ku=new We,Ms=new R,br=new R,Ss=new R,sc=new pe,Qo=new pe,oc=new pe;class iv extends at{constructor(e){if(super(),this.type="Sprite",Gi===void 0){Gi=new it;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new es(t,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new Xr(n,3,0,!1)),Gi.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=Gi,this.material=e!==void 0?e:new Fu,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vi.setFromMatrixScale(this.matrixWorld),ku.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vi.multiplyScalar(-Wi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Ts(Ms.set(-.5,-.5,0),Wi,o,Vi,i,r),Ts(br.set(.5,-.5,0),Wi,o,Vi,i,r),Ts(Ss.set(.5,.5,0),Wi,o,Vi,i,r),sc.set(0,0),Qo.set(1,0),oc.set(1,1);let a=e.ray.intersectTriangle(Ms,br,Ss,!1,_r);if(a===null&&(Ts(br.set(-.5,.5,0),Wi,o,Vi,i,r),Qo.set(0,1),a=e.ray.intersectTriangle(Ms,Ss,br,!1,_r),a===null))return;const l=e.ray.origin.distanceTo(_r);l<e.near||l>e.far||t.push({distance:l,point:_r.clone(),uv:Pt.getUV(_r,Ms,br,Ss,sc,Qo,oc,new pe),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}iv.prototype.isSprite=!0;function Ts(s,e,t,n,i,r){qi.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(wr.x=r*qi.x-i*qi.y,wr.y=i*qi.x+r*qi.y):wr.copy(qi),s.copy(e),s.x+=wr.x,s.y+=wr.y,s.applyMatrix4(ku)}const ac=new R,lc=new ht,cc=new ht,rv=new R,uc=new We;class zu extends Te{constructor(e,t){super(e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new We,this.bindMatrixInverse=new We}copy(e){return super.copy(e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.x=t.getX(n),e.y=t.getY(n),e.z=t.getZ(n),e.w=t.getW(n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){const n=this.skeleton,i=this.geometry;lc.fromBufferAttribute(i.attributes.skinIndex,e),cc.fromBufferAttribute(i.attributes.skinWeight,e),ac.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=cc.getComponent(r);if(o!==0){const a=lc.getComponent(r);uc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(rv.copy(ac).applyMatrix4(uc),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}zu.prototype.isSkinnedMesh=!0;class sv extends at{constructor(){super(),this.type="Bone"}}sv.prototype.isBone=!0;class ov extends Ot{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Rt,u=Rt,h,d){super(null,o,a,l,c,u,i,r,h,d),this.image={data:e,width:t,height:n},this.magFilter=c,this.minFilter=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}ov.prototype.isDataTexture=!0;class ga extends yt{constructor(e,t,n,i=1){typeof n=="number"&&(i=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,n),this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}ga.prototype.isInstancedBufferAttribute=!0;const hc=new We,dc=new We,Es=[],Mr=new Te;class av extends Te{constructor(e,t,n){super(e,t),this.instanceMatrix=new ga(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0)for(let r=0;r<i;r++){this.getMatrixAt(r,hc),dc.multiplyMatrices(n,hc),Mr.matrixWorld=dc,Mr.raycast(e,Es);for(let o=0,a=Es.length;o<a;o++){const l=Es[o];l.instanceId=r,l.object=this,t.push(l)}Es.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}av.prototype.isInstancedMesh=!0;class hr extends jt{constructor(e){super(),this.type="LineBasicMaterial",this.color=new Pe(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this}}hr.prototype.isLineBasicMaterial=!0;const fc=new R,pc=new R,mc=new We,Ko=new Si,As=new ar;class Ga extends at{constructor(e=new it,t=new hr){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)fc.fromBufferAttribute(t,i-1),pc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=fc.distanceTo(pc);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(i),As.radius+=r,e.ray.intersectsSphere(As)===!1)return;mc.copy(i).invert(),Ko.copy(e.ray).applyMatrix4(mc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new R,u=new R,h=new R,d=new R,f=this.isLineSegments?2:1;if(n.isBufferGeometry){const p=n.index,x=n.attributes.position;if(p!==null){const g=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let S=g,_=m-1;S<_;S+=f){const M=p.getX(S),P=p.getX(S+1);if(c.fromBufferAttribute(x,M),u.fromBufferAttribute(x,P),Ko.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);const I=e.ray.origin.distanceTo(d);I<e.near||I>e.far||t.push({distance:I,point:h.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}else{const g=Math.max(0,o.start),m=Math.min(x.count,o.start+o.count);for(let S=g,_=m-1;S<_;S+=f){if(c.fromBufferAttribute(x,S),u.fromBufferAttribute(x,S+1),Ko.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);const P=e.ray.origin.distanceTo(d);P<e.near||P>e.far||t.push({distance:P,point:h.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Ga.prototype.isLine=!0;const gc=new R,vc=new R;class go extends Ga{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.isBufferGeometry)if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)gc.fromBufferAttribute(t,i),vc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gc.distanceTo(vc);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}}go.prototype.isLineSegments=!0;class lv extends Ga{constructor(e,t){super(e,t),this.type="LineLoop"}}lv.prototype.isLineLoop=!0;class Uu extends jt{constructor(e){super(),this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this}}Uu.prototype.isPointsMaterial=!0;const yc=new We,va=new Si,Cs=new ar,Ls=new R;class Ou extends at{constructor(e=new it,t=new Uu){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Cs.radius+=r,e.ray.intersectsSphere(Cs)===!1)return;yc.copy(i).invert(),va.copy(e.ray).applyMatrix4(yc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a;if(n.isBufferGeometry){const c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const x=c.getX(p);Ls.fromBufferAttribute(h,x),xc(Ls,x,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,v=f;p<v;p++)Ls.fromBufferAttribute(h,p),xc(Ls,p,l,i,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){const e=this.geometry;if(e.isBufferGeometry){const t=e.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}else{const t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}}Ou.prototype.isPoints=!0;function xc(s,e,t,n,i,r,o){const a=va.distanceSqToPoint(s);if(a<t){const l=new R;va.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class cv extends Ot{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.format=a!==void 0?a:ii,this.minFilter=o!==void 0?o:Et,this.magFilter=r!==void 0?r:Et,this.generateMipmaps=!1;const u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}cv.prototype.isVideoTexture=!0;class uv extends Ot{constructor(e,t,n,i,r,o,a,l,c,u,h,d){super(null,o,a,l,c,u,i,r,h,d),this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}uv.prototype.isCompressedTexture=!0;class Va extends Ot{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.needsUpdate=!0}}Va.prototype.isCanvasTexture=!0;class hv extends Ot{constructor(e,t,n,i,r,o,a,l,c,u){if(u=u!==void 0?u:Qi,u!==Qi&&u!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Qi&&(n=qs),n===void 0&&u===Vr&&(n=Dr),super(null,i,r,o,a,l,u,n,c),this.image={width:e,height:t},this.magFilter=a!==void 0?a:Rt,this.minFilter=l!==void 0?l:Rt,this.flipY=!1,this.generateMipmaps=!1}}hv.prototype.isDepthTexture=!0;class Br extends it{constructor(e=1,t=1,n=1,i=8,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],f=[];let p=0;const v=[],x=n/2;let g=0;m(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function m(){const _=new R,M=new R;let P=0;const b=(t-e)/n;for(let I=0;I<=r;I++){const X=[],z=I/r,L=z*(t-e)+e;for(let Z=0;Z<=i;Z++){const U=Z/i,O=U*l+a,$=Math.sin(O),W=Math.cos(O);M.x=L*$,M.y=-z*n+x,M.z=L*W,h.push(M.x,M.y,M.z),_.set($,b,W).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-z),X.push(p++)}v.push(X)}for(let I=0;I<i;I++)for(let X=0;X<r;X++){const z=v[X][I],L=v[X+1][I],Z=v[X+1][I+1],U=v[X][I+1];u.push(z,L,U),u.push(L,Z,U),P+=6}c.addGroup(g,P,0),g+=P}function S(_){const M=p,P=new pe,b=new R;let I=0;const X=_===!0?e:t,z=_===!0?1:-1;for(let Z=1;Z<=i;Z++)h.push(0,x*z,0),d.push(0,z,0),f.push(.5,.5),p++;const L=p;for(let Z=0;Z<=i;Z++){const O=Z/i*l+a,$=Math.cos(O),W=Math.sin(O);b.x=X*W,b.y=x*z,b.z=X*$,h.push(b.x,b.y,b.z),d.push(0,z,0),P.x=$*.5+.5,P.y=W*.5*z+.5,f.push(P.x,P.y),p++}for(let Z=0;Z<i;Z++){const U=M+Z,O=L+Z;_===!0?u.push(O,O+1,U):u.push(O+1,O,U),I+=3}c.addGroup(g,I,_===!0?1:2),g+=I}}static fromJSON(e){return new Br(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new pe:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new R,i=[],r=[],o=[],a=new R,l=new We;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(nn(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(nn(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vo extends cn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){const n=t||new pe,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}vo.prototype.isEllipseCurve=!0;class Hu extends vo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.type="ArcCurve"}}Hu.prototype.isArcCurve=!0;function Wa(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Rs=new R,ea=new Wa,ta=new Wa,na=new Wa;class Gu extends cn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Rs.subVectors(i[0],i[1]).add(i[0]),c=Rs);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Rs.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Rs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),ea.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,v,x),ta.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,v,x),na.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,v,x)}else this.curveType==="catmullrom"&&(ea.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ta.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),na.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ea.calc(l),ta.calc(l),na.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}Gu.prototype.isCatmullRomCurve3=!0;function _c(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function dv(s,e){const t=1-s;return t*t*e}function fv(s,e){return 2*(1-s)*s*e}function pv(s,e){return s*s*e}function Nr(s,e,t,n){return dv(s,e)+fv(s,t)+pv(s,n)}function mv(s,e){const t=1-s;return t*t*t*e}function gv(s,e){const t=1-s;return 3*t*t*s*e}function vv(s,e){return 3*(1-s)*s*s*e}function yv(s,e){return s*s*s*e}function Fr(s,e,t,n,i){return mv(s,e)+gv(s,t)+vv(s,n)+yv(s,i)}class qa extends cn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(e,i.x,r.x,o.x,a.x),Fr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}qa.prototype.isCubicBezierCurve=!0;class Vu extends cn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(e,i.x,r.x,o.x,a.x),Fr(e,i.y,r.y,o.y,a.y),Fr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}Vu.prototype.isCubicBezierCurve3=!0;class yo extends cn{constructor(e=new pe,t=new pe){super(),this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){const n=t||new pe;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}yo.prototype.isLineCurve=!0;class xv extends cn{constructor(e=new R,t=new R){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xa extends cn{constructor(e=new pe,t=new pe,n=new pe){super(),this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,i.x,r.x,o.x),Nr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Xa.prototype.isQuadraticBezierCurve=!0;class Wu extends cn{constructor(e=new R,t=new R,n=new R){super(),this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,i.x,r.x,o.x),Nr(e,i.y,r.y,o.y),Nr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}Wu.prototype.isQuadraticBezierCurve3=!0;class ja extends cn{constructor(e=[]){super(),this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(_c(a,l.x,c.x,u.x,h.x),_c(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new pe().fromArray(i))}return this}}ja.prototype.isSplineCurve=!0;var qu=Object.freeze({__proto__:null,ArcCurve:Hu,CatmullRomCurve3:Gu,CubicBezierCurve:qa,CubicBezierCurve3:Vu,EllipseCurve:vo,LineCurve:yo,LineCurve3:xv,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Wu,SplineCurve:ja});class _v extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new yo(t,e))}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o&&o.isEllipseCurve?e*2:o&&(o.isLineCurve||o.isLineCurve3)?1:o&&o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new qu[i.type]().fromJSON(i))}return this}}class Zs extends _v{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yo(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Xa(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new qa(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ja(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new vo(e,t,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class oi extends Zs{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Zs().fromJSON(i))}return this}}const wv={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Xu(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=Ev(s,e,r,t)),s.length>80*t){a=c=s[0],l=u=s[1];for(let p=t;p<i;p+=t)h=s[p],d=s[p+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?1/f:0}return jr(r,o,t,a,l,f),o}};function Xu(s,e,t,n,i){let r,o;if(i===kv(s,e,t,n)>0)for(r=e;r<t;r+=n)o=wc(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=wc(r,s[r],s[r+1],o);return o&&xo(o,o.next)&&(Yr(o),o=o.next),o}function ci(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(xo(t,t.next)||xt(t.prev,t,t.next)===0)){if(Yr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function jr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Pv(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Mv(s,n,i,r):bv(s)){e.push(l.i/t),e.push(s.i/t),e.push(c.i/t),Yr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Sv(ci(s),e,t),jr(s,e,t,n,i,r,2)):o===2&&Tv(s,e,t,n,i,r):jr(ci(s),e,t,n,i,r,1);break}}}function bv(s){const e=s.prev,t=s,n=s.next;if(xt(e,t,n)>=0)return!1;let i=s.next.next;for(;i!==s.prev;){if(Yi(e.x,e.y,t.x,t.y,n.x,n.y,i.x,i.y)&&xt(i.prev,i,i.next)>=0)return!1;i=i.next}return!0}function Mv(s,e,t,n){const i=s.prev,r=s,o=s.next;if(xt(i,r,o)>=0)return!1;const a=i.x<r.x?i.x<o.x?i.x:o.x:r.x<o.x?r.x:o.x,l=i.y<r.y?i.y<o.y?i.y:o.y:r.y<o.y?r.y:o.y,c=i.x>r.x?i.x>o.x?i.x:o.x:r.x>o.x?r.x:o.x,u=i.y>r.y?i.y>o.y?i.y:o.y:r.y>o.y?r.y:o.y,h=ya(a,l,e,t,n),d=ya(c,u,e,t,n);let f=s.prevZ,p=s.nextZ;for(;f&&f.z>=h&&p&&p.z<=d;){if(f!==s.prev&&f!==s.next&&Yi(i.x,i.y,r.x,r.y,o.x,o.y,f.x,f.y)&&xt(f.prev,f,f.next)>=0||(f=f.prevZ,p!==s.prev&&p!==s.next&&Yi(i.x,i.y,r.x,r.y,o.x,o.y,p.x,p.y)&&xt(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;f&&f.z>=h;){if(f!==s.prev&&f!==s.next&&Yi(i.x,i.y,r.x,r.y,o.x,o.y,f.x,f.y)&&xt(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;p&&p.z<=d;){if(p!==s.prev&&p!==s.next&&Yi(i.x,i.y,r.x,r.y,o.x,o.y,p.x,p.y)&&xt(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function Sv(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!xo(i,r)&&ju(i,n,n.next,r)&&$r(i,r)&&$r(r,i)&&(e.push(i.i/t),e.push(n.i/t),e.push(r.i/t),Yr(n),Yr(n.next),n=s=r),n=n.next}while(n!==s);return ci(n)}function Tv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bv(o,a)){let l=$u(o,a);o=ci(o,o.next),l=ci(l,l.next),jr(o,e,t,n,i,r),jr(l,e,t,n,i,r);return}a=a.next}o=o.next}while(o!==s)}function Ev(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Xu(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Dv(c));for(i.sort(Av),r=0;r<i.length;r++)Cv(i[r],t),t=ci(t,t.next);return t}function Av(s,e){return s.x-e.x}function Cv(s,e){if(e=Lv(s,e),e){const t=$u(e,s);ci(e,e.next),ci(t,t.next)}}function Lv(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;do{if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r){if(r=d,d===n){if(i===t.y)return t;if(i===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(n===r)return o;const a=o,l=o.x,c=o.y;let u=1/0,h;t=o;do n>=t.x&&t.x>=l&&n!==t.x&&Yi(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)&&(h=Math.abs(i-t.y)/(n-t.x),$r(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Rv(o,t)))&&(o=t,u=h)),t=t.next;while(t!==a);return o}function Rv(s,e){return xt(s.prev,s,e.prev)<0&&xt(e.next,s,s.next)<0}function Pv(s,e,t,n){let i=s;do i.z===null&&(i.z=ya(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Iv(i)}function Iv(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function ya(s,e,t,n,i){return s=32767*(s-t)*i,e=32767*(e-n)*i,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Dv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Yi(s,e,t,n,i,r,o,a){return(i-o)*(e-a)-(s-o)*(r-a)>=0&&(s-o)*(n-a)-(t-o)*(e-a)>=0&&(t-o)*(r-a)-(i-o)*(n-a)>=0}function Bv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Nv(s,e)&&($r(s,e)&&$r(e,s)&&Fv(s,e)&&(xt(s.prev,s,e.prev)||xt(s,e.prev,e))||xo(s,e)&&xt(s.prev,s,s.next)>0&&xt(e.prev,e,e.next)>0)}function xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function xo(s,e){return s.x===e.x&&s.y===e.y}function ju(s,e,t,n){const i=Is(xt(s,e,t)),r=Is(xt(s,e,n)),o=Is(xt(t,n,s)),a=Is(xt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ps(s,t,e)||r===0&&Ps(s,n,e)||o===0&&Ps(t,s,n)||a===0&&Ps(t,e,n))}function Ps(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Is(s){return s>0?1:s<0?-1:0}function Nv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ju(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function $r(s,e){return xt(s.prev,s,s.next)<0?xt(s,e,s.next)>=0&&xt(s,s.prev,e)>=0:xt(s,e,s.prev)<0||xt(s,s.next,e)<0}function Fv(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function $u(s,e){const t=new xa(s.i,s.x,s.y),n=new xa(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wc(s,e,t,n){const i=new xa(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Yr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function xa(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Un{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Un.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];bc(e),Mc(n,e);let o=e.length;t.forEach(bc);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Mc(n,t[l]);const a=wv.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function bc(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Mc(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ei extends it{constructor(e=new oi([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new nt(i,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1;let h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:zv;t.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),h=t.amount);let S,_=!1,M,P,b,I;g&&(S=g.getSpacedPoints(u),_=!0,d=!1,M=g.computeFrenetFrames(u,!1),P=new R,b=new R,I=new R),d||(x=0,f=0,p=0,v=0);const X=a.extractPoints(c);let z=X.shape;const L=X.holes;if(!Un.isClockWise(z)){z=z.reverse();for(let G=0,D=L.length;G<D;G++){const H=L[G];Un.isClockWise(H)&&(L[G]=H.reverse())}}const U=Un.triangulateShape(z,L),O=z;for(let G=0,D=L.length;G<D;G++){const H=L[G];z=z.concat(H)}function $(G,D,H){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().multiplyScalar(H).add(G)}const W=z.length,J=U.length;function oe(G,D,H){let w,F,T;const y=G.x-D.x,Y=G.y-D.y,ie=H.x-G.x,he=H.y-G.y,me=y*y+Y*Y,Ie=y*he-Y*ie;if(Math.abs(Ie)>Number.EPSILON){const Se=Math.sqrt(me),De=Math.sqrt(ie*ie+he*he),Ae=D.x-Y/Se,N=D.y+y/Se,ve=H.x-he/De,re=H.y+ie/De,be=((ve-Ae)*he-(re-N)*ie)/(y*he-Y*ie);w=Ae+y*be-G.x,F=N+Y*be-G.y;const we=w*w+F*F;if(we<=2)return new pe(w,F);T=Math.sqrt(we/2)}else{let Se=!1;y>Number.EPSILON?ie>Number.EPSILON&&(Se=!0):y<-Number.EPSILON?ie<-Number.EPSILON&&(Se=!0):Math.sign(Y)===Math.sign(he)&&(Se=!0),Se?(w=-Y,F=y,T=Math.sqrt(me)):(w=y,F=Y,T=Math.sqrt(me/2))}return new pe(w/T,F/T)}const Ee=[];for(let G=0,D=O.length,H=D-1,w=G+1;G<D;G++,H++,w++)H===D&&(H=0),w===D&&(w=0),Ee[G]=oe(O[G],O[H],O[w]);const Ne=[];let ce,Me=Ee.concat();for(let G=0,D=L.length;G<D;G++){const H=L[G];ce=[];for(let w=0,F=H.length,T=F-1,y=w+1;w<F;w++,T++,y++)T===F&&(T=0),y===F&&(y=0),ce[w]=oe(H[w],H[T],H[y]);Ne.push(ce),Me=Me.concat(ce)}for(let G=0;G<x;G++){const D=G/x,H=f*Math.cos(D*Math.PI/2),w=p*Math.sin(D*Math.PI/2)+v;for(let F=0,T=O.length;F<T;F++){const y=$(O[F],Ee[F],w);K(y.x,y.y,-H)}for(let F=0,T=L.length;F<T;F++){const y=L[F];ce=Ne[F];for(let Y=0,ie=y.length;Y<ie;Y++){const he=$(y[Y],ce[Y],w);K(he.x,he.y,-H)}}}const ne=p+v;for(let G=0;G<W;G++){const D=d?$(z[G],Me[G],ne):z[G];_?(b.copy(M.normals[0]).multiplyScalar(D.x),P.copy(M.binormals[0]).multiplyScalar(D.y),I.copy(S[0]).add(b).add(P),K(I.x,I.y,I.z)):K(D.x,D.y,0)}for(let G=1;G<=u;G++)for(let D=0;D<W;D++){const H=d?$(z[D],Me[D],ne):z[D];_?(b.copy(M.normals[G]).multiplyScalar(H.x),P.copy(M.binormals[G]).multiplyScalar(H.y),I.copy(S[G]).add(b).add(P),K(I.x,I.y,I.z)):K(H.x,H.y,h/u*G)}for(let G=x-1;G>=0;G--){const D=G/x,H=f*Math.cos(D*Math.PI/2),w=p*Math.sin(D*Math.PI/2)+v;for(let F=0,T=O.length;F<T;F++){const y=$(O[F],Ee[F],w);K(y.x,y.y,h+H)}for(let F=0,T=L.length;F<T;F++){const y=L[F];ce=Ne[F];for(let Y=0,ie=y.length;Y<ie;Y++){const he=$(y[Y],ce[Y],w);_?K(he.x,he.y+S[u-1].y,S[u-1].x+H):K(he.x,he.y,h+H)}}}B(),ee();function B(){const G=i.length/3;if(d){let D=0,H=W*D;for(let w=0;w<J;w++){const F=U[w];ue(F[2]+H,F[1]+H,F[0]+H)}D=u+x*2,H=W*D;for(let w=0;w<J;w++){const F=U[w];ue(F[0]+H,F[1]+H,F[2]+H)}}else{for(let D=0;D<J;D++){const H=U[D];ue(H[2],H[1],H[0])}for(let D=0;D<J;D++){const H=U[D];ue(H[0]+W*u,H[1]+W*u,H[2]+W*u)}}n.addGroup(G,i.length/3-G,0)}function ee(){const G=i.length/3;let D=0;C(O,D),D+=O.length;for(let H=0,w=L.length;H<w;H++){const F=L[H];C(F,D),D+=F.length}n.addGroup(G,i.length/3-G,1)}function C(G,D){let H=G.length;for(;--H>=0;){const w=H;let F=H-1;F<0&&(F=G.length-1);for(let T=0,y=u+x*2;T<y;T++){const Y=W*T,ie=W*(T+1),he=D+w+Y,me=D+F+Y,Ie=D+F+ie,Se=D+w+ie;se(he,me,Ie,Se)}}}function K(G,D,H){l.push(G),l.push(D),l.push(H)}function ue(G,D,H){xe(G),xe(D),xe(H);const w=i.length/3,F=m.generateTopUV(n,i,w-3,w-2,w-1);Fe(F[0]),Fe(F[1]),Fe(F[2])}function se(G,D,H,w){xe(G),xe(D),xe(w),xe(D),xe(H),xe(w);const F=i.length/3,T=m.generateSideWallUV(n,i,F-6,F-3,F-2,F-1);Fe(T[0]),Fe(T[1]),Fe(T[3]),Fe(T[1]),Fe(T[2]),Fe(T[3])}function xe(G){i.push(l[G*3+0]),i.push(l[G*3+1]),i.push(l[G*3+2])}function Fe(G){r.push(G.x),r.push(G.y)}}}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Uv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new qu[i.type]().fromJSON(i)),new Ei(n,e.options)}}const zv={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new pe(r,o),new pe(a,l),new pe(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-h),new pe(d,1-p),new pe(v,1-g)]:[new pe(a,1-l),new pe(u,1-h),new pe(f,1-p),new pe(x,1-g)]}};function Uv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class $a extends it{constructor(e=new oi([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new nt(i,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(o,2));function c(u){const h=i.length/3,d=u.extractPoints(t);let f=d.shape;const p=d.holes;Un.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=p.length;x<g;x++){const m=p[x];Un.isClockWise(m)===!0&&(p[x]=m.reverse())}const v=Un.triangulateShape(f,p);for(let x=0,g=p.length;x<g;x++){const m=p[x];f=f.concat(m)}for(let x=0,g=f.length;x<g;x++){const m=f[x];i.push(m.x,m.y,0),r.push(0,0,1),o.push(m.x,m.y)}for(let x=0,g=v.length;x<g;x++){const m=v[x],S=m[0]+h,_=m[1]+h,M=m[2]+h;n.push(S,_,M),l+=3}}}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Ov(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new $a(n,e.curveSegments)}}function Ov(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Ya extends it{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new R,d=new R,f=[],p=[],v=[],x=[];for(let g=0;g<=n;g++){const m=[],S=g/n;let _=0;g==0&&o==0?_=.5/t:g==n&&l==Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const P=M/t;h.x=-e*Math.cos(i+P*r)*Math.sin(o+S*a),h.y=e*Math.cos(o+S*a),h.z=e*Math.sin(i+P*r)*Math.sin(o+S*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),x.push(P+_,1-S),m.push(c++)}u.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){const S=u[g][m+1],_=u[g][m],M=u[g+1][m],P=u[g+1][m+1];(g!==0||o>0)&&f.push(S,_,P),(g!==n-1||l<Math.PI)&&f.push(_,M,P)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(x,2))}static fromJSON(e){return new Ya(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kr extends it{constructor(e=1,t=.4,n=8,i=6,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new R,h=new R,d=new R;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*r,x=f/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(v),h.y=(e+t*Math.cos(x))*Math.sin(v),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,x=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,m=(i+1)*f+p;o.push(v,x,m),o.push(x,g,m)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}static fromJSON(e){return new kr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Hv extends jt{constructor(e){super(),this.type="ShadowMaterial",this.color=new Pe(0),this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this}}Hv.prototype.isShadowMaterial=!0;class xi extends jt{constructor(e){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this}}xi.prototype.isMeshStandardMaterial=!0;class Gv extends xi{constructor(e){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=.01,this.thicknessMap=null,this.attenuationDistance=0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._transmission=0,this.setValues(e)}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}Gv.prototype.isMeshPhysicalMaterial=!0;class Vv extends jt{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this}}Vv.prototype.isMeshPhongMaterial=!0;class Wv extends jt{constructor(e){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this}}Wv.prototype.isMeshToonMaterial=!0;class qv extends jt{constructor(e){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}qv.prototype.isMeshNormalMaterial=!0;class Xv extends jt{constructor(e){super(),this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this}}Xv.prototype.isMeshLambertMaterial=!0;class jv extends jt{constructor(e){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Pe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this}}jv.prototype.isMeshMatcapMaterial=!0;class $v extends hr{constructor(e){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}$v.prototype.isLineDashedMaterial=!0;const vt={arraySlice:function(s,e,t){return vt.isTypedArray(s)?new s.constructor(s.subarray(e,t!==void 0?t:s.length)):s.slice(e,t)},convertArray:function(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)},isTypedArray:function(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)},getKeyframeOrder:function(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n},sortedArray:function(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i},flattenJSON:function(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)},subclip:function(s,e,t,n,i=30){const r=s.clone();r.name=e;const o=[];for(let l=0;l<r.tracks.length;++l){const c=r.tracks[l],u=c.getValueSize(),h=[],d=[];for(let f=0;f<c.times.length;++f){const p=c.times[f]*i;if(!(p<t||p>=n)){h.push(c.times[f]);for(let v=0;v<u;++v)d.push(c.values[f*u+v])}}h.length!==0&&(c.times=vt.convertArray(h,c.times.constructor),c.values=vt.convertArray(d,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r},makeClipAdditive:function(s,e=0,t=s,n=30){n<=0&&(n=30);const i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){const a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;const c=s.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let u=0;const h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let d=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);const p=a.times.length-1;let v;if(r<=a.times[0]){const g=u,m=h-u;v=vt.arraySlice(a.values,g,m)}else if(r>=a.times[p]){const g=p*h+u,m=g+h-u;v=vt.arraySlice(a.values,g,m)}else{const g=a.createInterpolant(),m=u,S=h-u;g.evaluate(r),v=vt.arraySlice(g.resultBuffer,m,S)}l==="quaternion"&&new Yt().fromArray(v).normalize().conjugate().toArray(v);const x=c.times.length;for(let g=0;g<x;++g){const m=g*f+d;if(l==="quaternion")Yt.multiplyQuaternionsFlat(c.values,m,v,0,c.values,m);else{const S=f-d*2;for(let _=0;_<S;++_)c.values[m+_]-=v[_]}}}return s.blendMode=uu,s}};class ui{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,e,r)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(i===void 0)return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,r,e)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}ui.prototype.beforeStart_=ui.prototype.copySampleValue_;ui.prototype.afterEnd_=ui.prototype.copySampleValue_;class Yv extends ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ji,endingEnd:ji}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $i:r=e,a=2*t-n;break;case $s:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $i:o=e,l=2*n-t;break;case $s:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,x=v*p,g=-d*x+2*d*v-d*p,m=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*p+1,S=(-1-f)*x+(1.5+f)*v+.5*p,_=f*x-f*v;for(let M=0;M!==a;++M)r[M]=g*o[u+M]+m*o[c+M]+S*o[l+M]+_*o[h+M];return r}}class Yu extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}}class Jv extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Cn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vt.convertArray(t,this.TimeBufferType),this.values=vt.convertArray(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vt.convertArray(e.times,Array),values:vt.convertArray(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case js:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return js;case this.InterpolantFactoryMethodSmooth:return wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=vt.arraySlice(n,r,o),this.values=vt.arraySlice(this.values,r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&vt.isTypedArray(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=vt.arraySlice(this.times),t=vt.arraySlice(this.values),n=this.getValueSize(),i=this.getInterpolation()===wo,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{const h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){const v=t[h+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=vt.arraySlice(e,0,o),this.values=vt.arraySlice(t,0,o*n)):(this.times=e,this.values=t),this}clone(){const e=vt.arraySlice(this.times,0),t=vt.arraySlice(this.values,0),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=js;class dr extends Cn{}dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Xs;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ju extends Cn{}Ju.prototype.ValueTypeName="color";class Qs extends Cn{}Qs.prototype.ValueTypeName="number";class Zv extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let u=c+a;c!==u;c+=4)Yt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class ts extends Cn{InterpolantFactoryMethodLinear(e){return new Zv(this.times,this.values,this.getValueSize(),e)}}ts.prototype.ValueTypeName="quaternion";ts.prototype.DefaultInterpolation=js;ts.prototype.InterpolantFactoryMethodSmooth=void 0;class fr extends Cn{}fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Xs;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ks extends Cn{}Ks.prototype.ValueTypeName="vector";class Sc{constructor(e,t=-1,n,i=Ba){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Kv(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Cn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=vt.getKeyframeOrder(l);l=vt.sortedArray(l,1,u),c=vt.sortedArray(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Qs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,p,v){if(f.length!==0){const x=[],g=[];vt.flattenJSON(f,x,g,p),x.length!==0&&v.push(new h(d,x,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(const v in f){const x=[],g=[];for(let m=0;m!==d[p].morphTargets.length;++m){const S=d[p];x.push(S.time),g.push(S.morphTarget===v?1:0)}i.push(new Qs(".morphTargetInfluence["+v+"]",x,g))}l=f.length*(o||1)}else{const f=".bones["+t[h].name+"]";n(Ks,f+".position",d,"pos",i),n(ts,f+".quaternion",d,"rot",i),n(Ks,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Qv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qs;case"vector":case"vector2":case"vector3":case"vector4":return Ks;case"color":return Ju;case"quaternion":return ts;case"bool":case"boolean":return dr;case"string":return fr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Kv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Qv(s.type);if(s.times===void 0){const t=[],n=[];vt.flattenJSON(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const nr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Zu{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null}}}const ey=new Zu;class On{constructor(e){this.manager=e!==void 0?e:ey,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}const Fn={};class Qu extends On{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=nr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Fn[e]!==void 0){Fn[e].push({onLoad:t,onProgress:n,onError:i});return}Fn[e]=[],Fn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"});fetch(o).then(a=>{if(a.status===200||a.status===0){a.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received.");const l=Fn[e],c=a.body.getReader(),u=a.headers.get("Content-Length"),h=u?parseInt(u):0,d=h!==0;let f=0;return new ReadableStream({start(p){v();function v(){c.read().then(({done:x,value:g})=>{if(x)p.close();else{f+=g.byteLength;const m=new ProgressEvent("progress",{lengthComputable:d,loaded:f,total:h});for(let S=0,_=l.length;S<_;S++){const M=l[S];M.onProgress&&M.onProgress(m)}p.enqueue(g),v()}})}}})}else throw Error(`fetch for "${a.url}" responded with ${a.status}: ${a.statusText}`)}).then(a=>{const l=new Response(a);switch(this.responseType){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,this.mimeType));case"json":return l.json();default:return l.text()}}).then(a=>{nr.add(e,a);const l=Fn[e];delete Fn[e];for(let c=0,u=l.length;c<u;c++){const h=l[c];h.onLoad&&h.onLoad(a)}this.manager.itemEnd(e)}).catch(a=>{const l=Fn[e];delete Fn[e];for(let c=0,u=l.length;c<u;c++){const h=l[c];h.onError&&h.onError(a)}this.manager.itemError(e),this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Ku extends On{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=nr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=ho("img");function l(){u(),nr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class eh extends On{constructor(e){super(e)}load(e,t,n,i){const r=new fo,o=new Ku(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(u){r.images[c]=u,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}}class th extends On{constructor(e){super(e)}load(e,t,n,i){const r=new Ot,o=new Ku(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Tn extends at{constructor(e,t=1){super(),this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}Tn.prototype.isLight=!0;class nh extends Tn{constructor(e,t,n){super(e,n),this.type="HemisphereLight",this.position.copy(at.DefaultUp),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e){return Tn.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}}nh.prototype.isHemisphereLight=!0;const Tc=new We,Ec=new R,Ac=new R;class Ja{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ec),Ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ac),t.updateMatrixWorld(),Tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(t.projectionMatrix),n.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ih extends Ja{constructor(){super(new Gt(50,1,.5,500)),this.focus=1}updateMatrices(e){const t=this.camera,n=pa*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}ih.prototype.isSpotLightShadow=!0;class ty extends Tn{constructor(e,t,n=0,i=Math.PI/3,r=0,o=1){super(e,t),this.type="SpotLight",this.position.copy(at.DefaultUp),this.updateMatrix(),this.target=new at,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.shadow=new ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}ty.prototype.isSpotLight=!0;const Cc=new We,Sr=new R,ia=new R;class rh extends Ja{constructor(){super(new Gt(90,1,.5,500)),this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sr),ia.copy(n.position),ia.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ia),n.updateMatrixWorld(),i.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Cc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc)}}rh.prototype.isPointLightShadow=!0;class Za extends Tn{constructor(e,t,n=0,i=1){super(e,t),this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}Za.prototype.isPointLight=!0;class sh extends Ja{constructor(){super(new Ti(-5,5,5,-5,.5,500))}}sh.prototype.isDirectionalLightShadow=!0;class _a extends Tn{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(at.DefaultUp),this.updateMatrix(),this.target=new at,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}_a.prototype.isDirectionalLight=!0;class oh extends Tn{constructor(e,t){super(e,t),this.type="AmbientLight"}}oh.prototype.isAmbientLight=!0;class ny extends Tn{constructor(e,t,n=10,i=10){super(e,t),this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}ny.prototype.isRectAreaLight=!0;class ah{constructor(){this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new R)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){const n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){const n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}}ah.prototype.isSphericalHarmonics3=!0;class Qa extends Tn{constructor(e=new ah,t=1){super(void 0,t),this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}Qa.prototype.isLightProbe=!0;class iy{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.substr(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class ry extends it{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){const e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}ry.prototype.isInstancedBufferGeometry=!0;class sy extends On{constructor(e){super(e),typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=nr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){nr.add(e,l),t&&t(l),r.manager.itemEnd(e)}).catch(function(l){i&&i(l),r.manager.itemError(e),r.manager.itemEnd(e)}),r.manager.itemStart(e)}}sy.prototype.isImageBitmapLoader=!0;let Ds;const oy={getContext:function(){return Ds===void 0&&(Ds=new(window.AudioContext||window.webkitAudioContext)),Ds},setContext:function(s){Ds=s}};class ay extends On{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Qu(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{const l=a.slice(0);oy.getContext().decodeAudioData(l,function(u){t(u)})}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}}class ly extends Qa{constructor(e,t,n=1){super(void 0,n);const i=new Pe().set(e),r=new Pe().set(t),o=new R(i.r,i.g,i.b),a=new R(r.r,r.g,r.b),l=Math.sqrt(Math.PI),c=l*Math.sqrt(.75);this.sh.coefficients[0].copy(o).add(a).multiplyScalar(l),this.sh.coefficients[1].copy(o).sub(a).multiplyScalar(c)}}ly.prototype.isHemisphereLightProbe=!0;class cy extends Qa{constructor(e,t=1){super(void 0,t);const n=new Pe().set(e);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}}cy.prototype.isAmbientLightProbe=!0;class lh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Lc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Lc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Lc(){return(typeof performance>"u"?Date:performance).now()}class uy extends at{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}}class hy{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Yt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;Yt.multiplyQuaternionsFlat(e,o,e,t,e,n),Yt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Ka="\\[\\]\\.:\\/",dy=new RegExp("["+Ka+"]","g"),el="[^"+Ka+"]",fy="[^"+Ka.replace("\\.","")+"]",py=/((?:WC+[\/:])*)/.source.replace("WC",el),my=/(WCOD+)?/.source.replace("WCOD",fy),gy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",el),vy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",el),yy=new RegExp("^"+py+my+gy+vy+"$"),xy=["material","materials","bones"];class _y{constructor(e,t,n){const i=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ct{constructor(e,t,n){this.path=t,this.parsedPath=n||ct.parseTrackName(t),this.node=ct.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ct.Composite(e,t,n):new ct(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dy,"")}static parseTrackName(e){const t=yy.exec(e);if(!t)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);xy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(!t||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ct.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(e.geometry.isBufferGeometry){if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ct.Composite=_y;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class wy{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:ji,endingEnd:ji};for(let c=0;c!==o;++c){const u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=df,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;if(l<0||n===0)return;this._startTime=null,t=n*l}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case uu:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Ba:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===ff;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===hf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=$i,i.endingEnd=$i):(e?i.endingStart=this.zeroSlopeAtStart?$i:ji:i.endingStart=$s,t?i.endingEnd=this.zeroSlopeAtEnd?$i:ji:i.endingEnd=$s)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}class by extends Mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=i[h],f=d.name;let p=u[f];if(p!==void 0)o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const v=t&&t._propertyBindings[h].binding.parsedPath;p=new hy(ct.create(n,f,v),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Yu(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?Sc.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ba),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const u=new wy(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Sc.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}by.prototype._controlInterpolantsResultBuffer=new Float32Array(1);class My extends es{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}My.prototype.isInstancedInterleavedBuffer=!0;class Sy{constructor(e,t,n=0,i=1/0){this.ray=new Si(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new gu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t&&t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t&&t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return wa(e,this,n,t),n.sort(Rc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)wa(e[i],this,n,t);return n.sort(Rc),n}}function Rc(s,e){return s.distance-e.distance}function wa(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)wa(i[r],e,t,!0)}}const Yn=new R,Bs=new We,ra=new We;class Ty extends go{constructor(e){const t=ch(e),n=new it,i=[],r=[],o=new Pe(0,0,1),a=new Pe(0,1,0);for(let c=0;c<t.length;c++){const u=t[c];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(o.r,o.g,o.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new nt(i,3)),n.setAttribute("color",new nt(r,3));const l=new hr({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");ra.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){const a=t[r];a.parent&&a.parent.isBone&&(Bs.multiplyMatrices(ra,a.matrixWorld),Yn.setFromMatrixPosition(Bs),i.setXYZ(o,Yn.x,Yn.y,Yn.z),Bs.multiplyMatrices(ra,a.parent.matrixWorld),Yn.setFromMatrixPosition(Bs),i.setXYZ(o+1,Yn.x,Yn.y,Yn.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}}function ch(s){const e=[];s&&s.isBone&&e.push(s);for(let t=0;t<s.children.length;t++)e.push.apply(e,ch(s.children[t]));return e}class ba extends go{constructor(e=10,t=10,n=4473924,i=8947848){n=new Pe(n),i=new Pe(i);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const v=d===r?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const u=new it;u.setAttribute("position",new nt(l,3)),u.setAttribute("color",new nt(c,3));const h=new hr({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}}class Ey extends go{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new it;i.setAttribute("position",new nt(t,3)),i.setAttribute("color",new nt(n,3));const r=new hr({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){const i=new Pe,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Ay{constructor(){this.type="ShapePath",this.color=new Pe,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Zs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e,t){function n(m){const S=[];for(let _=0,M=m.length;_<M;_++){const P=m[_],b=new oi;b.curves=P.curves,S.push(b)}return S}function i(m,S){const _=S.length;let M=!1;for(let P=_-1,b=0;b<_;P=b++){let I=S[P],X=S[b],z=X.x-I.x,L=X.y-I.y;if(Math.abs(L)>Number.EPSILON){if(L<0&&(I=S[b],z=-z,X=S[P],L=-L),m.y<I.y||m.y>X.y)continue;if(m.y===I.y){if(m.x===I.x)return!0}else{const Z=L*(m.x-I.x)-z*(m.y-I.y);if(Z===0)return!0;if(Z<0)continue;M=!M}}else{if(m.y!==I.y)continue;if(X.x<=m.x&&m.x<=I.x||I.x<=m.x&&m.x<=X.x)return!0}}return M}const r=Un.isClockWise,o=this.subPaths;if(o.length===0)return[];if(t===!0)return n(o);let a,l,c;const u=[];if(o.length===1)return l=o[0],c=new oi,c.curves=l.curves,u.push(c),u;let h=!r(o[0].getPoints());h=e?!h:h;const d=[],f=[];let p=[],v=0,x;f[v]=void 0,p[v]=[];for(let m=0,S=o.length;m<S;m++)l=o[m],x=l.getPoints(),a=r(x),a=e?!a:a,a?(!h&&f[v]&&v++,f[v]={s:new oi,p:x},f[v].s.curves=l.curves,h&&v++,p[v]=[]):p[v].push({h:l,p:x[0]});if(!f[0])return n(o);if(f.length>1){let m=!1;const S=[];for(let _=0,M=f.length;_<M;_++)d[_]=[];for(let _=0,M=f.length;_<M;_++){const P=p[_];for(let b=0;b<P.length;b++){const I=P[b];let X=!0;for(let z=0;z<f.length;z++)i(I.p,f[z].p)&&(_!==z&&S.push({froms:_,tos:z,hole:b}),X?(X=!1,d[z].push(I)):m=!0);X&&d[_].push(I)}}S.length>0&&(m||(p=d))}let g;for(let m=0,S=f.length;m<S;m++){c=f[m].s,u.push(c),g=p[m];for(let _=0,M=g.length;_<M;_++)c.holes.push(g[_].h)}return u}}const Cy=new Float32Array(1);new Int32Array(Cy.buffer);cn.create=function(s,e){return console.log("THREE.Curve.create() has been deprecated"),s.prototype=Object.create(cn.prototype),s.prototype.constructor=s,s.prototype.getPoint=e,s};Zs.prototype.fromPoints=function(s){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(s)};ba.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};Ty.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};On.prototype.extractUrlBase=function(s){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),iy.extractUrlBase(s)};On.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};yn.prototype.center=function(s){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(s)};yn.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};yn.prototype.isIntersectionBox=function(s){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(s)};yn.prototype.isIntersectionSphere=function(s){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(s)};yn.prototype.size=function(s){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(s)};ar.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};po.prototype.setFromMatrix=function(s){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(s)};kt.prototype.flattenToArrayOffset=function(s,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(s,e)};kt.prototype.multiplyVector3=function(s){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),s.applyMatrix3(this)};kt.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};kt.prototype.applyToBufferAttribute=function(s){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),s.applyMatrix3(this)};kt.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};kt.prototype.getInverse=function(s){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(s).invert()};We.prototype.extractPosition=function(s){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(s)};We.prototype.flattenToArrayOffset=function(s,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(s,e)};We.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new R().setFromMatrixColumn(this,3)};We.prototype.setRotationFromQuaternion=function(s){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(s)};We.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};We.prototype.multiplyVector3=function(s){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),s.applyMatrix4(this)};We.prototype.multiplyVector4=function(s){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),s.applyMatrix4(this)};We.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};We.prototype.rotateAxis=function(s){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),s.transformDirection(this)};We.prototype.crossVector=function(s){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),s.applyMatrix4(this)};We.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};We.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};We.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};We.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};We.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};We.prototype.applyToBufferAttribute=function(s){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),s.applyMatrix4(this)};We.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};We.prototype.makeFrustum=function(s,e,t,n,i,r){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(s,e,n,t,i,r)};We.prototype.getInverse=function(s){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(s).invert()};zn.prototype.isIntersectionLine=function(s){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(s)};Yt.prototype.multiplyVector3=function(s){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),s.applyQuaternion(this)};Yt.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};Si.prototype.isIntersectionBox=function(s){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(s)};Si.prototype.isIntersectionPlane=function(s){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(s)};Si.prototype.isIntersectionSphere=function(s){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(s)};Pt.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};Pt.prototype.barycoordFromPoint=function(s,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(s,e)};Pt.prototype.midpoint=function(s){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(s)};Pt.prototypenormal=function(s){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(s)};Pt.prototype.plane=function(s){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(s)};Pt.barycoordFromPoint=function(s,e,t,n,i){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),Pt.getBarycoord(s,e,t,n,i)};Pt.normal=function(s,e,t,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),Pt.getNormal(s,e,t,n)};oi.prototype.extractAllPoints=function(s){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(s)};oi.prototype.extrude=function(s){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new Ei(this,s)};oi.prototype.makeGeometry=function(s){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new $a(this,s)};pe.prototype.fromAttribute=function(s,e,t){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(s,e,t)};pe.prototype.distanceToManhattan=function(s){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(s)};pe.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};R.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};R.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};R.prototype.getPositionFromMatrix=function(s){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(s)};R.prototype.getScaleFromMatrix=function(s){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(s)};R.prototype.getColumnFromMatrix=function(s,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,s)};R.prototype.applyProjection=function(s){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(s)};R.prototype.fromAttribute=function(s,e,t){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(s,e,t)};R.prototype.distanceToManhattan=function(s){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(s)};R.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};ht.prototype.fromAttribute=function(s,e,t){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(s,e,t)};ht.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};at.prototype.getChildByName=function(s){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(s)};at.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};at.prototype.translate=function(s,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,s)};at.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};at.prototype.applyMatrix=function(s){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(s)};Object.defineProperties(at.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(s){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=s}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});Te.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(Te.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),pf},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});zu.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};Gt.prototype.setLens=function(s,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),e!==void 0&&(this.filmGauge=e),this.setFocalLength(s)};Object.defineProperties(Tn.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(s){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=s}},shadowCameraLeft:{set:function(s){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=s}},shadowCameraRight:{set:function(s){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=s}},shadowCameraTop:{set:function(s){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=s}},shadowCameraBottom:{set:function(s){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=s}},shadowCameraNear:{set:function(s){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=s}},shadowCameraFar:{set:function(s){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=s}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(s){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=s}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(s){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=s}},shadowMapHeight:{set:function(s){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=s}}});Object.defineProperties(yt.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===Ys},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(Ys)}}});yt.prototype.setDynamic=function(s){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(s===!0?Ys:Wr),this};yt.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},yt.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};it.prototype.addIndex=function(s){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(s)};it.prototype.addAttribute=function(s,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(e&&e.isBufferAttribute)&&!(e&&e.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(s,new yt(arguments[1],arguments[2]))):s==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(s,e)};it.prototype.addDrawCall=function(s,e,t){t!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(s,e)};it.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};it.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};it.prototype.removeAttribute=function(s){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(s)};it.prototype.applyMatrix=function(s){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(s)};Object.defineProperties(it.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});es.prototype.setDynamic=function(s){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(s===!0?Ys:Wr),this};es.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};Ei.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};Ei.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};Ei.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};ur.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};Object.defineProperties(jt.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new Pe}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(s){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=s===ou}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(s){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=s}},vertexTangents:{get:function(){console.warn("THREE."+this.type+": .vertexTangents has been removed.")},set:function(){console.warn("THREE."+this.type+": .vertexTangents has been removed.")}}});Object.defineProperties(Vt.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(s){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=s}}});ut.prototype.clearTarget=function(s,e,t,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(s),this.clear(e,t,n)};ut.prototype.animate=function(s){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(s)};ut.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};ut.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};ut.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};ut.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};ut.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};ut.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};ut.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};ut.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};ut.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};ut.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};ut.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};ut.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};ut.prototype.enableScissorTest=function(s){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(s)};ut.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};ut.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};ut.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};ut.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};ut.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};ut.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};ut.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};ut.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};ut.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};ut.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(ut.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(s){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=s}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(s){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=s}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(s){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=s===!0?Sn:qt}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(Bu.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(Wt.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(s){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=s}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(s){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=s}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(s){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=s}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(s){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=s}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(s){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=s}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(s){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=s}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(s){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=s}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(s){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=s}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(s){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=s}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(s){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=s}}});uy.prototype.load=function(s){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");const e=this;return new ay().load(s,function(n){e.setBuffer(n)}),this};za.prototype.updateCubeMap=function(s,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(s,e)};za.prototype.clear=function(s,e,t,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(s,e,t,n)};or.crossOrigin=void 0;or.loadTexture=function(s,e,t,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");const i=new th;i.setCrossOrigin(this.crossOrigin);const r=i.load(s,t,void 0,n);return e&&(r.mapping=e),r};or.loadTextureCube=function(s,e,t,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");const i=new eh;i.setCrossOrigin(this.crossOrigin);const r=i.load(s,t,void 0,n);return e&&(r.mapping=e),r};or.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};or.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ru}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ru);let Pc=Date.now();const Ly=()=>{const s=Date.now(),e=s-Pc;return Pc=s,e/1e3};var eo={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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

		}`};class ns{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}}const Ry=new Ti(-1,1,1,-1,0,1),tl=new it;tl.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3));tl.setAttribute("uv",new nt([0,2,0,0,2,0],2));class uh{constructor(e){this._mesh=new Te(tl,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ry)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ic extends ns{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Js.clone(e.uniforms),this.material=new Vt({defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new uh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}}class Dc extends ns{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Py extends ns{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Iy{constructor(e,t){if(this.renderer=e,t===void 0){const n={minFilter:Et,magFilter:Et,format:Ut},i=e.getSize(new pe);this._pixelRatio=e.getPixelRatio(),this._width=i.width,this._height=i.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,n),t.texture.name="EffectComposer.rt1"}else this._pixelRatio=1,this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],eo===void 0&&console.error("THREE.EffectComposer relies on CopyShader"),Ic===void 0&&console.error("THREE.EffectComposer relies on ShaderPass"),this.copyPass=new Ic(eo),this.clock=new lh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Dc!==void 0&&(o instanceof Dc?n=!0:o instanceof Py&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}}new Ti(-1,1,1,-1,0,1);const hh=new it;hh.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3));hh.setAttribute("uv",new nt([0,2,0,0,2,0],2));class Dy extends ns{constructor(e,t,n,i,r){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r!==void 0?r:0,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pe}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==void 0&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor&&(e.getClearColor(this._oldClearColor),r=e.getClearAlpha(),e.setClearColor(this.clearColor,this.clearAlpha)),this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor&&e.setClearColor(this._oldClearColor,r),this.overrideMaterial!==void 0&&(this.scene.overrideMaterial=o),e.autoClear=i}}const Bc={shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ir extends ns{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new Pe(0,0,0);const r={minFilter:Et,magFilter:Et,format:Ut};this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(o,a,r),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Wt(o,a,r);f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new Wt(o,a,r);p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),a=Math.round(a/2)}Bc===void 0&&console.error("THREE.UnrealBloomPass relies on LuminosityHighPassShader");const l=Bc;this.highPassUniforms=Js.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,defines:{}}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.texSize.value=new pe(o,a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1,this.compositeMaterial.needsUpdate=!0;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,eo===void 0&&console.error("THREE.UnrealBloomPass relies on CopyShader");const h=eo;this.copyUniforms=Js.clone(h.uniforms),this.copyUniforms.opacity.value=1,this.materialCopy=new Vt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Gr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Pe,this.oldClearAlpha=1,this.basic=new Mt,this.fsQuad=new uh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.texSize.value=new pe(n,i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ir.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ir.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialCopy,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){return new Vt({defines:{KERNEL_RADIUS:e,SIGMA:e},uniforms:{colorTexture:{value:null},texSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},dirtTexture:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ir.BlurDirectionX=new pe(1,0);ir.BlurDirectionY=new pe(0,1);const Ma=`
varying vec2 vUv;
void main()
{
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,By=`#define PI 3.1415926538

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
`,Ny=`#define LAG 0.8
#define LAG_INVERSE 0.2

uniform sampler2D uDiffuse;
uniform sampler2D uLagTex;
varying vec2 vUv;

void main()
{
    vec4 Diffuse = texture2D(uDiffuse, vUv);
    vec4 LagTex = texture2D(uLagTex, vUv);

    gl_FragColor = (Diffuse * LAG_INVERSE) + (LagTex * LAG);            
}`;class Sa{constructor(e,t,n){Rn(this,"sceneRTT");Rn(this,"cameraRTT");Rn(this,"outputTexture");Rn(this,"shader");const i=t/n;this.sceneRTT=new ur,this.cameraRTT=new Ti(-.5*i,.5*i,.5,-.5,1,3),this.cameraRTT.position.set(0,0,1),this.sceneRTT.add(this.cameraRTT),this.cameraRTT.position.set(0,0,1),this.outputTexture=new Wt(t,n,{format:ii}),this.shader=new Vt(e);const r=new Te(new Zt(1*i,1,1,1),this.shader);this.sceneRTT.add(r),this.sceneRTT.add(new Ey(0))}render(e,t){e.setRenderTarget(this.outputTexture),e.clear(),e.render(this.sceneRTT,this.cameraRTT)}}class Fy{constructor(e,t,n){Rn(this,"outputCopy");Rn(this,"shaderToScreen1");Rn(this,"outputTexture");Rn(this,"lagMat");this.lagMat=new Vt,this.shaderToScreen1=new Sa({uniforms:{uDiffuse:{value:e.texture},uLagTex:{value:null},uNeedUpdate:{value:!1}},vertexShader:Ma,fragmentShader:Ny},t,n),this.outputTexture=this.shaderToScreen1.outputTexture,this.outputCopy=new Sa({uniforms:{uDiffuse:{value:this.outputTexture.texture}},vertexShader:Ma,fragmentShader:"uniform sampler2D uDiffuse; varying vec2 vUv; void main() {gl_FragColor = texture2D(uDiffuse, vUv);}"},t,n),this.shaderToScreen1.shader.uniforms.uLagTex.value=this.outputCopy.outputTexture.texture}render(e,t){this.shaderToScreen1.render(e),this.outputCopy.render(e)}}const dh="ps-theme",Ta="ps-theme-change";function ln(){if(typeof document<"u"){const s=document.documentElement.dataset.theme;if(s==="light"||s==="dark")return s}try{const s=window.localStorage.getItem(dh);if(s==="light"||s==="dark")return s}catch{}return"dark"}function to(s){if(typeof document<"u"){document.documentElement.dataset.theme=s;const e=document.querySelector('meta[name="theme-color"]');e&&(e.content=s==="light"?"#f2f5f3":"#050a08")}try{window.localStorage.setItem(dh,s)}catch{}return typeof window<"u"&&window.dispatchEvent(new CustomEvent(Ta,{detail:{theme:s}})),s}function fh(){return to(ln()==="dark"?"light":"dark")}function nl(s){const e=t=>{const n=t.detail;n!=null&&n.theme&&s(n.theme)};return window.addEventListener(Ta,e),()=>window.removeEventListener(Ta,e)}function ky(s,e,t){const i=new Ti(-.1,1.496,.1,-1.1,1,3);t.add(i),i.position.set(0,0,1);const r=new Wt(576*1.33,576,{format:ii}),o=new Iy(e,r);o.renderToScreen=!1;const a=new Dy(t,i);o.addPass(a);const l=new ir(new pe(128,128),.34,.35,.14);o.addPass(l);const c=new Fy(o.readBuffer,576*1.33,576);let u=1,h=.001;const d=ln()==="light"?1:0;let f=d,p=d;const v=X=>{u=X?1:0},x=()=>(u=u>.5?0:1,u>.5),g=()=>u>.5,m=()=>h;let S=1.2;const _=(X,z)=>{if(h!==u){const L=u>h?1.35:2.1,Z=X*L;h<u?h=Math.min(u,h+Z):h=Math.max(u,h-Z)}if(p!==f){const L=X*4.5;p<f?p=Math.min(f,p+L):p=Math.max(f,p-L)}P.shader.uniforms.uTime.value=z,P.shader.uniforms.uProgress.value=S,P.shader.uniforms.uPower.value=h,P.shader.uniforms.uLightMode.value=p,P.render(e),S-=X*.2,S<0&&(S=1.2),c.render(e),o.render()},M=s.environmentMapTexture;M.encoding=Sn;const P=new Sa({uniforms:{uDiffuse:{value:c.outputTexture.texture},uTime:{value:1},uProgress:{value:1.2},uPower:{value:h},uLightMode:{value:p}},vertexShader:Ma,fragmentShader:By},576*1.33,576);P.outputTexture.texture.encoding=Sn;const b=new xi;b.metalness=.05,b.roughness=.18,b.envMap=M,b.envMapIntensity=.55,b.map=P.outputTexture.texture,b.emissive=new Pe(16777215),b.emissiveMap=P.outputTexture.texture,b.emissiveIntensity=0;const I=X=>{const z=X==="light";f=z?1:0,t.background=new Pe(z?16448763:0),l.enabled=!z,l.strength=z?0:.34,z?(b.color.setHex(0),b.emissiveIntensity=1,b.metalness=0,b.roughness=.45,b.envMap=null,b.envMapIntensity=0):(b.color.setHex(16777215),b.emissiveIntensity=0,b.metalness=.05,b.roughness=.18,b.envMap=M,b.envMapIntensity=.55),b.needsUpdate=!0};return I(ln()),{tick:_,material:b,setPower:v,togglePower:x,isPoweredOn:g,getPowerLevel:m,setTheme:I}}class Ns extends Ei{constructor(e,t={}){const n=t.font;if(!(n&&n.isFont))return console.error("THREE.TextGeometry: font parameter is not an instance of THREE.Font."),new it;const i=n.generateShapes(e,t.size);t.depth=t.height!==void 0?t.height:50,t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(i,t),this.type="TextGeometry"}}function Rr(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new it;let c=0;for(let u=0;u<s.length;++u){const h=s[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(l.userData.mergedUserData=l.userData.mergedUserData||[],l.userData.mergedUserData.push(h.userData),e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=s[d].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Nc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][d]);const p=Nc(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function Nc(s){let e,t,n,i=0;for(let a=0;a<s.length;++a){const l=s[a];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;i+=l.array.length}const r=new e(i);let o=0;for(let a=0;a<s.length;++a)r.set(s[a].array,o),o+=s[a].array.length;return new yt(r,t,n)}const Fc="#24b85c",kc="#1a8a46",zc="#000000",Uc="#074d26",Oc="#0a6b36",Hc="#ffffff",kn=function(){let s=.05,e=s,t=s,n=e*2,i=t*.4;return{font:void 0,size:s,height:e,width:t,leading:n,tracking:i}}(),pt=function(){return{font:void 0,size:.04,height:.04,width:.032,leading:.08,tracking:.00704}}(),sa=function(){return{font:void 0,size:.03,height:.03,width:.024,leading:.075,tracking:.00528}}(),oa=function(){const t=.022000000000000002,n=.0275*2.5,i=t*.22;return{font:void 0,size:.0275,height:.0275,width:t,leading:n,tracking:i}}(),zy=function(){const t=.020000000000000004,n=.025*1.6;return{font:void 0,size:.025,height:.025,width:t,leading:n,tracking:t}}();function Uy(s,e,t,n){kn.font=s.publicPixelFont,pt.font=s.chillFont,sa.font=s.chillFont,oa.font=s.chillFont;const i=new $t;e.add(i);let r=ln()==="light"?Uc:Fc,o=ln()==="light"?Hc:zc;const a=new Mt({color:r}),l=new Mt({color:o}),c=new Mt({color:ln()==="light"?Oc:kc}),u=new Te(new Ns("",{font:kn.font,size:kn.size,height:1e-4,curveSegments:12,bevelEnabled:!1}),a);i.add(u);const h=new Te(new Ns("",{font:kn.font,size:kn.size,height:1e-4,curveSegments:12,bevelEnabled:!1}),l);i.add(h);const d=new Te(new Zt(0,0),c);i.add(d);const f=new Te(new Zt(pt.size,pt.size*1.6),a);f.position.z=-.1,i.add(f);let p;function v(B){p&&(p.material.color=new Pe(B?o:r))}function x(B){const ee=B==="light";r=ee?Uc:Fc,o=ee?Hc:zc,a.color.set(r),l.color.set(o),c.color.set(ee?Oc:kc);for(const C of S)C.material.color.set(r);v(f.visible)}let g=1;function m(B){const ee={x:_.x,y:-_.y};v(!1),p=void 0;const C=pt.width+pt.tracking,K=Math.floor(screenWidth/C);B!==void 0&&(ee.x=_.x+C*((B+X)%K),ee.y=-(_.y+pt.leading*Math.floor((B+X)/K)),B<S.length&&(ee.y=S[B].position.y,v(!1),p=S[B]));let ue=ee.x+pt.size/2,se=ee.y-pt.size/1.9;ue>screenWidth&&(se-=pt.leading,ue=pt.size/2),f.position.x=ue,f.position.y=se,g=0}let S=[];const _={x:0,y:0};function M(B){B.wrap=B.wrap!==void 0?B.wrap:!1,B.isWord=B.isWord!==void 0?B.isWord:!1,B.updateCharNextLoc=B.updateCharNextLoc!==void 0?B.updateCharNextLoc:!0;const ee=(B.font.width+B.font.tracking)*B.str.length,C=B.isWord?(B.font.width+B.font.tracking)*(B.str.length-1):B.font.width*B.str.length;let K=_.x,ue=_.y;B.wrap&&C+K>screenWidth&&(ue+=B.font.leading,K=0);const se={colorText:void 0,blackText:void 0,bg:void 0},xe=new Ns(B.str,{font:B.font.font,size:B.font.size,height:1e-4,curveSegments:12,bevelEnabled:!1});if(B.updateCharNextLoc?xe.translate(K,-B.font.height-ue,-.001):xe.translate(0,-B.font.height,-.001),B.highlight){const Fe=new Zt(ee+B.font.tracking*2,B.font.height+B.font.leading/2,1,1);Fe.translate(ee/2-B.font.tracking/2+K,-B.font.height/2-ue,-.01),se.blackText=xe,se.bg=Fe}else se.colorText=xe;return B.updateCharNextLoc&&(_.x=ee+K,_.y=ue),se}function P(B,ee){const C=B.geometry;ee.push(C),B.geometry=Rr(ee),C.dispose()}function b(B){_.x=0,_.y+=B.leading}function I(B){const ee=_.y,C=[];let K;for(let G=0;G<B.length;G++)if(B[G]!=="\r")if(K===void 0&&B[G]==="#"){let D="h1";G+1<B.length&&B[G+1]==="#"&&(D="h2",G++,G+1<B.length&&B[G+1]==="#"&&(D="h3",G++)),G+1<B.length&&B[G+1]===" "&&G++,K={type:D,emphasis:!1,value:""}}else B[G]===`
`?(K!==void 0&&(C.push(K),K=void 0),C.push({type:"br",emphasis:!1,value:""})):K===void 0&&B[G]==="!"?K={type:"img",emphasis:!1,value:""}:K===void 0?K={type:"p",emphasis:!1,value:B[G]}:B[G]==="*"?K===void 0?K={type:"p",emphasis:!0,value:""}:(C.push(K),K={type:K.type,emphasis:!K.emphasis,value:""}):K.value+=B[G];K!==void 0&&C.push(K);const ue=[],se=[],xe=[];for(let G=0;G<C.length;G++){const D=C[G],H=[];switch(D.type){case"h1":H.push(M({str:D.value,font:kn,highlight:D.emphasis}));break;case"h2":H.push(M({str:D.value,font:pt,highlight:D.emphasis}));break;case"h3":H.push(M({str:D.value,font:sa,highlight:D.emphasis}));break;case"img":Me(D.value);break;case"p":const w=D.value.split(" ");for(let T of w)H.push(M({str:T+" ",font:oa,highlight:D.emphasis,wrap:!0,isWord:!0}));break;case"br":let F=zy;if(G>0)switch(C[G-1].type){case"h1":F=kn;break;case"h2":F=pt;break;case"h3":F=sa;break;case"p":F=oa;break}b(F);break}for(const w of H)w.colorText&&ue.push(w.colorText),w.blackText&&se.push(w.blackText),w.bg&&xe.push(w.bg)}return P(u,ue),P(h,se),P(d,xe),_.y-ee}let X=0;function z(B){const ee=pt.width+pt.tracking,C=Math.floor(screenWidth/ee);let K=0;const ue=B.split(`
`);for(let se=0;se<ue.length;se++){const xe=[];for(const G of ue[se]){const D=M({str:G,font:pt,updateCharNextLoc:!1}).colorText;D&&xe.push(D)}X=0,Z=0,U(xe,(G,D,H)=>{G.translate(D,H,0)},!1),P(u,xe);const Fe=Math.floor(xe.length/C);for(let G=0;G<Fe;G++)K+=1,b(pt);se<ue.length-1?(b(pt),K+=1):(X=ue[se].length+1,m(0))}return K}function L(B){for(const ee of B)i.remove(ee),ee.geometry.dispose(),ee.material.dispose()}let Z=0;function U(B,ee,C){const K=pt.width+pt.tracking,ue=Math.floor(screenWidth/K);for(let se=0;se<B.length;se++){const xe=_.x+K*((se+X)%ue),Fe=-(_.y+pt.leading*Math.floor((se+X)/ue));ee(B[se],xe,Fe)}if(C){const se=Math.floor((B.length+X)/ue);se>Z,oe(se-Z,"lines"),Z=se}}function O(B,ee){if((B.type==="add"||B.type==="del")&&(t==null||t()),B.type==="add"){if(B.loc==="end"){f.visible=!0;for(const C of B.str){const K=new Te(M({str:C,font:pt,updateCharNextLoc:!1}).colorText,a.clone());S.push(K),U(S,(ue,se,xe)=>{ue=ue,ue.position.set(se,xe,0),i.add(ue)},!0)}}else if(typeof B.loc=="number"){const C=[];for(const K of B.str)C.push(new Te(M({str:K,font:pt,updateCharNextLoc:!1}).colorText,a.clone()));S=[...S.slice(0,B.loc),...C,...S.slice(B.loc,S.length)],U(S,(K,ue,se)=>{K=K,K.position.set(ue,se,0),i.add(K)},!0)}}else if(B.type==="del"){if(B.loc==="end"){const C=S.slice(-B.str.length);S=S.slice(0,-B.str.length),U(S,(K,ue,se)=>{K=K,K.position.set(ue,se,0)},!0),L(C)}else if(typeof B.loc=="number"){const C=S.slice(B.loc,B.loc+B.str.length);L(C),S=[...S.slice(0,B.loc),...S.slice(B.loc+B.str.length,S.length)],U(S,(K,ue,se)=>{K=K,K.position.set(ue,se,0)},!0)}}m(ee)}function $(){const B=[];for(const ue of S)ue.geometry.translate(ue.position.x,ue.position.y,0),B.push(ue.geometry),ue.material.dispose();P(u,B);const ee=pt.width+pt.tracking,C=Math.floor(screenWidth/ee),K=Math.floor((S.length+X)/C);_.y+=pt.leading*K}let W=i.position.y;const J=[];function oe(B,ee,C={updateMaxScroll:!0,moveView:!0}){let K=B;ee==="lines"&&(K*=pt.leading),C.moveView&&(i.position.y+=K),C.updateMaxScroll&&(W+=K),i.position.y<0&&(i.position.y=0),i.position.y>W&&(i.position.y=W)}function Ee(){i.position.y=0}function Ne(){i.position.y!==W&&(i.position.y=W)}function ce(){L(S),S=[];for(const ee of J)i.remove(ee),ee.geometry.dispose(),ee.material.dispose();J.length=0;const B=()=>new Ns("",{font:kn.font,size:kn.size,height:1e-4,curveSegments:12,bevelEnabled:!1});u.geometry.dispose(),u.geometry=B(),h.geometry.dispose(),h.geometry=B(),d.geometry.dispose(),d.geometry=new Zt(0,0),_.x=0,_.y=0,X=0,Z=0,W=0,i.position.y=0,p=void 0,m(0),n==null||n()}function Me(B){const ee=B.match(/\(.+\)/);if(!ee||ee.length===0)return;const[C,K]=ee[0].slice(1,-1).split("?"),ue=new URLSearchParams(K),se=parseFloat(ue.get("aspect")??"");if(Number.isNaN(se))throw new Error(`Error for image at: '${C}'. Image must have aspect ratio like this: '/path/to/image?aspect=1.5'`);const xe=parseFloat(ue.get("width")??""),Fe=Number.isNaN(xe)?1:xe,G=Fe/se,D=new Te(new Zt(Fe,G,1,1),new Mt({color:0}));D.position.set(1.4/2,-G*.5-_.y,-.02),ue.get("noflow")||(_.y+=G),i.add(D),J.push(D);const H=C.startsWith("/")?`./${C.slice(1)}`:C;new th().load(H,F=>{F.magFilter=Rt,D.material=new Mt({map:F})})}function ne(B,ee){g>1&&Math.floor(ee*2)%2==0?(f.visible=!1,v(!1)):(f.visible=!0,v(!0)),g+=B}return{rootGroup:i,tick:ne,userInput:O,placeMarkdown:I,placeText:z,scroll:oe,scrollToTop:Ee,scrollToEnd:Ne,freezeInput:$,clear:ce,setTheme:x}}const Oy=`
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
`,Hy=`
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
`,Gy=[[.2,1,.42],[.55,1,.7],[0,.9,1],[.14,.82,.38]],Vy=[[.04,.48,.24],[0,.47,.6],[.08,.62,.34],[.07,.36,.22]],Gc=["</>","{ }","01","=>","λ","API","10","::"];function Wy(s){const e=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=new $t,n=1.185,i=-.295,r=.56,o=.64;t.position.set(n,i,0),s.add(t);const a=384,l=448,c=document.createElement("canvas");c.width=a,c.height=l;const u=c.getContext("2d"),h=new Va(c);h.minFilter=Et,h.magFilter=Et;const d=new Te(new Zt(r,o),new Mt({map:h,transparent:!0,depthWrite:!1}));d.position.set(0,0,-.02),t.add(d);const f=Array.from({length:14},(D,H)=>({indent:H%3*10,segments:[{w:18+H*13%26,cyan:H%4===0},{w:12+H*7%22,cyan:H%5===2}]})),p=Array.from({length:12},(D,H)=>({indent:(H+1)%3*8,segments:[{w:14+H*17%24,cyan:H%3===1},{w:16+H*11%20,cyan:!1}]})),v=Array.from({length:7},(D,H)=>({text:Gc[H%Gc.length],x:42+H*53%(a-84),y:75+H*49%225,vy:14+H%4*5,phase:H*1.15,alpha:.65,color:H%3===0?"#00e5ff":"#33ff66"}));let x=ln(),g=0,m=0,S=0;function _(){return x==="light"?Vy:Gy}function M(D,H,w,F,T,y){D.beginPath(),D.moveTo(H+y,w),D.lineTo(H+F-y,w),D.quadraticCurveTo(H+F,w,H+F,w+y),D.lineTo(H+F,w+T-y),D.quadraticCurveTo(H+F,w+T,H+F-y,w+T),D.lineTo(H+y,w+T),D.quadraticCurveTo(H,w+T,H,w+T-y),D.lineTo(H,w+y),D.quadraticCurveTo(H,w,H+y,w),D.closePath()}function P(D,H){if(!u)return;const w=u;w.clearRect(0,0,a,l);const F=x==="light",T=a*.5,y=e?0:1,Y=1+m*1.4,ie=Math.sin(D*2.5)*3*y,he=Math.sin(D*1.4)*.035*y,me=F?"#0b7a3e":"#33ff66",Ie=F?"#095c2f":"#66ff99",Se=F?"#0d8c4a":"#8cffb0",De=F?"#007799":"#00e5ff",Ae=F?"rgba(235, 246, 240, 0.94)":"rgba(4, 20, 12, 0.78)",N=F?"#e6f2eb":"#081c11",ve=F?"#ddece3":"#06180e",re=F?"#cfe4d8":"#0b2416",be=F?"#f4faf6":"#071a10",we=F?"#dcebe2":"#0d2e1c",Ge=w.createRadialGradient(T,225,16,T,225,175);Ge.addColorStop(0,F?`rgba(11, 122, 62, ${(.12+m*.06).toFixed(3)})`:`rgba(40, 235, 110, ${(.18+m*.08).toFixed(3)})`),Ge.addColorStop(.55,F?"rgba(0, 119, 153, 0.05)":"rgba(0, 210, 240, 0.06)"),Ge.addColorStop(1,"rgba(0, 0, 0, 0)"),w.fillStyle=Ge,w.fillRect(0,0,a,l),w.save(),w.strokeStyle=F?"rgba(11, 122, 62, 0.55)":"rgba(51, 255, 102, 0.45)",w.lineWidth=2;const j=12,ye=18;w.beginPath(),w.moveTo(j,j+ye),w.lineTo(j,j),w.lineTo(j+ye,j),w.moveTo(a-j-ye,j),w.lineTo(a-j,j),w.lineTo(a-j,j+ye),w.moveTo(j,l-j-ye),w.lineTo(j,l-j),w.lineTo(j+ye,l-j),w.moveTo(a-j-ye,l-j),w.lineTo(a-j,l-j),w.lineTo(a-j,l-j-ye),w.stroke();const Ve=.55+.45*Math.sin(D*5*y);w.fillStyle=F?`rgba(11, 122, 62, ${Ve.toFixed(2)})`:`rgba(51, 255, 102, ${Ve.toFixed(2)})`,w.beginPath(),w.arc(30,27,4,0,Math.PI*2),w.fill(),w.font='600 11px "Share Tech Mono", monospace',w.fillStyle=F?"rgba(11, 92, 48, 0.9)":"rgba(130, 255, 175, 0.8)",w.fillText("DEV_NODE // CODING",42,31),w.fillStyle=F?"rgba(0, 119, 153, 0.9)":"rgba(0, 229, 255, 0.72)",w.textAlign="right",w.fillText(m>.25?"BURST":"SYNC",a-22,31),w.textAlign="left",w.restore(),w.save(),w.translate(T,198+ie*.4),w.rotate(D*.22*y),w.strokeStyle=F?"rgba(11, 122, 62, 0.28)":"rgba(51, 255, 102, 0.22)",w.lineWidth=1.5,w.setLineDash([12,9]),w.beginPath(),w.arc(0,0,104,0,Math.PI*2),w.stroke(),w.rotate(-D*.48*y),w.strokeStyle=F?"rgba(0, 119, 153, 0.28)":"rgba(0, 229, 255, 0.24)",w.setLineDash([5,11]),w.beginPath(),w.arc(0,0,84,0,Math.PI*2),w.stroke(),w.restore();const ke=D*20*Y*y%140;w.save(),M(w,16,68,104,96,6),w.fillStyle=Ae,w.fill(),w.strokeStyle=F?"rgba(11, 122, 62, 0.72)":"rgba(51, 255, 102, 0.65)",w.lineWidth=1.5,w.stroke(),w.fillStyle=F?"rgba(11, 122, 62, 0.14)":"rgba(51, 255, 102, 0.22)",w.fillRect(17,69,102,14),w.fillStyle=me,w.fillRect(23,74,4,4),w.fillStyle=De,w.fillRect(31,74,4,4),w.save(),w.beginPath(),w.rect(20,86,96,74),w.clip();for(let ae=0;ae<f.length;ae++){const le=f[ae],Ce=90+(ae*11-ke+154)%154-10;let Oe=24+le.indent;for(const He of le.segments)w.fillStyle=He.cyan?F?"rgba(0, 119, 153, 0.85)":"rgba(0, 229, 255, 0.85)":F?"rgba(11, 122, 62, 0.8)":"rgba(51, 255, 102, 0.8)",w.fillRect(Oe,Ce,He.w,4),Oe+=He.w+5}w.restore(),w.restore(),w.save(),M(w,a-120,62,104,100,6),w.fillStyle=Ae,w.fill(),w.strokeStyle=F?"rgba(0, 119, 153, 0.68)":"rgba(0, 229, 255, 0.62)",w.lineWidth=1.5,w.stroke(),w.fillStyle=F?"rgba(0, 119, 153, 0.14)":"rgba(0, 229, 255, 0.18)",w.fillRect(a-119,63,102,14),w.fillStyle=De,w.fillRect(a-113,68,4,4),w.fillStyle=me,w.fillRect(a-105,68,4,4),w.save(),w.beginPath(),w.rect(a-116,80,96,46),w.clip();const je=D*25*Y*y%120;for(let ae=0;ae<p.length;ae++){const le=p[ae],Ce=84+(ae*10-je+120)%120-10;let Oe=a-112+le.indent;for(const He of le.segments)w.fillStyle=He.cyan?F?"rgba(0, 119, 153, 0.85)":"rgba(0, 229, 255, 0.85)":F?"rgba(11, 122, 62, 0.78)":"rgba(110, 255, 165, 0.8)",w.fillRect(Oe,Ce,He.w,3.5),Oe+=He.w+5}w.restore(),w.strokeStyle=me,w.lineWidth=1.8,w.beginPath();for(let ae=0;ae<=88;ae+=4){const le=a-112+ae,Ce=144+Math.sin(ae*.22+D*6.5*y)*(6+m*4)+Math.cos(ae*.45-D*3.5*y)*2.5;ae===0?w.moveTo(le,Ce):w.lineTo(le,Ce)}w.stroke(),w.restore(),w.save(),w.font='700 13px "Share Tech Mono", monospace';for(const ae of v){e||(ae.y-=ae.vy*H*(1+m*.7),ae.y<52&&(ae.y=305,ae.x=34+Math.random()*(a-68)));const le=1-(ae.y-52)/253,Ce=Math.sin(Math.max(0,Math.min(1,le))*Math.PI),Oe=ae.x+Math.sin(D*2+ae.phase)*7*y;w.globalAlpha=Ce*(F?.82:.72),w.fillStyle=ae.color==="#00e5ff"?De:me,w.fillText(ae.text,Oe,ae.y)}w.restore(),w.save(),w.translate(T,200+ie),w.fillStyle=N,w.strokeStyle=me,w.lineWidth=2.6,w.beginPath(),w.moveTo(-78,128),w.quadraticCurveTo(-74,52,-40,36),w.lineTo(40,36),w.quadraticCurveTo(74,52,78,128),w.closePath(),w.fill(),w.stroke(),w.strokeStyle=F?"rgba(0, 119, 153, 0.65)":"rgba(0, 229, 255, 0.55)",w.lineWidth=1.8,w.beginPath(),w.moveTo(-26,36),w.quadraticCurveTo(0,62,26,36),w.stroke(),w.strokeStyle=F?"rgba(11, 122, 62, 0.35)":"rgba(51, 255, 102, 0.35)",w.beginPath(),w.moveTo(0,50),w.lineTo(0,96),w.stroke(),w.save(),w.translate(0,-10),w.rotate(he),w.fillStyle=ve,w.strokeStyle=me,w.lineWidth=2.6,w.beginPath(),w.arc(0,-8,46,Math.PI*.82,Math.PI*2.18),w.quadraticCurveTo(44,34,24,42),w.lineTo(-24,42),w.quadraticCurveTo(-44,34,-40,14),w.closePath(),w.fill(),w.stroke(),w.fillStyle=re,w.beginPath(),w.ellipse(0,-2,31,35,0,0,Math.PI*2),w.fill(),w.strokeStyle=De,w.lineWidth=3.5,w.beginPath(),w.arc(0,-10,48,Math.PI*1.08,Math.PI*1.92),w.stroke();for(const ae of[-1,1])M(w,ae*44-7,-18,14,30,5),w.fillStyle=ve,w.fill(),w.strokeStyle=De,w.lineWidth=2.2,w.stroke(),w.fillStyle=me,w.fillRect(ae*44-2,-10,4,14);const qe=.8+.2*Math.sin(D*7*y);w.save(),w.shadowColor=me,w.shadowBlur=F?4:10;for(const ae of[-24,4]){M(w,ae,-10,20,13,3),w.fillStyle=F?`rgba(11, 122, 62, ${(.2*qe).toFixed(2)})`:`rgba(38, 245, 120, ${(.28*qe).toFixed(2)})`,w.fill(),w.strokeStyle=Ie,w.lineWidth=2.2,w.stroke();const le=D*18*y%9;w.fillStyle=F?"#095c2f":"#b8ffd2",w.fillRect(ae+3,-7+le%6,11,2),w.fillStyle=De,w.fillRect(ae+4,-3+(le+3)%5,8,2)}w.strokeStyle=Ie,w.lineWidth=2,w.beginPath(),w.moveTo(-4,-4),w.lineTo(4,-4),w.stroke(),w.restore(),w.restore();const et=Math.sin(D*14*Y*y)>.15?-4:0,dt=Math.sin(D*14*Y*y+2.1)>.15?-4:0;for(const[ae,le]of[[-72,et],[72,dt]])w.fillStyle=N,w.strokeStyle=me,w.lineWidth=2.2,M(w,ae-12,128+le,24,16,6),w.fill(),w.stroke();w.restore(),w.save();const lt=w.createLinearGradient(T,330,T,215);lt.addColorStop(0,F?`rgba(11, 122, 62, ${(.18+m*.1).toFixed(2)})`:`rgba(51, 255, 102, ${(.34+m*.16).toFixed(2)})`),lt.addColorStop(1,"rgba(51, 255, 102, 0)"),w.fillStyle=lt,w.beginPath(),w.moveTo(T-56,326),w.lineTo(T-88,218),w.lineTo(T+88,218),w.lineTo(T+56,326),w.closePath(),w.fill(),w.fillStyle=be,w.strokeStyle=me,w.lineWidth=2.8,M(w,T-64,276,128,76,8),w.fill(),w.stroke(),M(w,T-56,284,112,60,5),w.strokeStyle=F?"rgba(0, 119, 153, 0.5)":"rgba(0, 229, 255, 0.45)",w.lineWidth=1.4,w.stroke(),w.save(),w.shadowColor=me,w.shadowBlur=F?4:10,w.strokeStyle=Ie,w.lineWidth=3.2,w.lineCap="round",w.lineJoin="round",w.beginPath(),w.moveTo(T-18,304),w.lineTo(T-5,314),w.lineTo(T-18,324),w.stroke(),(Math.floor(D*2.5)%2===0||m>.2)&&(w.fillStyle=De,w.fillRect(T+2,320,18,4.5)),w.restore(),M(w,T-78,352,156,12,4),w.fillStyle=we,w.fill(),w.strokeStyle=me,w.lineWidth=2,w.stroke();for(let ae=0;ae<12;ae++){const le=Math.sin(D*(10+ae%5*3)*Y+ae*1.9)>.45;w.fillStyle=le?ae%3===0?De:Se:F?"rgba(11, 122, 62, 0.28)":"rgba(51, 255, 102, 0.28)",w.fillRect(T-68+ae*11.5,356,7,4)}const Q=316,de=336;M(w,Q,de,24,28,4),w.fillStyle=be,w.fill(),w.strokeStyle=me,w.lineWidth=2,w.stroke(),w.beginPath(),w.arc(Q+24,de+14,7,-Math.PI*.5,Math.PI*.5),w.stroke(),w.strokeStyle=F?"rgba(11, 122, 62, 0.5)":"rgba(130, 255, 185, 0.55)",w.lineWidth=1.6;for(let ae=0;ae<2;ae++){const le=Q+7+ae*10;w.beginPath();for(let Ce=0;Ce<=18;Ce+=3){const Oe=Math.sin(D*3.5*y+Ce*.35+ae*2)*2.8;Ce===0?w.moveTo(le+Oe,de-4):w.lineTo(le+Oe,de-4-Ce)}w.stroke()}const fe=w.createLinearGradient(16,366,a-16,366);fe.addColorStop(0,F?"rgba(11, 122, 62, 0.2)":"rgba(51, 255, 102, 0.15)"),fe.addColorStop(.5,F?"rgba(11, 122, 62, 0.9)":"rgba(51, 255, 102, 0.95)"),fe.addColorStop(1,F?"rgba(0, 119, 153, 0.45)":"rgba(0, 229, 255, 0.35)"),w.strokeStyle=fe,w.lineWidth=2.5,w.beginPath(),w.moveTo(18,366),w.lineTo(a-18,366),w.stroke(),w.strokeStyle=F?"rgba(11, 122, 62, 0.24)":"rgba(51, 255, 102, 0.22)",w.lineWidth=1.2;for(let ae=1;ae<=3;ae++){const le=366+ae*16;w.beginPath(),w.moveTo(28-ae*4,le),w.lineTo(a-28+ae*4,le),w.stroke()}for(let ae=-4;ae<=4;ae++)w.beginPath(),w.moveTo(T+ae*32,366),w.lineTo(T+ae*52,418),w.stroke();w.restore(),h.needsUpdate=!0}const b=72,I=48,X=26,z=b+I+X,L=new Float32Array(z*3),Z=new Float32Array(z*3),U=new Float32Array(z),O=new Float32Array(z),$=[];function W(D,H=!1){const w=_(),F=w[Math.floor(Math.random()*w.length)];D.x=(Math.random()-.5)*(r*1.02),D.y=H?(Math.random()-.5)*o:-o*.44+Math.random()*.14,D.vx=(Math.random()-.5)*.035,D.vy=.055+Math.random()*.09,D.maxLife=2.6+Math.random()*3,D.life=H?Math.random()*D.maxLife:0,D.size=4+Math.random()*6.5,D.phase=Math.random()*Math.PI*2,D.color=F}for(let D=0;D<b;D++){const H={x:0,y:0,vx:0,vy:0,life:0,maxLife:3,size:5,phase:0,color:_()[0]};W(H,!0),$.push(H)}const J=Array.from({length:I},()=>({active:!1,x:0,y:-.18,vx:0,vy:0,life:0,maxLife:1,size:6,color:_()[1]}));let oe=0;function Ee(D,H=!1){const w=_(),F=x==="light";for(let T=0;T<D;T++){const y=J[oe];oe=(oe+1)%I,y.active=!0,y.x=(Math.random()-.5)*.18,y.y=-.17+(Math.random()-.5)*.04;const Y=Math.PI*.18+Math.random()*Math.PI*.64,ie=(H?.18:.11)+Math.random()*.16;y.vx=Math.cos(Y)*ie*(Math.random()>.5?1:-1)*.75,y.vy=Math.abs(Math.sin(Y))*ie+.05,y.life=0,y.maxLife=.65+Math.random()*.75,y.size=(H?7.5:5.5)+Math.random()*5,y.color=H?F?Math.random()>.45?[0,.47,.6]:[.04,.48,.24]:Math.random()>.45?[0,.95,1]:[.6,1,.78]:w[Math.floor(Math.random()*w.length)]}}const Ne=Array.from({length:X},(D,H)=>({angle:H/X*Math.PI*2,speed:(H%2===0?1:-1)*(.45+H%4*.14),rx:.19+H%3*.032,ry:.095+H%3*.022,tilt:H%2===0?.28:-.24,size:4.5+H%4*1.4,phase:H*.7,color:x==="light"?H%3===0?[0,.47,.6]:[.05,.52,.26]:H%3===0?[0,.92,1]:[.28,1,.52]})),ce=new it,Me=new yt(L,3),ne=new yt(Z,3),B=new yt(U,1),ee=new yt(O,1);ce.setAttribute("position",Me),ce.setAttribute("aColor",ne),ce.setAttribute("aSize",B),ce.setAttribute("aAlpha",ee);const C=new Vt({vertexShader:Oy,fragmentShader:Hy,transparent:!0,depthWrite:!1,blending:x==="light"?wi:Gr}),K=new Ou(ce,C);K.position.set(0,0,-.012),t.add(K);let ue=0;function se(D,H){const w=e?0:D;let F=0;for(let T=0;T<b;T++){const y=$[T];e||(y.life+=w,y.x+=(y.vx+Math.sin(H*1.8+y.phase)*.025)*w,y.y+=y.vy*(1+m*.55)*w,(y.life>=y.maxLife||y.y>o*.52)&&W(y,!1));const Y=Math.max(0,Math.min(1,y.life/y.maxLife)),ie=Math.sin(Y*Math.PI);L[F*3]=y.x,L[F*3+1]=y.y,L[F*3+2]=0,Z[F*3]=y.color[0],Z[F*3+1]=y.color[1],Z[F*3+2]=y.color[2],U[F]=y.size*(.75+.35*ie),O[F]=ie*.75,F++}e||(ue+=w*(1+m*2),ue>=.22&&(ue=0,Ee(2,!1)));for(let T=0;T<I;T++){const y=J[T];y.active&&!e&&(y.life+=w,y.x+=y.vx*w,y.y+=y.vy*w,y.vy-=.16*w,y.life>=y.maxLife&&(y.active=!1));const Y=y.active?Math.max(0,Math.min(1,y.life/y.maxLife)):1,ie=y.active?(1-Y)*(1-Y)*.95:0;L[F*3]=y.x,L[F*3+1]=y.y,L[F*3+2]=.002,Z[F*3]=y.color[0],Z[F*3+1]=y.color[1],Z[F*3+2]=y.color[2],U[F]=y.size*(1-Y*.45),O[F]=ie,F++}for(let T=0;T<X;T++){const y=Ne[T];e||(y.angle+=y.speed*(1+m*.9)*w);const Y=Math.cos(y.angle)*y.rx,ie=Math.sin(y.angle)*y.ry,he=Math.cos(y.tilt),me=Math.sin(y.tilt),Ie=Y*he-ie*me,Se=Y*me+ie*he+.025,De=.45+.55*(.5+.5*Math.sin(H*3.5+y.phase));L[F*3]=Ie,L[F*3+1]=Se,L[F*3+2]=.001,Z[F*3]=y.color[0],Z[F*3+1]=y.color[1],Z[F*3+2]=y.color[2],U[F]=y.size*(.85+m*.35),O[F]=De*.72,F++}Me.needsUpdate=!0,ne.needsUpdate=!0,B.needsUpdate=!0,ee.needsUpdate=!0}P(0,0),se(0,0);function xe(D){x=D;const H=D==="light";C.blending=H?wi:Gr,C.needsUpdate=!0;const w=_();for(let F=0;F<$.length;F++)$[F].color=w[F%w.length];for(let F=0;F<Ne.length;F++)Ne[F].color=H?F%3===0?[0,.47,.6]:[.05,.52,.26]:F%3===0?[0,.92,1]:[.28,1,.52];P(g,0),se(0,g)}function Fe(){m=Math.min(1,m+.45),e||Ee(5,!0)}function G(D,H){g=H;const w=Math.min(.05,Math.max(0,D));m=Math.max(0,m-w*1.15),se(w,H),S+=w,!e&&S>=1/30&&(P(H,S),S=0)}return{group:t,tick:G,triggerKeystroke:Fe,setTheme:xe}}const Ft=[{id:"synthwave",name:"01 // NEON MAINFRAME",bpm:112,genre:"Synthwave"},{id:"lofi",name:"02 // MIDNIGHT CODE",bpm:84,genre:"Lofi Chill"},{id:"arcade",name:"03 // 8-BIT OVERDRIVE",bpm:136,genre:"Chiptune"},{id:"space",name:"04 // ORBITAL DRIFT",bpm:92,genre:"Ambient Synth"}],ph="ps-volume",mh="ps-muted",gh="ps-bass",vh="ps-treble",Ea="ps-audio-change";let St=70,_t=!1,En=3,An=1,on=!1,zt=0,Aa=0,yh=0,Nt=null,Zn=null,Qn=null,Ji=null,Kn=null,Pr=null,rr=null;try{const s=window.localStorage.getItem(ph);if(s!==null){const n=parseInt(s,10);Number.isNaN(n)||(St=Math.max(0,Math.min(100,n)))}window.localStorage.getItem(mh)==="true"&&(_t=!0);const e=window.localStorage.getItem(gh);if(e!==null){const n=parseInt(e,10);Number.isNaN(n)||(En=Math.max(-12,Math.min(12,n)))}const t=window.localStorage.getItem(vh);if(t!==null){const n=parseInt(t,10);Number.isNaN(n)||(An=Math.max(-12,Math.min(12,n)))}}catch{}function il(){if(typeof window>"u")return null;if(!Nt){const s=window.AudioContext||window.webkitAudioContext;if(!s)return null;Nt=new s,Zn=Nt.createBiquadFilter(),Zn.type="lowshelf",Zn.frequency.value=190,Zn.gain.value=En,Qn=Nt.createBiquadFilter(),Qn.type="highshelf",Qn.frequency.value=3e3,Qn.gain.value=An,Ji=Nt.createGain(),Ji.gain.value=_t?0:St/100*.42,Kn=Nt.createAnalyser(),Kn.fftSize=128,Kn.smoothingTimeConstant=.72,Pr=new Uint8Array(new ArrayBuffer(Kn.frequencyBinCount)),Zn.connect(Qn),Qn.connect(Ji),Ji.connect(Kn),Kn.connect(Nt.destination);const e=Nt.sampleRate;rr=Nt.createBuffer(1,Math.floor(e*.5),e);const t=rr.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1}return Nt.state==="suspended"&&Nt.resume().catch(()=>{}),{ctx:Nt,input:Zn}}function qy(){if(!Nt)return;const s=Nt.currentTime;if(Zn&&Zn.gain.setTargetAtTime(En,s,.025),Qn&&Qn.gain.setTargetAtTime(An,s,.025),Ji){const e=_t||St<=0?0:St/100*.42;Ji.gain.setTargetAtTime(e,s,.025)}}function xh(s=.85){Aa=Math.min(1,Math.max(Aa,s)),yh=performance.now()}function Hn(){qy();try{window.localStorage.setItem(ph,String(St)),window.localStorage.setItem(mh,String(_t)),window.localStorage.setItem(gh,String(En)),window.localStorage.setItem(vh,String(An))}catch{}window.dispatchEvent(new CustomEvent(Ea,{detail:{volume:St,muted:_t,bass:En,treble:An,musicPlaying:on,trackIndex:zt,track:Ft[zt]}}))}function sn(){const s=(performance.now()-yh)/1e3,e=Math.max(0,Aa-s*2.8);let t=0,n=0;if(!_t&&St>0&&Kn&&Pr&&(Nt==null?void 0:Nt.state)==="running"){Kn.getByteFrequencyData(Pr);let r=0;for(let a=0;a<6;a++)r+=Pr[a];t=Math.min(1,r/(6*255)*1.65);let o=0;for(let a=12;a<36;a++)o+=Pr[a];n=Math.min(1,o/(24*255)*2.2)}const i=_t||St===0?0:Math.max(e,t*.95,n*.75);return{volume:St,muted:_t,bass:En,treble:An,musicPlaying:on,trackIndex:zt,track:Ft[zt],activity:i,bassEnergy:_t||St===0?0:Math.max(t,e*.6),trebleEnergy:_t||St===0?0:Math.max(n,e*.5)}}function no(s,e=!0){const t=Math.max(0,Math.min(100,Math.round(s)));return St=t,t>0&&_t&&(_t=!1),Hn(),e&&!_t&&t>0&&!on&&Sh(t),St}function ti(s,e=!0){return no(St+s,e)}function Ca(s,e=!0){return _t=s,Hn(),e&&!_t&&St>0&&!on&&Sh(St),_t}function zr(s=!0){return Ca(!_t,s)}function io(s){return En=Math.max(-12,Math.min(12,Math.round(s))),Hn(),!on&&!_t&&St>0&&wt(110,.09,"sine",.55),En}function ro(s){return io(En+s)}function so(s){return An=Math.max(-12,Math.min(12,Math.round(s))),Hn(),!on&&!_t&&St>0&&wt(2600,.055,"triangle",.35),An}function oo(s){return so(An+s)}function _h(){En=0,An=0,Hn()}function wh(s){const e=t=>{const n=t.detail;n&&s(n)};return window.addEventListener(Ea,e),()=>window.removeEventListener(Ea,e)}let _i,Jr=0;function Xy(s){return 440*Math.pow(2,(s-69)/12)}function pn(s,e,t,n,i,r,o,a=2800,l=0){const c=s.createOscillator(),u=s.createBiquadFilter(),h=s.createGain();c.type=r,c.frequency.setValueAtTime(Xy(t),n),l!==0&&c.detune.setValueAtTime(l,n),u.type="lowpass",u.frequency.setValueAtTime(a,n),u.frequency.exponentialRampToValueAtTime(Math.max(220,a*.45),n+i),h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(o,n+.012),h.gain.exponentialRampToValueAtTime(1e-4,n+i),c.connect(u),u.connect(h),h.connect(e),c.start(n),c.stop(n+i+.02)}function Fs(s,e,t,n=.48){const i=s.createOscillator(),r=s.createGain();i.type="sine",i.frequency.setValueAtTime(145,t),i.frequency.exponentialRampToValueAtTime(42,t+.14),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(n,t+.006),r.gain.exponentialRampToValueAtTime(1e-4,t+.22),i.connect(r),r.connect(e),i.start(t),i.stop(t+.24)}function aa(s,e,t,n=.16){if(!rr)return;const i=s.createBufferSource();i.buffer=rr;const r=s.createBiquadFilter();r.type="bandpass",r.frequency.value=1800,r.Q.value=.9;const o=s.createGain();o.gain.setValueAtTime(n,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.13),i.connect(r),r.connect(o),o.connect(e),i.start(t),i.stop(t+.15)}function ks(s,e,t,n=.065){if(!rr)return;const i=s.createBufferSource();i.buffer=rr;const r=s.createBiquadFilter();r.type="highpass",r.frequency.value=6200;const o=s.createGain();o.gain.setValueAtTime(n,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.045),i.connect(r),r.connect(o),o.connect(e),i.start(t),i.stop(t+.055)}function Vc(){if(!on)return;const s=il();if(!s)return;const{ctx:e,input:t}=s,n=e.currentTime+.015,i=Ft[zt],r=60/i.bpm/4,o=Jr%64,a=Math.floor(o/16),l=o%16;if(i.id==="synthwave"){const c=[38,34,36,33],u=[[50,53,57],[46,50,53],[48,52,55],[45,48,52]],h=[62,65,69,74,69,65,62,69];if(l%2===0){const d=l%4===2?12:0;pn(e,t,c[a]+d,n,r*1.75,"sawtooth",.24,620)}if(l===0)for(const d of u[a])pn(e,t,d,n,r*14,"triangle",.075,1600,4);if(l%2===1){const d=h[(l+a*2)%h.length]+(a===1?-4:a===2?-2:0);pn(e,t,d,n,r*1.4,"square",.065,3600)}l%4===0&&Fs(e,t,n,.5),(l===4||l===12)&&aa(e,t,n,.16),l%2===0&&ks(e,t,n,l%4===2?.08:.045)}else if(i.id==="lofi"){const c=[41,38,43,36],u=[[53,57,60,64],[50,53,57,64],[55,58,62,65],[48,52,55,62]],h=[72,0,69,0,67,65,0,69,0,64,0,67,65,0,62,0];if(l===0||l===10)for(const f of u[a])pn(e,t,f,n,r*8,"triangle",.07,1300,-5);(l===0||l===6||l===10)&&pn(e,t,c[a],n,r*3.5,"sine",.34,420);const d=h[(l+a*4)%h.length];d>0&&l%2===0&&pn(e,t,d,n,r*2.4,"sine",.09,2600),(l===0||l===7||l===10)&&Fs(e,t,n,.42),(l===4||l===12)&&aa(e,t,n,.11),l%2===0&&ks(e,t,n,.045)}else if(i.id==="arcade"){const c=[48,44,46,43],u=[72,75,79,75,84,79,75,72,70,74,77,74,82,77,74,70];if(l%2===0){const d=l%4===2?12:0;pn(e,t,c[a]-12+d,n,r*1.4,"triangle",.3,1200)}const h=u[l]+(a===1?-4:a===2?-2:a===3?-5:0);(l%2===0||l===15)&&pn(e,t,h,n,r*1.3,"square",.095,4200),l%4===0&&Fs(e,t,n,.44),(l===4||l===12)&&aa(e,t,n,.14),ks(e,t,n,l%2===0?.06:.03)}else{const c=[33,29,36,31],u=[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,67]],h=[76,0,0,72,0,79,0,0,74,0,0,71,0,76,0,0];if(l===0){pn(e,t,c[a],n,r*14,"sine",.34,380);for(const f of u[a])pn(e,t,f,n,r*15,"sawtooth",.045,950,6)}const d=h[l];d>0&&pn(e,t,d,n,r*4.5,"sine",.085,3800),(l===0||l===8)&&Fs(e,t,n,.32),l%4===2&&ks(e,t,n,.035)}Jr++,xh(.32)}function rl(){if(_i!==void 0&&(window.clearInterval(_i),_i=void 0),!on)return;const s=Ft[zt],e=Math.round(60/s.bpm/4*1e3);Vc(),_i=window.setInterval(Vc,e)}function Zr(s){if(typeof s=="number")zt=(s%Ft.length+Ft.length)%Ft.length;else if(typeof s=="string"){const e=Ft.findIndex(t=>t.id===s.toLowerCase());e!==-1&&(zt=e)}return il(),_t&&(_t=!1),St===0&&(St=60),on=!0,Jr=0,Hn(),rl(),Ft[zt]}function ao(){on=!1,_i!==void 0&&(window.clearInterval(_i),_i=void 0),Hn()}function Vs(){return on?(ao(),!1):(Zr(),!0)}function bh(){return zt=(zt+1)%Ft.length,Jr=0,on?(Hn(),rl(),Ft[zt]):Zr(zt)}function Mh(){return zt=(zt-1+Ft.length)%Ft.length,Jr=0,on?(Hn(),rl(),Ft[zt]):Zr(zt)}function wt(s,e=.08,t="square",n=1,i){if(_t||St<=0)return;const r=il();if(!r)return;const{ctx:o,input:a}=r,l=o.currentTime,c=o.createOscillator(),u=o.createGain(),h=.45*n;c.type=t,c.frequency.setValueAtTime(s,l),i!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,i),l+e),u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(h,l+.008),u.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(u),u.connect(a),c.start(l),c.stop(l+e+.02),xh(Math.min(1,.45+n*.45))}function Sh(s){const e=280+s/100*520;wt(e,.065,"triangle",.75)}function Wc(){wt(620+Math.random()*110,.022,"square",.14)}function qc(){wt(520,.06,"square",.65,780),window.setTimeout(()=>wt(880,.08,"square",.55),55)}function zs(){wt(587,.07,"square",.65),window.setTimeout(()=>wt(880,.07,"square",.65),65),window.setTimeout(()=>wt(1174,.11,"triangle",.7),130)}function Us(){wt(340,.055,"square",.65,420)}function Tr(){wt(230,.04,"triangle",.45)}function jy(s=0){const e=420+(5-Math.min(5,s))*75;wt(e,.075,"square",.7,e*1.18)}function $y(){wt(920,.08,"sawtooth",.45,240)}function Os(){wt(170,.14,"sawtooth",.75,48)}function Yy(){wt(392,.07,"square",.6),window.setTimeout(()=>wt(523,.07,"square",.6),75),window.setTimeout(()=>wt(659,.12,"square",.7),150)}function Er(){wt(392,.12,"sawtooth",.7,330),window.setTimeout(()=>wt(311,.12,"sawtooth",.7,261),130),window.setTimeout(()=>wt(233,.24,"sawtooth",.75,130),260)}function Jy(s){s?wt(160,.18,"sine",.55,520):wt(460,.18,"sine",.55,95)}const gi=768,Ar=576,st=24,tt=54,gt=720,Tt=472;function Ir(s){try{const e=window.localStorage.getItem(`ps-hi-${s}`),t=e?parseInt(e,10):0;return Number.isNaN(t)?0:t}catch{return 0}}function mn(s,e){const t=Math.max(e,Ir(s));try{window.localStorage.setItem(`ps-hi-${s}`,String(t))}catch{}return t}function Zy(s,e){const t=document.createElement("canvas");t.width=gi,t.height=Ar;const n=t.getContext("2d"),i=new Va(t);i.minFilter=Et,i.magFilter=Et;const r=new Te(new Zt(1.596,1.2),new Mt({map:i}));r.position.set(.698,-.5,-.05),r.visible=!1,s.add(r);let o=ln(),a=null,l=!1,c=!1,u="",h=0,d=0,f=3,p=1,v=[];const x=new Set;function g(V,Q,de,fe=10,ae=150){for(let le=0;le<fe;le++){const Ce=Math.random()*Math.PI*2,Oe=ae*(.35+Math.random()*.85);v.push({x:V,y:Q,vx:Math.cos(Ce)*Oe,vy:Math.sin(Ce)*Oe,life:0,maxLife:.25+Math.random()*.35,size:2.5+Math.random()*3.5,color:de})}}function m(V){for(let Q=v.length-1;Q>=0;Q--){const de=v[Q];de.life+=V,de.x+=de.vx*V,de.y+=de.vy*V,de.vx*=.96,de.vy*=.96,de.life>=de.maxLife&&v.splice(Q,1)}}function S(){for(const V of v){const Q=Math.max(0,1-V.life/V.maxLife);n.globalAlpha=Q,n.fillStyle=V.color,n.fillRect(V.x-V.size*.5,V.y-V.size*.5,V.size,V.size)}n.globalAlpha=1}function _(){const V=o==="light";return{isLight:V,bg:V?"#f6faf7":"#020805",arenaBg:V?"#edf5f0":"#04100a",grid:V?"rgba(11, 122, 62, 0.09)":"rgba(51, 255, 102, 0.08)",primary:V?"#0b7a3e":"#33ff66",bright:V?"#075329":"#96f2b4",cyan:V?"#007799":"#00e5ff",amber:V?"#d97706":"#ffb000",danger:V?"#dc2626":"#ff4d4f",muted:V?"#4b6557":"#5da87a",overlay:V?"rgba(246, 250, 247, 0.86)":"rgba(2, 10, 6, 0.82)"}}const M=24,P=Math.floor(gt/M),b=Math.floor(Tt/M),I=st+Math.floor((gt-P*M)/2),X=tt+Math.floor((Tt-b*M)/2);let z=[],L={x:1,y:0},Z=[],U={x:20,y:9},O=null,$=0;function W(){for(let V=0;V<200;V++){const Q=Math.floor(Math.random()*P),de=Math.floor(Math.random()*b);if(!(z.some(ae=>ae.x===Q&&ae.y===de)||U.x===Q&&U.y===de||O&&O.x===Q&&O.y===de))return{x:Q,y:de}}return{x:0,y:0}}function J(){h=0,p=1,f=1,l=!1,c=!1,u="",d=Ir("snake"),v=[];const V=Math.floor(b/2);z=[{x:10,y:V},{x:9,y:V},{x:8,y:V},{x:7,y:V}],L={x:1,y:0},Z=[],O=null,U=W(),$=0}function oe(V,Q){const de=Z.length>0?Z[Z.length-1]:L;de.x===-V&&de.y===-Q||de.x===V&&de.y===Q||Z.length<2&&Z.push({x:V,y:Q})}function Ee(V){O&&(O.ttl-=V,O.ttl<=0&&(O=null));const Q=Math.max(.062,.132-Math.floor(h/40)*.008);if($+=V,$<Q)return;$-=Q,Z.length>0&&(L=Z.shift());const de=z[0],fe={x:de.x+L.x,y:de.y+L.y};if(fe.x<0||fe.x>=P||fe.y<0||fe.y>=b||z.some(le=>le.x===fe.x&&le.y===fe.y)){c=!0,u="COLLISION DETECTED",d=mn("snake",h),g(I+de.x*M+M/2,X+de.y*M+M/2,_().danger,22,220),Er();return}z.unshift(fe);let ae=!1;if(fe.x===U.x&&fe.y===U.y){if(ae=!0,h+=10,p=1+Math.floor(h/60),d=mn("snake",h),g(I+fe.x*M+M/2,X+fe.y*M+M/2,_().primary,14,170),qc(),U=W(),!O&&h%40===0){const le=W();O={x:le.x,y:le.y,ttl:8}}}else O&&fe.x===O.x&&fe.y===O.y&&(ae=!0,h+=30,p=1+Math.floor(h/60),d=mn("snake",h),g(I+fe.x*M+M/2,X+fe.y*M+M/2,_().cyan,20,210),zs(),O=null);ae||z.pop()}function Ne(V){const Q=_();n.strokeStyle=Q.grid,n.lineWidth=1;for(let le=0;le<=P;le++){const Ce=I+le*M;n.beginPath(),n.moveTo(Ce,X),n.lineTo(Ce,X+b*M),n.stroke()}for(let le=0;le<=b;le++){const Ce=X+le*M;n.beginPath(),n.moveTo(I,Ce),n.lineTo(I+P*M,Ce),n.stroke()}const de=.78+.22*Math.sin(V*7),fe=I+U.x*M+M/2,ae=X+U.y*M+M/2;if(n.fillStyle=Q.amber,n.beginPath(),n.arc(fe,ae,M*.36*de,0,Math.PI*2),n.fill(),O){const le=I+O.x*M+M/2,Ce=X+O.y*M+M/2;n.strokeStyle=Q.cyan,n.fillStyle=Q.cyan,n.lineWidth=2;const Oe=M*.36*(.85+.15*Math.sin(V*12));n.beginPath(),n.moveTo(le,Ce-Oe),n.lineTo(le+Oe,Ce),n.lineTo(le,Ce+Oe),n.lineTo(le-Oe,Ce),n.closePath(),n.fill()}for(let le=z.length-1;le>=0;le--){const Ce=z[le],Oe=I+Ce.x*M+2,He=X+Ce.y*M+2,ot=M-4,Ln=1-le/Math.max(12,z.length)*.45;if(n.globalAlpha=Ln,n.fillStyle=le===0?Q.bright:Q.primary,n.fillRect(Oe,He,ot,ot),n.globalAlpha=1,le===0){n.fillStyle=Q.bg;const A=Oe+(L.x>=0?ot-6:3),E=He+(L.y>=0?4:ot-7),k=Oe+(L.x!==0?L.x>0?ot-6:3:ot-6),q=He+(L.y!==0?L.y>0?ot-7:4:ot-7);n.fillRect(A,E,3,3),n.fillRect(k,q,3,3)}}}let ce=[],Me=st+gt/2;const ne=116,B=14,ee=tt+Tt-30;let C={x:0,y:0,vx:0,vy:0,r:8,stuck:!0};function K(V){ce=[];const Q=5,de=10,fe=6,ae=18,le=Math.floor((gt-ae*2-fe*(de-1))/de),Ce=22;for(let Oe=0;Oe<Q;Oe++)for(let He=0;He<de;He++){const ot=Oe===0||Oe===1&&V>=2?2:1;ce.push({x:st+ae+He*(le+fe),y:tt+34+Oe*(Ce+fe),w:le,h:Ce,hp:ot,maxHp:ot,row:Oe})}}function ue(){C.stuck=!0,C.x=Me,C.y=ee-C.r-2;const V=340+(p-1)*45,Q=-Math.PI/2+(Math.random()-.5)*.65;C.vx=Math.cos(Q)*V,C.vy=Math.sin(Q)*V}function se(){h=0,p=1,f=3,l=!1,c=!1,u="",d=Ir("bricks"),v=[],Me=st+gt/2,K(p),ue()}function xe(V){if((x.has("ArrowLeft")||x.has("KeyA"))&&(Me-=540*V),(x.has("ArrowRight")||x.has("KeyD"))&&(Me+=540*V),Me=Math.max(st+ne/2+4,Math.min(st+gt-ne/2-4,Me)),C.stuck){C.x=Me,C.y=ee-C.r-2,(x.has("Space")||x.has("ArrowUp")||x.has("KeyW"))&&(C.stuck=!1,Us());return}if(C.x+=C.vx*V,C.y+=C.vy*V,C.x-C.r<st?(C.x=st+C.r,C.vx=Math.abs(C.vx),Tr()):C.x+C.r>st+gt&&(C.x=st+gt-C.r,C.vx=-Math.abs(C.vx),Tr()),C.y-C.r<tt&&(C.y=tt+C.r,C.vy=Math.abs(C.vy),Tr()),C.vy>0&&C.y+C.r>=ee&&C.y-C.r<=ee+B&&C.x>=Me-ne/2-C.r&&C.x<=Me+ne/2+C.r){const de=Math.max(-1,Math.min(1,(C.x-Me)/(ne/2))),fe=Math.min(620,Math.hypot(C.vx,C.vy)*1.015),ae=de*(Math.PI*.36);C.vx=Math.sin(ae)*fe,C.vy=-Math.cos(ae)*fe,C.y=ee-C.r-1,g(C.x,ee,_().primary,8,120),Us()}for(let de=ce.length-1;de>=0;de--){const fe=ce[de];if(C.x+C.r>fe.x&&C.x-C.r<fe.x+fe.w&&C.y+C.r>fe.y&&C.y-C.r<fe.y+fe.h){const ae=C.x+C.r-fe.x,le=fe.x+fe.w-(C.x-C.r),Ce=C.y+C.r-fe.y,Oe=fe.y+fe.h-(C.y-C.r),He=Math.min(ae,le,Ce,Oe);He===ae||He===le?C.vx=-C.vx:C.vy=-C.vy,fe.hp-=1;const ot=_(),Ln=fe.row===0?ot.amber:fe.row===1?ot.cyan:ot.primary;g(fe.x+fe.w/2,fe.y+fe.h/2,Ln,fe.hp<=0?12:6,170),jy(fe.row),fe.hp<=0&&(ce.splice(de,1),h+=(5-fe.row)*10,d=mn("bricks",h));break}}if(ce.length===0){p+=1,h+=100,d=mn("bricks",h),K(p),ue(),zs();return}C.y-C.r>tt+Tt&&(f-=1,f<=0?(c=!0,u="ALL LIVES LOST",d=mn("bricks",h),Er()):(Os(),ue()))}function Fe(){const V=_();for(const Q of ce){const de=Q.row===0?V.amber:Q.row===1?V.cyan:Q.row===2?V.primary:V.bright;n.fillStyle=de,n.globalAlpha=Q.hp<Q.maxHp?.55:.92,n.fillRect(Q.x,Q.y,Q.w,Q.h),n.globalAlpha=1,Q.hp>=2&&(n.strokeStyle=V.bg,n.lineWidth=2,n.strokeRect(Q.x+3,Q.y+3,Q.w-6,Q.h-6))}n.fillStyle=V.primary,n.fillRect(Me-ne/2,ee,ne,B),n.fillStyle=V.cyan,n.fillRect(Me-18,ee+3,36,B-6),n.fillStyle=V.bright,n.beginPath(),n.arc(C.x,C.y,C.r,0,Math.PI*2),n.fill(),C.stuck&&!c&&(n.fillStyle=V.cyan,n.font='600 14px "Share Tech Mono", monospace',n.textAlign="center",n.fillText("PRESS SPACE TO LAUNCH BALL",st+gt/2,ee-34),n.textAlign="left")}const G=14,D=84;let H=tt+Tt/2,w=tt+Tt/2,F=0,T=0,y={x:0,y:0,vx:0,vy:0,r:8},Y=0;function ie(V){y.x=st+gt/2,y.y=tt+Tt/2;const Q=(Math.random()-.5)*.7,de=360;y.vx=(V?1:-1)*Math.cos(Q)*de,y.vy=Math.sin(Q)*de,Y=.55}function he(){h=0,p=1,f=7,F=0,T=0,l=!1,c=!1,u="",d=Ir("pong"),v=[],H=tt+Tt/2,w=tt+Tt/2,ie(!0)}function me(V){(x.has("ArrowUp")||x.has("KeyW"))&&(H-=440*V),(x.has("ArrowDown")||x.has("KeyS"))&&(H+=440*V),H=Math.max(tt+D/2+6,Math.min(tt+Tt-D/2-6,H));const de=y.vx>0?y.y:tt+Tt/2,fe=290+F*22,ae=de-w;if(Math.abs(ae)>6&&(w+=Math.sign(ae)*Math.min(Math.abs(ae),fe*V)),w=Math.max(tt+D/2+6,Math.min(tt+Tt-D/2-6,w)),Y>0){Y-=V;return}y.x+=y.vx*V,y.y+=y.vy*V,y.y-y.r<tt?(y.y=tt+y.r,y.vy=Math.abs(y.vy),Tr()):y.y+y.r>tt+Tt&&(y.y=tt+Tt-y.r,y.vy=-Math.abs(y.vy),Tr());const le=st+26,Ce=st+gt-26-G;if(y.vx<0&&y.x-y.r<=le+G&&y.x+y.r>=le&&Math.abs(y.y-H)<=D/2+y.r){const Oe=(y.y-H)/(D/2),He=Math.min(640,Math.hypot(y.vx,y.vy)*1.05),ot=Oe*(Math.PI*.34);y.vx=Math.cos(ot)*He,y.vy=Math.sin(ot)*He,y.x=le+G+y.r,g(y.x,y.y,_().primary,10,150),Us()}if(y.vx>0&&y.x+y.r>=Ce&&y.x-y.r<=Ce+G&&Math.abs(y.y-w)<=D/2+y.r){const Oe=(y.y-w)/(D/2),He=Math.min(640,Math.hypot(y.vx,y.vy)*1.05),ot=Oe*(Math.PI*.34);y.vx=-Math.cos(ot)*He,y.vy=Math.sin(ot)*He,y.x=Ce-y.r,g(y.x,y.y,_().cyan,10,150),Us()}y.x<st?(T+=1,Os(),T>=7?(c=!0,u="MAINFRAME AI WINS",Er()):ie(!1)):y.x>st+gt&&(F+=1,h=F*100,d=mn("pong",h),qc(),F>=7?(c=!0,u="YOU BEAT THE MAINFRAME!",zs()):ie(!0))}function Ie(){const V=_(),Q=st+gt/2;n.strokeStyle=V.grid,n.lineWidth=3,n.setLineDash([12,12]),n.beginPath(),n.moveTo(Q,tt+8),n.lineTo(Q,tt+Tt-8),n.stroke(),n.setLineDash([]),n.font='700 44px "Orbitron", "Share Tech Mono", monospace',n.textAlign="center",n.fillStyle=V.primary,n.fillText(String(F),Q-80,tt+62),n.fillStyle=V.cyan,n.fillText(String(T),Q+80,tt+62),n.font='600 12px "Share Tech Mono", monospace',n.fillStyle=V.muted,n.fillText("YOU",Q-80,tt+82),n.fillText("CPU",Q+80,tt+82),n.textAlign="left",n.fillStyle=V.primary,n.fillRect(st+26,H-D/2,G,D),n.fillStyle=V.cyan,n.fillRect(st+gt-26-G,w-D/2,G,D),n.fillStyle=V.bright,n.beginPath(),n.arc(y.x,y.y,y.r,0,Math.PI*2),n.fill()}let Se=st+gt/2;const De=tt+Tt-32;let Ae=0,N=[],ve=1,re=.8,be=[],we=[];function Ge(V){N=[];const Q=4,de=9,fe=58,ae=40,le=st+(gt-(de-1)*fe)/2,Ce=tt+48;for(let Oe=0;Oe<Q;Oe++)for(let He=0;He<de;He++)N.push({x:le+He*fe,y:Ce+Oe*ae+Math.min(28,(V-1)*8),row:Oe,alive:!0});ve=1,be=[]}function j(){we=[];const V=4,Q=68,de=(gt-V*Q)/(V+1);for(let fe=0;fe<V;fe++)we.push({x:st+de+fe*(Q+de),y:De-56,w:Q,h:18,hp:6})}function ye(){h=0,p=1,f=3,l=!1,c=!1,u="",d=Ir("invaders"),v=[],Se=st+gt/2,Ae=0,re=.9,j(),Ge(p)}function Ve(V){(x.has("ArrowLeft")||x.has("KeyA"))&&(Se-=380*V),(x.has("ArrowRight")||x.has("KeyD"))&&(Se+=380*V),Se=Math.max(st+26,Math.min(st+gt-26,Se)),Ae=Math.max(0,Ae-V),(x.has("Space")||x.has("ArrowUp")||x.has("KeyW"))&&Ae<=0&&(be.push({x:Se,y:De-14,vy:-520,fromPlayer:!0}),Ae=.28,$y());const de=N.filter(le=>le.alive);if(de.length===0){p+=1,h+=150,d=mn("invaders",h),Ge(p),zs();return}const fe=(42+(p-1)*14)*(1+(36-de.length)*.045);let ae=!1;for(const le of de)le.x+=ve*fe*V,(le.x<st+28||le.x>st+gt-28)&&(ae=!0);if(ae){ve=-ve;for(const le of de)if(le.y+=18,le.y>=De-22){c=!0,u="MAINFRAME BREACHED",d=mn("invaders",h),Er();return}}if(re-=V,re<=0&&de.length>0){const le=de[Math.floor(Math.random()*de.length)];be.push({x:le.x,y:le.y+14,vy:230+p*22,fromPlayer:!1}),re=Math.max(.32,.95-p*.08)}for(let le=be.length-1;le>=0;le--){const Ce=be[le];if(Ce.y+=Ce.vy*V,Ce.y<tt||Ce.y>tt+Tt){be.splice(le,1);continue}let Oe=!1;for(const He of we)if(He.hp>0&&Ce.x>=He.x&&Ce.x<=He.x+He.w&&Ce.y>=He.y&&Ce.y<=He.y+He.h){He.hp-=1,g(Ce.x,Ce.y,_().primary,6,100),be.splice(le,1),Oe=!0;break}if(!Oe)if(Ce.fromPlayer){for(const He of de)if(Math.abs(Ce.x-He.x)<18&&Math.abs(Ce.y-He.y)<14){He.alive=!1,be.splice(le,1),h+=(4-He.row)*15,d=mn("invaders",h),g(He.x,He.y,He.row===0?_().amber:_().cyan,14,180),Os();break}}else Math.abs(Ce.x-Se)<20&&Math.abs(Ce.y-De)<14&&(be.splice(le,1),f-=1,g(Se,De,_().danger,18,210),f<=0?(c=!0,u="DEFENSE CANNON DESTROYED",d=mn("invaders",h),Er()):Os())}}function ke(V){const Q=_(),de=Math.floor(V*3.5)%2;for(const fe of we)fe.hp<=0||(n.globalAlpha=.35+fe.hp/6*.65,n.fillStyle=Q.primary,n.fillRect(fe.x,fe.y,fe.w,fe.h),n.globalAlpha=1);for(const fe of N){if(!fe.alive)continue;n.fillStyle=fe.row===0?Q.amber:fe.row===1?Q.cyan:Q.primary;const ae=Math.round(fe.x),le=Math.round(fe.y);n.fillRect(ae-12,le-6,24,10),n.fillRect(ae-8,le-10,16,4),n.fillStyle=Q.bg,n.fillRect(ae-6,le-4,4,4),n.fillRect(ae+2,le-4,4,4),n.fillStyle=fe.row===0?Q.amber:fe.row===1?Q.cyan:Q.primary,de===0?(n.fillRect(ae-14,le+4,5,5),n.fillRect(ae+9,le+4,5,5)):(n.fillRect(ae-9,le+4,5,5),n.fillRect(ae+4,le+4,5,5))}n.fillStyle=Q.bright,n.fillRect(Se-18,De,36,10),n.fillRect(Se-10,De-6,20,6),n.fillStyle=Q.cyan,n.fillRect(Se-3,De-12,6,8);for(const fe of be)n.fillStyle=fe.fromPlayer?Q.cyan:Q.danger,n.fillRect(fe.x-2,fe.y-7,4,14)}function je(V){if(!a)return;const Q=_(),de=sn();n.fillStyle=Q.bg,n.fillRect(0,0,gi,Ar),n.fillStyle=Q.arenaBg,n.fillRect(st,tt,gt,Tt),n.strokeStyle=Q.primary,n.lineWidth=2,n.strokeRect(st,tt,gt,Tt),n.font='700 16px "Share Tech Mono", monospace',n.fillStyle=Q.primary,n.fillText(`PS-ARCADE // ${a.toUpperCase()}`,st,34),n.textAlign="center",n.fillStyle=Q.bright,n.fillText(`SCORE ${String(h).padStart(4,"0")}   HI ${String(d).padStart(4,"0")}`,gi/2,34),n.textAlign="right";const fe=a==="pong"?"FIRST TO 7":a==="snake"?`SPD ${p}`:`LVL ${p}  ♥${f}`,ae=de.muted||de.volume===0?"SPK:MUTE":`SPK:${de.volume}%`;n.fillStyle=Q.cyan,n.fillText(`${fe}  [${ae}]`,st+gt,34),n.textAlign="left",a==="snake"?Ne(V):a==="bricks"?Fe():a==="pong"?Ie():a==="invaders"&&ke(V),S(),n.font='600 13px "Share Tech Mono", monospace',n.fillStyle=Q.muted,n.textAlign="center";const le=a==="snake"?"ARROWS / WASD: MOVE  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT":a==="bricks"?"←/→ or A/D: PADDLE  ·  SPACE: LAUNCH  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT":a==="pong"?"↑/↓ or W/S: PADDLE  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT":"←/→ or A/D: MOVE  ·  SPACE: FIRE  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT";n.fillText(le,gi/2,556),n.textAlign="left",(l||c)&&(n.fillStyle=Q.overlay,n.fillRect(st+2,tt+2,gt-4,Tt-4),n.textAlign="center",n.font='800 32px "Orbitron", "Share Tech Mono", monospace',n.fillStyle=c?Q.amber:Q.cyan,n.fillText(c?u||"GAME OVER":"PAUSED",gi/2,Ar/2-22),n.font='600 18px "Share Tech Mono", monospace',n.fillStyle=Q.primary,n.fillText(`FINAL SCORE: ${h}   ·   BEST: ${d}`,gi/2,Ar/2+16),n.font='600 15px "Share Tech Mono", monospace',n.fillStyle=Q.bright,n.fillText(c?"PRESS [SPACE] OR [R] TO PLAY AGAIN   ·   [ESC] TO RETURN":"PRESS [P] OR [SPACE] TO RESUME   ·   [ESC] TO EXIT",gi/2,Ar/2+56),n.textAlign="left"),i.needsUpdate=!0}function qe(V){a=V,x.clear(),V==="snake"?J():V==="bricks"?se():V==="pong"?he():V==="invaders"&&ye(),e.visible=!1,r.visible=!0,document.documentElement.dataset.gameActive="true";const Q=document.getElementById("textarea");(Q instanceof HTMLInputElement||Q instanceof HTMLTextAreaElement)&&Q.blur(),Yy(),je(0)}function et(){a&&(a=null,l=!1,c=!1,x.clear(),r.visible=!1,e.visible=!0,document.documentElement.dataset.gameActive="false")}window.addEventListener("keydown",V=>{if(a){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(V.code)&&V.preventDefault(),V.key==="Escape"||V.key==="q"||V.key==="Q"){V.preventDefault(),et();return}if(V.key==="r"||V.key==="R"){V.preventDefault(),qe(a);return}if(V.key==="p"||V.key==="P"){c||(l=!l);return}if(c&&V.code==="Space"){qe(a);return}if(l&&V.code==="Space"){l=!1;return}x.add(V.code),a==="snake"&&!l&&!c&&(V.code==="ArrowUp"||V.code==="KeyW"?oe(0,-1):V.code==="ArrowDown"||V.code==="KeyS"?oe(0,1):V.code==="ArrowLeft"||V.code==="KeyA"?oe(-1,0):(V.code==="ArrowRight"||V.code==="KeyD")&&oe(1,0))}}),window.addEventListener("keyup",V=>{x.delete(V.code)}),window.addEventListener("crt-game-input",V=>{if(!a)return;const Q=V.detail;if(!Q)return;const{code:de,pressed:fe}=Q;if(!fe){x.delete(de);return}if(de==="Escape"){et();return}if(de==="KeyR"){qe(a);return}if(de==="KeyP"){c||(l=!l);return}if(de==="Space"&&c){qe(a);return}if(de==="Space"&&l){l=!1;return}x.add(de),a==="snake"&&!l&&!c&&(de==="ArrowUp"?oe(0,-1):de==="ArrowDown"?oe(0,1):de==="ArrowLeft"?oe(-1,0):de==="ArrowRight"&&oe(1,0))}),window.addEventListener("crt-game-command",V=>{const Q=V.detail;Q&&(Q.action==="start"?qe(Q.game):Q.action==="stop"&&et())});function dt(V){o=V,a&&je(0)}function lt(V,Q){if(!a)return;const de=Math.min(.04,Math.max(0,V));!l&&!c&&(a==="snake"?Ee(de):a==="bricks"?xe(de):a==="pong"?me(de):a==="invaders"&&Ve(de)),m(de),je(Q)}return{start:qe,stop:et,isActive:()=>a!==null,setTheme:dt,tick:lt}}const Th=`

##  Hi there, I'm

#  *Pushpender*

##  • Full Stack Engineer
##  • Fintech & APIs





### Welcome to PS-Linux 1.0 LTS
### →→ Scroll or type "help" to get started
`,Qy=`



# About Me

I'm Pushpender Singh Shekhavat, a Senior Backend-Focused Full Stack Engineer based in Bangalore, India with 7+ years of experience building high-scale fintech systems.

I specialize in designing scalable APIs, optimizing databases, and improving system performance—regularly handling 100k+ daily API traffic, 4Cr+ user bases, and reducing infrastructure costs by 30–40%.

Currently serving as Associate Technical Manager at Buddy Loan, leading architecture revamps, cloud migrations (AWS → GCP), and mentoring engineers.

Type "ls" to explore folders:
• cd ~/experience → work history
• cd ~/skills → technical stack
• cd ~/education → degrees
• cd ~/contact → get in touch
`,Ky=`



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
`,ex=`



# Education

## *MCA (2015 – 2018)*
### Acharya Institute of Technology
Master of Computer Applications – Bangalore, India

## *BCA (2011 – 2014)*
### Rajasthan University
Bachelor of Computer Applications – Jaipur, India
`,tx=`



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
`,nx=`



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
`,ix=`



## *Software Engineer*
### BYJU'S – Bangalore, India
### Dec 2021 – Nov 2022

### • Laravel, React.js, PHP, JavaScript,
### • Scalable APIs, Location Services

• Developed scalable backend APIs for high-traffic systems.

• Migrated legacy systems to Laravel + React improving scalability.

• Built production modules including location-based services.

• Built and deployed an info and registration module with centre locator for Byju's (Byju's BTC).
`,rx=`



## *Software Developer*
### Siliconindia – Bangalore, India
### June 2019 – Nov 2021

### • PHP, CodeIgniter, WordPress, MySQL,
### • JavaScript, CMS, Monitoring Tools

• Delivered 10+ end-to-end projects and 36+ deployments.

• Improved performance by ~90% via frontend and backend optimization.

• Built CMS systems and monitoring tools.
`,sx=`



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
`,Ur={name:"/",children:[{name:"bin",children:[]},{name:"dev",children:[]},{name:"lib64",children:[]},{name:"media",children:[]}]};function Eh(s){for(const e in s){const t=e.split("/").slice(2);let n=Ur;t.forEach((i,r,o)=>{if(r===o.length-1)n.children.push({name:i,data:s[e]});else{let l=n.children.find(c=>c.name===i);l||(l={name:i,children:[]},n.children.push(l)),n=l}})}}Eh(Object.assign({"../file-system/home/user/about/about.md":Qy,"../file-system/home/user/contact/contact.md":Ky,"../file-system/home/user/education/education.md":ex,"../file-system/home/user/experience/01-buddy-loan.md":tx,"../file-system/home/user/experience/02-banksathi.md":nx,"../file-system/home/user/experience/03-byjus.md":ix,"../file-system/home/user/experience/04-siliconindia.md":rx,"../file-system/home/user/skills/skills.md":sx,"../file-system/home/user/title/title.md":Th}));Eh(Object.assign({}));console.log(Ur);function pr(){function s(o){const a=o.split("/");return a.length>0&&a.at(-1)===""&&a.pop(),a}function e(o,a){for(const l of a)switch(l){case"":o=[Ur];break;case"..":o.length>1&&o.pop();break;case"~":o=n();break;case".":break;default:const c=o.at(-1);if(!c||!("children"in c))return;const u=c.children.find(h=>h.name===l);if(!u)return;o.push(u);break}return o}function t(o){return o[o.length-1].children}function n(){const o=Ur.children.find(l=>l.name==="home"),a=o.children.find(l=>l.name==="user");return[Ur,o,a]}function i(o,a){return e([...o],s(a))}function r(o,a,l){const c=s(a),u=c.pop();if(u===void 0)return"bad_args";const h=e([...o],c),d=h==null?void 0:h.at(-1);return!d||!("children"in d)?"bad_path":d.children.find(f=>f.name===u)?"file_exists":(d.children.push(l==="folder"?{name:u,children:[]}:{name:u,data:""}),"ok")}return{getChildren:t,goHome:n,goto:i,make:r}}function ox(s,e){const t=pr(),n={name:"cd",short:"change directory",long:""};return{docs:n,app:(r,o)=>{var l;if(o.find(c=>c==="-h"||c==="-help")){s(`
${n.name} – ${n.short}`);return}if(r.length===0||r[0]===""){e.p=t.goHome();return}const a=t.goto(e.p,r[0]);if(console.log(a),!a){s(`
No such file or directory`);return}if(!("children"in a.at(-1))){s(`
${(l=a.at(-1))==null?void 0:l.name}:not a directory`);return}e.p=a}}}function ax(s,e){const t={name:"echo",short:"display a line of text",long:""};return{docs:t,app:(i,r)=>{if(r.find(a=>a==="-h"||a==="-help")){s(`
${t.name} – ${t.short}`);return}const o=i.join(" ");s(`
${o}`)}}}function lx(s,e){const t={name:"hello",short:"friendly greeting program",long:""};return{docs:t,app:(i,r)=>{if(r.find(o=>o==="-h"||o==="-help")){s(`
${t.name} – ${t.short}`);return}s(`
Hello, world!`)}}}function cx(s,e){const t=pr(),n={name:"ls",short:"list directory contents",long:""};return{docs:n,app:(r,o)=>{if(o.find(c=>c==="-h"||c==="-help")){s(`
${n.name} – ${n.short}`);return}let a=`
`;const l=t.getChildren(e.p);for(const c of l)a+=`${c.name}
`;s(a)}}}function ux(s,e){const t=pr(),n={name:"mkdir",short:"make directory",long:""};return{docs:n,app:(r,o)=>{if(o.find(l=>l==="-h"||l==="-help")){s(`
${n.name} – ${n.short}`);return}if(r.length===0){s(`
Missing directory name`);return}const a=t.make(e.p,r[0],"folder");a==="bad_args"?s(`
Missing directory name`):a==="bad_path"?s(`
No such file or directory`):a==="file_exists"&&s(`
File or directory already exists`)}}}function hx(s,e){const t={name:"pwd",short:"print name of current directory",long:""};return{docs:t,app:(i,r)=>{if(r.find(a=>a==="-h"||a==="-help")){s(`
${t.name} – ${t.short}`);return}let o="";for(let a=0;a<e.p.length;a++)o+=e.p[a].name,a!==0&&a<e.p.length-1&&(o+="/");s(`
${o}`)}}}function dx(s,e){const t=pr(),n={name:"show",short:"render markdown (.md) files",long:""};return{docs:n,app:(r,o)=>{var l;if(o.find(c=>c==="-h"||c==="-help")){s(`
${n.name} – ${n.short}`);return}if(o.find(c=>c==="-a"||c==="-all")){let c="";const u=t.goHome().at(-1);if(!u||!("children"in u))return;const h=["about","experience","skills","education","contact"],d=[...u.children].sort((p,v)=>{const x=h.indexOf(p.name),g=h.indexOf(v.name);return(x===-1?99:x)-(g===-1?99:g)}),f=p=>{p&&p.forEach(v=>{if(v.name!=="title"){if(v.name==="experience"&&(c+=`



# Experience`),v.name.match(".md")){c+=v.data;return}f(v.children)}})};f(d),s(c,!0);return}if(r.length===0){s(`
Missing filename`);return}const a=(l=t.goto(e.p,r[0]))==null?void 0:l.at(-1);if(!a){s(`
No such file or directory`);return}if(!("data"in a)){s(`
${a.name}:not a file`);return}s(a.data,!0)}}}function fx(s,e){const t=pr(),n={name:"touch",short:"create file",long:""};return{docs:n,app:(r,o)=>{if(o.find(l=>l==="-h"||l==="-help")){s(`
${n.name} – ${n.short}`);return}if(r.length===0){s(`
Missing file name`);return}const a=t.make(e.p,r[0],"file");a==="bad_args"?s(`
Missing file name`):a==="bad_path"&&s(`
No such file or directory`)}}}const Ah=[{key:"lofi",label:"LOFI",videoId:"jfKfPfyJRdk",title:"Lofi Beats to Code / Study"},{key:"synth",label:"SYNTH",videoId:"4xDzrJKXOOY",title:"Synthwave Radio — Chill Beats"},{key:"chill",label:"CHILL",videoId:"5yx6BWlEVcY",title:"Chillhop Radio — Jazzy Beats"},{key:"nasa",label:"NASA",videoId:"xRPjKQtRXR8",title:"Earth Live from Space (ISS)"}];function Xc(s){if(!s)return;if(/^\d+$/.test(s))return parseInt(s,10);const e=s.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/i);if(!e)return;const t=parseInt(e[1]||"0",10),n=parseInt(e[2]||"0",10),i=parseInt(e[3]||"0",10),r=t*3600+n*60+i;return r>0?r:void 0}function La(s){const e=s.trim().replace(/^["']|["']$/g,"");if(!e)return null;const t=Ah.find(n=>n.key===e.toLowerCase());if(t)return{videoId:t.videoId,label:t.title};if(/^[A-Za-z0-9_-]{11}$/.test(e))return{videoId:e};try{const n=/^https?:\/\//i.test(e)?e:`https://${e}`,i=new URL(n),r=i.hostname.replace(/^www\./i,"").toLowerCase(),o=Xc(i.searchParams.get("t"))??Xc(i.searchParams.get("start"));if(r==="youtu.be"){const a=i.pathname.split("/").filter(Boolean)[0];if(a&&/^[A-Za-z0-9_-]{11}$/.test(a))return{videoId:a,startSeconds:o}}if(r==="youtube.com"||r==="m.youtube.com"||r==="music.youtube.com"||r==="youtube-nocookie.com"){const a=i.searchParams.get("v");if(a&&/^[A-Za-z0-9_-]{11}$/.test(a))return{videoId:a,startSeconds:o};const l=i.pathname.split("/").filter(Boolean);if(l.length>=2&&["embed","shorts","live","v"].includes(l[0])&&/^[A-Za-z0-9_-]{11}$/.test(l[1]))return{videoId:l[1],startSeconds:o}}}catch{}return null}function la(s){window.dispatchEvent(new CustomEvent("crt-youtube-command",{detail:s}))}function px(s,e){const t={name:"youtube",short:"play YouTube video on the CRT screen",long:""},n=()=>{s(["","youtube / yt - stream YouTube on the CRT screen","Usage:","  youtube <url | videoId>  play any YouTube video","  youtube [preset]         play preset (lofi/synth/chill/nasa)","  youtube list             show built-in presets","  youtube stop             close player & return"].join(`
`))};return{docs:t,app:(r,o)=>{var u,h;if(o.find(d=>d==="-h"||d==="-help"||d==="--help")){n();return}if(o.find(d=>d==="-l"||d==="-list"||d==="--list")||((u=r[0])==null?void 0:u.toLowerCase())==="list"){const d=["","YouTube Presets:"];for(const f of Ah)d.push(`  youtube ${f.key.padEnd(6)} - ${f.title}`);d.push("Or pass any URL / 11-char video ID."),s(d.join(`
`));return}const a=(h=r[0])==null?void 0:h.toLowerCase();if(a==="stop"||a==="close"||a==="exit"||a==="off"){la({action:"stop"}),s(`
Stopping YouTube CRT stream...`);return}let l=r[0];if(!l){const d=o.find(f=>/^-[A-Za-z0-9_-]{10}$/.test(f));d&&(l=d)}if(!l){la({action:"browse"}),s(`
Opening PS-TUBE scrollable YouTube hub on CRT...
Tip: scroll feed, search, or click any video (ESC to exit).`);return}const c=La(l);if(!c){s(`
Invalid YouTube URL or ID: ${l}
Try: youtube lofi  or  youtube <url>`);return}la({action:"play",videoId:c.videoId,startSeconds:c.startSeconds,label:c.label}),s(`
Streaming YouTube [${c.videoId}] on CRT...
Tip: press ESC or click EXIT to return.`)}}}function Ra(s){window.dispatchEvent(new CustomEvent("crt-browser-command",{detail:s}))}function mx(s,e){return{docs:{name:"browser",short:"open CRT web browser (projects, YouTube, URLs)",long:""},app:(i,r)=>{if(r.find(a=>a==="-h"||a==="-help"||a==="--help")){s(["","browser / open - PS-NET CRT Web Browser","Usage:","  browser                open scrollable Projects hub","  browser projects       open Projects showcase","  browser youtube        open full scrollable YouTube feed","  browser <url>          open website inside CRT browser","  browser close          close browser & return"].join(`
`));return}const o=i[0];if(o&&["close","stop","exit","quit"].includes(o.toLowerCase())){Ra({action:"close"}),s(`
Closing PS-NET browser...`);return}Ra({action:"open",target:o||"ps://projects"}),s(`
Launching PS-NET Browser -> ${o||"ps://projects"}
Tip: scroll inside screen, press ESC or × EXIT to return.`)}}}function gx(s,e){return{docs:{name:"projects",short:"browse production projects in the CRT browser",long:""},app:(i,r)=>{if(r.find(o=>o==="-h"||o==="-help"||o==="--help")){s(`
projects - open scrollable Projects showcase in CRT browser`);return}Ra({action:"open",target:"ps://projects"}),s(`
Opening PS-NET Projects Showcase on CRT...
Tip: scroll inside screen, press ESC or × EXIT to return.`)}}}function Ch(s){window.dispatchEvent(new CustomEvent("crt-game-command",{detail:s}))}const vx=[{id:"snake",name:"snake",desc:"classic phosphor grid snake"},{id:"bricks",name:"bricks",desc:"arcade brick breaker (breakout)"},{id:"pong",name:"pong",desc:"1vCPU mainframe pong"},{id:"invaders",name:"invaders",desc:"retro cyber space invaders"}];function yx(s){if(!s)return null;const e=s.toLowerCase();return e==="snake"?"snake":e==="bricks"||e==="brick"||e==="breakout"?"bricks":e==="pong"?"pong":e==="invaders"||e==="space"||e==="shooter"?"invaders":null}function Hs(s,e,t){return(n,i)=>({docs:{name:e,short:t,long:""},app:(a,l)=>{if(l.find(c=>c==="-h"||c==="-help"||c==="--help")){n(`
${e} - ${t}
Controls: Arrows/WASD, Space, P pause, R restart, Esc/Q exit`);return}n(`
Booting PS-ARCADE :: ${e.toUpperCase()}...`),window.setTimeout(()=>{Ch({action:"start",game:s})},120)}})}function xx(s,e){return{docs:{name:"games",short:"list & launch CRT arcade games",long:""},app:(i,r)=>{if(r.find(l=>l==="-h"||l==="-help"||l==="--help")){s(`
games [name] - list or launch CRT arcade games`);return}const o=yx(i[0]);if(o){s(`
Booting PS-ARCADE :: ${o.toUpperCase()}...`),window.setTimeout(()=>{Ch({action:"start",game:o})},120);return}if(i[0]){s(`
Unknown game: ${i[0]}
Available: snake, bricks, pong, invaders`);return}const a=["","PS-ARCADE // Built-in CRT Games:",...vx.map(l=>`  ${l.name.padEnd(10)} - ${l.desc}`),"","Type a game name (e.g. 'snake' or 'bricks') to play!"];s(a.join(`
`))}}}function _x(s,e){return{docs:{name:"vol",short:"control stereo speaker volume (0-100)",long:""},app:(i,r)=>{var l;if(r.find(c=>c==="-h"||c==="-help"||c==="--help")){s(`
vol [0-100 | + | - | mute | unmute] - adjust CRT speaker volume`);return}const o=((l=i[0])==null?void 0:l.toLowerCase())??(r.includes("-")||r.includes("-down")?"-":void 0);if(!o){const c=sn(),u=Math.round((c.muted?0:c.volume)/10),h="#".repeat(u)+"-".repeat(10-u);s(`
Speaker Volume: [${h}] ${c.muted?"MUTED":`${c.volume}%`}`);return}if(o==="mute"||o==="off"){Ca(!0,!1),s(`
Speakers MUTED.`);return}if(o==="unmute"||o==="on"){Ca(!1,!0);const c=sn();s(`
Speakers UNMUTED (${c.volume}%).`);return}if(o==="toggle"){const c=zr(!0);s(c?`
Speakers MUTED.`:`
Speakers UNMUTED (${sn().volume}%).`);return}if(o==="+"||o==="up"){const c=ti(10,!0);s(`
Speaker Volume: ${c}%`);return}if(o==="-"||o==="down"){const c=ti(-10,!0);s(`
Speaker Volume: ${c}%`);return}const a=parseInt(o.replace("%",""),10);if(!Number.isNaN(a)){const c=no(a,!0);s(`
Speaker Volume set to ${c}%`);return}s(`
Usage: vol [0-100 | + | - | mute | unmute]`)}}}function Qt(s){return`${s>0?"+":""}${s}dB`}function wx(s,e){return{docs:{name:"music",short:"play built-in synth music (with bass/treble EQ)",long:""},app:(i,r)=>{var c;if(r.find(u=>u==="-h"||u==="-help"||u==="--help")){s(["","music [play|stop|next|prev|list|<track>]","Tracks: synthwave, lofi, arcade, space","Tip: use 'bass', 'treble', or 'eq' to tune sound."].join(`
`));return}const o=(c=i[0])==null?void 0:c.toLowerCase();if(o==="list"||r.includes("-l")||r.includes("-list")){const u=["","PS-AUDIO Synth Tracks:"];for(const h of Ft)u.push(`  music ${h.id.padEnd(10)} - ${h.name} (${h.genre})`);s(u.join(`
`));return}if(o==="stop"||o==="pause"||o==="off"){ao(),s(`
Synth music paused.`);return}if(o==="next"){const u=bh();s(`
Now playing: ${u.name} (${u.genre})`);return}if(o==="prev"||o==="back"){const u=Mh();s(`
Now playing: ${u.name} (${u.genre})`);return}if(o==="play"||o==="on"){const u=Zr();s(`
Now playing: ${u.name} (${u.genre})`);return}if(o){const u=Ft.find(d=>d.id===o);if(!u){s(`
Unknown track: ${o}
Available: ${Ft.map(d=>d.id).join(", ")}`);return}const h=Zr(u.id);s(`
Now playing: ${h.name} (${h.genre})`);return}const a=Vs(),l=sn();s(a?`
Now playing: ${l.track.name} (${l.track.genre})
EQ: BASS ${Qt(l.bass)} | TREBLE ${Qt(l.treble)}`:`
Synth music paused.`)}}}function Lh(s,e){if(s[0])return s[0].toLowerCase();const t=e.find(n=>/^-\d+(?:db)?$/i.test(n));if(t)return t.toLowerCase();if(e.includes("-"))return"-"}function bx(s,e){return{docs:{name:"bass",short:"adjust speaker bass EQ (-12 to +12 dB)",long:""},app:(i,r)=>{if(r.find(l=>l==="-h"||l==="-help"||l==="--help")){s(`
bass [-12..12 | + | - | flat] - adjust low-shelf bass EQ`);return}const o=Lh(i,r);if(!o){s(`
Bass EQ: ${Qt(sn().bass)} (-12..+12 dB)`);return}if(o==="+"||o==="up"){s(`
Bass EQ: ${Qt(ro(2))}`);return}if(o==="-"||o==="down"){s(`
Bass EQ: ${Qt(ro(-2))}`);return}if(o==="flat"||o==="reset"){s(`
Bass EQ: ${Qt(io(0))}`);return}const a=parseInt(o.replace(/db$/i,""),10);if(!Number.isNaN(a)){s(`
Bass EQ set to ${Qt(io(a))}`);return}s(`
Usage: bass [-12..12 | + | - | flat]`)}}}function Mx(s,e){return{docs:{name:"treble",short:"adjust speaker treble EQ (-12 to +12 dB)",long:""},app:(i,r)=>{if(r.find(l=>l==="-h"||l==="-help"||l==="--help")){s(`
treble [-12..12 | + | - | flat] - adjust high-shelf treble EQ`);return}const o=Lh(i,r);if(!o){s(`
Treble EQ: ${Qt(sn().treble)} (-12..+12 dB)`);return}if(o==="+"||o==="up"){s(`
Treble EQ: ${Qt(oo(2))}`);return}if(o==="-"||o==="down"){s(`
Treble EQ: ${Qt(oo(-2))}`);return}if(o==="flat"||o==="reset"){s(`
Treble EQ: ${Qt(so(0))}`);return}const a=parseInt(o.replace(/db$/i,""),10);if(!Number.isNaN(a)){s(`
Treble EQ set to ${Qt(so(a))}`);return}s(`
Usage: treble [-12..12 | + | - | flat]`)}}}function Sx(s,e){return{docs:{name:"eq",short:"show or toggle Bass/Treble EQ audio deck",long:""},app:(i,r)=>{var l;if(r.find(c=>c==="-h"||c==="-help"||c==="--help")){s(`
eq [open|close|flat] - show or control Bass/Treble EQ deck`);return}const o=(l=i[0])==null?void 0:l.toLowerCase();if(o==="flat"||o==="reset"){_h(),s(`
EQ reset to FLAT (BASS 0dB | TREBLE 0dB).`);return}if(o==="open"||o==="show"){window.dispatchEvent(new CustomEvent("crt-eq-toggle",{detail:{open:!0}})),s(`
Opened PS-AUDIO EQ deck.`);return}if(o==="close"||o==="hide"){window.dispatchEvent(new CustomEvent("crt-eq-toggle",{detail:{open:!1}})),s(`
Closed PS-AUDIO EQ deck.`);return}const a=sn();window.dispatchEvent(new CustomEvent("crt-eq-toggle",{detail:{open:!0}})),s(["",`PS-AUDIO EQ // ${a.musicPlaying?`PLAYING ${a.track.name}`:"PAUSED"}`,`  VOL:    ${a.muted?"MUTED":`${a.volume}%`}`,`  BASS:   ${Qt(a.bass)}`,`  TREBLE: ${Qt(a.treble)}`].join(`
`))}}}const Rh="ps-cmd-history",Pa=60;let vn=[];try{const s=window.localStorage.getItem(Rh);if(s){const e=JSON.parse(s);Array.isArray(e)&&(vn=e.filter(t=>typeof t=="string"&&t.trim().length>0).slice(-Pa))}}catch{}function Ph(){try{window.localStorage.setItem(Rh,JSON.stringify(vn))}catch{}}function Ws(){return vn}function jc(s){const e=s.trim();e&&(vn.length>0&&vn[vn.length-1]===e||(vn.push(e),vn.length>Pa&&(vn=vn.slice(-Pa)),Ph()))}function Tx(){vn=[],Ph()}function Ex(s,e){return{docs:{name:"history",short:"show or clear cached commands (↑/↓ recall)",long:""},app:(i,r)=>{var u;if(r.find(h=>h==="-h"||h==="-help"||h==="--help")){s(`
history [-c | clear] - view or clear command history cache`);return}if(r.includes("-c")||r.includes("-clear")||((u=i[0])==null?void 0:u.toLowerCase())==="clear"){Tx(),s(`
Command history cache cleared.`);return}const o=Ws();if(o.length===0){s(`
Command history is empty.`);return}const a=o.slice(-20),l=o.length-a.length+1,c=["",...a.map((h,d)=>`  ${String(l+d).padStart(2," ")}  ${h}`)];s(c.join(`
`))}}}const Ax=`



# Help
### PSSH is like BASH, only much more limited.

## • Type *ls* to list directory files

## • Type *cd* to change directory

## • Type *show* or *cat* on .md files

## • Type *browser* or *projects* to browse projects

## • Type *youtube* or *yt <url>* for scrollable YouTube

## • Type *games*, *snake*, *bricks*, *pong*, *invaders*

## • Type *music*, *bass*, *treble*, *eq*, *vol* for audio

## • Type *clear* (or Ctrl+L) to wipe terminal

## • ↑ / ↓ recall cached commands · Shift+↑ / ↓ scrolls

### Tip: try "projects", "youtube", "snake", or "music"


## All commands
### PSSH, version 1.0.0
`;function Cx(s,e,t){const n=(u,h)=>{let d=Ax;Object.entries(l).forEach(f=>{const[p,v]=f;d+=`### ${v.docs.name} - ${v.docs.short}
`}),console.log(d),s(d,!0)},i={docs:{name:"poweroff",short:"turn off the CRT monitor",long:""},app:(u,h)=>{if(h.find(d=>d==="-h"||d==="-help")){s(`
poweroff – turn off the CRT monitor`);return}s(`
Powering down CRT display...`),window.setTimeout(()=>{window.dispatchEvent(new CustomEvent("crt-power-command",{detail:{action:"off"}}))},280)}},r={docs:{name:"reboot",short:"cycle monitor power off and on",long:""},app:(u,h)=>{if(h.find(d=>d==="-h"||d==="-help")){s(`
reboot – cycle monitor power off and on`);return}s(`
Cycling CRT display power...`),window.setTimeout(()=>{window.dispatchEvent(new CustomEvent("crt-power-command",{detail:{action:"reboot"}}))},250)}},o={docs:{name:"theme",short:"switch light (white) / dark terminal",long:""},app:(u,h)=>{var f;if(h.find(p=>p==="-h"||p==="-help")){s(`
theme [light|dark] – switch between white and dark terminal`);return}const d=(f=u[0])==null?void 0:f.toLowerCase();if(d==="light"||d==="white")to("light"),s(`
Switched to WHITE TERMINAL (light) mode.`);else if(d==="dark")to("dark"),s(`
Switched to DARK PHOSPHOR (dark) mode.`);else if(!d||d==="toggle"){const p=fh();s(p==="light"?`
Switched to WHITE TERMINAL (light) mode.`:`
Switched to DARK PHOSPHOR (dark) mode.`)}else s(`
Current theme: ${ln()}. Use: theme light | theme dark`)}},a={docs:{name:"clear",short:"clear the terminal screen (or Ctrl+L)",long:""},app:(u,h)=>{if(h.find(d=>d==="-h"||d==="-help"||d==="--help")){s(`
clear / cls - clear the CRT terminal window`);return}t==null||t()}},l={ls:cx(s,e),cd:ox(s,e),show:dx(s,e),echo:ax(s),pwd:hx(s,e),mkdir:ux(s,e),touch:fx(s,e),clear:a,hello:lx(s),browser:mx(s),projects:gx(s),youtube:px(s),games:xx(s),snake:Hs("snake","snake","play CRT snake game")(s,e),bricks:Hs("bricks","bricks","play CRT brick breaker")(s,e),pong:Hs("pong","pong","play 1vCPU CRT pong")(s,e),invaders:Hs("invaders","invaders","play cyber space invaders")(s,e),vol:_x(s),music:wx(s),bass:bx(s),treble:Mx(s),eq:Sx(s),history:Ex(s),theme:o,poweroff:i,reboot:r};return u=>{const h=l[u];return h?h.app:u==="cat"?l.show.app:u==="cls"?l.clear.app:u==="yt"?l.youtube.app:u==="open"||u==="browse"||u==="web"?l.browser.app:u==="play"?l.games.app:u==="breakout"||u==="brick"?l.bricks.app:u==="space"||u==="shooter"?l.invaders.app:u==="volume"?l.vol.app:u==="radio"||u==="bgm"?l.music.app:u==="troble"?l.treble.app:u==="base"?l.bass.app:u==="mute"?()=>l.vol.app(["toggle"],[]):u==="shutdown"?l.poweroff.app:u==="help"?n:null}}function Lx(s,e){let n={p:pr().goHome()},i=!1;const r=()=>{e==null||e(),i=!0},o=Cx(s,n,r);function a(d){const f=[],p=[];return d.forEach(v=>{if(v!==""){if(v.charAt(0)==="-"){p.push(v);return}f.push(v)}}),[f,p]}function l(d){s(`
${d}:command not found`)}function c(d=!0){let f="";for(let p=0;p<n.p.length;p++)f+=n.p[p].name,p!==0&&p<n.p.length-1&&(f+="/");f=f.replace(/^\/home\/user/,"~"),f!=="~"&&(f+=" "),s(`${d?`
`:""}user:${f}$`)}function u(d){i=!1,d=d.replaceAll(/\s+/g," ");const f=d.split(" "),p=f[0],v=f.slice(1);if(console.log("cmd",p,v),d){const x=o(p);if(x){const[g,m]=a(v);x(g,m)}else l(p)}c(!i)}function h(){r(),c(!1)}return{input:u,clearScreen:h}}function Rx(s){const e=document.querySelector("canvas.webgl"),t=document.getElementById("textarea");t.value="",t.readOnly=!0,t.blur(),s.placeMarkdown(Th),s.placeText("user:~$");const n=Lx((f,p=!1)=>{if(p){const v=s.placeMarkdown(f);s.scroll(v,"px",{updateMaxScroll:!0,moveView:!1}),s.scroll(12,"lines",{updateMaxScroll:!1,moveView:!0})}else{const v=s.placeText(f);s.scroll(v,"lines")}},()=>{s.clear()});let i="",r=-1,o="",a=0;function l(f){i.length>0&&s.userInput({type:"del",loc:"end",str:i},0),i=f,t.value=f,f.length>0&&s.userInput({type:"add",loc:"end",str:f},f.length),a=f.length,t.readOnly=!1,t.focus(),t.setSelectionRange(a,a),s.scrollToEnd(),Wc()}function c(){r=-1;const f=d(i,t.value);i=t.value,f&&((f.type==="add"||f.type==="del")&&Wc(),s.userInput(f,t.selectionStart)),s.scrollToEnd()}t.addEventListener("input",c,!1);function u(){return document.documentElement.dataset.youtubeOpen==="true"||document.documentElement.dataset.gameActive==="true"}function h(){const f=document.activeElement;if(!f||f===t)return!1;const p=f.tagName;return p==="INPUT"||p==="TEXTAREA"||f.isContentEditable}e.addEventListener("pointerup",f=>{u()||(f.pointerType==="mouse"?(t.readOnly=!1,t.focus(),t.setSelectionRange(a,a)):(t.readOnly=!0,t.blur()))}),window.addEventListener("keypress",f=>{var p;if(!(u()||h())&&((t.readOnly===!0||((p=document.activeElement)==null?void 0:p.id)!=="textarea")&&(t.readOnly=!1,t.focus(),f.key.length===1&&(t.value=t.value.slice(0,a)+f.key+t.value.slice(a),a+=1,c()),t.setSelectionRange(a,a)),f.key==="Enter")){const v=t.value;jc(v),r=-1,o="",s.freezeInput(),n.input(v),t.value="";const x=d(i,t.value);i=t.value,a=0,x&&s.userInput(x,t.selectionStart)}}),window.addEventListener("keydown",f=>{if(!(u()||h())){if(f.ctrlKey&&!f.metaKey&&f.key.toLowerCase()==="l"){f.preventDefault(),t.value="",i="",a=0,r=-1,o="",n.clearScreen();return}if(f.key==="PageUp"||f.key==="ArrowUp"&&f.shiftKey){f.preventDefault(),s.scroll(f.key==="PageUp"?-5:-1,"lines",{moveView:!0,updateMaxScroll:!1});return}if(f.key==="PageDown"||f.key==="ArrowDown"&&f.shiftKey){f.preventDefault(),s.scroll(f.key==="PageDown"?5:1,"lines",{moveView:!0,updateMaxScroll:!1});return}if(f.shiftKey&&f.key==="Home"){f.preventDefault(),s.scrollToTop();return}if(f.shiftKey&&f.key==="End"){f.preventDefault(),s.scrollToEnd();return}if(f.key==="ArrowUp"){f.preventDefault();const p=Ws();if(p.length===0)return;r===-1?(o=t.value,r=p.length-1):r>0&&(r-=1),l(p[r]);return}if(f.key==="ArrowDown"){f.preventDefault();const p=Ws();if(r===-1)return;r<p.length-1?(r+=1,l(p[r])):(r=-1,l(o))}}}),e.addEventListener("wheel",f=>{if(!f.shiftKey||u())return;f.preventDefault();const p=f.deltaY>0?2:-2;s.scroll(p,"lines",{moveView:!0,updateMaxScroll:!1})},{passive:!1}),window.addEventListener("crt-run-command",f=>{var g;const p=f.detail,v=(g=p==null?void 0:p.cmd)==null?void 0:g.trim();if(!v)return;document.documentElement.dataset.gameActive==="true"&&window.dispatchEvent(new CustomEvent("crt-game-command",{detail:{action:"stop"}})),document.documentElement.dataset.youtubeOpen==="true"&&window.dispatchEvent(new CustomEvent("crt-browser-command",{detail:{action:"close"}})),l(v),jc(v),r=-1,o="",s.freezeInput(),n.input(v),t.value="";const x=d(i,t.value);i=t.value,a=0,x&&s.userInput(x,t.selectionStart),t.blur()}),window.addEventListener("crt-history-step",f=>{const p=f.detail;if(!p)return;const v=Ws(),x=document.getElementById("mobile-cmd-input");if(p.dir===-1){if(v.length===0)return;r===-1?(o=p.targetInput&&x?x.value:t.value,r=v.length-1):r>0&&(r-=1);const g=v[r];p.targetInput&&x?(x.value=g,x.focus()):l(g)}else{if(r===-1)return;let g=o;r<v.length-1?(r+=1,g=v[r]):r=-1,p.targetInput&&x?(x.value=g,x.focus()):l(g)}}),window.addEventListener("crt-terminal-scroll",f=>{if(u())return;const p=f.detail;p&&(p.action==="top"?s.scrollToTop():p.action==="bottom"?s.scrollToEnd():typeof p.lines=="number"&&s.scroll(p.lines,"lines",{moveView:!0,updateMaxScroll:!1}))}),document.addEventListener("selectionchange",()=>{document.activeElement===t&&(t.selectionStart!==t.selectionEnd&&t.setSelectionRange(a,a),a=t.selectionStart,s.userInput({type:"none",loc:"none",str:""},t.selectionStart))});function d(f,p){const v=f.length-p.length;let x={type:"none",loc:"none",str:""},g=0,m=0;if(v!==0){if(v>0)for(x.type="del";g<f.length||m<p.length;){if(g>=f.length){console.error("add and del");return}f.charAt(g)!==p.charAt(m)?(x.loc==="none"&&(x.loc=m===p.length?"end":m),x.str+=f.charAt(g),g++):(g++,m++)}else if(v<0)for(x.type="add";g<f.length||m<p.length;){if(m>=p.length){console.error("add and del");return}f.charAt(g)!==p.charAt(m)?(x.loc==="none"&&(x.loc=g===f.length?"end":g),x.str+=p.charAt(m),m++):(g++,m++)}}return x}}function Px(s,e){const t=new ur;new Te(new Zt(1,1,1,1),new Mt({color:"red"})).position.set(.5,-.5,-.01);let i;const r=Uy(s,t,()=>{i==null||i.triggerKeystroke()},()=>{i&&(i.group.visible=!1)});i=Wy(r.rootGroup);const o=Zy(t,r.rootGroup),a=ky(s,e,t);return Rx(r),{tick:(u,h)=>{o.isActive()?o.tick(u,h):(i==null||i.tick(u,h),r.tick(u,h)),a.tick(u,h)},screenRenderEngine:a,screenTextEngine:r,gameEngine:o,setTheme:u=>{r.setTheme(u),i==null||i.setTheme(u),o.setTheme(u),a.setTheme(u)}}}var Ix=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Dx(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Ih={exports:{}};(function(s,e){(function(t,n){s.exports=n()})(Ix,function(){var t=function(){function n(f){return o.appendChild(f.dom),f}function i(f){for(var p=0;p<o.children.length;p++)o.children[p].style.display=p===f?"block":"none";r=f}var r=0,o=document.createElement("div");o.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",o.addEventListener("click",function(f){f.preventDefault(),i(++r%o.children.length)},!1);var a=(performance||Date).now(),l=a,c=0,u=n(new t.Panel("FPS","#0ff","#002")),h=n(new t.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var d=n(new t.Panel("MB","#f08","#201"));return i(0),{REVISION:16,dom:o,addPanel:n,showPanel:i,begin:function(){a=(performance||Date).now()},end:function(){c++;var f=(performance||Date).now();if(h.update(f-a,200),f>l+1e3&&(u.update(1e3*c/(f-l),100),l=f,c=0,d)){var p=performance.memory;d.update(p.usedJSHeapSize/1048576,p.jsHeapSizeLimit/1048576)}return f},update:function(){a=this.end()},domElement:o,setMode:i}};return t.Panel=function(n,i,r){var o=1/0,a=0,l=Math.round,c=l(window.devicePixelRatio||1),u=80*c,h=48*c,d=3*c,f=2*c,p=3*c,v=15*c,x=74*c,g=30*c,m=document.createElement("canvas");m.width=u,m.height=h,m.style.cssText="width:80px;height:48px";var S=m.getContext("2d");return S.font="bold "+9*c+"px Helvetica,Arial,sans-serif",S.textBaseline="top",S.fillStyle=r,S.fillRect(0,0,u,h),S.fillStyle=i,S.fillText(n,d,f),S.fillRect(p,v,x,g),S.fillStyle=r,S.globalAlpha=.9,S.fillRect(p,v,x,g),{dom:m,update:function(_,M){o=Math.min(o,_),a=Math.max(a,_),S.fillStyle=r,S.globalAlpha=1,S.fillRect(0,0,u,v),S.fillStyle=i,S.fillText(l(_)+" "+n+" ("+l(o)+"-"+l(a)+")",d,f),S.drawImage(m,p+c,v,x-c,g,p,v,x-c,g),S.fillRect(p+x-c,v,c,g),S.fillStyle=r,S.globalAlpha=.9,S.fillRect(p+x-c,v,c,l((1-_/M)*g))}}},t})})(Ih);var Bx=Ih.exports;const Nx=Dx(Bx);class Fx extends On{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Qu(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){let l;try{l=JSON.parse(a)}catch{console.warn("THREE.FontLoader: typeface.js support is being deprecated. Use typeface.json instead."),l=JSON.parse(a.substring(65,a.length-2))}const c=r.parse(l);t&&t(c)},n,i)}parse(e){return new Dh(e)}}class Dh{constructor(e){this.type="Font",this.data=e}generateShapes(e,t=100){const n=[],i=kx(e,t,this.data);for(let r=0,o=i.length;r<o;r++)Array.prototype.push.apply(n,i[r].toShapes());return n}}function kx(s,e,t){const n=Array.from(s),i=e/t.resolution,r=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*i,o=[];let a=0,l=0;for(let c=0;c<n.length;c++){const u=n[c];if(u===`
`)a=0,l-=r;else{const h=zx(u,i,a,l,t);a+=h.offsetX,o.push(h.path)}}return o}function zx(s,e,t,n,i){const r=i.glyphs[s]||i.glyphs["?"];if(!r){console.error('THREE.Font: character "'+s+'" does not exists in font family '+i.familyName+".");return}const o=new Ay;let a,l,c,u,h,d,f,p;if(r.o){const v=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let x=0,g=v.length;x<g;)switch(v[x++]){case"m":a=v[x++]*e+t,l=v[x++]*e+n,o.moveTo(a,l);break;case"l":a=v[x++]*e+t,l=v[x++]*e+n,o.lineTo(a,l);break;case"q":c=v[x++]*e+t,u=v[x++]*e+n,h=v[x++]*e+t,d=v[x++]*e+n,o.quadraticCurveTo(h,d,c,u);break;case"b":c=v[x++]*e+t,u=v[x++]*e+n,h=v[x++]*e+t,d=v[x++]*e+n,f=v[x++]*e+t,p=v[x++]*e+n,o.bezierCurveTo(h,d,f,p,c,u);break}}return{offsetX:r.ha*e,path:o}}Dh.prototype.isFont=!0;function Ux(s){const e={},t=document.querySelector("#loading"),n=document.querySelector("#loading-items"),i=document.querySelector("#loading-bar-progress"),r=new Zu;r.onLoad=function(){n&&(n.textContent="PS-LINUX MAINFRAME READY // LINK ESTABLISHED");const c=document.getElementById("hero-backup");c&&(c.style.display="none"),window.setTimeout(()=>{s(e),document.documentElement.classList.remove("is-loading"),window.requestAnimationFrame(()=>{t&&(t.style.opacity="0")})},220),window.setTimeout(()=>{t&&(t.style.display="none")},620)},r.onProgress=function(c,u,h){if(!n||!i)return;i.style.transform=`scaleX(${u/h})`;const d=c.split("/").pop()||c;n.textContent=`[${u}/${h}] MOUNTING MODULE :: ${d}`};const o="./",a=new Fx(r);a.load(`${o}fonts/public-pixel.json`,c=>{e.publicPixelFont=c}),a.load(`${o}fonts/chill.json`,c=>{e.chillFont=c}),new eh(r).load([`${o}textures/environmentMap/px.jpg`,`${o}textures/environmentMap/nx.jpg`,`${o}textures/environmentMap/py.jpg`,`${o}textures/environmentMap/ny.jpg`,`${o}textures/environmentMap/pz.jpg`,`${o}textures/environmentMap/nz.jpg`],c=>{e.environmentMapTexture=c})}function Ox(s,e){const t=new $t,n=new xi({color:1383706,metalness:.65,roughness:.38,envMap:e,envMapIntensity:.9}),i=new xi({color:725006,metalness:.5,roughness:.55,envMap:e,envMapIntensity:.5}),r=new xi({color:2503727,metalness:.85,roughness:.28,envMap:e,envMapIntensity:1.1}),o=new xi({color:1778721,metalness:.35,roughness:.5,envMap:e,envMapIntensity:.6}),a=new Mt({color:3407718}),l=new Mt({color:875563}),c=new Mt({color:58879}),u=new Mt({color:16756736}),h=2.12,d=1.6,f=new Zt(h,d,24,18),p=f.attributes.position;for(let ge=0;ge<p.count;ge++){const _e=p.getX(ge)/(h*.5),Re=p.getY(ge)/(d*.5),Je=Math.max(0,1-(_e*_e*.45+Re*Re*.45))*.065;p.setZ(ge,Je)}f.computeVertexNormals();const v=new Te(f,s);v.rotation.y=Math.PI,v.position.set(0,0,.02),t.add(v);const x=new $t,g=.24,m=.14,S=h+m*2,_=d+m*2,M=new Te(new Xe(S,m,g),n);M.position.set(0,d/2+m/2,.04),x.add(M);const P=new Te(new Xe(S,m+.06,g),n);P.position.set(0,-d/2-(m+.06)/2,.04),x.add(P);const b=new Te(new Xe(m,_+.06,g),n);b.position.set(h/2+m/2,-.03,.04),x.add(b);const I=new Te(new Xe(m,_+.06,g),n);I.position.set(-h/2-m/2,-.03,.04),x.add(I);const X=.12,z=.035,L=new Te(new Xe(h+.05,z,X),i);L.position.set(0,d/2+.015,.02),x.add(L);const Z=L.clone();Z.position.y=-d/2-.015,x.add(Z);const U=new Te(new Xe(z,d+.06,X),i);U.position.set(h/2+.015,0,.02),x.add(U);const O=U.clone();O.position.x=-h/2-.015,x.add(O);const $=new Te(new Xe(.7,.012,.01),a);$.position.set(-.2,-d/2-.11,-.085),x.add($);const W=new Te(new Xe(.11,.068,.055),r);W.name="VolMuteButton",W.position.set(.94,-d/2-.11,-.085),x.add(W);const J=new Mt({color:58879}),oe=new Te(new Xe(.028,.028,.02),J);oe.position.set(.94,-d/2-.11,-.112),x.add(oe);const Ee=new Te(new Xe(.11,.068,.055),r);Ee.name="VolDownButton",Ee.position.set(.78,-d/2-.11,-.085),x.add(Ee);const Ne=new Te(new Xe(.052,.012,.012),a);Ne.position.set(.78,-d/2-.11,-.114),x.add(Ne);const ce=new Te(new Xe(.11,.068,.055),r);ce.name="VolUpButton",ce.position.set(.62,-d/2-.11,-.085),x.add(ce);const Me=new Te(new Xe(.052,.012,.012),a);Me.position.set(.62,-d/2-.11,-.114),x.add(Me);const ne=new Te(new Xe(.012,.052,.012),a);ne.position.set(.62,-d/2-.11,-.114),x.add(ne);const B=[];for(let ge=0;ge<5;ge++){const _e=new Mt({color:3407718}),Re=new Te(new Xe(.036,.022+ge*.007,.018),_e);Re.position.set(.49-ge*.056,-d/2-.118+ge*.0035,-.088),x.add(Re),B.push(_e)}const ee=new Te(new Xe(.15,.072,.055),r);ee.name="PowerButton",ee.position.set(-h/2+.14,-d/2-.11,-.085),x.add(ee);const C=new Mt({color:3407718}),K=new Te(new Xe(.036,.036,.025),C);K.position.set(-h/2+.28,-d/2-.11,-.088),x.add(K);const ue=new Te(new Xe(S+.04,_+.08,.9),n);ue.position.set(0,-.02,.61),x.add(ue);const se=new Te(new Xe(S*.74,_*.72,.65),i);se.position.set(0,.02,1.32),x.add(se);const xe=[];for(let ge=0;ge<12;ge++){const _e=new Xe(.04,.06,.68);_e.translate(-.92+ge*.168,_/2+.05,.62),xe.push(_e)}const Fe=new Te(Rr(xe),r);x.add(Fe);for(const ge of[-1,1]){const _e=ge*(S/2+.08),Re=new Te(new Xe(.04,.92,.05),r);Re.position.set(_e,0,-.06),x.add(Re);for(const Je of[-.44,.44]){const Qe=new Te(new Xe(.1,.06,.14),r);Qe.position.set(_e-ge*.04,Je,0),x.add(Qe)}}t.add(x);const G=[],D=new $t;D.position.set(S/2+.62,-.06,.36),D.rotation.y=-.28;const H=new Te(new Xe(.86,1.88,.78),n);D.add(H);const w=new Te(new Xe(.74,1.72,.04),i);w.position.z=-.39,D.add(w);const F=[];for(const ge of[-.17,.17]){const _e=new $t;_e.position.set(ge,.42,-.43);const Re=new Te(new kr(.13,.022,8,24),r);_e.add(Re);const Je=new Te(new Br(.045,.045,.03,12),a);Je.rotation.x=Math.PI/2,_e.add(Je);for(let Qe=0;Qe<3;Qe++){const Ye=new Te(new Xe(.018,.24,.015),r);Ye.rotation.z=Qe*Math.PI/3,_e.add(Ye)}D.add(_e),F.push(_e)}const T=new Xe(.055,.032,.025);for(let ge=0;ge<6;ge++)for(let _e=0;_e<4;_e++){const Re=ge===0&&_e<2,Je=ge===5&&_e===3,Qe=new Pe(Re?58879:Je?16756736:3407718),Ye=new Mt({color:Qe.clone()}),It=new Te(T,Ye);It.position.set(-.22+_e*.145,-.04-ge*.115,-.415),D.add(It),G.push({mesh:It,phase:ge*1.37+_e*2.13,speed:1.5+(ge*3+_e)%5*.85,baseColor:Qe})}t.add(D);const y=new $t;y.position.set(-(S/2+.62),-.06,.36),y.rotation.y=.28;const Y=new Te(new Xe(.86,1.88,.78),n);y.add(Y);const ie=new Te(new Xe(.74,1.72,.04),i);ie.position.z=-.39,y.add(ie);const he=new Te(new Xe(.62,.68,.05),n);he.position.set(0,.38,-.4),y.add(he);const me=new Mt({color:199174}),Ie=new Te(new Zt(.56,.6),me);Ie.rotation.y=Math.PI,Ie.position.set(0,.38,-.428),y.add(Ie);const Se=[],De=new Xe(.042,.48,.015);for(let ge=0;ge<8;ge++){const _e=ge>=6?c:a,Re=new Te(De,_e);Re.position.set(-.22+ge*.063,.38,-.435),y.add(Re),Se.push({mesh:Re,phase:ge*.85,speed:2.2+ge%3*.9})}const Ae=[];for(let ge=0;ge<2;ge++)for(let _e=0;_e<5;_e++){const Re=new Xe(.075,.09,.04);Re.translate(-.22+_e*.11,-.22-ge*.24,-.41),Ae.push(Re);const Je=new Xe(.025,.07,.06);Je.rotateX((ge+_e)%2===0?.35:-.35),Je.translate(-.22+_e*.11,-.22-ge*.24,-.445),Ae.push(Je)}const N=new Te(Rr(Ae),r);y.add(N);const ve=new Te(new Xe(.56,.025,.02),u);ve.position.set(0,-.72,-.415),y.add(ve),t.add(y);const re=new Te(new Xe(3.85,.32,1.95),n);re.position.set(0,-1.18,.15),t.add(re);const be=new Te(new Xe(3.6,.022,.02),l);be.position.set(0,-1.24,-.83),t.add(be);const we=new $t;we.position.set(.15,-1.12,-.95),we.rotation.x=.24;const Ge=new Te(new Xe(2.35,.14,.82),i);we.add(Ge);const j=[],ye=5,Ve=15;for(let ge=0;ge<ye;ge++)for(let _e=0;_e<Ve;_e++){if(ge===ye-1&&_e>=4&&_e<=10){if(_e===4){const Je=new Xe(.84,.055,.095);Je.translate(-.98+7*.14,.09,-.26+ge*.13),j.push(Je)}continue}const Re=new Xe(.11,.055,.095);Re.translate(-.98+_e*.14,.09,-.26+ge*.13),j.push(Re)}const ke=new Te(Rr(j),o);we.add(ke);const je=new Te(new Xe(.115,.06,.098),u);je.position.set(.98,.092,-.26),we.add(je);const qe=new Te(new Xe(.14,.06,.098),a);qe.position.set(-.98,.092,0),we.add(qe);const et=new Te(new Xe(.55,.14,.82),n);et.position.set(-1.55,0,0),we.add(et);const dt=new Te(new Ya(.13,16,16),r);dt.position.set(-1.55,.08,.08),we.add(dt);const lt=new Te(new kr(.14,.015,8,24),a);lt.rotation.x=Math.PI/2,lt.position.set(-1.55,.075,.08),we.add(lt),t.add(we);const V=[],Q=[],de=[];for(const ge of[-1,1]){const _e=new $t;_e.position.set(ge*1.98,-.92,-.58),_e.rotation.y=-ge*.26;const Re=new Te(new Xe(.56,.66,.44),n);_e.add(Re);const Je=new Te(new Xe(.46,.56,.04),i);Je.position.z=-.21,_e.add(Je);const Qe=new Te(new kr(.145,.014,8,28),a);Qe.position.set(0,.06,-.235),_e.add(Qe),Q.push(Qe);const Ye=new Te(new Br(.065,.125,.045,20),r);Ye.rotation.x=Math.PI/2,Ye.position.set(0,.06,-.232),_e.add(Ye),V.push(Ye);const It=new Te(new Br(.032,.032,.02,16),c);It.rotation.x=Math.PI/2,It.position.set(0,.225,-.232),_e.add(It);const rt=[];for(let At=0;At<5;At++){const Ct=new Xe(.42,.012,.012);Ct.translate(0,-.06+At*.06,-.252),rt.push(Ct)}const Kt=new Te(Rr(rt),r);_e.add(Kt);for(let At=0;At<4;At++){const Ct=new Te(new Xe(.065,.025,.014),At===3?c:a);Ct.position.set(-.12+At*.08,-.205,-.236),_e.add(Ct),de.push({mesh:Ct,phase:(ge>0?0:1.7)+At*.9})}t.add(_e)}const fe=new Te(new Xe(2.6,.55,1.5),i);fe.position.set(0,-1.62,.25),t.add(fe);const ae=new ba(18,28,2280533,732698);ae.position.set(0,-1.9,0),t.add(ae);const le=new ba(18,28,new Pe(9741240).convertSRGBToLinear(),new Pe(14015973).convertSRGBToLinear());le.position.set(0,-1.9,0),le.visible=!1,t.add(le);const Ce=new Za(3407718,2.2,6.5,1.6);Ce.position.set(0,.05,-.85),t.add(Ce);let Oe=!1;const He=new Pe(399886),ot=new Pe(3407718),Ln=new Pe(16726832),A=new Pe(5902348),E=new Pe;let k=0,q=0;const te=ge=>{Oe=ge==="light",Oe?(n.color.setHex(4674921).convertSRGBToLinear(),n.metalness=.18,n.roughness=.42,n.envMap=null,n.envMapIntensity=0,n.needsUpdate=!0,i.color.setHex(1581355).convertSRGBToLinear(),i.metalness=.14,i.roughness=.52,i.envMap=null,i.envMapIntensity=0,i.needsUpdate=!0,r.color.setHex(12372180).convertSRGBToLinear(),r.metalness=.25,r.roughness=.3,r.envMap=null,r.envMapIntensity=0,r.needsUpdate=!0,o.color.setHex(15857145).convertSRGBToLinear(),o.metalness=.03,o.roughness=.46,o.envMap=null,o.envMapIntensity=0,o.needsUpdate=!0,a.color.setHex(1096065).convertSRGBToLinear(),l.color.setHex(366185).convertSRGBToLinear(),c.color.setHex(959977).convertSRGBToLinear(),u.color.setHex(16347926).convertSRGBToLinear(),me.color.setHex(988970).convertSRGBToLinear(),He.setHex(2635077).convertSRGBToLinear(),ot.setHex(1096065).convertSRGBToLinear(),Ce.color.setHex(16777215).convertSRGBToLinear(),ae.visible=!1,le.visible=!0):(n.color.setHex(1383706),n.metalness=.65,n.roughness=.38,n.envMap=e,n.envMapIntensity=.9,n.needsUpdate=!0,i.color.setHex(725006),i.metalness=.5,i.roughness=.55,i.envMap=e,i.envMapIntensity=.5,i.needsUpdate=!0,r.color.setHex(2503727),r.metalness=.85,r.roughness=.28,r.envMap=e,r.envMapIntensity=1.1,r.needsUpdate=!0,o.color.setHex(1778721),o.metalness=.35,o.roughness=.5,o.envMap=e,o.envMapIntensity=.6,o.needsUpdate=!0,a.color.setHex(3407718),l.color.setHex(875563),c.color.setHex(58879),u.color.setHex(16756736),me.color.setHex(199174),He.setHex(399886),ot.setHex(3407718),Ce.color.setHex(3407718),ae.visible=!0,le.visible=!1)},Le=new Pe,ze=new Pe,Ue=new Pe(16726832);return{group:t,screenMesh:v,powerBtnMesh:ee,volDownBtnMesh:Ee,volUpBtnMesh:ce,muteBtnMesh:W,screenLight:Ce,tick:(ge,_e,Re)=>{const Je=Math.min(.05,Math.max(0,ge-q));q=ge;const Qe=Math.max(0,Math.min(1,_e)),Ye=(Re==null?void 0:Re.volume)??70,It=(Re==null?void 0:Re.muted)??!1,rt=It?0:Ye/100,Kt=Re!=null&&Re.streaming&&rt>0&&Qe>.35?(.28+.28*Math.abs(Math.sin(ge*5.2))+.18*Math.abs(Math.cos(ge*9.3)))*rt:0,At=Qe>.35?Math.max((Re==null?void 0:Re.activity)??0,Kt):0,Ct=Qe>.35?Math.max((Re==null?void 0:Re.bassEnergy)??0,Kt*.9):0,xn=Qe>.35?Math.max((Re==null?void 0:Re.trebleEnergy)??0,Kt*.75):0;if(ee.position.z=-.085+(1-Qe)*.015,Qe>.35)C.color.copy(ot);else{const $e=.5+.5*Math.sin(ge*2.4);C.color.copy(A).lerp(Ln,$e)}const mt=It?0:Math.ceil(Ye/100*5);Oe?(ze.setHex(1096065).convertSRGBToLinear(),Ue.setHex(14427686).convertSRGBToLinear()):(ze.setHex(3407718),Ue.setHex(16726832)),W.position.z=-.085+(It?.012:0),J.color.copy(Qe<=.2?He:It||Ye===0?Ue:c.color);for(let $e=0;$e<B.length;$e++)Qe>.2&&$e<mt?B[$e].color.copy($e===4?c.color:ze):B[$e].color.copy(He);for(let $e=0;$e<V.length;$e++){const di=Ct>.01?(.012+Math.abs(Math.sin(ge*(22+$e*3)))*.018)*Ct:0;V[$e].position.z=-.232-di;const un=1+Ct*.075;Q[$e].scale.set(un,un,1)}for(let $e=0;$e<de.length;$e++){const di=de[$e],un=$e%4,is=un<=1?Ct:un===2?At:xn,Uh=is>.01?.25+.75*(.45+.55*Math.abs(Math.sin(ge*8.5+di.phase)))*Math.min(1.2,is*1.45):.12*rt*Qe;di.mesh.scale.y=Math.max(.15,Uh*2.5)}for(const $e of G){const un=Math.sin(ge*$e.speed+$e.phase)*Math.cos(ge*($e.speed*.43)+$e.phase*1.7)>.15&&Qe>.2,is=$e.mesh.material;Oe&&un?(Le.copy($e.baseColor).convertSRGBToLinear(),E.copy(He).lerp(Le,Qe)):E.copy(He).lerp(un?$e.baseColor:He,Qe),is.color.copy(E)}for(const $e of Se){const un=.06+(.22+.78*(.5+.35*Math.sin(ge*$e.speed+$e.phase)+.15*Math.cos(ge*$e.speed*2.1-$e.phase))-.06)*Qe;$e.mesh.scale.y=un,$e.mesh.position.y=.14+un*.24}k+=Je*(.1+.9*Qe),F[0].rotation.z=k*.55,F[1].rotation.z=-k*.42;const hi=Oe?.08:1;Ce.intensity=Qe*hi*(1.45+Math.sin(ge*11)*.05+Math.sin(ge*3.7)*.08)},setTheme:te}}const $c=new R,Hx=new Yt,Yc=new R;class sl extends at{constructor(e=document.createElement("div")){super(),this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element instanceof Element&&t.element.parentNode!==null&&t.element.parentNode.removeChild(t.element)})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}}sl.prototype.isCSS3DObject=!0;class Gx extends sl{constructor(e){super(e),this.rotation2D=0}copy(e,t){return super.copy(e,t),this.rotation2D=e.rotation2D,this}}Gx.prototype.isCSS3DSprite=!0;const _n=new We,Vx=new We;class Wx{constructor(e={}){const t=this;let n,i,r,o;const a={camera:{fov:0,style:""},objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l;const c=document.createElement("div");c.style.transformStyle="preserve-3d",c.style.pointerEvents="none",l.appendChild(c),this.getSize=function(){return{width:n,height:i}},this.render=function(p,v){const x=v.projectionMatrix.elements[5]*o;a.camera.fov!==x&&(l.style.perspective=v.isPerspectiveCamera?x+"px":"",a.camera.fov=x),p.autoUpdate===!0&&p.updateMatrixWorld(),v.parent===null&&v.updateMatrixWorld();let g,m;v.isOrthographicCamera&&(g=-(v.right+v.left)/2,m=(v.top+v.bottom)/2);const _=(v.isOrthographicCamera?"scale("+x+")translate("+u(g)+"px,"+u(m)+"px)"+h(v.matrixWorldInverse):"translateZ("+x+"px)"+h(v.matrixWorldInverse))+"translate("+r+"px,"+o+"px)";a.camera.style!==_&&(c.style.transform=_,a.camera.style=_),f(p,p,v)},this.setSize=function(p,v){n=p,i=v,r=n/2,o=i/2,l.style.width=p+"px",l.style.height=v+"px",c.style.width=p+"px",c.style.height=v+"px"};function u(p){return Math.abs(p)<1e-10?0:p}function h(p){const v=p.elements;return"matrix3d("+u(v[0])+","+u(-v[1])+","+u(v[2])+","+u(v[3])+","+u(v[4])+","+u(-v[5])+","+u(v[6])+","+u(v[7])+","+u(v[8])+","+u(-v[9])+","+u(v[10])+","+u(v[11])+","+u(v[12])+","+u(-v[13])+","+u(v[14])+","+u(v[15])+")"}function d(p){const v=p.elements;return"translate(-50%,-50%)"+("matrix3d("+u(v[0])+","+u(v[1])+","+u(v[2])+","+u(v[3])+","+u(-v[4])+","+u(-v[5])+","+u(-v[6])+","+u(-v[7])+","+u(v[8])+","+u(v[9])+","+u(v[10])+","+u(v[11])+","+u(v[12])+","+u(v[13])+","+u(v[14])+","+u(v[15])+")")}function f(p,v,x,g){if(p.isCSS3DObject){p.onBeforeRender(t,v,x);let m;p.isCSS3DSprite?(_n.copy(x.matrixWorldInverse),_n.transpose(),p.rotation2D!==0&&_n.multiply(Vx.makeRotationZ(p.rotation2D)),p.matrixWorld.decompose($c,Hx,Yc),_n.setPosition($c),_n.scale(Yc),_n.elements[3]=0,_n.elements[7]=0,_n.elements[11]=0,_n.elements[15]=1,m=d(_n)):m=d(p.matrixWorld);const S=p.element,_=a.objects.get(p);if(_===void 0||_.style!==m){S.style.transform=m;const M={style:m};a.objects.set(p,M)}S.style.display=p.visible?"":"none",S.parentNode!==c&&c.appendChild(S),p.onAfterRender(t,v,x)}for(let m=0,S=p.children.length;m<S;m++)f(p.children[m],v,x)}}}const yi=400,qx=Math.round(2.08*yi),Xx=Math.round(1.56*yi),jx=[{id:"ps-portfolio",title:"PS-Linux 3D Supercomputer Portfolio",org:"Personal Project",period:"2026",metrics:["Three.js + GLSL","4 CRT Games","Web Audio EQ"],summary:"Procedural 3D supercomputer mainframe console with custom CRT shaders, UNIX shell, synth music deck with Bass/Treble EQ, arcade games, and in-screen browser.",tech:["TypeScript","Three.js","GLSL","Vite","Web Audio API"],url:"https://github.com/pushpendraSS/pss_portfolio",repoUrl:"https://github.com/pushpendraSS/pss_portfolio"},{id:"buddy-loan",title:"Buddy Loan — High-Scale Fintech Platform",org:"Buddy Loan · Associate Technical Manager",period:"2025 – Present",metrics:["100k+ Daily APIs","4Cr+ Users","-40–50% Latency","-30–40% Infra Cost"],summary:"Led core architecture revamp, Core PHP to Slim framework migration, AWS → GCP cloud migration, DB partitioning, and offline credit bureau report generation.",tech:["PHP (Slim)","Node.js","MySQL","Redis","GCP","AWS"],url:"https://www.buddyloan.com/"},{id:"banksathi",title:"BankSathi — Multi-Bank Lending & Payout APIs",org:"BankSathi · Sr. Software Developer",period:"2022 – 2025",metrics:["100k+ Daily APIs","20–30L Users","+40% Engagement"],summary:"Built secure fintech APIs integrating Axis, SBI, Kotak, and SCB for lending, credit checks, OTP authentication, payouts, and event-driven notifications.",tech:["Node.js","Express.js","React.js","Next.js","Redis","MySQL"],url:"https://www.banksathi.com/"},{id:"byjus-btc",title:"BYJU'S Tuition Centre (BTC) Locator & Registration",org:"BYJU'S · Software Engineer",period:"2021 – 2022",metrics:["High-Traffic APIs","Geo Centre Locator"],summary:"Migrated legacy systems to Laravel + React and deployed high-scale student registration modules with location-based tuition centre discovery.",tech:["Laravel","React.js","PHP","JavaScript","Location Services"],url:"https://byjus.com/btc/"},{id:"siliconindia",title:"Siliconindia — High-Performance CMS & Monitoring",org:"Siliconindia · Software Developer",period:"2019 – 2021",metrics:["10+ Projects","36+ Deployments","~90% Faster"],summary:"Architected custom CMS platforms and real-time monitoring tools while cutting page and query latency by ~90% across production sites.",tech:["PHP","CodeIgniter","WordPress","MySQL","JavaScript"],url:"https://www.siliconindia.com/"}],Jc=[{videoId:"jfKfPfyJRdk",title:"lofi hip hop radio — beats to relax/study to",channel:"Lofi Girl",category:"lofi",badge:"LIVE"},{videoId:"4xDzrJKXOOY",title:"synthwave radio — beats to chill/game to",channel:"Lofi Girl",category:"synth",badge:"LIVE"},{videoId:"5yx6BWlEVcY",title:"Chillhop Radio — jazzy & lofi hip hop beats",channel:"Chillhop Music",category:"lofi",badge:"LIVE"},{videoId:"xRPjKQtRXR8",title:"Earth Live from Space (ISS HD Feed)",channel:"NASA / Space",category:"space",badge:"LIVE"},{videoId:"F2FmTdLtb_4",title:"System Design Concepts Course & Interview Prep",channel:"freeCodeCamp.org",category:"sysdesign",badge:"COURSE"},{videoId:"i53Gi_K3o7I",title:"System Design in 20 Minutes — Core Architecture",channel:"NeetCode",category:"sysdesign",badge:"20:00"},{videoId:"SqcY0GlETPk",title:"React Tutorial for Beginners — Full Walkthrough",channel:"Programming with Mosh",category:"tech",badge:"GUIDE"},{videoId:"Oe421EPjeBE",title:"Node.js and Express.js — Full Backend Course",channel:"freeCodeCamp.org",category:"tech",badge:"COURSE"},{videoId:"jgpVdJB2sKQ",title:"Redis Crash Course — Caching & Pub/Sub",channel:"Web Dev Simplified",category:"sysdesign",badge:"CACHE"},{videoId:"gAkwW2tuIqE",title:"Docker in 100 Seconds — Containers Explained",channel:"Fireship",category:"tech",badge:"02:00"},{videoId:"MVPTGNGiI-4",title:"Cyberpunk Synthwave / Darkwave Coding Mix",channel:"Lofi & Synth",category:"synth",badge:"MIX"},{videoId:"Na0w3Mz46GA",title:"Asian Lofi Radio — Late Night Coding Beats",channel:"Lofi Girl",category:"lofi",badge:"LIVE"},{videoId:"7nosDKb0HlU",title:"Chillhop Essentials — Focus Instrumental Mix",channel:"Chillhop Music",category:"lofi",badge:"LIVE"},{videoId:"dQw4w9WgXcQ",title:"Rick Astley — Never Gonna Give You Up (4K)",channel:"Rick Astley",category:"synth",badge:"CLASSIC"}],$x=[{key:"all",label:"ALL"},{key:"lofi",label:"CODING & LOFI"},{key:"sysdesign",label:"SYSTEM DESIGN"},{key:"tech",label:"TECH & BACKEND"},{key:"synth",label:"SYNTHWAVE"},{key:"space",label:"SPACE LIVE"}];function Yx(s,e,t,n){const i=new ur,r=new Gt(48,s/e,.1*yi,100*yi),o=new Wx;o.setSize(s,e),o.domElement.className="crt-youtube-layer",o.domElement.style.display="none",document.body.appendChild(o.domElement);const a=new $t;i.add(a);const l=document.createElement("div");l.className="crt-yt-shell crt-browser-shell",l.style.width=`${qx}px`,l.style.height=`${Xx}px`,l.addEventListener("wheel",j=>j.stopPropagation(),{passive:!0}),l.addEventListener("touchmove",j=>j.stopPropagation(),{passive:!0});const c=document.createElement("div");c.className="crt-yt-header crt-browser-topbar";const u=document.createElement("div");u.className="crt-browser-tabs";const h=document.createElement("button");h.type="button",h.className="crt-yt-chip crt-tab-btn",h.textContent="PROJECTS";const d=document.createElement("button");d.type="button",d.className="crt-yt-chip crt-tab-btn",d.textContent="YOUTUBE";const f=document.createElement("a");f.className="crt-yt-chip crt-tab-btn",f.href="https://github.com/pushpendraSS",f.target="_blank",f.rel="noopener noreferrer",f.textContent="GITHUB ↗",u.append(h,d,f);const p=document.createElement("form");p.className="crt-browser-addr-form";const v=document.createElement("input");v.type="text",v.className="crt-yt-input crt-browser-addr",v.placeholder="ps://projects, ps://youtube, or any URL...",v.setAttribute("aria-label","Browser URL or YouTube link"),v.addEventListener("keydown",j=>{j.stopPropagation(),j.key==="Escape"&&be()}),p.appendChild(v);const x=document.createElement("div");x.className="crt-yt-vol";const g=document.createElement("button");g.type="button",g.className="crt-yt-chip",g.title="Mute / Unmute speakers",g.addEventListener("click",j=>{j.stopPropagation(),zr(!1)});const m=document.createElement("button");m.type="button",m.className="crt-yt-chip",m.textContent="−",m.title="Volume Down",m.addEventListener("click",j=>{j.stopPropagation(),ti(-10,!1)});const S=document.createElement("span");S.className="crt-yt-vol-readout";const _=document.createElement("button");_.type="button",_.className="crt-yt-chip",_.textContent="+",_.title="Volume Up",_.addEventListener("click",j=>{j.stopPropagation(),ti(10,!1)}),x.append(g,m,S,_);const M=document.createElement("button");M.type="button",M.className="crt-yt-close",M.textContent="× EXIT",M.title="Close browser and return to terminal (Esc)",M.addEventListener("click",j=>{j.stopPropagation(),be()}),c.append(u,p,x,M);const P=document.createElement("div");P.className="crt-yt-viewport crt-browser-viewport";const b=document.createElement("div");b.className="crt-scroll-page crt-projects-page";const I=document.createElement("div");I.className="crt-page-hero",I.innerHTML=`
    <div class="crt-page-kicker">// PS-NET :: FEATURED PRODUCTION PROJECTS</div>
    <div class="crt-page-sub">Scroll to explore Pushpender's production systems &amp; open live previews or repos.</div>
  `,b.appendChild(I);const X=document.createElement("div");X.className="crt-projects-list";for(const j of jx){const ye=document.createElement("article");ye.className="crt-proj-card";const Ve=document.createElement("div");Ve.className="crt-proj-head",Ve.innerHTML=`
      <div>
        <h3 class="crt-proj-title">${j.title}</h3>
        <div class="crt-proj-org">${j.org} · ${j.period}</div>
      </div>
    `;const ke=document.createElement("div");ke.className="crt-proj-metrics";for(const V of j.metrics){const Q=document.createElement("span");Q.className="crt-proj-metric",Q.textContent=V,ke.appendChild(Q)}const je=document.createElement("p");je.className="crt-proj-desc",je.textContent=j.summary;const qe=document.createElement("div");qe.className="crt-proj-tech";for(const V of j.tech){const Q=document.createElement("span");Q.textContent=V,qe.appendChild(Q)}const et=document.createElement("div");et.className="crt-proj-actions";const dt=document.createElement("button");dt.type="button",dt.className="crt-yt-chip crt-proj-btn",dt.textContent="OPEN IN CRT",dt.addEventListener("click",V=>{V.stopPropagation(),re(j.url,j.title)});const lt=document.createElement("a");lt.className="crt-yt-chip crt-proj-btn",lt.href=j.url,lt.target="_blank",lt.rel="noopener noreferrer",lt.textContent="OPEN NEW TAB ↗",et.append(dt,lt),ye.append(Ve,ke,je,qe,et),X.appendChild(ye)}b.appendChild(X);const z=document.createElement("div");z.className="crt-scroll-page crt-tube-page";const L=document.createElement("div");L.className="crt-tube-toolbar";const Z=document.createElement("form");Z.className="crt-tube-search-form";const U=document.createElement("input");U.type="text",U.className="crt-yt-input crt-tube-search",U.placeholder="Search feed or paste any YouTube URL / ID & press Enter...",U.setAttribute("aria-label","Search YouTube feed or paste link"),U.addEventListener("keydown",j=>{j.stopPropagation(),j.key==="Escape"&&be()});const O=document.createElement("button");O.type="submit",O.className="crt-yt-chip",O.textContent="GO";const $=document.createElement("a");$.className="crt-yt-chip",$.href="https://www.youtube.com",$.target="_blank",$.rel="noopener noreferrer",$.textContent="YT.COM ↗",Z.append(U,O,$);const W=document.createElement("div");W.className="crt-tube-cats";let J="all",oe="",Ee=[];const Ne=[];for(const j of $x){const ye=document.createElement("button");ye.type="button",ye.className="crt-yt-chip crt-cat-btn",ye.textContent=j.label,j.key==="all"&&ye.classList.add("is-active"),ye.addEventListener("click",Ve=>{Ve.stopPropagation(),J=j.key,Ne.forEach(ke=>ke.classList.remove("is-active")),ye.classList.add("is-active"),ie()}),Ne.push(ye),W.appendChild(ye)}L.append(Z,W);const ce=document.createElement("div");ce.className="crt-tube-player-stage",ce.style.display="none";const Me=document.createElement("iframe");Me.className="crt-tube-iframe",Me.title="YouTube player inside supercomputer CRT",Me.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",Me.allowFullscreen=!0,Me.referrerPolicy="strict-origin-when-cross-origin";const ne=document.createElement("div");ne.className="crt-tube-player-meta";const B=document.createElement("span");B.className="crt-tube-now-title";const ee=document.createElement("div");ee.className="crt-tube-player-actions";const C=document.createElement("a");C.className="crt-yt-chip",C.target="_blank",C.rel="noopener noreferrer",C.textContent="WATCH ON YT ↗";const K=document.createElement("button");K.type="button",K.className="crt-yt-chip",K.textContent="STOP VIDEO",K.addEventListener("click",j=>{j.stopPropagation(),De()}),ee.append(C,K),ne.append(B,ee),ce.append(Me,ne);const ue=document.createElement("div");ue.className="crt-tube-section-label",ue.textContent="// SCROLLABLE VIDEO FEED — CLICK ANY VIDEO TO PLAY";const se=document.createElement("div");se.className="crt-tube-grid",z.append(L,ce,ue,se);const xe=document.createElement("div");xe.className="crt-web-page";const Fe=document.createElement("div");Fe.className="crt-web-banner";const G=document.createElement("span");G.textContent="Note: Some external sites block iframe embeds — use Open New Tab if blank.";const D=document.createElement("a");D.className="crt-yt-chip",D.target="_blank",D.rel="noopener noreferrer",D.textContent="OPEN NEW TAB ↗",Fe.append(G,D);const H=document.createElement("iframe");H.className="crt-web-iframe",H.title="CRT Web Browser Viewport",H.referrerPolicy="no-referrer",xe.append(Fe,H);const w=document.createElement("div");w.className="crt-yt-scanlines",w.setAttribute("aria-hidden","true"),P.append(b,z,xe,w),l.append(c,P);const F=new sl(l);F.rotation.y=Math.PI,F.position.set(0,0,-.05*yi),F.visible=!1,a.add(F);let T=!1,y=null;function Y(j){b.style.display=j==="projects"?"flex":"none",z.style.display=j==="youtube"?"flex":"none",xe.style.display=j==="web"?"flex":"none",h.classList.toggle("is-active",j==="projects"),d.classList.toggle("is-active",j==="youtube"),j!=="youtube"&&De(),j!=="web"&&(H.src="about:blank")}function ie(){se.innerHTML="";const j=[...Ee,...Jc],ye=oe.trim().toLowerCase(),Ve=j.filter(ke=>{const je=J==="all"||ke.category===J,qe=!ye||ke.title.toLowerCase().includes(ye)||ke.channel.toLowerCase().includes(ye)||ke.videoId.toLowerCase().includes(ye);return je&&qe});if(Ve.length===0){const ke=document.createElement("div");ke.className="crt-tube-empty";const je=`https://www.youtube.com/results?search_query=${encodeURIComponent(oe)}`;ke.innerHTML=`
        <div>No matching videos in local CRT feed for "${oe}".</div>
        <div style="margin-top:8px;">Paste any YouTube URL/ID above to stream directly, or:</div>
      `;const qe=document.createElement("a");qe.className="crt-yt-chip",qe.href=je,qe.target="_blank",qe.rel="noopener noreferrer",qe.textContent=`SEARCH "${oe.toUpperCase()}" ON YOUTUBE ↗`,qe.style.marginTop="8px",ke.appendChild(qe),se.appendChild(ke);return}for(const ke of Ve){const je=document.createElement("button");je.type="button",je.className="crt-tube-card",y===ke.videoId&&je.classList.add("is-playing");const qe=document.createElement("div");qe.className="crt-tube-thumb-wrap";const et=document.createElement("img");et.className="crt-tube-thumb",et.src=`https://i.ytimg.com/vi/${ke.videoId}/hqdefault.jpg`,et.alt=ke.title,et.loading="lazy";const dt=document.createElement("span");dt.className=ke.badge==="LIVE"?"crt-tube-badge is-live":"crt-tube-badge",dt.textContent=ke.badge,qe.append(et,dt);const lt=document.createElement("div");lt.className="crt-tube-info";const V=document.createElement("div");V.className="crt-tube-card-title",V.textContent=ke.title;const Q=document.createElement("div");Q.className="crt-tube-card-ch",Q.textContent=ke.channel,lt.append(V,Q),je.append(qe,lt),je.addEventListener("click",de=>{de.stopPropagation(),Se(ke.videoId,void 0,ke.title)}),se.appendChild(je)}}function he(j,ye=[]){if(!(!T||!y||!Me.contentWindow))try{Me.contentWindow.postMessage(JSON.stringify({event:"command",func:j,args:ye}),"*")}catch{}}function me(j,ye){g.textContent=ye||j===0?"MUTE":"SPK",g.classList.toggle("is-muted",ye||j===0),S.textContent=`${ye?0:j}%`,!(!T||!y)&&(ye||j===0?he("mute"):(he("unMute"),he("setVolume",[j])))}const Ie=sn();me(Ie.volume,Ie.muted),wh(({volume:j,muted:ye})=>me(j,ye)),Me.addEventListener("load",()=>{if(!T||!y)return;const j=sn();window.setTimeout(()=>me(j.volume,j.muted),650),window.setTimeout(()=>me(j.volume,j.muted),1500)});function Se(j,ye,Ve){y=j;const ke=sn(),je=new URLSearchParams({autoplay:"1",rel:"0",modestbranding:"1",playsinline:"1",enablejsapi:"1",origin:window.location.origin});(ke.muted||ke.volume===0)&&je.set("mute","1"),ye&&ye>0&&je.set("start",String(ye)),Me.src=`https://www.youtube.com/embed/${encodeURIComponent(j)}?${je.toString()}`,ce.style.display="flex",B.textContent=Ve||`YouTube Video [${j}]`,C.href=`https://www.youtube.com/watch?v=${encodeURIComponent(j)}`,v.value=`ps://youtube/watch?v=${j}`,Jc.some(et=>et.videoId===j)||Ee.some(et=>et.videoId===j)||Ee.unshift({videoId:j,title:Ve||`Custom Stream (${j})`,channel:"Loaded via Terminal",category:"tech",badge:"CUSTOM"}),ie(),z.scrollTo({top:0,behavior:"smooth"})}function De(){y=null,Me.src="about:blank",ce.style.display="none",ie()}function Ae(){T=!0,F.visible=!0,o.domElement.style.display="block",document.documentElement.dataset.youtubeOpen="true";const j=document.getElementById("textarea");(j instanceof HTMLInputElement||j instanceof HTMLTextAreaElement)&&j.blur(),t==null||t()}function N(){Ae(),Y("projects"),v.value="ps://projects",b.scrollTop=0}function ve(j,ye,Ve){Ae(),Y("youtube"),ie(),j?Se(j,ye,Ve):v.value="ps://youtube"}function re(j,ye){const Ve=j.trim();if(!Ve){N();return}if(Ve==="ps://projects"||Ve.toLowerCase()==="projects"){N();return}if(Ve==="ps://youtube"||Ve.toLowerCase()==="youtube"){ve();return}const ke=La(Ve);if(ke){ve(ke.videoId,ke.startSeconds,ke.label);return}const je=/^https?:\/\//i.test(Ve)?Ve:`https://${Ve}`;Ae(),Y("web"),v.value=je,D.href=je,G.textContent=ye?`${ye} — if site blocks iframe embed, click Open New Tab ↗`:"External web preview — if site blocks iframe embed, click Open New Tab ↗",H.src=je}function be(){T&&(T=!1,De(),H.src="about:blank",F.visible=!1,o.domElement.style.display="none",document.documentElement.dataset.youtubeOpen="false",n==null||n())}h.addEventListener("click",j=>{j.stopPropagation(),N()}),d.addEventListener("click",j=>{j.stopPropagation(),ve()}),p.addEventListener("submit",j=>{j.preventDefault(),j.stopPropagation(),re(v.value),v.blur()}),U.addEventListener("input",()=>{oe=U.value,ie()}),Z.addEventListener("submit",j=>{j.preventDefault(),j.stopPropagation();const ye=U.value.trim();if(!ye)return;const Ve=La(ye);Ve?(Se(Ve.videoId,Ve.startSeconds,Ve.label),U.value="",oe="",U.blur()):(oe=ye,ie())}),window.addEventListener("crt-youtube-command",j=>{const ye=j.detail;ye&&(ye.action==="play"?ve(ye.videoId,ye.startSeconds,ye.label):ye.action==="browse"?ve():ye.action==="stop"&&be())}),window.addEventListener("crt-browser-command",j=>{const ye=j.detail;ye&&(ye.action==="open"?re(ye.target||"ps://projects"):ye.action==="close"&&be())}),window.addEventListener("keydown",j=>{T&&j.key==="Escape"&&(j.preventDefault(),be())});function we(j,ye){r.aspect=j/ye,r.updateProjectionMatrix(),o.setSize(j,ye)}function Ge(j,ye,Ve,ke){if(!T)return;const je=Math.max(0,Math.min(1,ke)),qe=Ve>.05&&je>.04;if(o.domElement.style.opacity=`${Ve}`,o.domElement.style.visibility=qe?"visible":"hidden",l.style.pointerEvents=qe?"auto":"none",!!qe){if(je<.995){const et=Math.max(0,Math.min(1,(je-.42)/.58)),dt=Math.max(0,Math.min(1,je/.42)),lt=.02+.98*(et*et*(3-2*et)),V=.02+.98*(dt*dt);P.style.transform=`scale(${V.toFixed(3)}, ${lt.toFixed(3)})`,c.style.opacity=`${Math.min(1,et*1.4)}`}else P.style.transform="",c.style.opacity="1";r.fov=j.fov,r.aspect=j.aspect,r.position.copy(j.position).multiplyScalar(yi),r.quaternion.copy(j.quaternion),r.updateProjectionMatrix(),a.position.copy(ye.position).multiplyScalar(yi),a.quaternion.copy(ye.quaternion),o.render(i,r)}}return ie(),{openProjects:N,openYouTube:ve,openUrl:re,close:be,isActive:()=>T,isStreamingAudio:()=>T&&y!==null,resize:we,tick:Ge}}function gn(s,e,t){const n=(s-e[0])/(e[1]-e[0])*(t[1]-t[0])+t[0];if(t[0]<t[1]){if(n<t[0])return t[0];if(n>t[1])return t[1]}else{if(n>t[0])return t[0];if(n<t[1])return t[1]}return n}let Bh=document.documentElement.clientHeight,Jn=window.scrollY/document.documentElement.clientHeight;window.addEventListener("scroll",()=>{Jn=window.scrollY/Bh},{passive:!0});function Jx(){Ux(s=>{const e=new Nx,t=window.location.hash;if(t&&t.toLowerCase()==="#debug"){e.showPanel(0),document.body.appendChild(e.dom);const E=document.getElementById("textarea");E.style.zIndex="3",E.style.opacity="1"}const n=document.querySelector("canvas.webgl");n||console.error("no canvas");const i={width:document.documentElement.clientWidth,height:window.innerHeight,portraitOffset:gn(window.innerHeight/document.documentElement.clientWidth,[.75,1.85],[0,1.85])},r=new ur;r.fog=new qr(264455,.055);const o=new oh(8978384,.42);r.add(o);const a=new nh(16777215,6056819,0);r.add(a);const l=new _a(14221294,1.15);l.position.set(2.5,4,-3.5),r.add(l);const c=new _a(58879,.85);c.position.set(-4,2,3),r.add(c);const u=new Za(1483594,.85,9);u.position.set(0,-2.1,-1.5),r.add(u);const h=new Gt(48,i.width/i.height,.1,100);h.position.set(0,0,-2.6),h.rotation.set(-Math.PI,0,Math.PI),r.add(h);const d={computerHeight:.75,computerAngle:-Math.PI*.18,computerHorizontal:-.35};let f=null,p=null;function v(E){E.pointerType!=="mouse"&&(f=null,x.x=0,x.y=0)}const x={x:0,y:0},g=new Sy,m=new pe;function S(E){const k=n.getBoundingClientRect();m.x=(E.clientX-k.left)/k.width*2-1,m.y=-((E.clientY-k.top)/k.height)*2+1}const _=new ut({canvas:n,alpha:!0,antialias:!0});_.setClearColor(0,0),_.setSize(i.width,i.height),_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.outputEncoding=Sn;let M;function P(E,k){h.aspect=E/k,h.updateProjectionMatrix(),_.setSize(E,k),M==null||M.resize(E,k)}window.addEventListener("resize",()=>{Bh=document.documentElement.clientHeight,i.width=document.documentElement.clientWidth,i.height=window.innerHeight,P(i.width,i.height),i.portraitOffset=gn(i.height/i.width,[.75,1.85],[0,1.85])},{passive:!0});const b=Px(s,_),I=Ox(b.screenRenderEngine.material,s.environmentMapTexture);r.add(I.group),M=Yx(i.width,i.height,()=>{ao(),window.dispatchEvent(new CustomEvent("crt-game-command",{detail:{action:"stop"}})),b.screenRenderEngine.isPoweredOn()||Ce(!0)}),window.addEventListener("crt-game-command",E=>{const k=E.detail;(k==null?void 0:k.action)==="start"&&(M!=null&&M.isActive()&&M.close(),b.screenRenderEngine.isPoweredOn()||Ce(!0))});function X(E){const k=E==="light";r.fog=new qr(k?15922675:264455,k?.032:.055),k?(o.color.setHex(16777215),o.intensity=.18,a.color.setHex(16777215),a.groundColor.setHex(6583435),a.intensity=.72,l.color.setHex(16777215),l.intensity=.85,c.color.setHex(14412542),c.intensity=.48,u.color.setHex(9741240),u.intensity=.12):(o.color.setHex(8978384),o.intensity=.42,a.intensity=0,l.color.setHex(14221294),l.intensity=1.15,c.color.setHex(58879),c.intensity=.85,u.color.setHex(1483594),u.intensity=.85),I.setTheme(E),b.setTheme(E)}X(ln()),nl(X);const z=document.getElementById("crt-hardware-hud"),L=document.getElementById("crt-term-scroll-hud"),Z=document.getElementById("mobile-fab-bar"),U=document.getElementById("mobile-open-console-btn"),O=document.getElementById("mobile-console-close"),$=document.getElementById("mobile-music-btn"),W=document.getElementById("mobile-music-icon"),J=document.getElementById("mobile-eq-btn"),oe=document.getElementById("mobile-pwr-btn"),Ee=document.getElementById("mobile-term-up"),Ne=document.getElementById("mobile-term-down"),ce=document.getElementById("mobile-cmd-dock"),Me=document.getElementById("mobile-cmd-form"),ne=document.getElementById("mobile-cmd-input"),B=document.getElementById("mobile-hist-up"),ee=document.getElementById("mobile-hist-down"),C=Array.from(document.querySelectorAll("[data-quick-cmd]")),K=document.getElementById("crt-mobile-gamepad"),ue=Array.from(document.querySelectorAll("[data-game-key]")),se=document.getElementById("term-scroll-up"),xe=document.getElementById("term-scroll-down");function Fe(E){ce&&(ce.dataset.open=E?"true":"false"),U&&U.setAttribute("aria-expanded",E?"true":"false"),E&&fe(!1)}U==null||U.addEventListener("click",E=>{E.stopPropagation();const k=(ce==null?void 0:ce.dataset.open)==="true";Fe(!k)}),O==null||O.addEventListener("click",E=>{E.stopPropagation(),Fe(!1)}),$==null||$.addEventListener("click",E=>{E.stopPropagation(),Vs()}),J==null||J.addEventListener("click",E=>{E.stopPropagation();const k=(Ie==null?void 0:Ie.dataset.open)==="true";k||Fe(!1),fe(!k)}),oe==null||oe.addEventListener("click",E=>{E.stopPropagation(),Oe()}),Me==null||Me.addEventListener("submit",E=>{E.preventDefault(),E.stopPropagation();const k=(ne==null?void 0:ne.value.trim())||"";k&&(window.dispatchEvent(new CustomEvent("crt-run-command",{detail:{cmd:k}})),ne&&(ne.value="",ne.blur()),Fe(!1))}),B==null||B.addEventListener("click",E=>{E.stopPropagation(),window.dispatchEvent(new CustomEvent("crt-history-step",{detail:{dir:-1,targetInput:!0}}))}),ee==null||ee.addEventListener("click",E=>{E.stopPropagation(),window.dispatchEvent(new CustomEvent("crt-history-step",{detail:{dir:1,targetInput:!0}}))}),C.forEach(E=>{E.addEventListener("click",k=>{k.stopPropagation();const q=E.dataset.quickCmd;q&&(window.dispatchEvent(new CustomEvent("crt-run-command",{detail:{cmd:q}})),Fe(!1))})}),ue.forEach(E=>{const k=E.dataset.gameKey;if(!k)return;const q=Le=>{window.dispatchEvent(new CustomEvent("crt-game-input",{detail:{code:k,pressed:Le}}))};E.addEventListener("pointerdown",Le=>{Le.preventDefault(),Le.stopPropagation(),q(!0)});const te=Le=>{Le.stopPropagation(),q(!1)};E.addEventListener("pointerup",te),E.addEventListener("pointerleave",te),E.addEventListener("pointercancel",te),E.addEventListener("click",Le=>Le.stopPropagation())});function G(E,k){if(!E)return;let q;const te=()=>{window.dispatchEvent(new CustomEvent("crt-terminal-scroll",{detail:{lines:k}}))},Le=()=>{q!==void 0&&(window.clearInterval(q),q=void 0)};E.addEventListener("pointerdown",ze=>{ze.stopPropagation(),te(),Le(),q=window.setInterval(te,95)}),E.addEventListener("pointerup",Le),E.addEventListener("pointerleave",Le),E.addEventListener("pointercancel",Le),E.addEventListener("click",ze=>ze.stopPropagation())}G(se,-2),G(xe,2),G(Ee,-2),G(Ne,2);const D=document.getElementById("crt-power-btn"),H=document.getElementById("crt-power-label"),w=document.getElementById("crt-speaker-hud"),F=document.getElementById("spk-mute-btn"),T=document.getElementById("spk-vol-down"),y=document.getElementById("spk-vol-up"),Y=document.getElementById("spk-vol-label"),ie=document.getElementById("spk-music-btn"),he=document.getElementById("spk-music-icon"),me=document.getElementById("spk-eq-btn"),Ie=document.getElementById("crt-eq-drawer"),Se=document.getElementById("eq-reset-btn"),De=document.getElementById("eq-close-btn"),Ae=document.getElementById("music-prev-btn"),N=document.getElementById("music-toggle-btn"),ve=document.getElementById("music-next-btn"),re=document.getElementById("music-play-icon"),be=document.getElementById("music-track-name"),we=document.getElementById("eq-bass-slider"),Ge=document.getElementById("eq-treble-slider"),j=document.getElementById("eq-vol-slider"),ye=document.getElementById("eq-vol-val"),Ve=document.getElementById("eq-mute-btn"),ke=document.getElementById("eq-bass-val"),je=document.getElementById("eq-treble-val"),qe=document.getElementById("eq-bass-down"),et=document.getElementById("eq-bass-up"),dt=document.getElementById("eq-treble-down"),lt=document.getElementById("eq-treble-up"),V=Array.from(document.querySelectorAll("#spk-vol-bars .spk-bar"));let Q;function de(E){return`${E>0?"+":""}${E}dB`}function fe(E){Ie&&(Ie.dataset.open=E?"true":"false"),me&&me.setAttribute("aria-expanded",E?"true":"false"),J&&J.setAttribute("aria-expanded",E?"true":"false")}function ae(E){const k=E.muted||E.volume===0;w&&(w.dataset.muted=k?"true":"false",w.dataset.playing=E.musicPlaying?"true":"false"),F&&F.setAttribute("aria-pressed",k?"true":"false"),Y&&(Y.textContent=k?"MUTE":`${E.volume}%`),j&&(j.value=String(k?0:E.volume)),ye&&(ye.textContent=k?"MUTE":`${E.volume}%`),Ve&&(Ve.textContent=k?"🔇":"🔊");const q=k?0:Math.ceil(E.volume/100*5);V.forEach((Le,ze)=>{Le.classList.toggle("is-lit",ze<q)});const te=E.musicPlaying?"❚❚":"▶";he&&(he.textContent=te),W&&(W.textContent=te),re&&(re.textContent=te),ie&&ie.setAttribute("aria-pressed",E.musicPlaying?"true":"false"),$&&($.setAttribute("aria-pressed",E.musicPlaying?"true":"false"),$.classList.toggle("is-playing",E.musicPlaying)),N&&N.setAttribute("aria-pressed",E.musicPlaying?"true":"false"),be&&(be.textContent=E.track.name),we&&(we.value=String(E.bass)),Ge&&(Ge.value=String(E.treble)),ke&&(ke.textContent=de(E.bass)),je&&(je.textContent=de(E.treble))}ae(sn()),wh(E=>ae(E)),j==null||j.addEventListener("input",()=>{no(Number(j.value),!1)}),Ve==null||Ve.addEventListener("click",E=>{E.stopPropagation(),zr(!0)}),ie==null||ie.addEventListener("click",E=>{E.stopPropagation(),Vs()}),me==null||me.addEventListener("click",E=>{E.stopPropagation();const k=(Ie==null?void 0:Ie.dataset.open)==="true";fe(!k)}),De==null||De.addEventListener("click",E=>{E.stopPropagation(),fe(!1)}),Se==null||Se.addEventListener("click",E=>{E.stopPropagation(),_h()}),Ae==null||Ae.addEventListener("click",E=>{E.stopPropagation(),Mh()}),N==null||N.addEventListener("click",E=>{E.stopPropagation(),Vs()}),ve==null||ve.addEventListener("click",E=>{E.stopPropagation(),bh()}),we==null||we.addEventListener("input",()=>{io(Number(we.value))}),Ge==null||Ge.addEventListener("input",()=>{so(Number(Ge.value))}),qe==null||qe.addEventListener("click",E=>{E.stopPropagation(),ro(-2)}),et==null||et.addEventListener("click",E=>{E.stopPropagation(),ro(2)}),dt==null||dt.addEventListener("click",E=>{E.stopPropagation(),oo(-2)}),lt==null||lt.addEventListener("click",E=>{E.stopPropagation(),oo(2)}),window.addEventListener("crt-eq-toggle",E=>{const k=E.detail,q=(Ie==null?void 0:Ie.dataset.open)==="true";fe((k==null?void 0:k.open)??!q)}),F==null||F.addEventListener("click",E=>{E.stopPropagation(),zr(!0)}),T==null||T.addEventListener("click",E=>{E.stopPropagation(),ti(-10,!0)}),y==null||y.addEventListener("click",E=>{E.stopPropagation(),ti(10,!0)}),V.forEach(E=>{E.addEventListener("click",k=>{k.stopPropagation();const q=Number(E.dataset.level||"0");no(q,!0)})});function le(E){D&&(D.dataset.power=E?"on":"off",D.setAttribute("aria-pressed",E?"true":"false")),oe&&(oe.dataset.power=E?"on":"off",oe.setAttribute("aria-pressed",E?"true":"false")),H&&(H.textContent=E?"CRT PWR: ON":"CRT PWR: OFF")}function Ce(E,k=!1){Q&&(window.clearTimeout(Q),Q=void 0),k||Jy(E),b.screenRenderEngine.setPower(E),le(E),E||(ao(),M!=null&&M.isActive()&&window.setTimeout(()=>{b.screenRenderEngine.isPoweredOn()||M==null||M.close()},360))}function Oe(){const E=!b.screenRenderEngine.isPoweredOn();Ce(E)}function He(){Ce(!1),Q=window.setTimeout(()=>{Ce(!0)},750)}le(!0),D&&D.addEventListener("click",E=>{E.stopPropagation(),Oe()}),window.addEventListener("crt-power-command",E=>{const k=E.detail;k&&(k.action==="off"?Ce(!1):k.action==="on"?Ce(!0):k.action==="toggle"?Oe():k.action==="reboot"&&He())});const ot=[I.powerBtnMesh,I.volDownBtnMesh,I.volUpBtnMesh,I.muteBtnMesh];n.addEventListener("pointermove",E=>{if(v(E),f)x.x+=(E.clientX-f.x)/(window.innerWidth*.5),x.x=gn(x.x,[-1,1],[-1,1]),x.y+=(E.clientY-f.y)/(window.innerHeight*.5),x.y=gn(x.y,[-1,1],[-1,1]),f={x:E.clientX,y:E.clientY};else if(E.pointerType==="mouse"){S(E),g.setFromCamera(m,h);const k=g.intersectObjects(ot,!1);n.style.cursor=k.length>0?"pointer":"default"}},{passive:!0}),n.addEventListener("pointerdown",E=>{p={x:E.clientX,y:E.clientY},v(E),f={x:E.clientX,y:E.clientY}},{passive:!0}),n.addEventListener("pointerup",E=>{if(p&&Math.hypot(E.clientX-p.x,E.clientY-p.y)<8){S(E),g.setFromCamera(m,h);const q=g.intersectObjects(ot,!1);if(q.length>0){const te=q[0].object;te===I.powerBtnMesh?Oe():te===I.volDownBtnMesh?ti(-10,!0):te===I.volUpBtnMesh?ti(10,!0):te===I.muteBtnMesh&&zr(!0)}}p=null}),document.addEventListener("pointerup",E=>{v(E),f=null},{passive:!0});const Ln=new lh,A=()=>{e.begin();const E=Ly(),k=Ln.getElapsedTime(),q=gn(Jn,[0,1],[0,1]);h.position.z=gn(Jn,[0,1],[-2.55-i.portraitOffset,-7.2-i.portraitOffset]);const te=i.height>i.width;I.group.position.x=d.computerHorizontal*q,I.group.position.y=gn(Jn,[0,1],[te?.14:0,d.computerHeight]),I.group.rotation.y=d.computerAngle*q+Math.sin(k*.35)*.03*q,I.group.rotation.x=gn(Jn,[0,1],[0,.14]),h.position.x=x.x*gn(Jn,[0,1],[.25,3.2])*.1+h.position.x*.9,h.position.y=x.y*gn(Jn,[0,1],[.25,1.2])*.1+h.position.y*.9,h.lookAt(new R(0,-.1*q,0));const Le=gn(Jn,[1.2,1.75],[1,0]);n.style.opacity=`${Le}`,n.style.pointerEvents=Le<=.05?"none":"auto",z&&(z.style.opacity=`${Le}`,z.style.pointerEvents=Le<=.05?"none":"",Le<=.05&&Ie&&fe(!1)),L&&(L.style.opacity=`${Le}`,L.style.pointerEvents=Le<=.05?"none":"auto"),Z&&(Z.style.opacity=`${Le}`,Z.style.pointerEvents=Le<=.05?"none":"auto"),ce&&(ce.style.opacity=`${Le}`,Le<=.05&&(ce.dataset.open="false")),K&&(K.style.opacity=`${Le}`);const ze=b.screenRenderEngine.getPowerLevel(),Ue=sn();b.tick(E,k),I.tick(k,ze,{volume:Ue.volume,muted:Ue.muted,activity:Ue.activity,bassEnergy:Ue.bassEnergy,trebleEnergy:Ue.trebleEnergy,streaming:!!(M!=null&&M.isStreamingAudio())}),M==null||M.tick(h,I.group,Le,ze),_.setRenderTarget(null),_.render(r,h),e.end(),window.requestAnimationFrame(A)};window.requestAnimationFrame(A)})}function Zx(){const s=document.getElementById("binary-bg");if(!s)return;const e=s.getContext("2d");if(!e)return;let t=ln();const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=15,r=22,o=["0","1","0","1","0","1","1","0","0","1","01","10","11","00","A","F","E","C"];let a=0,l=0,c=[];function u(){return o[Math.floor(Math.random()*o.length)]}function h(){if(!s||!e)return;const g=Math.min(window.devicePixelRatio||1,2);a=window.innerWidth,l=window.innerHeight,s.width=Math.floor(a*g),s.height=Math.floor(l*g),s.style.width=`${a}px`,s.style.height=`${l}px`,e.setTransform(g,0,0,g,0,0);const m=Math.ceil(a/r),S=Math.ceil(l/i)+12;c=Array.from({length:m},()=>{const _=10+Math.floor(Math.random()*18);return{y:Math.random()*(S+_)-_,speed:.14+Math.random()*.28,length:_,bright:Math.random()>.65,chars:Array.from({length:S+24},u)}})}h(),window.addEventListener("resize",h,{passive:!0});let d=1;function f(){const g=window.scrollY/Math.max(1,window.innerHeight);d=Math.max(.28,Math.min(1,1-(g-1.1)*.65))}f(),window.addEventListener("scroll",f,{passive:!0});let p=performance.now(),v=0;function x(g){if(!e)return;const m=Math.min(.05,(g-p)/1e3);p=g,v++,e.clearRect(0,0,a,l),e.font=`500 ${i}px "Share Tech Mono", "IBM Plex Mono", monospace`,e.textAlign="center",e.textBaseline="top";const S=m*60;for(let _=0;_<c.length;_++){const M=c[_],P=_*r+r*.5,b=Math.floor(M.y);for(let I=0;I<M.length;I++){const X=b-I,z=X*i;if(z<-i||z>l+i)continue;const L=(X%M.chars.length+M.chars.length)%M.chars.length;!n&&v%9===0&&Math.random()<.035&&(M.chars[L]=u());const Z=1-I/M.length;let U=Z*Z*(M.bright?.42:.24)*d;if(t==="light"){const O=Z*Z*(M.bright?.26:.14)*d;I===0?e.fillStyle=`rgba(0, 119, 153, ${(.52*d).toFixed(3)})`:I===1?e.fillStyle=`rgba(11, 122, 62, ${(.36*d).toFixed(3)})`:e.fillStyle=`rgba(15, 95, 52, ${O.toFixed(3)})`}else I===0?e.fillStyle=`rgba(175, 255, 205, ${(.72*d).toFixed(3)})`:I===1?e.fillStyle=`rgba(51, 255, 102, ${(.52*d).toFixed(3)})`:e.fillStyle=`rgba(34, 197, 94, ${U.toFixed(3)})`;e.fillText(M.chars[L],P,z)}n||(M.y+=M.speed*S,(M.y-M.length)*i>l+40&&(M.y=-Math.random()*14,M.speed=.14+Math.random()*.28,M.length=10+Math.floor(Math.random()*18),M.bright=Math.random()>.65))}n||window.requestAnimationFrame(x)}nl(g=>{t=g,n&&window.requestAnimationFrame(x)}),window.requestAnimationFrame(x)}const Nh=ln();to(Nh);const Or=document.getElementById("theme-toggle-btn"),Zc=document.getElementById("theme-toggle-label");function Fh(s){const e=s==="light";Or&&(Or.setAttribute("aria-pressed",e?"true":"false"),Or.setAttribute("title",e?"Switch to Dark Terminal mode":"Switch to White Terminal mode")),Zc&&(Zc.textContent=e?"DARK TERM":"WHITE TERM")}Fh(Nh);nl(Fh);Or&&Or.addEventListener("click",s=>{s.stopPropagation(),fh()});Zx();Jx();const Qc=document.documentElement,Kc=document.getElementById("scroll-progress-bar"),eu=document.getElementById("hud-percent"),tu=document.getElementById("hud-section"),Qx=Array.from(document.querySelectorAll("section[data-section]")),_o=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let Ia=!1;function kh(){Ia=!1;const s=window.scrollY;Qc.dataset.scroll=s>10?"true":"false";const e=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),t=Math.min(1,Math.max(0,s/e));if(Kc&&(Kc.style.transform=`scaleX(${t})`),eu&&(eu.textContent=`${String(Math.round(t*100)).padStart(2,"0")}%`),_o||Qc.style.setProperty("--scroll-bg-y",`${-(s*.12).toFixed(1)}px`),tu){let n="TERMINAL";const i=window.innerHeight*.45;for(const r of Qx)r.getBoundingClientRect().top<=i&&(n=r.dataset.section||n);tu.textContent=n}}function zh(){Ia||(Ia=!0,window.requestAnimationFrame(kh))}kh();window.addEventListener("scroll",zh,{passive:!0});window.addEventListener("resize",zh,{passive:!0});document.querySelectorAll(".cascade-skills").forEach(s=>{s.querySelectorAll("li").forEach((e,t)=>{e.style.setProperty("--i",String(t))})});const nu="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>";function Kx(s){const e=s.dataset.text||s.textContent||"";if(_o||!e)return;let t=0;const n=e.length*2.5,i=window.setInterval(()=>{const r=Math.floor(t/2.5);let o="";for(let a=0;a<e.length;a++)a<r||e[a]===" "?o+=e[a]:o+=nu[Math.floor(Math.random()*nu.length)];s.textContent=o,t++,t>=n&&(s.textContent=e,window.clearInterval(i))},26)}function e_(s){const e=Number(s.dataset.countTarget),t=s.dataset.prefix||"",n=s.dataset.suffix||"";if(_o||Number.isNaN(e))return;const i=700,r=performance.now();function o(a){const l=Math.min(1,(a-r)/i),c=1-Math.pow(1-l,3),u=Math.max(1,Math.round(e*c));s.textContent=`${t}${u}${n}`,l<1?window.requestAnimationFrame(o):s.textContent=`${t}${e}${n}`}window.requestAnimationFrame(o)}const iu=document.querySelectorAll(".reveal, .reveal-left, .reveal-scale");if(_o||!("IntersectionObserver"in window))iu.forEach(s=>s.classList.add("is-visible"));else{const s=new IntersectionObserver(e=>{for(const t of e){if(!t.isIntersecting)continue;const n=t.target;n.classList.add("is-visible"),n.classList.contains("decode-heading")&&Kx(n);const i=n.querySelector("[data-count-target]");i&&e_(i),s.unobserve(n)}},{threshold:.14,rootMargin:"0px 0px -40px 0px"});iu.forEach(e=>s.observe(e))}

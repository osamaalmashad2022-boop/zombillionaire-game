(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var or=1e3,xs=1001,wl=1002,Tl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,ee=33779,te=35840,ne=35841,F=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,ot=2301,st=2302,ct=2303,I=2400,lt=2401,ut=2402,dt=3200,ft=`srgb`,L=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=2e3;function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var yt={};function bt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function St(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ct(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in yt||(yt[t]=!0,St(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function an(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:St(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new z,pn=new dn,mn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new mn,gn=new mn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new mn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=vt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return St(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(St(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new z,tr=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xs,i=xs,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=rn(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){St(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?St(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x-=Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y-=Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=an(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this.w=an(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this.w=an(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tl,this.minFilter=Tl,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tl,this.minFilter=Tl,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new z,lr=new sr,ur=new z(0,0,0),dr=new z(1,1,1),fr=new z,pr=new z,mr=new z,hr=new sr,gr=new dn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(an(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:St(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new z,xr=new dn,Sr=new sr,Cr=new z,wr=new z,Tr=new z,Er=new dn,ei=new z(1,0,0),ti=new z(0,1,0),ni=new z(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=!0,ci=!0,li=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new _r,r=new dn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new mn}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=si,this.matrixWorldAutoUpdate=ci,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?Ct(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):Ct(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci=e}};li.DEFAULT_UP=new z(0,1,0);var ui=class extends li{constructor(){super(),this.isGroup=!0,this.type=`Group`}},di={type:`move`},fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(di)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mi={h:0,s:0,l:0},hi={h:0,s:0,l:0};function gi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gi(i,r,e+1/3),this.g=gi(i,r,e),this.b=gi(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&St(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:St(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);St(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=pi[e.toLowerCase()];return n===void 0?St(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return vn.workingToColorSpace(_i.copy(this),e),Math.round(an(_i.r*255,0,255))*65536+Math.round(an(_i.g*255,0,255))*256+Math.round(an(_i.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=ft){vn.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(hi),mi.s===0&&(mi.h=hi.h),hi.s===0&&(hi.h=mi.h);let n=on(mi.h,hi.h,t),r=on(mi.s,hi.s,t),i=on(mi.l,hi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new B;B.NAMES=pi;var vi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new B(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends li{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new z,xi=new z,Si=new z,Ci=new z,wi=new z,Ti=new z,Ei=new z,ea=new z,ta=new z,na=new z,ra=new nr,ia=new nr,aa=new nr,oa=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bi.subVectors(e,t),r.cross(bi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bi.subVectors(r,t),xi.subVectors(n,t),Si.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(xi),s=bi.dot(Si),c=xi.dot(xi),l=xi.dot(Si),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)!==null&&Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ci)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ci.x),s.addScaledVector(a,Ci.y),s.addScaledVector(o,Ci.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ra.setScalar(0),ia.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ra,i.x),a.addScaledVector(ia,i.y),a.addScaledVector(aa,i.z),a}static isFrontFacing(e,t,n,r){return bi.subVectors(n,t),xi.subVectors(e,t),bi.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),bi.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wi.subVectors(r,n),Ti.subVectors(i,n),ea.subVectors(e,n);let s=wi.dot(ea),c=Ti.dot(ea);if(s<=0&&c<=0)return t.copy(n);ta.subVectors(e,r);let l=wi.dot(ta),u=Ti.dot(ta);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wi,a);na.subVectors(e,i);let f=wi.dot(na),p=Ti.dot(na);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ei.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ei,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wi,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sa=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(la.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(la.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=la.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,la):la.fromBufferAttribute(r,t),la.applyMatrix4(e.matrixWorld),this.expandByPoint(la);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,la),la.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),va.subVectors(this.max,_a),da.subVectors(e.a,_a),fa.subVectors(e.b,_a),pa.subVectors(e.c,_a),!Sa(xa,da,fa,pa,va)))return!1;ma.subVectors(fa,da),ha.subVectors(pa,fa),ga.subVectors(da,pa);let t=[0,-ma.z,ma.y,0,-ha.z,ha.y,0,-ga.z,ga.y,ma.z,0,-ma.x,ha.z,0,-ha.x,ga.z,0,-ga.x,-ma.y,ma.x,0,-ha.y,ha.x,0,-ga.y,ga.x,0];return Sa(t,da,fa,pa,va)?(ya.crossVectors(ma,ha),t=[ya.x,ya.y,ya.z],Sa(t,da,fa,pa,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,la).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(la).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ca=[new z,new z,new z,new z,new z,new z,new z,new z],la=new z,ua=new sa,da=new z,fa=new z,pa=new z,ma=new z,ha=new z,ga=new z,_a=new z,va=new z,ya=new z,ba=new z,xa=[1,0,0,0,1,0,0,0,1];function Sa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ba.fromArray(e,a);let o=i.x*Math.abs(ba.x)+i.y*Math.abs(ba.y)+i.z*Math.abs(ba.z),s=t.dot(ba),c=n.dot(ba),l=r.dot(ba);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ca=new z,wa=new R,Ta=0,Ea=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ta++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix4(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyNormalMatrix(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.transformDirection(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},eo=class extends Ea{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends Ea{constructor(e,t,n){super(new Uint32Array(e),t,n)}},no=class extends Ea{constructor(e,t,n){super(new Float32Array(e),t,n)}},ro=new sa,io=new z,ao=new z,oo=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ro.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(io,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ao)),this.expandByPoint(io.copy(e.center).sub(ao)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},so=0,co=new sr,lo=new li,uo=new z,fo=new sa,po=new sa,mo=new z,ho=new z,go=new z,_o=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?to:eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new mn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return co.makeRotationFromQuaternion(e),this.applyMatrix4(co),this}rotateX(e){return co.makeRotationX(e),this.applyMatrix4(co),this}rotateY(e){return co.makeRotationY(e),this.applyMatrix4(co),this}rotateZ(e){return co.makeRotationZ(e),this.applyMatrix4(co),this}translate(e,t,n){return co.makeTranslation(e,t,n),this.applyMatrix4(co),this}scale(e,t,n){return co.makeScale(e,t,n),this.applyMatrix4(co),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new no(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&St(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ct(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,fo.min),go.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ct(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(fo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(fo.min,po.min),go.addVectors(fo.max,po.max),fo.expandByPoint(ho),fo.expandByPoint(go)):(fo.expandByPoint(po.min),fo.expandByPoint(po.max))}fo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mo.fromBufferAttribute(a,t),o&&(uo.fromBufferAttribute(e,t),mo.add(uo)),r=Math.max(r,n.distanceToSquared(mo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ct(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ea(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ea(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mo.fromBufferAttribute(e,t),mo.normalize(),e.setXYZ(t,mo.x,mo.y,mo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ea(a,r,i)}if(this.index===null)return St(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var bo=new z,xo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:cn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix4(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyNormalMatrix(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.transformDirection(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){bt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ea(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.round(e*t)}},So=new z,Co=new z,wo=new mn,To=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){St(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?St(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new B().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=class extends es{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new B(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ns,rs=new z,is=new z,as=new z,os=new R,ss=new R,cs=new sr,ls=new z,us=new z,ds=new z,fs=new R,ps=new R,ms=new R,hs=class extends li{constructor(e=new ts){if(super(),this.isSprite=!0,this.type=`Sprite`,ns===void 0){ns=new _o;let e=new vo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute(`position`,new xo(e,3,0,!1)),ns.setAttribute(`uv`,new xo(e,2,3,!1))}this.geometry=ns,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ct(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),is.setFromMatrixScale(this.matrixWorld),cs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-as.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gs(ls.set(-.5,-.5,0),as,a,is,r,i),gs(us.set(.5,-.5,0),as,a,is,r,i),gs(ds.set(.5,.5,0),as,a,is,r,i),fs.set(0,0),ps.set(1,0),ms.set(1,1);let o=e.ray.intersectTriangle(ls,us,ds,!1,rs);if(o===null&&(gs(us.set(-.5,.5,0),as,a,is,r,i),ps.set(0,1),(o=e.ray.intersectTriangle(ls,ds,us,!1,rs))===null))return;let s=e.ray.origin.distanceTo(rs);s<e.near||s>e.far||t.push({distance:s,point:rs.clone(),uv:oa.getInterpolation(rs,ls,us,ds,fs,ps,ms,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function gs(e,t,n,r,i,a){os.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ss.copy(os):(ss.x=a*os.x-i*os.y,ss.y=i*os.x+a*os.y),e.copy(t),e.x+=ss.x,e.y+=ss.y,e.applyMatrix4(cs)}var _s=new z,vs=new z,ys=new z,bs=new z,t=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vs.copy(e).add(t).multiplyScalar(.5),ys.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(vs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ys),o=bs.dot(this.direction),s=-bs.dot(ys),c=bs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vs).addScaledVector(ys,d),f}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),r=_s.dot(_s)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,F=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,ce=ne*oe-F*ae,le=re*F-ie*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=te*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ss=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cs=new sr,ws=new t,Ts=new oo,Es=new z,ec=new z,tc=new z,nc=new z,rc=new z,ic=new z,ac=new z,oc=new R,sc=new R,cc=new R,lc=new nr,uc=new nr,dc=new z,fc=new z,V=class extends li{constructor(e=new _o,t=new Ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){uc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(lc.fromBufferAttribute(a[e],t),o?uc.addScaledVector(lc,r):uc.addScaledVector(lc.sub(n),r))}n.add(uc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(i),ws.copy(e.ray).recast(e.near),Ts.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Ts,Es)===null||ws.origin.distanceToSquared(Es)>(e.far-e.near)**2)||(Cs.copy(i).invert(),ws.copy(e.ray).applyMatrix4(Cs),(n.boundingBox===null||ws.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=pc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=pc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=pc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=pc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ec),e.getVertexAttribute(`position`,c,tc),e.getVertexAttribute(`position`,l,nc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fc.copy(s),fc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fc);return c<n.near||c>n.far?null:{distance:c,point:fc.clone(),object:e}}(e,t,n,r,ec,tc,nc,dc);if(u){let t=new z;oa.getBarycoord(dc,ec,tc,nc,t),i&&(e.getVertexAttribute(`uv`,s,oc),e.getVertexAttribute(`uv`,c,sc),e.getVertexAttribute(`uv`,l,cc),u.uv=new R().addScaledVector(oc,t.x).addScaledVector(sc,t.y).addScaledVector(cc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,oc),e.getVertexAttribute(`uv1`,c,sc),e.getVertexAttribute(`uv1`,l,cc),u.uv1=new R().addScaledVector(oc,t.x).addScaledVector(sc,t.y).addScaledVector(cc,t.z)),o&&(e.getVertexAttribute(`normal`,s,rc),e.getVertexAttribute(`normal`,c,ic),e.getVertexAttribute(`normal`,l,ac),u.normal=new z().addScaledVector(rc,t.x).addScaledVector(ic,t.y).addScaledVector(ac,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};oa.getNormal(ec,tc,nc,n.normal),u.face=n,u.barycoord=t}return u}var mc=class extends tr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Tl,l=Tl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hc=class extends Ea{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gc=new sr,_c=new sr,vc=[],yc=new sa,bc=new sr,xc=new V,Sc=new oo,Cc=class extends V{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),yc.copy(e.boundingBox).applyMatrix4(gc),this.boundingBox.union(yc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),Sc.copy(e.boundingSphere).applyMatrix4(gc),this.boundingSphere.union(Sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xc.geometry=this.geometry,xc.material=this.material,xc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(n),e.ray.intersectsSphere(Sc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gc),_c.multiplyMatrices(n,gc),xc.matrixWorld=_c,xc.raycast(e,vc);for(let e=0,n=vc.length;e<n;e++){let n=vc[e];n.instanceId=i,n.object=this,t.push(n)}vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mc(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wc=new oo,Tc=new R(.5,.5),Ec=new z,el=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wc)}intersectsSprite(e){return wc.center.set(0,0,0),wc.radius=.7071067811865476+Tc.distanceTo(e.center),wc.applyMatrix4(e.matrixWorld),this.intersectsSphere(wc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ec.x=r.normal.x>0?e.max.x:e.min.x,Ec.y=r.normal.y>0?e.max.y:e.min.y,Ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tl=new sr,nl=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new el),n[e].setFromProjectionMatrix(tl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new el),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rl=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new B(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},il=new sr,al=new t,ol=new oo,sl=new z,cl=class extends li{constructor(e=new _o,t=new rl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),ol.radius+=i,e.ray.intersectsSphere(ol)===!1)return;il.copy(r).invert(),al.copy(e.ray).applyMatrix4(il);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sl.fromBufferAttribute(l,n),ll(sl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sl.fromBufferAttribute(l,a),ll(sl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ll(e,t,n,r,i,a,o){let s=al.distanceSqToPoint(e);if(s<n){let n=new z;al.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ul=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dl=class extends tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fl=class extends tr{constructor(e,t,n=m,r,i,a,o=Tl,s=Tl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pl=class extends fl{constructor(e,t=m,n=301,r,i,a=Tl,o=Tl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ml=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hl=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new no(c,3)),this.setAttribute(`normal`,new no(l,3)),this.setAttribute(`uv`,new no(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gl=class e extends _o{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new no(o,3)),this.setAttribute(`normal`,new no(s,3)),this.setAttribute(`uv`,new no(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_l=class e extends _o{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new no(a,3)),this.setAttribute(`normal`,new no(o,3)),this.setAttribute(`uv`,new no(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vl=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new no(u,3)),this.setAttribute(`normal`,new no(d,3)),this.setAttribute(`uv`,new no(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yl=class e extends vl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class e extends _o{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new no(i,3)),this.setAttribute(`normal`,new no(i.slice(),3)),this.setAttribute(`uv`,new no(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xl=class e extends bl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Sl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){St(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new R:new z);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new sr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(an(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(an(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cl=class extends Sl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends Cl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var El=new z,eu=new z,tu=new r,nu=new r,ru=new r,iu=class extends Sl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(eu.subVectors(n[0],n[1]).add(n[0]),s=eu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(El.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=El),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),tu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),nu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ru.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(tu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),nu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ru.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(tu.calc(o),nu.calc(o),ru.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function au(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ou(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function su(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var cu=class extends Sl{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(su(e,n.x,r.x,i.x,a.x),su(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lu=class extends Sl{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(su(e,n.x,r.x,i.x,a.x),su(e,n.y,r.y,i.y,a.y),su(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uu=class extends Sl{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},du=class extends Sl{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends Sl{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2;return t.set(ou(e,n.x,r.x,i.x),ou(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends Sl{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(ou(e,n.x,r.x,i.x),ou(e,n.y,r.y,i.y),ou(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:iu,CubicBezierCurve:cu,CubicBezierCurve3:lu,EllipseCurve:Cl,LineCurve:uu,LineCurve3:du,QuadraticBezierCurve:fu,QuadraticBezierCurve3:pu,SplineCurve:class extends Sl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(au(a,o.x,s.x,c.x,l.x),au(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}}}),hu=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new no(p,3)),this.setAttribute(`normal`,new no(m,3)),this.setAttribute(`uv`,new no(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},gu=class e extends _o{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new no(s,3)),this.setAttribute(`normal`,new no(c,3)),this.setAttribute(`uv`,new no(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_u=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new no(p,3)),this.setAttribute(`normal`,new no(m,3)),this.setAttribute(`uv`,new no(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vu=class e extends bl{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yu=class e extends _o{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new no(c,3)),this.setAttribute(`normal`,new no(l,3)),this.setAttribute(`uv`,new no(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},bu=class e extends _o{constructor(e=new pu(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new no(u,3)),this.setAttribute(`normal`,new no(d,3)),this.setAttribute(`uv`,new no(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new mu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Cu(i))i.isRenderTargetTexture?(St(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Cu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Su(e){let t={};for(let n=0;n<e.length;n++){let r=xu(e[n]);for(let e in r)t[e]=r[e]}return t}function Cu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var Tu={clone:xu,merge:Su},Eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,td=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eu,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new B().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new mn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nd=class extends td{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},H=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new B(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rd=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},id=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ad(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function od(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cd=class extends sd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I,endingEnd:I}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ld=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ud=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dd=class extends sd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=md(n,t,g,y,r);i[p]=fd(x,o,_,b,m)}return i}};function fd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function md(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ad(t,this.TimeBufferType),this.values=ad(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ad(e.times,Array),values:ad(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),od(e.settings)&&(n.settings={inTangents:ad(e.settings.inTangents,Array),outTangents:ad(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case st:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return St(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return st;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;od(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;od(this.settings)&&(_d(this.settings.inTangents,e),_d(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ct(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Ct(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Ct(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Ct(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Ct(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===st,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,od(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _d(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hd.prototype.ValueTypeName=``,hd.prototype.TimeBufferType=Float32Array,hd.prototype.ValueBufferType=Float32Array,hd.prototype.DefaultInterpolation=ot;var vd=class extends hd{constructor(e,t,n){super(e,t,n)}};vd.prototype.ValueTypeName=`bool`,vd.prototype.ValueBufferType=Array,vd.prototype.DefaultInterpolation=at,vd.prototype.InterpolantFactoryMethodLinear=void 0,vd.prototype.InterpolantFactoryMethodSmooth=void 0;var yd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}};yd.prototype.ValueTypeName=`color`;var bd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}};bd.prototype.ValueTypeName=`number`;var xd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xd(this.times,this.values,this.getValueSize(),e)}};Sd.prototype.ValueTypeName=`quaternion`,Sd.prototype.InterpolantFactoryMethodSmooth=void 0;var Cd=class extends hd{constructor(e,t,n){super(e,t,n)}};Cd.prototype.ValueTypeName=`string`,Cd.prototype.ValueBufferType=Array,Cd.prototype.DefaultInterpolation=at,Cd.prototype.InterpolantFactoryMethodLinear=void 0,Cd.prototype.InterpolantFactoryMethodSmooth=void 0;var wd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}};wd.prototype.ValueTypeName=`vector`;var Td=class extends li{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ed=class extends Td{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ef=new sr,tf=new z,nf=new z,rf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new sr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(tf),nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ef,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},af=new z,of=new dn,sf=new z,cf=class extends li{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(af,of,sf),sf.x===1&&sf.y===1&&sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(af,of,sf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(af,of,sf),sf.x===1&&sf.y===1&&sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(af,of,sf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lf=new z,uf=new R,df=new R,ff=class extends cf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lf.x,lf.y).multiplyScalar(-e/lf.z),lf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lf.x,lf.y).multiplyScalar(-e/lf.z)}getViewSize(e,t){return this.getViewBounds(e,uf,df),t.subVectors(df,uf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pf=class extends rf{constructor(){super(new ff(90,1,.5,500)),this.isPointLightShadow=!0}},mf=class extends Td{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new pf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hf=class extends cf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gf=class extends rf{constructor(){super(new hf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_f=class extends Td{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.shadow=new gf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vf=-90,yf=1,bf=class extends li{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ff(vf,yf,e,t);r.layers=this.layers,this.add(r);let i=new ff(vf,yf,e,t);i.layers=this.layers,this.add(i);let a=new ff(vf,yf,e,t);a.layers=this.layers,this.add(a);let o=new ff(vf,yf,e,t);o.layers=this.layers,this.add(o);let s=new ff(vf,yf,e,t);s.layers=this.layers,this.add(s);let c=new ff(vf,yf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xf=class extends ff{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sf=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cf=`[^\\[\\]\\.:\\/]`,wf=`((?:WC+[\\/:])*)`.replace(`WC`,Cf),Tf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cf),Ef=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cf),ep=RegExp(`^`+wf+`([^\\[\\]:\\/]+)?`+Tf+Ef+`$`),tp=[`material`,`materials`,`bones`,`map`],np=[`__proto__`,`constructor`,`prototype`],rp=class{constructor(e,t,n){let r=n||ip.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ip=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sf,``)}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){St(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(np.includes(r)||np.includes(n.objectIndex)||np.includes(i)||np.includes(a)){Ct(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Ct(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Ct(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Ct(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Ct(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Ct(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Ct(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Ct(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Ct(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Ct(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Ct(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){Ct(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ip.Composite=rp,ip.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ip.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ip.prototype.GetterByBindingType=[ip.prototype._getValue_direct,ip.prototype._getValue_array,ip.prototype._getValue_arrayElement,ip.prototype._getValue_toArray],ip.prototype.SetterByBindingTypeAndVersioning=[[ip.prototype._setValue_direct,ip.prototype._setValue_direct_setNeedsUpdate,ip.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_array,ip.prototype._setValue_array_setNeedsUpdate,ip.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_arrayElement,ip.prototype._setValue_arrayElement_setNeedsUpdate,ip.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_fromArray,ip.prototype._setValue_fromArray_setNeedsUpdate,ip.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ap=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,St(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function op(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case re:return Math.max(e,16)*Math.max(t,8)/4;case te:case F:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?St(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function sp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var lp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},up=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ul(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hl(5,5,5),i=new td({name:`CubemapFromEquirect`,uniforms:xu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new bf(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},dp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bf(1,10,null),this._boxMesh=new V(new hl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fp(e,t,n){return new up(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function pp(e,t,n){return new td({name:e,uniforms:t,vertexShader:lp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function mp(e){return pp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function hp(e){return pp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gp=256,_p=256,vp=512,yp=class{constructor(e){this._cubeMapGenerator=new dp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),gp),s=Math.min(2*a,_p),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fp(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),_p),vp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},U={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new mn},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mn}},envmap:{envMap:{value:null},envMapRotation:{value:new mn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mn},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0},uvTransform:{value:new mn}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mn},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0}}},bp={basic:{uniforms:Su([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:lp.meshbasic_vert,fragmentShader:lp.meshbasic_frag},lambert:{uniforms:Su([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:lp.meshlambert_vert,fragmentShader:lp.meshlambert_frag},phong:{uniforms:Su([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lp.meshphong_vert,fragmentShader:lp.meshphong_frag},standard:{uniforms:Su([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lp.meshphysical_vert,fragmentShader:lp.meshphysical_frag},toon:{uniforms:Su([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new B(0)}}]),vertexShader:lp.meshtoon_vert,fragmentShader:lp.meshtoon_frag},matcap:{uniforms:Su([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:lp.meshmatcap_vert,fragmentShader:lp.meshmatcap_frag},points:{uniforms:Su([U.points,U.fog]),vertexShader:lp.points_vert,fragmentShader:lp.points_frag},dashed:{uniforms:Su([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lp.linedashed_vert,fragmentShader:lp.linedashed_frag},depth:{uniforms:Su([U.common,U.displacementmap]),vertexShader:lp.depth_vert,fragmentShader:lp.depth_frag},normal:{uniforms:Su([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:lp.meshnormal_vert,fragmentShader:lp.meshnormal_frag},sprite:{uniforms:Su([U.sprite,U.fog]),vertexShader:lp.sprite_vert,fragmentShader:lp.sprite_frag},background:{uniforms:{uvTransform:{value:new mn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lp.background_vert,fragmentShader:lp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mn}},vertexShader:lp.backgroundCube_vert,fragmentShader:lp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lp.cube_vert,fragmentShader:lp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lp.equirect_vert,fragmentShader:lp.equirect_frag},distance:{uniforms:Su([U.common,U.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lp.distance_vert,fragmentShader:lp.distance_frag},shadow:{uniforms:Su([U.lights,U.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:lp.shadow_vert,fragmentShader:lp.shadow_frag}};bp.physical={uniforms:Su([bp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mn},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mn},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mn},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mn},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mn},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mn}}]),vertexShader:lp.meshphysical_vert,fragmentShader:lp.meshphysical_frag};var xp={r:0,b:0,g:0},Sp=new sr,Cp=new mn;Cp.set(-1,0,0,0,1,0,0,0,1);function wp(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new yp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(xp,wu(e)),n.buffers.color.setClear(xp.r,xp.g,xp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new hl(1,1,1),new td({name:`BackgroundCubeMaterial`,uniforms:xu(bp.backgroundCube.uniforms),vertexShader:bp.backgroundCube.vertexShader,fragmentShader:bp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cp),l.material.toneMapped=vn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new hu(2,2),new td({name:`BackgroundMaterial`,uniforms:xu(bp.background.uniforms),vertexShader:bp.background.vertexShader,fragmentShader:bp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Tp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Ep(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function em(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(St(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&St(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&St(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function tm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new mn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var nm=256,rm=3,im=20,am=256,om=16,sm=3,cm=new z,lm=new B,um=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lm));let h=new bf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nm,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?nm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fp(e,!1,!1),n=Math.log2(e)-rm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${am}u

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
	`),this._integrationMaterial=pp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:om}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/om);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(am*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${im}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function dm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new um(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new um(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new up(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?to:eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function mm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Ct(`WebGLInfo: Unknown draw mode:`,r)}}}}function gm(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ar(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _m(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var vm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ym(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _o;u.setAttribute(`position`,new no([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new no([0,2,0,0,2,0],2));let d=new nd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new V(u,d),p=new hf(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fl(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var bm=new tr,xm=new fl(1,1),Sm=new pl(1),Cm=new ar,wm=new e,Tm=new ul,Em=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),rh=new Float32Array(4);function ih(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Em[i];if(a===void 0&&(a=new Float32Array(i),Em[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ah(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function oh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function sh(e,t){let n=eh[t];n===void 0&&(n=new Int32Array(t),eh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ch(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function lh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ah(n,t))return;e.uniform2fv(this.addr,t),oh(n,t)}}function uh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ah(n,t))return;e.uniform3fv(this.addr,t),oh(n,t)}}function dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ah(n,t))return;e.uniform4fv(this.addr,t),oh(n,t)}}function fh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ah(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),oh(n,t)}else{if(ah(n,r))return;rh.set(r),e.uniformMatrix2fv(this.addr,!1,rh),oh(n,r)}}function ph(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ah(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),oh(n,t)}else{if(ah(n,r))return;nh.set(r),e.uniformMatrix3fv(this.addr,!1,nh),oh(n,r)}}function mh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ah(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),oh(n,t)}else{if(ah(n,r))return;th.set(r),e.uniformMatrix4fv(this.addr,!1,th),oh(n,r)}}function hh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ah(n,t))return;e.uniform2iv(this.addr,t),oh(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ah(n,t))return;e.uniform3iv(this.addr,t),oh(n,t)}}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ah(n,t))return;e.uniform4iv(this.addr,t),oh(n,t)}}function yh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ah(n,t))return;e.uniform2uiv(this.addr,t),oh(n,t)}}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ah(n,t))return;e.uniform3uiv(this.addr,t),oh(n,t)}}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ah(n,t))return;e.uniform4uiv(this.addr,t),oh(n,t)}}function Ch(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function wh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Ch(xm):bm,n.setTexture2D(t||a,i)}function Th(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wm,i)}function Eh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Ch(Sm):Tm,n.setTextureCube(t||a,i)}function eg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cm,i)}function tg(e,t){e.uniform1fv(this.addr,t)}function ng(e,t){let n=ih(t,this.size,2);e.uniform2fv(this.addr,n)}function rg(e,t){let n=ih(t,this.size,3);e.uniform3fv(this.addr,n)}function ig(e,t){let n=ih(t,this.size,4);e.uniform4fv(this.addr,n)}function ag(e,t){let n=ih(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function og(e,t){let n=ih(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sg(e,t){let n=ih(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cg(e,t){e.uniform1iv(this.addr,t)}function lg(e,t){e.uniform2iv(this.addr,t)}function ug(e,t){e.uniform3iv(this.addr,t)}function dg(e,t){e.uniform4iv(this.addr,t)}function fg(e,t){e.uniform1uiv(this.addr,t)}function pg(e,t){e.uniform2uiv(this.addr,t)}function mg(e,t){e.uniform3uiv(this.addr,t)}function hg(e,t){e.uniform4uiv(this.addr,t)}function gg(e,t,n){let r=this.cache,i=t.length,a=sh(n,i),o;ah(r,a)||(e.uniform1iv(this.addr,a),oh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Ch(xm):bm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _g(e,t,n){let r=this.cache,i=t.length,a=sh(n,i);ah(r,a)||(e.uniform1iv(this.addr,a),oh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wm,a[e])}function vg(e,t,n){let r=this.cache,i=t.length,a=sh(n,i),o;ah(r,a)||(e.uniform1iv(this.addr,a),oh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Ch(Sm):Tm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function yg(e,t,n){let r=this.cache,i=t.length,a=sh(n,i);ah(r,a)||(e.uniform1iv(this.addr,a),oh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cm,a[e])}var bg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ch;case 35664:return lh;case 35665:return uh;case 35666:return dh;case 35674:return fh;case 35675:return ph;case 35676:return mh;case 5124:case 35670:return hh;case 35667:case 35671:return gh;case 35668:case 35672:return _h;case 35669:case 35673:return vh;case 5125:return yh;case 36294:return bh;case 36295:return xh;case 36296:return Sh;case 35678:case 36198:case 36298:case 36306:case 35682:return wh;case 35679:case 36299:case 36307:return Th;case 35680:case 36300:case 36308:case 36293:return Eh;case 36289:case 36303:case 36311:case 36292:return eg}}(t.type)}},xg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return tg;case 35664:return ng;case 35665:return rg;case 35666:return ig;case 35674:return ag;case 35675:return og;case 35676:return sg;case 5124:case 35670:return cg;case 35667:case 35671:return lg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}(t.type)}},Sg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Cg=/(\w+)(\])?(\[|\.)?/g;function wg(e,t){e.seq.push(t),e.map[t.id]=t}function Tg(e,t,n){let r=e.name,i=r.length;for(Cg.lastIndex=0;;){let a=Cg.exec(r),o=Cg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){wg(n,l===void 0?new bg(s,e,t):new xg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Sg(s),wg(n,e)),n=e}}}var Eg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Tg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function e_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var t_=37297,n_=0,r_=new mn;function i_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var a_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},o_=new z;function s_(e){return e!==``}function c_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function l_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function d_(e){return e.replace(u_,f_)}function f_(e,t){let n=lp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return d_(n)}var p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m_(e){return e.replace(p_,h_)}function h_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var __={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},v_={302:`ENVMAP_MODE_REFRACTION`},y_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function b_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return __[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:v_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:y_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(s_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s_).join(`
`)).length>0&&(g+=`
`)):(h=[g_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(s_).join(`
`),g=[g_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:lp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=a_[t];return n===void 0?(St(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,lp.colorspace_pars_fragment,function(e,t){let n=function(e){vn._getMatrix(r_,vn.workingColorSpace,e);let t=`mat3( ${r_.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return St(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(o_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${o_.x.toFixed(4)}, ${o_.y.toFixed(4)}, ${o_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(s_).join(`
`)),o=d_(o),o=c_(o,n),o=l_(o,n),s=d_(s),s=c_(s,n),s=l_(s,n),o=m_(o),s=m_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=e_(i,i.VERTEX_SHADER,v),x=e_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=i_(i,b,`vertex`),n=i_(i,x,`fragment`);Ct(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):St(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Eg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,t_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=n_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var x_=0,S_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new C_(e),t.set(e,n)),n}},C_=class{constructor(e){this.id=x_++,this.code=e,this.usedTimes=0}};function w_(e,t,n,r,i,a){let o=new vr,s=new S_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&St(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=bp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,I=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?dt.length-1:null,envMapSize:F?dt[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:I,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&vn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&vn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=bp[t];n=Tu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new b_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function T_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function E_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||E_),r.length>1&&r.sort(t||e1),i.length>1&&i.sort(t||e1)}}}function n1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t1,e.set(t,[i])):n>=r.length?(i=new t1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new B};break;case`SpotLight`:n={position:new z,direction:new z,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var i1=0;function a1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function o1(e){let t=new r1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new sr,o=new sr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(a1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=i1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function s1(e){let t=new o1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function c1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new s1(e),t.set(n,[a])):r>=i.length?(a=new s1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var l1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,d1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],f1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],p1=new sr,m1=new z,h1=new z;function g1(e,t,n){let r=new el,i=new R,a=new R,s=new nr,c=new rd,l=new id,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new td({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:l1,fragmentShader:u1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new _o;v.setAttribute(`position`,new Ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new V(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(St(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){St(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){St(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ir(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new fl(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Tl,f.map.depthTexture.magFilter=Tl}else u.isPointLight?(f.map=new up(i.x),f.map.depthTexture=new pl(i.x,m)):(f.map=new ir(i.x,i.y),f.map.depthTexture=new fl(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Tl,f.map.depthTexture.magFilter=Tl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),m1.setFromMatrixPosition(u.matrixWorld),e.position.copy(m1),h1.copy(e.position),h1.add(d1[t]),e.up.copy(f1[t]),e.lookAt(h1),e.updateMatrixWorld(),n.makeTranslation(-m1.x,-m1.y,-m1.z),p1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(p1,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _1(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new nr().fromArray(ee),F=new nr().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ct(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ct(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Ct(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Ct(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Ct(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function v1(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new R,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):vt(`canvas`)}function C(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),St(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&St(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];St(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||St(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pt:vn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,St(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function N(e){ee(e.target)}function P(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function te(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let F=0;function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)St(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)St(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=le(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=vn.getPrimaries(vn.workingColorSpace),r=i.colorSpace===``?null:vn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ye(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(ce(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?St(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[or]:e.REPEAT,[xs]:e.CLAMP_TO_EDGE,[wl]:e.MIRRORED_REPEAT},oe={[Tl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Tl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:Tl),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=le(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=vn.getPrimaries(vn.workingColorSpace),r=i.colorSpace===``?null:vn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=ye(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ce(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=op(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else St(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?St(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=op(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=be(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=be(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function fe(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,_e(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ve(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let l=s.__webglTexture,u=_e(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ve(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(l.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&St(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Ct(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=F;return e>=l.maxTextures&&St(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ve(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ce(l,o),fe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}y.clear(),g.clear()}}function y1(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x1=`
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

}`,S1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ml(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new td({vertexShader:b1,fragmentShader:x1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new hu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},C1=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new S1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new R,k=null,A=null,j=new ff;j.viewport=new nr;let M=new ff;M.viewport=new nr;let N=[j,M],P=new xf,ee=null,te=null;function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ee=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&St(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&St(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ir(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new fl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ir(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new sp;oe.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new ff,o.layers.enable(n),o.viewport=new nr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ml,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},w1=new sr,T1=new mn;T1.set(-1,0,0,0,1,0,0,0,1);function E1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(T1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,wu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function e0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?St(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):St(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var t0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),n0=null,r0=class{constructor(e={}){let{canvas:t=function(){let e=vt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,ee=[],te=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ft;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new nr,me=new nr,he=null,ge=new B(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new nr(0,0,ve,ye),we=new nr(0,0,ve,ye),Te=!1,Ee=new el,et=new nl,tt=!1,nt=!1,rt=new sr,it=new z,at=new nr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let I=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,L,pt,mt,ht,gt,yt,xt,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,R;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),I===null){let t=`webgl2`;if((I=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),Ct(`WebGLRenderer: `+e.message),e}function dn(){ut=new fm(I),ut.init(),ln=new y1(I,ut),dt=new em(I,ut,e,ln),L=new _1(I,ut),dt.reversedDepthBuffer&&b&&L.buffers.depth.setReversed(!0),ae=I.createFramebuffer(),oe=I.createFramebuffer(),se=I.createFramebuffer(),pt=new hm(I),mt=new T_,ht=new v1(I,ut,L,mt,dt,ln,pt),gt=new dm(F),yt=new cp(I),un=new Tp(I,yt),xt=new pm(I,yt,pt,un),wt=new _m(I,xt,yt,un,pt),on=new gm(I,dt,ht),nn=new tm(mt),Tt=new w_(F,gt,ut,dt,un,nn),Et=new E1(F,mt),en=new n1,tn=new c1(ut),an=new wp(F,gt,L,wt,S,u),rn=new g1(F,wt,dt),R=new e0(I,pt,dt,L),sn=new Ep(I,ut,pt),cn=new mm(I,ut,pt),pt.programs=Tt.programs,F.capabilities=dt,F.extensions=ut,F.properties=mt,F.renderLists=en,F.shadowMap=rn,F.state=L,F.info=pt}C!==1009&&(ne=new ym(C,t.width,t.height,s,r,i));let fn=new C1(F,I);function pn(e){e.preventDefault(),bt(`WebGLRenderer: Context Lost.`),re=!0}function mn(){bt(`WebGLRenderer: Context Restored.`),re=!1;let e=pt.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;dn(),pt.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function hn(e){Ct(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){Tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Tt.releaseShaderCache(e)})(e),mt.remove(e)}(t)}function _n(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rr(e,t,r),e.side=0,e.needsUpdate=!0,rr(e,t,r),e.side=2):rr(e,t,r)}this.xr=fn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){fn.isPresenting?St(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)Ct(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){St(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),L.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),L.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){L.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=w.has(t)}if(e){let e=ue.texture.type,t=T.has(e),n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferuiv(I.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,I.clearBufferiv(I.COLOR,0,D))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),ne!==null&&ne.dispose(),an.dispose(),en.dispose(),tn.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),wt.dispose(),xt.dispose(),un.dispose(),R.dispose(),Tt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,bn),fn.removeEventListener(`sessionend`,xn),Sn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),ht.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?F.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:vn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=mt.get(r),x=P.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;nn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==nn.numPlanes||b.numIntersection!==nn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===tr(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):rr(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(L.useProgram(w.program)&&(D=E=T=!0),r.id!==de&&(de=r.id,E=!0),T||fe!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,ht),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,ht));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&on.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(n0===null&&(n0=new mc(t0,16,16,k,g),n0.name=`DFG_LUT`,n0.minFilter=o,n0.magFilter=o,n0.wrapS=xs,n0.wrapT=xs,n0.generateMipmaps=!1,n0.needsUpdate=!0),n0)),E){if(O.setValue(I,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Et.refreshFogUniforms(A,a),Et.refreshMaterialUniforms(A,r,be,ye,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=M,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}Eg.upload(I,ar(b),A,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Eg.upload(I,ar(b),A,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];R.update(n,w),R.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=xt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;un.setup(i,r,c,n,l);let _,v=sn;if(l!==null&&(_=yt.get(l),(v=cn).setIndex(_)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(I.LINES)):v.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ct()),i.isLineSegments?v.setMode(I.LINES):i.isLineLoop?v.setMode(I.LINE_LOOP):v.setMode(I.LINE_STRIP)}else i.isPoints?v.setMode(I.POINTS):i.isSprite&&v.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?yt.get(l).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),P=tn.get(n),P.init(t),te.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),ie!==null&&ie.updateLights(P.state.lightsArray),nt=this.localClippingEnabled,(tt=nn.init(this.clippingPlanes,nt))===!0&&nn.setGlobalState(this.clippingPlanes,t),ie!==null&&rn.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),P=te.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){Sn.stop()}function xn(){Sn.start()}let Sn=new sp;function Cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=wt.update(e),a=e.material;a.visible&&N.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=wt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,at.z,s,t)}}else a.visible&&N.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Cn(i[e],t,n,r)}function wn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),tt===!0&&nn.setGlobalState(F.clippingPlanes,n),r&&L.viewport(pe.copy(r)),i.length>0&&En(i,t,n),a.length>0&&En(a,t,n),o.length>0&&En(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ge),(_e=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),st&&an.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),tt===!0&&nn.setGlobalState(F.clippingPlanes,r),En(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,er(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),F.toneMapping=f}function En(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&er(o,t,n,s,l,c)}}function er(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rr(e,t,n){t.isScene!==!0&&(t=ot);let r=mt.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=Tt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=Tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return or(e,s),d}else s.uniforms=Tt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,F),d=Tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),or(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ar(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Eg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function or(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function cr(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}Sn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&Sn.setContext(self),this.setAnimationLoop=function(e){yn=e,fn.setAnimationLoop(e),e===null?Sn.stop():Sn.start()},fn.addEventListener(`sessionstart`,bn),fn.addEventListener(`sessionend`,xn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Ct(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(F,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ue),P=tn.get(e,te.length),P.init(t),P.state.textureUnits=ht.getTextureUnits(),te.push(P),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,_t,t.reversedDepth),nt=this.localClippingEnabled,tt=nn.init(this.clippingPlanes,nt),N=en.get(e,ee.length),N.init(),ee.push(N),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&Cn(e,t,-1/0,F.sortObjects)}Cn(e,t,0,F.sortObjects),N.finish(),ie!==null&&ie.updateLights(P.state.lightsArray),F.sortObjects===!0&&N.sort(xe,Se),(st=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&an.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&nn.beginShadows();let i=P.state.shadowsArray;if(rn.render(i,e,t),tt===!0&&nn.endShadows(),(r&&ne.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tn(n,r,e,i[t]);st&&an.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wn(N,e,n,n.viewport)}}else r.length>0&&Tn(n,r,e,t),st&&an.render(e),wn(N,e,t)}ue!==null&&le===0&&(ht.updateMultisampleRenderTarget(ue),ht.updateRenderTargetMipmap(ue)),r&&ne.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),un.resetDefaultState(),de=-1,fe=null,te.pop(),te.length>0?(P=te[te.length-1],ht.setTextureUnits(P.state.textureUnits),tt===!0&&nn.setGlobalState(F.clippingPlanes,P.state.camera)):P=null,ee.pop(),N=ee.length>0?ee[ee.length-1]:null,ie!==null&&ie.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,L.viewport(pe),L.scissor(me),L.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(pe),L.scissor(me),L.setScissorTest(he),i){let r=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=mt.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Ct(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=cr(o);if(u.__formatReadable===!1){Ct(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Ct(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=cr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,oe),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,L.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},W={eyeHeight:1.7,crouchEyeHeight:1.15,walkSpeed:5.6,sprintSpeed:9.2,accel:18,friction:22,strafeSpeedMul:.82,crouchSpeedMul:.5,crouchSpreadMul:.6,airControl:.35,jumpVel:4.6,gravity:-13,coyoteTime:.1,jumpBuffer:.12,landingDip:.09,landingDipTime:.18,fovBase:72,fovSprint:80,mouseSens:.0022,mouseClampPx:70,sprintRamp:.25,sprintMinForward:.3,sprintBreakTime:.4,strideWalk:2.1,strideSprint:2.9,bobAmpWalk:.035,bobAmpSprint:.06,bobSway:.025,bobRoll:.006,bobAdsMul:.3,bobCrouchMul:.5,rollMax:.02,groundFollow:18,playerRadius:.55,mapLimit:86,bunker:{radius:6.4,halfLen:7.5,wallZ:5.15},tank:{pos:new z(-13.2,0,0),radius:2.35},mortarPos:new z(-5.4,0,8.4),maxZombiesAlive:150,poolSize:160},i0=new z(.28,.115,-1).normalize(),a0=new B(0xe58a5c),o0={exposure:1.12,fogNear:70,fogFar:380,hemiIntensity:1.05,hemiSky:0xffb98a,hemiGround:6962218,fillIntensity:.55,fillColor:0xffd9b0,fillPos:[55,32,70],entranceLight:{pos:[0,3.1,7.8],color:0xffc48a,intensity:18,distance:16},envIntensity:.35,envIntensityMetal:.7,envIntensityMatte:.15,shadowExtent:38,shadowSnap:2,shadowMapSize:2048,dust:{count:700,box:36,size:.09,opacity:.35},motes:{count:120,box:42,size:.4,opacity:.24},sandRepeat:90,grassCount:250,pebbleCount:120,oilStainCount:25,turretAngles:[.98,2.18,4.1,5.3],turretPadRadius:9.26},G={mode:`menu`,shopOpen:!1,time:0,muted:!1,money:0,totalEarned:0,oil:0,tankCap:60,oilStored:0,sellRate:3,price:3.2,kills:0,wave:0,bunkerHP:200,bunkerMax:200,playerHP:100,playerMax:100};function s0(e){let t=document.getElementById(`loading`);if(!t)return;let n=t.querySelector(`.spinner`);n&&n.remove();let r=document.getElementById(`loadingTxt`);r?r.textContent=e:t.textContent=e}function c0(e,t){let n=typeof window<`u`&&window.devicePixelRatio?window.devicePixelRatio:1;e.setPixelRatio(Math.min(n,t)),e.setSize(window.innerWidth,window.innerHeight)}var l0=Math.PI*2;function u0(e,t,n){return Math.max(t,Math.min(n,e))}function K(e,t,n){return e+(t-e)*n}function q(e,t){return e+Math.random()*(t-e)}function d0(e,t,n){let r=u0((n-e)/(t-e),0,1);return r*r*(3-2*r)}function f0(e){let t=e>>>0;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function p0(e,t){return Math.atan2(Math.sin(t-e),Math.cos(t-e))}var m0=Math.PI*2,h0=new Map;function g0(e,t){let n=h0.get(e);return n||(n=t(),h0.set(e,n)),n}function _0(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function v0(e,{srgb:t=!0,repeat:n=!0,aniso:r=8}={}){let i=new dl(e);return i.colorSpace=t?ft:``,i.wrapS=i.wrapT=n?or:xs,i.anisotropy=r,i.needsUpdate=!0,i}function y0(e,t,n){let r=_0(e,t);return n(r.getContext(`2d`),e,t),v0(r,{srgb:!0,repeat:!1,aniso:1})}function b0(e,t,n){let r=f0(n),i=new Float32Array(t*t);for(let e=0;e<i.length;e++)i[e]=r();let a=new Float32Array(e*e),o=e=>e*e*(3-2*e),s=t/e;for(let n=0;n<e;n++){let r=n*s,c=Math.floor(r),l=(c%t+t)%t,u=(l+1)%t,d=o(r-c);for(let r=0;r<e;r++){let c=r*s,f=Math.floor(c),p=(f%t+t)%t,m=(p+1)%t,h=o(c-f),g=i[l*t+p],_=i[l*t+m],v=i[u*t+p],y=i[u*t+m];a[n*e+r]=(g+(_-g)*h)*(1-d)+(v+(y-v)*h)*d}}return a}function x0(e,t,n,r,i=.5){let a=new Float32Array(e*e),o=1,s=0,c=t;for(let t=0;t<n;t++){let n=b0(e,Math.min(c,e),r+t*131);for(let e=0;e<a.length;e++)a[e]+=n[e]*o;s+=o,o*=i,c*=2}for(let e=0;e<a.length;e++)a[e]/=s;return a}function S0(e,t,n,r,i,a){for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=r+s*t,l=i+o*n;c<-260||c>t+260||l<-260||l>n+260||(e.save(),e.translate(c,l),a(e),e.restore())}}function C0(e,t,n){let r=Math.max(0,Math.min(255,Math.round(n*255)));e.data[t]=r,e.data[t+1]=r,e.data[t+2]=r,e.data[t+3]=255}var w0=e=>e<0?0:e>1?1:e,T0=(e,t,n)=>e+(t-e)*n;function E0(){return g0(`rustedMetal`,()=>{let e=_0(512,512),t=_0(512,512),n=_0(512,512),r=e.getContext(`2d`),i=t.getContext(`2d`),a=n.getContext(`2d`),o=r.createImageData(512,512),s=i.createImageData(512,512),c=a.createImageData(512,512),l=x0(512,8,4,4407),u=f0(4421),d=[.9,1.02,.97,1.06],f=[92,84,78],p=[146,134,122];for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=e*512+t,r=n*4,i=+(t>=256)+(e>=256?2:0),a=Math.min(t%256,255-t%256),m=Math.min(e%256,255-e%256),h=Math.min(a,m),g=h<5?.72:h<10?.9:h<14?1.05:1,_=w0(.42+(l[n]-.5)*.7+(u()-.5)*.14)*d[i]*g;o.data[r]=T0(f[0],p[0],w0(_)),o.data[r+1]=T0(f[1],p[1],w0(_)),o.data[r+2]=T0(f[2],p[2],w0(_)),o.data[r+3]=255,C0(s,r,h<4?.22:h<9?.62:.5+(l[n]-.5)*.22+(u()-.5)*.1),C0(c,r,.42+(l[n]-.5)*.28+(u()-.5)*.08)}r.putImageData(o,0,0),i.putImageData(s,0,0),a.putImageData(c,0,0);for(let[e,t]of[[!1,0],[!1,256],[!0,0],[!0,256]]){let n=(n,r,i,a)=>{n.strokeStyle=r,n.lineWidth=i,n.beginPath(),e?(n.moveTo(0,t+a),n.lineTo(512,t+a)):(n.moveTo(t+a,0),n.lineTo(t+a,512)),n.stroke()};n(r,`rgba(22,18,16,0.85)`,3,0),n(r,`rgba(196,182,166,0.35)`,1.5,3),n(i,`rgba(10,10,10,0.9)`,4,0),n(i,`rgba(235,235,235,0.5)`,1.5,4),n(a,`rgba(235,235,235,0.8)`,3,0)}let m=[];for(let e=0;e<32;e++){let t=8+e*16;m.push({x:10,y:t},{x:266,y:t+8},{x:t+4,y:10},{x:t+12,y:266})}for(let e of m)S0(r,512,512,e.x,e.y,e=>{let t=e.createRadialGradient(-.8,-.8,0,0,0,3.4);t.addColorStop(0,`rgba(214,198,180,0.95)`),t.addColorStop(.6,`rgba(112,98,88,0.95)`),t.addColorStop(1,`rgba(30,24,20,0.85)`),e.fillStyle=t,e.beginPath(),e.arc(0,0,3.4,0,m0),e.fill()}),S0(i,512,512,e.x,e.y,e=>{let t=e.createRadialGradient(0,0,0,0,0,4.2);t.addColorStop(0,`rgba(255,255,255,0.95)`),t.addColorStop(.55,`rgba(190,190,190,0.8)`),t.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=t,e.beginPath(),e.arc(0,0,4.2,0,m0),e.fill()}),S0(a,512,512,e.x,e.y,e=>{e.fillStyle=`rgba(90,90,90,0.5)`,e.beginPath(),e.arc(0,0,3,0,m0),e.fill()});let h=f0(4477),g=[];for(let e=0;e<34;e++){let t=e<18?m[h()*m.length|0]:null;g.push({x:t?t.x+(h()-.5)*6:h()*512,y:t?t.y:h()*512,len:34+h()*150,w:5+h()*16,a:.35+h()*.45})}for(let e of g)S0(r,512,512,e.x,e.y,t=>{let n=t.createLinearGradient(0,0,0,e.len);n.addColorStop(0,`rgba(150,72,34,${e.a})`),n.addColorStop(.4,`rgba(122,56,26,${e.a*.72})`),n.addColorStop(1,`rgba(96,42,20,0)`),t.fillStyle=n,t.beginPath(),t.ellipse(0,e.len*.5,e.w*.5,e.len*.5,0,0,m0),t.fill();let r=t.createLinearGradient(0,0,0,e.len*.85);r.addColorStop(0,`rgba(74,32,14,${e.a*.75})`),r.addColorStop(1,`rgba(74,32,14,0)`),t.strokeStyle=r,t.lineWidth=Math.max(1,e.w*.16),t.beginPath(),t.moveTo(0,2),t.lineTo(e.w*.12*(e.len>100?1:-.5),e.len*.8),t.stroke()}),S0(a,512,512,e.x,e.y,t=>{let n=t.createLinearGradient(0,0,0,e.len);n.addColorStop(0,`rgba(250,250,250,${e.a})`),n.addColorStop(1,`rgba(250,250,250,0)`),t.fillStyle=n,t.beginPath(),t.ellipse(0,e.len*.5,e.w*.5,e.len*.5,0,0,m0),t.fill()}),S0(i,512,512,e.x,e.y,t=>{let n=t.createLinearGradient(0,0,0,e.len);n.addColorStop(0,`rgba(80,80,80,${e.a*.7})`),n.addColorStop(1,`rgba(80,80,80,0)`),t.fillStyle=n,t.beginPath(),t.ellipse(0,e.len*.5,e.w*.5,e.len*.5,0,0,m0),t.fill()});let _=f0(4493);for(let e=0;e<9;e++){let e=_()*512,t=_()*512,n=14+_()*34;S0(r,512,512,e,t,e=>{let t=e.createRadialGradient(0,0,0,0,0,n);t.addColorStop(0,`rgba(136,62,28,0.55)`),t.addColorStop(.55,`rgba(110,48,22,0.3)`),t.addColorStop(1,`rgba(90,40,18,0)`),e.fillStyle=t,e.beginPath(),e.arc(0,0,n,0,m0),e.fill()}),S0(a,512,512,e,t,e=>{let t=e.createRadialGradient(0,0,0,0,0,n);t.addColorStop(0,`rgba(252,252,252,0.7)`),t.addColorStop(1,`rgba(252,252,252,0)`),e.fillStyle=t,e.beginPath(),e.arc(0,0,n,0,m0),e.fill()})}let v=f0(4519);for(let e=0;e<46;e++){let e=v()*512,t=v()*512,n=10+v()*52,o=(v()-.5)*1.1+(v()<.35?1.2:0),s=v()<.65;S0(r,512,512,e,t,e=>{e.strokeStyle=s?`rgba(214,200,184,0.4)`:`rgba(30,24,20,0.4)`,e.lineWidth=.8+v()*.8,e.beginPath(),e.moveTo(-Math.cos(o)*n*.5,-Math.sin(o)*n*.5),e.lineTo(Math.cos(o)*n*.5,Math.sin(o)*n*.5),e.stroke()}),S0(i,512,512,e,t,e=>{e.strokeStyle=`rgba(20,20,20,0.5)`,e.lineWidth=1.2,e.beginPath(),e.moveTo(-Math.cos(o)*n*.5,-Math.sin(o)*n*.5),e.lineTo(Math.cos(o)*n*.5,Math.sin(o)*n*.5),e.stroke()}),S0(a,512,512,e,t,e=>{e.strokeStyle=`rgba(60,60,60,0.5)`,e.lineWidth=1.2,e.beginPath(),e.moveTo(-Math.cos(o)*n*.5,-Math.sin(o)*n*.5),e.lineTo(Math.cos(o)*n*.5,Math.sin(o)*n*.5),e.stroke()})}return{map:v0(e,{srgb:!0,repeat:!0,aniso:8}),bumpMap:v0(t,{srgb:!1,repeat:!0,aniso:4}),roughnessMap:v0(n,{srgb:!1,repeat:!0,aniso:4})}})}function ev(){return g0(`concrete`,()=>{let e=_0(256,256),t=_0(256,256),n=_0(256,256),r=e.getContext(`2d`),i=t.getContext(`2d`),a=n.getContext(`2d`),o=r.createImageData(256,256),s=i.createImageData(256,256),c=a.createImageData(256,256),l=x0(256,4,4,6601),u=x0(256,16,3,6619),d=f0(6631),f=[116,111,104],p=[170,163,152];for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=e*256+t,r=n*4,i=d(),a=w0(.46+(l[n]-.5)*.85+(u[n]-.5)*.4+(i-.5)*.16);o.data[r]=T0(f[0],p[0],a),o.data[r+1]=T0(f[1],p[1],a),o.data[r+2]=T0(f[2],p[2],a),o.data[r+3]=255,C0(s,r,.5+(u[n]-.5)*.35+(i-.5)*.25),C0(c,r,.88+(l[n]-.5)*.14+(i-.5)*.06)}r.putImageData(o,0,0),i.putImageData(s,0,0),a.putImageData(c,0,0);let m=f0(6653);for(let e=0;e<260;e++){let e=m()*256,t=m()*256,n=.5+m()*1.1;S0(r,256,256,e,t,e=>{e.fillStyle=`rgba(52,48,44,${.25+m()*.3})`,e.beginPath(),e.arc(0,0,n,0,m0),e.fill()})}let h=f0(6679);for(let e=0;e<10;e++){let t=h()*256,n=h()*256,i=16+h()*46,a=e<7,o=a?`46,40,34`:`216,210,198`,s=a?.28:.2;S0(r,256,256,t,n,e=>{let t=e.createRadialGradient(0,0,0,0,0,i);t.addColorStop(0,`rgba(${o},${s})`),t.addColorStop(.6,`rgba(${o},${s*.45})`),t.addColorStop(1,`rgba(${o},0)`),e.fillStyle=t,e.beginPath(),e.arc(0,0,i,0,m0),e.fill()})}let g=f0(6701);for(let e=0;e<5;e++){let e=g()*256,t=g()*256,n=[[0,0]],o=g()*m0,s=0,c=0,l=8+(g()*7|0);for(let e=0;e<l;e++)o+=(g()-.5)*1.1,s+=Math.cos(o)*(7+g()*12),c+=Math.sin(o)*(7+g()*12),n.push([s,c]);S0(r,256,256,e,t,e=>{e.strokeStyle=`rgba(26,22,20,0.72)`,e.lineWidth=1.4,e.lineCap=`round`,e.lineJoin=`round`,e.beginPath(),e.moveTo(n[0][0],n[0][1]);for(let t=1;t<n.length;t++)e.lineTo(n[t][0],n[t][1]);e.stroke()}),S0(i,256,256,e,t,e=>{e.strokeStyle=`rgba(0,0,0,0.85)`,e.lineWidth=1.6,e.lineCap=`round`,e.beginPath(),e.moveTo(n[0][0],n[0][1]);for(let t=1;t<n.length;t++)e.lineTo(n[t][0],n[t][1]);e.stroke()}),S0(a,256,256,e,t,e=>{e.strokeStyle=`rgba(70,70,70,0.8)`,e.lineWidth=1.6,e.beginPath(),e.moveTo(n[0][0],n[0][1]);for(let t=1;t<n.length;t++)e.lineTo(n[t][0],n[t][1]);e.stroke()})}return{map:v0(e,{srgb:!0,repeat:!0,aniso:8}),bumpMap:v0(t,{srgb:!1,repeat:!0,aniso:4}),roughnessMap:v0(n,{srgb:!1,repeat:!0,aniso:4})}})}function tv(){return g0(`cloth`,()=>{let e=_0(256,256),t=_0(256,256),n=_0(256,256),r=e.getContext(`2d`),i=t.getContext(`2d`),a=n.getContext(`2d`),o=r.createImageData(256,256),s=i.createImageData(256,256),c=a.createImageData(256,256),l=x0(256,4,4,8801),u=x0(256,16,2,8819),d=f0(8821),f=[148,126,96],p=[192,170,134];for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=e*256+t,r=n*4,i=Math.sin(t*Math.PI*.5),a=Math.sin(e*Math.PI*.5),m=(t>>1)+(e>>1)&1,h=m?i:a,g=.5+.28*(m?a:i)+.12*h,_=d(),v=w0((l[n]-.56)*3.4),y=w0(.42+(g-.5)*.5+(u[n]-.5)*.22+(_-.5)*.12);o.data[r]=T0(T0(f[0],p[0],y),92,v*.55),o.data[r+1]=T0(T0(f[1],p[1],y),70,v*.55),o.data[r+2]=T0(T0(f[2],p[2],y),44,v*.55),o.data[r+3]=255,C0(s,r,.32+g*.5+(u[n]-.5)*.12),C0(c,r,.9+(g-.5)*.08+v*.08)}r.putImageData(o,0,0),i.putImageData(s,0,0),a.putImageData(c,0,0);let m=f0(8837);for(let e=0;e<60;e++){let e=m()*256,t=m()*256,n=4+m()*12,i=m()*m0;S0(r,256,256,e,t,e=>{e.strokeStyle=m()<.5?`rgba(214,196,164,0.3)`:`rgba(84,68,48,0.3)`,e.lineWidth=1,e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(i)*n,Math.sin(i)*n),e.stroke()})}return{map:v0(e,{srgb:!0,repeat:!0,aniso:8}),bumpMap:v0(t,{srgb:!1,repeat:!0,aniso:4}),roughnessMap:v0(n,{srgb:!1,repeat:!0,aniso:4})}})}function nv(){return g0(`skin`,()=>{let e=_0(128,128),t=_0(128,128),n=e.getContext(`2d`),r=t.getContext(`2d`),i=n.createImageData(128,128),a=r.createImageData(128,128),o=x0(128,4,3,8841),s=x0(128,16,2,8849),c=f0(8861);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=e*128+t,r=n*4,l=w0((o[n]-.58)*3),u=c(),d=.9+(s[n]-.5)*.14+(u-.5)*.05;d-=l*.2;let f=w0(d+.05)*255,p=w0(d)*255,m=w0(d-.08)*255;i.data[r]=f,i.data[r+1]=p,i.data[r+2]=m,i.data[r+3]=255,C0(a,r,.45+(s[n]-.5)*.3-l*.1)}let l=f0(8867);for(let e=0;e<14;e++){let e=l()*128,t=l()*128,r=8+l()*18,i=l()*m0,a=(l()-.5)*10;S0(n,128,128,e,t,e=>{e.strokeStyle=`rgba(70,78,58,0.45)`,e.lineWidth=1.2,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(Math.cos(i)*r*.5+a,Math.sin(i)*r*.5,Math.cos(i)*r,Math.sin(i)*r),e.stroke()})}return n.putImageData(i,0,0),r.putImageData(a,0,0),{map:v0(e,{srgb:!0,repeat:!0,aniso:4}),bumpMap:v0(t,{srgb:!1,repeat:!0,aniso:4})}})}function rv(){return g0(`wood`,()=>{let e=_0(256,256),t=_0(256,256),n=_0(256,256),r=e.getContext(`2d`),i=t.getContext(`2d`),a=n.getContext(`2d`),o=r.createImageData(256,256),s=i.createImageData(256,256),c=a.createImageData(256,256),l=x0(256,8,3,9901),u=f0(9907),d=[1,.86,1.08,.94],f=[98,64,38],p=[178,126,78];for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=e*256+t,r=n*4,i=Math.min(3,t/64|0),a=t-i*64,m=a<2||a>62,h=(l[e*256+(t+i*37)%256]-.5)*7,g=Math.sin((a+i*11)*.62+h+Math.sin(e*.035+i)*2),_=Math.sin((a+i*5)*1.9+h*1.7+e*.02),v=u(),y=w0((.5+g*.2+_*.08+(l[n]-.5)*.3+(v-.5)*.1)*d[i]),b=T0(f[0],p[0],y),x=T0(f[1],p[1],y),S=T0(f[2],p[2],y);m?(b*=.3,x*=.3,S*=.3):a<4&&(b*=1.1,x*=1.1,S*=1.08),o.data[r]=b,o.data[r+1]=x,o.data[r+2]=S,o.data[r+3]=255;let C=.5+g*.16+_*.08+(v-.5)*.08;m?C=.08:a<4&&(C+=.12),C0(s,r,C),C0(c,r,m?.98:.78+(.5-g*.5)*.14+(v-.5)*.06)}r.putImageData(o,0,0),i.putImageData(s,0,0),a.putImageData(c,0,0);let m=f0(9923);for(let e=0;e<4;e++){let e=(m()*4|0)*64+64*(.3+m()*.4),t=m()*256,n=4+m()*5,a=7+m()*9;S0(r,256,256,e,t,e=>{for(let t=3;t>=1;t--)e.strokeStyle=`rgba(58,34,18,${.35+t*.12})`,e.lineWidth=1.4,e.beginPath(),e.ellipse(0,0,n*t*.62,a*t*.62,0,0,m0),e.stroke();let t=e.createRadialGradient(0,0,0,0,0,n);t.addColorStop(0,`rgba(46,28,14,0.85)`),t.addColorStop(1,`rgba(70,42,22,0)`),e.fillStyle=t,e.beginPath(),e.ellipse(0,0,n,a,0,0,m0),e.fill()}),S0(i,256,256,e,t,e=>{let t=e.createRadialGradient(0,0,0,0,0,n*2);t.addColorStop(0,`rgba(20,20,20,0.8)`),t.addColorStop(1,`rgba(20,20,20,0)`),e.fillStyle=t,e.beginPath(),e.ellipse(0,0,n*2,a*2,0,0,m0),e.fill()})}for(let e=0;e<4;e++)for(let t of[20,148,228])for(let n of[e*64+11,e*64+64-11])S0(r,256,256,n,t,e=>{e.fillStyle=`rgba(38,32,28,0.9)`,e.beginPath(),e.arc(0,0,2.2,0,m0),e.fill(),e.fillStyle=`rgba(160,146,130,0.6)`,e.beginPath(),e.arc(-.6,-.6,.9,0,m0),e.fill()});return{map:v0(e,{srgb:!0,repeat:!0,aniso:8}),bumpMap:v0(t,{srgb:!1,repeat:!0,aniso:4}),roughnessMap:v0(n,{srgb:!1,repeat:!0,aniso:4})}})}function iv(){return g0(`softDisc`,()=>y0(64,64,(e,t,n)=>{e.clearRect(0,0,t,n);let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.25,`rgba(255,255,255,0.8)`),r.addColorStop(.55,`rgba(255,255,255,0.28)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}))}function av(){return g0(`aoDisc`,()=>y0(128,128,(e,t,n)=>{e.clearRect(0,0,t,n);let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,255,255,0.95)`),r.addColorStop(.34,`rgba(255,255,255,0.78)`),r.addColorStop(.68,`rgba(255,255,255,0.3)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}))}var ov=null,sv=null,cv=null,lv=[],uv=0,dv=0;function fv(e){return y0(256,96,(t,n,r)=>{t.clearRect(0,0,n,r);for(let i=0;i<9;i++){let a=n*(.14+.72*((i*37+e*53)%100)/100),o=r*(.42+.22*Math.sin(i*1.7+e)),s=26+24*((i*17+e*11)%10)/10,c=10+10*((i*29+e*7)%10)/10,l=t.createRadialGradient(a,o,0,a,o,s);l.addColorStop(0,`rgba(255,255,255,0.85)`),l.addColorStop(.55,`rgba(255,255,255,0.38)`),l.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=l,t.save(),t.translate(a,o),t.scale(1,c/s),t.translate(-a,-o),t.beginPath(),t.arc(a,o,s,0,Math.PI*2),t.fill(),t.restore()}})}var pv=[];function mv(e,t){for(let n=0;n<pv.length;n++){let r=pv[n][e];typeof r==`function`&&r(t)}}function hv(e){e&&typeof e==`object`&&pv.push(e)}function gv(e){for(let t=0;t<pv.length;t++){let n=pv[t].update;typeof n==`function`&&n(e)}}function _v(e,t){return 3*Math.sin(e*.042+1.3)*Math.cos(t*.036-.7)+1.4*Math.sin(e*.105+t*.07+.4)+.6*Math.sin(t*.21-e*.13)}function vv(e,t){let n=Math.hypot(e,t);return _v(e,t)*d0(30,64,n)+d0(95,190,n)*7}function yv(e,t=`aoDiscs`){let n=new hu(1,1);n.rotateX(-Math.PI/2);let r=new Cc(n,new Ss({map:av(),color:1182214,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),e.length),i=new sr,a=new dn,o=new z,s=new z;for(let t=0;t<e.length;t++){let n=e[t],c=n.y==null?vv(n.x,n.z)+.025:n.y;o.set(n.x,c,n.z),s.set(n.sx,1,n.sz),i.compose(o,a,s),r.setMatrixAt(t,i)}return r.instanceMatrix.needsUpdate=!0,r.frustumCulled=!1,r.renderOrder=1,r.name=t,r}function bv(e,t){if(Math.abs(e)<9.8&&Math.abs(t)<7.4)return!1;let n=e-W.tank.pos.x,r=t-W.tank.pos.z;if(n*n+r*r<5.2*5.2)return!1;let i=e-W.mortarPos.x,a=t-W.mortarPos.z;return!(i*i+a*a<4)}function xv(e,t,n,r){let i=[],a=[],o=[],s=new B(5779519),c=new B(0xb56a50),l=new B(0xf0b48c),u=new B,d=[0,.42,.78],f=[1,.54,.24];for(let o=0;o<3;o++){let p=d[o];for(let d=0;d<r;d++){let m=(d+(e()-.5)*.55)/r*l0,h=.72+e()*.56,g=t*f[o]*h,_=o===0?0:n*(p+(e()-.5)*.11);i.push(Math.cos(m)*g,_,Math.sin(m)*g);let v=o===0?0:p+(e()-.5)*.08;u.copy(s).lerp(c,d0(.08,.52,v)).lerp(l,d0(.58,.95,v));let y=.88+e()*.24;a.push(u.r*y,u.g*y,u.b*y)}}i.push((e()-.5)*t*.22,n,(e()-.5)*t*.22),u.copy(c).lerp(l,.92),a.push(u.r*1.06,u.g*1.06,u.b*1.06);let p=3*r;for(let e=0;e<2;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e*r+(t+1)%r,a=(e+1)*r+t,s=(e+1)*r+(t+1)%r;e*r+t&1?o.push(n,i,s,n,s,a):o.push(n,i,a,i,s,a)}for(let e=0;e<r;e++)o.push(2*r+e,2*r+(e+1)%r,p);let m=new _o;return m.setAttribute(`position`,new no(i,3)),m.setAttribute(`color`,new no(a,3)),m.setIndex(o),m.computeVertexNormals(),m}function Sv(e,t,n,r,i){let a=new vl(t,n,r,i,4,!1),o=a.attributes.position,s=e()*l0,c=[1.05,.95,1.03,.95,.99];for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getY(e),i=o.getZ(e);if(Math.hypot(t,i)<1e-4)continue;let a=(n+r*.5)/r,l=Math.min(4,Math.max(0,Math.round(a*4))),u=Math.atan2(i,t),d=.93+.09*Math.sin(u*3+a*4+s)+.05*Math.sin(u*5-s),f=c[l]*d;o.setX(e,t*f),o.setZ(e,i*f)}a.computeVertexNormals();let l=a.toNonIndexed();a.dispose();let u=l.attributes.position,d=new Float32Array(u.count*3),f=[5384508,8273738,0xb96e52,9061448,0xd08e64,0xc27a58,0xe0a273].map(e=>new B(e)),p=new B;for(let e=0;e<u.count;e++){let t=u.getX(e),n=u.getY(e),i=u.getZ(e),a=(n+r*.5)/r,o=Math.min(f.length-1,Math.max(0,Math.floor(a*f.length+.15*Math.sin(t*.21+i*.17))));p.copy(f[o]);let s=.9+.14*Math.abs(Math.sin(t*.37+n*.41+i*.29));d[e*3]=p.r*s,d[e*3+1]=p.g*s,d[e*3+2]=p.b*s}return l.setAttribute(`color`,new Ea(d,3)),l.computeBoundingSphere(),l}function Cv(e,t,n,r,i){let a=new Cc(e,t,n.length);for(let e=0;e<n.length;e++)a.setMatrixAt(e,n[e].matrix),n[e].color&&a.setColorAt(e,n[e].color);return a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.castShadow=i,a.receiveShadow=!0,a.frustumCulled=!1,a.name=r,a}function wv(e,t,n){let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)}function Tv(e,{count:t,box:n,yMin:r,yMax:i,size:a,opacity:o,color:s,speedMin:c,speedMax:l,bob:u,name:d}){let f=new Float32Array(t*3),p=new Float32Array(t),m=new Float32Array(t);for(let e=0;e<t;e++)f[e*3]=(Math.random()*2-1)*n,f[e*3+1]=r+Math.random()*(i-r),f[e*3+2]=(Math.random()*2-1)*n,p[e]=Math.random()*l0,m[e]=c+Math.random()*(l-c);let h=new _o;h.setAttribute(`position`,new Ea(f,3));let g=new cl(h,new rl({color:s,map:iv(),size:a,sizeAttenuation:!0,transparent:!0,opacity:o,alphaTest:.01,depthWrite:!1,blending:2,fog:!1}));return g.frustumCulled=!1,g.name=d,e.add(g),{points:g,geo:h,positions:f,phases:p,speeds:m,count:t,activeCount:t,box:n}}function Ev(e,t,n){let r={};for(let i of[`map`,`bumpMap`,`roughnessMap`]){if(!e[i])continue;let a=e[i].clone();a.repeat.set(t,n),a.needsUpdate=!0,r[i]=a}return r}function ey(){let e=y0(128,32,(e,t,n)=>{e.fillStyle=`#d9a51f`,e.fillRect(0,0,t,n),e.fillStyle=`#1c1512`;for(let r=-n;r<t+n;r+=24)e.beginPath(),e.moveTo(r,n),e.lineTo(r+12,n),e.lineTo(r+12+n,0),e.lineTo(r+n,0),e.closePath(),e.fill();e.fillStyle=`rgba(30,20,14,0.25)`,e.fillRect(0,0,t,3),e.fillRect(0,n-3,t,3)});return e.wrapS=or,e.wrapT=or,e.repeat.set(14,1),e.needsUpdate=!0,e}function ty(e,t){let n=t||{};return y0(256,128,(t,r,i)=>{t.clearRect(0,0,r,i),t.font=n.font||`900 76px Arial Black, Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,n.rtl&&(t.direction=`rtl`),t.fillStyle=n.color||`#ffe8b4`,t.globalAlpha=.9,t.fillText(e,r/2,i/2+4),t.globalCompositeOperation=`destination-out`,t.fillStyle=`rgba(0,0,0,0.85)`;for(let e=24;e<r;e+=58)t.fillRect(e,0,3,i);t.globalCompositeOperation=`source-over`})}function ny(e,t,n){let r={};for(let i of[`map`,`bumpMap`,`roughnessMap`]){if(!e[i])continue;let a=e[i].clone();a.repeat.set(t,n),a.needsUpdate=!0,r[i]=a}return r}var ry=[[.58,2.58],[3.7,5.7]];function iy(e,t,n){let r={};for(let i of[`map`,`bumpMap`,`roughnessMap`]){if(!e[i])continue;let a=e[i].clone();a.repeat.set(t,n),a.needsUpdate=!0,r[i]=a}return r}var J={pos:new z(0,0,15.5),vel:new z,yaw:0,pitch:0,bobPhase:0,bobAmp:0,bobX:0,bobY:0,bobRoll:0,stepSide:1,eyeHeight:W.eyeHeight,fov:W.fovBase,sprinting:!1,sprintK:0,sprintBreakT:0,crouching:!1,crouchK:0,adsK:0,vy:0,grounded:!0,coyoteT:0,jumpBufT:0,groundY:0,groundV:0,landDip:0,landDipV:0,roll:0,damageT:0,damageDir:0,recoil:0,recoilApplied:0,shake:0},ay=.5,oy=null,sy=null,cy=!1;function ly(e){let t=Math.floor(+e.sampleRate),n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<t;e++)r[e]=Math.random()*2-1;return n}function uy(e,t,n,r,i,a,o,s=0,c=.004){let l=e.createOscillator(),u=e.createGain(),d=e.currentTime+.004+s;l.type=n,l.frequency.setValueAtTime(Math.max(1,r),d),i!==r&&l.frequency.exponentialRampToValueAtTime(Math.max(1,i),d+a),u.gain.setValueAtTime(1e-4,d),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),d+Math.min(c,a*.5)),u.gain.exponentialRampToValueAtTime(1e-4,d+a),l.connect(u),u.connect(t||oy),l.start(d),l.stop(d+a+.03)}function dy(e,t,n,r,i,a,o,s,c=0,l=.002){if(!sy)return;let u=e.createBufferSource();u.buffer=sy,u.loop=!0;let d=e.createBiquadFilter();d.type=i,d.Q.value=s;let f=e.currentTime+.004+c;d.frequency.setValueAtTime(Math.max(20,a),f),o!==a&&d.frequency.exponentialRampToValueAtTime(Math.max(20,o),f+n);let p=e.createGain();p.gain.setValueAtTime(1e-4,f),p.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),f+Math.min(l,n*.5)),p.gain.exponentialRampToValueAtTime(1e-4,f+n),u.connect(d),d.connect(p),p.connect(t||oy),u.start(f,Math.random()*.9),u.stop(f+n+.03)}function fy(e,t,n,r){n===`in`?(dy(e,t,.045,.3,`bandpass`,900,600,1,r),uy(e,t,`square`,210,140,.035,.14,r)):(dy(e,t,.035,.28,`highpass`,1800,1800,.7,r),uy(e,t,`square`,320,180,.03,.12,r))}var py={ctx:null,init(){if(py.ctx)try{if(py.ctx.state===`suspended`){let e=py.ctx.resume();e&&typeof e.catch==`function`&&e.catch(()=>{})}}catch{}else try{if(typeof window>`u`)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e,n=t.createGain();if(n.gain.value=cy||G.muted?0:ay,n.connect(t.destination),py.ctx=t,oy=n,sy=ly(t),t.state===`suspended`){let e=t.resume();e&&typeof e.catch==`function`&&e.catch(()=>{})}}catch{py.ctx=null,sy=oy=null}},play(e,t){let n=py.ctx;if(!n||!oy)return;if(n.state!==`running`){try{if(n.state===`suspended`){let e=n.resume();e&&typeof e.catch==`function`&&e.catch(()=>{})}}catch{}return}let r=t||{};try{switch(e){case`pistol`:dy(n,oy,.12,.55,`lowpass`,2600,480,.7),uy(n,oy,`sine`,170,55,.09,.42),dy(n,oy,.02,.2,`bandpass`,1900,1900,1,.005);break;case`mg`:dy(n,oy,.07,.34,`bandpass`,1500,700,.8),uy(n,oy,`triangle`,190,80,.055,.26);break;case`shotgun`:dy(n,oy,.34,.75,`lowpass`,1900,220,.6),uy(n,oy,`sine`,110,36,.22,.7),dy(n,oy,.03,.35,`highpass`,2200,2200,.7);break;case`reload`:{let e=r.stage||`both`;e===`both`?(fy(n,oy,`out`,0),fy(n,oy,`in`,.28)):fy(n,oy,e,0);break}case`empty`:dy(n,oy,.022,.2,`bandpass`,3200,3200,1.5),uy(n,oy,`square`,1100,700,.018,.08);break;case`swap`:dy(n,oy,.1,.16,`bandpass`,650,650,1.2),uy(n,oy,`triangle`,240,150,.07,.12,.01);break;case`hit`:dy(n,oy,.075,.34,`bandpass`,500,280,1.3),uy(n,oy,`sine`,140,70,.06,.18);break;case`headshot`:dy(n,oy,.025,.38,`highpass`,2400,2400,.7),dy(n,oy,.06,.3,`bandpass`,1e3,450,1,.006),uy(n,oy,`sine`,175,60,.08,.3);break;case`groan`:{let e=typeof r.dist==`number`?r.dist:0,t=Math.max(.12,Math.min(1,1-e/34)),i=n.currentTime+.004,a=76+Math.random()*28,o=n.createOscillator();o.type=`sawtooth`,o.frequency.setValueAtTime(a*1.08,i),o.frequency.exponentialRampToValueAtTime(a*.68,i+.5);let s=n.createOscillator();s.type=`sine`,s.frequency.setValueAtTime(6+Math.random()*3,i);let c=n.createGain();c.gain.value=6,s.connect(c),c.connect(o.frequency);let l=n.createBiquadFilter();l.type=`lowpass`,l.frequency.setValueAtTime(560,i),l.frequency.exponentialRampToValueAtTime(300,i+.5),l.Q.value=1.4;let u=n.createGain();u.gain.setValueAtTime(1e-4,i),u.gain.exponentialRampToValueAtTime(.17*t,i+.07),u.gain.setValueAtTime(.17*t,i+.28),u.gain.exponentialRampToValueAtTime(1e-4,i+.5),o.connect(l),l.connect(u),u.connect(oy),o.start(i),s.start(i),o.stop(i+.5+.05),s.stop(i+.5+.05),dy(n,oy,.4,.085*t,`bandpass`,340,210,2,.04,.05);break}case`pickup`:uy(n,oy,`sine`,520,880,.09,.16),dy(n,oy,.04,.12,`bandpass`,1400,900,1.2,.01);break;case`sale`:uy(n,oy,`triangle`,1250,1500,.045,.1),dy(n,oy,.025,.07,`highpass`,3e3,3e3,.7,.005);break;case`buy`:dy(n,oy,.03,.22,`highpass`,1700,1700,.8),uy(n,oy,`square`,300,200,.035,.1),dy(n,oy,.03,.2,`highpass`,1500,1500,.8,.09),uy(n,oy,`triangle`,660,990,.16,.16,.1);break;case`turret`:dy(n,oy,.05,.2,`bandpass`,1300,650,.9),uy(n,oy,`triangle`,170,75,.045,.15);break;case`explosion`:uy(n,oy,`sine`,62,25,.55,.9),dy(n,oy,.7,.8,`lowpass`,700,90,.6),dy(n,oy,.05,.45,`highpass`,1800,1800,.7);break;case`gameover`:uy(n,oy,`sine`,165,110,.3,.38),uy(n,oy,`sine`,110,62,.48,.3,.26),uy(n,oy,`sawtooth`,110,62,.48,.14,.26),dy(n,oy,.5,.12,`lowpass`,650,110,.6,.14,.06)}}catch{}},setMuted(e){if(cy=!!e,oy&&py.ctx)try{oy.gain.setTargetAtTime(cy?0:ay,py.ctx.currentTime,.02)}catch{try{oy.gain.value=cy?0:ay}catch{}}}},my={normal:{key:`normal`,hp:45,speed:1.7,scale:1,width:1,dmgPlayer:8,dmgBunker:6,atkInterval:1,atkReach:1.6,atkWindup:.3,stride:.5,lean:.08,hunch:.08,reachMin:1.15,reachMax:1.45,elbowMin:.25,elbowMax:.6,cycleLen:1.45,armSpread:.12,bodyRoll:.055,bob:.04,stepHeavy:0},fast:{key:`fast`,hp:28,speed:3.3,scale:.9,width:.92,dmgPlayer:5,dmgBunker:3,atkInterval:.75,atkReach:1.5,atkWindup:.2,stride:.72,lean:.24,hunch:.2,reachMin:1.2,reachMax:1.45,elbowMin:.3,elbowMax:.55,cycleLen:1.55,armSpread:.16,bodyRoll:.07,bob:.045,stepHeavy:0},tank:{key:`tank`,hp:170,speed:1.15,scale:1.55,width:1.3,dmgPlayer:20,dmgBunker:15,atkInterval:1.4,atkReach:2.1,atkWindup:.45,stride:.38,lean:.05,hunch:.06,reachMin:1.02,reachMax:1.3,elbowMin:.35,elbowMax:.6,cycleLen:1.3,armSpread:.22,bodyRoll:.09,bob:.06,stepHeavy:1}},hy={spawnRingMin:64,spawnRingMax:84,aggroDist:14,minSpawnDist:20,retargetInterval:.5,shadowDist:30,waveBreak:4.5,deathDuration:3.2,hitFlash:.2,flinchTime:.15,attackRecover:.42,attackStrike:.12,separation:.9,groanCooldown:.35,groanRadius:30,maxWaveTotal:240,firstSpawnDelay:.6,capRetry:.2},gy={normal:[7319124,8239198,6199882,8826986],fast:[0x9ab56a,0xa7bd75,9087326,0xb0b98a],tank:[5995090,6717016,5402698,7241568]},_y=[9194050,5202552,0xa8863c,7043666,0x9a5a32,6965862,4156008,0xb8ab90],vy=[4014676,4866104,3095091,4536895,3814720,5392442],yy=[`DALLAS HORDE`,`EL PASO HORDE`,`LUBBOCK HORDE`,`AMARILLO HORDE`,`ABILENE HORDE`,`ODESSA HORDE`,`MIDLAND HORDE`,`PECOS HORDE`,`RIO GRANDE HORDE`,`MOJAVE HORDE`,`SONORA HORDE`,`DEATH VALLEY HORDE`],by=[``,` II`,` III`,` IV`,` V`,` VI`,` VII`,` VIII`,` IX`,` X`];function xy(e){let t=Math.max(0,e-1),n=(e-1)%yy.length,r=Math.floor((e-1)/yy.length),i=r===0?``:r<by.length?by[r]:` `+(r+1);return{name:yy[n]+i,total:Math.min(hy.maxWaveTotal,Math.round(10+6*t+.8*t*t)),hpMul:1+.12*t,speedMul:Math.min(1.4,1+.025*t),dmgMul:Math.min(1.8,1+.08*t),spawnInterval:Math.max(.18,1-.06*t),fastChance:e<=1?0:Math.min(.5,.1+.05*(e-2)),tankEvery:e>=3?9:0}}var Sy=new sr,Cy=[1,1,1],wy=[.1,.075,.06];function Y(e,t,n,r=0,i=0,a=0,o=0,s=0,c=0){return function(e,t,n,r,i,a,o){return(i||a||o)&&(Sy.makeRotationFromEuler(new _r(i,a,o)),e.applyMatrix4(Sy)),(t||n||r)&&e.translate(t,n,r),e}(new hl(e,t,n),r,i,a,o,s,c)}function Ty(e,t,n,r,i,a=0,o=0,s=0,c=0,l=0){let u=new hl(e,i,t),d=u.attributes.position,f=n/e,p=r/t;for(let e=0;e<d.count;e++)d.getY(e)>0?(d.setX(e,d.getX(e)*f),d.setZ(e,d.getZ(e)*p+c)):l&&d.setZ(e,d.getZ(e)+l);return(a||o||s)&&u.translate(a,o,s),u.computeVertexNormals(),u}function Ey(e,t,n,r,i,a=0){return Ty(n,r,e,t,i,0,-i/2,a)}function e2(e,t,n,r,i){let a=new hl(e,t,n);return a.translate(0,-t/2,0),Sy.makeRotationX(-i),a.applyMatrix4(Sy),a.translate(r,0,0),a}function t2(e,t=!1,n=!1){let r=[],i=0;for(let t of e){let e=t.isBufferGeometry?t:t.g,n=t.isBufferGeometry?null:t.c,a=t.isBufferGeometry?0:t.m||0;if(e.index){let t=e.toNonIndexed();e.dispose(),e=t}r.push(e,n,a),i+=e.attributes.position.count}let a=new Float32Array(i*3),o=new Float32Array(i*3),s=t?new Float32Array(i*3):null,c=new _o,l=0,u=0,d=-1;for(let e=0;e<r.length;e+=3){let i=r[e],f=r[e+1]||Cy,p=r[e+2],m=i.attributes.position.count;if(a.set(i.attributes.position.array,l*3),o.set(i.attributes.normal.array,l*3),t)for(let e=0;e<m;e++)s[(l+e)*3]=f[0],s[(l+e)*3+1]=f[1],s[(l+e)*3+2]=f[2];n&&(d===-1?(d=p,u=l):p!==d&&(c.addGroup(u,l-u,d),d=p,u=l)),l+=m,i.dispose()}return n&&c.addGroup(u,i-u,d),c.setAttribute(`position`,new Ea(a,3)),c.setAttribute(`normal`,new Ea(o,3)),t&&c.setAttribute(`color`,new Ea(s,3)),c}function n2(e){let t=[{g:Ty(.24,.235,.2,.205,.28,0,.16,0),c:Cy},{g:Y(.25,.045,.07,0,.245,.112),c:Cy},{g:Y(.042,.075,.05,0,.15,.128,.28),c:Cy},{g:Y(.025,.07,.05,-.125,.18,0),c:Cy},{g:Y(.025,.07,.05,.125,.18,0),c:Cy},{g:Y(.078,.055,.03,-.06,.195,.122),c:wy},{g:Y(.078,.055,.03,.06,.195,.122),c:wy}];return e===0?t.push({g:Y(.2,.04,.21,0,.31,-.01),c:wy},{g:Y(.2,.14,.035,0,.19,-.112),c:wy},{g:Y(.03,.09,.14,-.115,.24,-.01),c:wy},{g:Y(.03,.09,.14,.115,.24,-.01),c:wy}):e===1?t.push({g:Y(.21,.035,.07,0,.3,.075),c:wy},{g:Y(.13,.03,.15,0,.305,-.05),c:wy},{g:Y(.032,.12,.15,-.122,.22,-.015),c:wy},{g:Y(.032,.12,.15,.122,.22,-.015),c:wy}):t.push({g:Y(.05,.075,.22,0,.33,-.01),c:wy},{g:Y(.045,.05,.08,-.095,.305,-.05),c:wy},{g:Y(.045,.05,.08,.095,.305,-.05),c:wy},{g:Y(.16,.1,.03,0,.21,-.112),c:wy}),t2(t,!0)}var r2={torso:{normal:t2([Ty(.34,.22,.48,.27,.46,0,1.13,0),Ty(.48,.27,.2,.17,.14,0,1.43,0,-.01,0),Y(.14,.14,.14,0,1.53,0)],!0),fast:t2([Ty(.3,.2,.4,.23,.48,0,1.12,0),Ty(.4,.23,.17,.15,.12,0,1.42,0,-.015,0),Y(.12,.12,.12,0,1.51,0)],!0),tank:t2([{g:Ty(.42,.3,.66,.36,.44,0,1.17,0),c:Cy},{g:Y(.44,.24,.3,0,1.02,.065),c:Cy},{g:Ty(.66,.36,.3,.25,.16,0,1.47,0,-.01,0),c:Cy},{g:Y(.24,.16,.24,0,1.57,0),c:Cy},{g:Y(.26,.08,.34,.39,1.5,.01,0,0,-.35),c:Cy,m:1},{g:Y(.21,.065,.28,.45,1.43,.01,0,0,-.5),c:Cy,m:1},{g:Y(.055,.04,.035,.37,1.55,.14),c:Cy,m:1},{g:Y(.055,.04,.035,.37,1.55,-.12),c:Cy,m:1},{g:Y(.05,.035,.035,.48,1.53,.13),c:Cy,m:1}],!0,!0)},shirt:{normal:t2([Ty(.38,.25,.5,.3,.36,0,1.2,0),Y(.12,.2,.025,-.11,.93,.13),Y(.1,.13,.025,.1,.97,.125),Y(.08,.1,.025,0,.98,.13),Y(.16,.24,.025,.05,.91,-.13),Y(.025,.19,.14,.245,.97,0),Y(.025,.14,.1,-.245,1,.02),Y(.06,.03,.02,.17,1.31,.135)]),fast:t2([Ty(.3,.21,.42,.26,.32,0,1.21,0),Y(.11,.15,.025,-.09,.99,.105),Y(.09,.1,.025,.09,1.02,.1),Y(.12,.17,.025,.04,.98,-.105),Y(.025,.16,.12,.205,1.02,0),Y(.05,.028,.02,-.12,1.3,.12)]),tank:t2([Ty(.5,.33,.68,.39,.32,0,1.3,0),Y(.15,.22,.03,-.16,1.07,.175),Y(.12,.16,.03,.14,1.1,.18),Y(.2,.2,.03,.02,1.06,-.18),Y(.03,.2,.2,.335,1.12,0),Y(.03,.16,.16,-.335,1.14,.02),Y(.08,.035,.025,.22,1.42,.175)])},ribs:t2([Y(.26,.032,.03,0,1.09,.145),Y(.24,.032,.03,0,1.15,.145),Y(.2,.03,.03,0,1.21,.145),Y(.035,.18,.03,0,1.15,.148)]),pelvis:t2([Ty(.34,.22,.4,.25,.22,0,.88,0)]),skull:[n2(0),n2(1),n2(2)],eyes:t2([Y(.045,.03,.024,-.06,.195,.132),Y(.045,.03,.024,.06,.195,.132)]),jaw:t2([Y(.2,.06,.16,0,-.025,.045),Y(.14,.05,.05,0,-.045,.1),Y(.05,.06,.12,-.085,-.01,.01),Y(.05,.06,.12,.085,-.01,.01)]),teeth:t2([0,1,2,3,4,5].map(e=>Y(.022,.024,.022,-.075+e*.03,.008,.108))),upperArm:t2([Ey(.14,.155,.115,.13,.32),Y(.155,.1,.17,0,-.03,0)]),sleeve:t2([Y(.185,.19,.2,0,-.095,0),Y(.04,.11,.03,-.065,-.245,.08),Y(.035,.08,.03,.065,-.23,-.08)]),sleeveTorn:t2([Y(.185,.11,.2,0,-.055,0),Y(.045,.15,.03,-.07,-.18,.085),Y(.04,.12,.03,.06,-.165,-.085),Y(.035,.09,.03,.075,-.15,.075)]),forearmL:t2([Ey(.115,.13,.09,.105,.27),Y(.085,.055,.095,0,-.29,.005),Y(.1,.095,.075,0,-.355,.008),Y(.03,.075,.035,.06,-.34,.02,0,0,-.5)]),forearmR:t2([Ey(.115,.13,.09,.105,.27),Y(.085,.055,.095,0,-.29,.005),Y(.1,.095,.075,0,-.355,.008),Y(.03,.075,.035,-.06,-.34,.02,0,0,.5)]),fingers:t2([e2(.022,.08,.028,-.038,.35),e2(.023,.09,.028,-.012,.45),e2(.023,.085,.028,.013,.4),e2(.02,.07,.026,.037,.3)]),thigh:t2([Ey(.17,.2,.14,.17,.44)]),shin:t2([Ey(.135,.155,.115,.13,.4),Y(.05,.085,.03,-.045,-.375,.068),Y(.04,.065,.03,.04,-.385,-.072),Y(.035,.075,.03,.06,-.365,.055)]),foot:t2([Y(.125,.07,.2,0,-.035,.045),Y(.115,.05,.07,0,-.045,.165)])};function i2(e,t,n){let r=e.clone();return r.repeat.set(t,n),r.needsUpdate=!0,r}var a2=tv(),o2=nv(),s2=E0(),c2=i2(a2.map,2,2),l2=i2(a2.bumpMap,2,2),u2=i2(o2.map,2,2),d2=i2(o2.bumpMap,2,2),f2=i2(s2.map,1,1),p2=i2(s2.bumpMap,1,1),m2={clothBase:new H({map:c2,bumpMap:l2,bumpScale:.015,roughness:.95,metalness:0}),pantsBase:new H({map:c2,bumpMap:l2,bumpScale:.015,roughness:.95,metalness:0}),bone:new H({color:0xcfc6b0,roughness:.8}),eye:new Ss({color:0xffe14d,toneMapped:!1}),pad:new H({map:f2,bumpMap:p2,bumpScale:.02,color:0x9a8f7e,roughness:.55,metalness:.55})};m2.pad.userData.envIntensity=.7;var h2=new B;function g2(e,t,n=2.2){h2.setHex(t),e.color.setRGB(Math.min(1,h2.r*n),Math.min(1,h2.g*n),Math.min(1,h2.b*n))}function _2(e,t,n=1.35){h2.setHex(t),e.color.setRGB(Math.min(1,h2.r*n),Math.min(1,h2.g*n),Math.min(1,h2.b*n))}var v2={normal:{armPX:.29,arm:[1,1,1],head:[1,1,1],headY:1.56,headZ:.02,sleeve:`both`,ribScale:[1,1,1],ribPos:[0,0,.004]},fast:{armPX:.26,arm:[.88,1.18,.88],head:[.95,.95,.95],headY:1.53,headZ:.075,sleeve:`torn`,ribScale:[.85,.9,1],ribPos:[0,.02,-.022]},tank:{armPX:.37,arm:[1.22,1.02,1.22],head:[1.08,1.04,1.08],headY:1.62,headZ:.02,sleeve:`left`,ribScale:[1.32,1.12,1],ribPos:[0,.07,.038]}};function y2(e){let t=new ui,n=new ui;t.add(n);let r=new H({map:u2,bumpMap:d2,bumpScale:.012,color:7319124,roughness:.82,metalness:0,vertexColors:!0,emissive:0xff2a12,emissiveIntensity:0}),i=m2.clothBase.clone(),a=m2.pantsBase.clone(),o=new V(r2.torso.normal,[r,m2.pad]),s=new V(r2.shirt.normal,i),c=new V(r2.ribs,m2.bone),l=new V(r2.pelvis,a),u=new ui;u.position.set(-.115,.92,0);let d=new ui;d.position.set(.115,.92,0);let f=new V(r2.thigh,a),p=new V(r2.thigh,a),m=new ui;m.position.set(0,-.44,0);let h=new ui;h.position.set(0,-.44,0);let g=new V(r2.shin,a),_=new V(r2.shin,a),v=new V(r2.foot,a);v.position.set(0,-.405,.015);let y=new V(r2.foot,a);y.position.set(0,-.405,.015),u.add(f,m),d.add(p,h),m.add(g,v),h.add(_,y);let b=new ui;b.position.set(-.29,1.42,0);let x=new ui;x.position.set(.29,1.42,0);let S=new V(r2.upperArm,r),C=new V(r2.upperArm,r),w=new V(r2.sleeve,i),T=new V(r2.sleeve,i),E=new ui;E.position.set(0,-.32,0);let D=new ui;D.position.set(0,-.32,0);let O=new V(r2.forearmL,r),k=new V(r2.forearmR,r),A=new V(r2.fingers,r);A.position.set(0,-.4,.008);let j=new V(r2.fingers,r);j.position.set(0,-.4,.008),b.add(S,w,E),x.add(C,T,D),E.add(O,A),D.add(k,j);let M=new ui;M.position.set(0,1.56,.02);let N=new V(r2.skull[0],r),P=new V(r2.eyes,m2.eye),ee=new ui;ee.position.set(0,.055,.02);let te=new V(r2.jaw,r),ne=new V(r2.teeth,m2.bone);ee.add(te,ne),M.add(N,P,ee),n.add(o,s,c,l,u,d,b,x,M);let F=[o,s,c,l,f,p,g,_,v,y,S,C,w,T,O,k,A,j,N,te,ne];for(let e=0;e<F.length;e++)F[e].castShadow=!0;return t.traverse(e=>{e.isMesh&&(e.frustumCulled=!1)}),t.visible=!1,{poolIndex:e,root:t,body:n,head:M,jaw:ee,armL:b,armR:x,legL:u,legR:d,elbowL:E,elbowR:D,handL:A,handR:j,kneeL:m,kneeR:h,footL:v,footR:y,sleeveL:w,sleeveR:T,torsoMesh:o,shirtMesh:s,ribsMesh:c,skullMesh:N,teethMesh:ne,skinMat:r,shirtMat:i,pantsMat:a,castMeshes:F,shadowOn:!0,active:!1,alive:!1,dying:!1,type:`normal`,def:my.normal,hp:0,maxHp:0,speed:1,dmgPlayer:0,dmgBunker:0,atkInterval:1,pos:new z,yaw:0,scale:1,radius:.45,height:1.8,lodFar:!1,lodDetail:-1,cullRadius:1.6,cullCY:.9,phase:0,moveAmt:0,seed:0,headTilt:0,lollT:0,jawT:0,hairVariant:0,broken:0,limp:0,limpSide:1,shoulderBase:-1.3,armOffL:0,armOffR:0,elbowBase:.4,hitSide:0,state:`walk`,attackT:0,atkCd:0,struck:!1,target:`bunker`,retargetT:0,flash:0,flinch:0,staggerT:0,deathT:0,deathRoll:0,deathLean:1.45,deathArmL:0,deathArmR:0,deathLegL:0,deathLegR:0,deathElbowL:0,deathElbowR:0,deathKneeL:0,deathKneeR:0,deathSpreadL:0,deathSpreadR:0,deathFootL:0,deathFootR:0,moving:!1}}var b2=[],x2=[],S2=[],C2=null,w2=null,T2=0,E2=x2,e4={x:0,z:0},t4=new oo,n4=new z,r4=new el,i4=new sr,a4=null;function o4(e){a4&&(n4.set(e.root.position.x,e.root.position.y+e.cullCY,e.root.position.z),t4.center.copy(n4),t4.radius=e.cullRadius,e.root.visible=r4.intersectsSphere(t4))}function s4(e,t){let n=t>4900;e.lodFar=n;let r=n?2:+(t>2025);if(e.lodDetail===r)return;e.lodDetail=r;let i=r===0;e.handL.visible=i,e.handR.visible=i,e.ribsMesh.visible=i,e.teethMesh&&(e.teethMesh.visible=i)}var c4=new sr,l4=new dn,u4=new z,d4=new z,f4=new z(0,1,0),p4=new B,m4=[.04,.028,.02],h4=[.6,.33,.18],g4=null,_4=null,v4=null;function y4(e,t,n){if(!g4)return;let r=e.radius*2;u4.set(e.root.position.x,e.root.position.y+.03,e.root.position.z),l4.setFromAxisAngle(f4,e.yaw),d4.set(+r*t+1e-4,1,r*1.25*t+1e-4),c4.compose(u4,l4,d4),g4.setMatrixAt(e.poolIndex,c4);let i=n<0?0:n>1?1:n;p4.setRGB(m4[0]+(h4[0]-m4[0])*i,m4[1]+(h4[1]-m4[1])*i,m4[2]+(h4[2]-m4[2])*i),g4.setColorAt(e.poolIndex,p4),g4.instanceMatrix.needsUpdate=!0,g4.instanceColor.needsUpdate=!0}function b4(e,t){if(!v4)return;let n=e.poolIndex*3;if(t){let t=e.pos.x-J.pos.x,r=e.pos.z-J.pos.z;if(t*t+r*r<=625){let t=e.scale;v4[n]=e.pos.x+Math.sin(e.yaw)*.14*t,v4[n+1]=e.pos.y+1.74*t,v4[n+2]=e.pos.z+Math.cos(e.yaw)*.14*t,_4.geometry.attributes.position.needsUpdate=!0;return}}v4[n+1]!==-999&&(v4[n+1]=-999,_4.geometry.attributes.position.needsUpdate=!0)}function x4(e){if(g4&&(c4.makeScale(0,0,0),g4.setMatrixAt(e.poolIndex,c4),g4.instanceMatrix.needsUpdate=!0),v4){let t=e.poolIndex*3;v4[t+1]!==-999&&(v4[t+1]=-999,_4.geometry.attributes.position.needsUpdate=!0)}}function S4({scene:e,groundHeight:t}){C2=e,w2=t||(()=>0),x2.length=0,S2.length=0,b2.length=0,T2=0;for(let e=W.poolSize-1;e>=0;e--)b2[e]=y2(e),S2.push(e);(function(e){if(!e)return;g4&&(e.remove(g4,_4),g4.dispose(),_4.geometry.dispose());let t=new hu(1,1);t.rotateX(-Math.PI/2),(g4=new Cc(t,new Ss({map:av(),transparent:!0,opacity:.6,depthWrite:!1,color:0xffffff,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),W.poolSize)).instanceMatrix.setUsage(35048),g4.frustumCulled=!1,g4.renderOrder=1,g4.castShadow=!1,g4.receiveShadow=!1,c4.makeScale(0,0,0),p4.setRGB(m4[0],m4[1],m4[2]);for(let e=0;e<W.poolSize;e++)g4.setMatrixAt(e,c4),g4.setColorAt(e,p4);g4.instanceMatrix.needsUpdate=!0,g4.instanceColor.needsUpdate=!0,e.add(g4);let n=new _o;v4=new Float32Array(W.poolSize*3);for(let e=0;e<W.poolSize;e++)v4[e*3+1]=-999;n.setAttribute(`position`,new Ea(v4,3).setUsage(35048)),_4=new cl(n,new rl({map:iv(),size:.5,sizeAttenuation:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:2,color:0xffd24a,toneMapped:!1})),_4.frustumCulled=!1,_4.renderOrder=2,e.add(_4)})(e);for(let e=0;e<b2.length;e++)x4(b2[e])}function C4(e,t){return w2?w2(e,t):0}function w4(e,t){if(e.shadowOn===t)return;e.shadowOn=t;let n=e.castMeshes;for(let e=0;e<n.length;e++)n[e].castShadow=t}function T4(e){let t=x2[e],n=x2.pop();e<x2.length&&(x2[e]=n),t.active=!1,t.alive=!1,t.dying=!1,t.root.visible=!1,t.root.parent&&t.root.parent.remove(t.root),x4(t),S2.push(t.poolIndex)}function E4(e,t,n,r){if(x2.length>=W.maxZombiesAlive||S2.length===0)return null;let i=my[e]||my.normal,a=b2[S2.pop()],o=r?r.hpMul:1,s=r?r.speedMul:1,c=r?r.dmgMul:1;a.type=i.key,a.def=i,a.active=!0,a.alive=!0,a.dying=!1,a.maxHp=Math.max(1,Math.round(i.hp*o)),a.hp=a.maxHp,a.speed=i.speed*s,a.dmgPlayer=Math.max(1,Math.round(i.dmgPlayer*c)),a.dmgBunker=Math.max(1,Math.round(i.dmgBunker*c)),a.atkInterval=i.atkInterval;let l=.94+Math.random()*.12;a.scale=i.scale*l,a.radius=.45*a.scale*i.width,a.height=1.8*a.scale;let u=t,d=n;if(u===void 0||d===void 0){let e=function(){let e=0,t=0,n=hy.minSpawnDist*hy.minSpawnDist;for(let r=0;r<8;r++){let r=Math.random()*l0,i=q(hy.spawnRingMin,hy.spawnRingMax);e=Math.cos(r)*i,t=Math.sin(r)*i;let a=e-J.pos.x,o=t-J.pos.z;if(a*a+o*o>=n)break}return e4.x=e,e4.z=t,e4}();u=e.x,d=e.z}a.pos.set(u,C4(u,d),d),a.yaw=Math.atan2(-u,-d),a.root.position.copy(a.pos),a.root.rotation.set(0,a.yaw,0),a.root.scale.set(a.scale*i.width,a.scale,a.scale*i.width),a.root.visible=!0,a.cullCY=a.height*.5,a.cullRadius=a.height*.95,a.lodDetail=-1,a.lodFar=!1,function(e){e.body.position.set(0,0,0),e.body.rotation.set(0,0,0),e.head.rotation.set(0,0,0),e.jaw.rotation.set(.08,0,0),e.armL.rotation.set(0,0,0),e.armR.rotation.set(0,0,0),e.elbowL.rotation.set(0,0,0),e.elbowR.rotation.set(0,0,0),e.handL.rotation.set(0,0,0),e.handR.rotation.set(0,0,0),e.legL.rotation.set(0,0,0),e.legR.rotation.set(0,0,0),e.kneeL.rotation.set(0,0,0),e.kneeR.rotation.set(0,0,0),e.footL.rotation.set(0,0,0),e.footR.rotation.set(0,0,0)}(a),a.hairVariant=Math.random()*3|0,function(e){let t=v2[e.type]||v2.normal,n=v2[e.type]?e.type:`normal`;e.torsoMesh.geometry=r2.torso[n],e.shirtMesh.geometry=r2.shirt[n],e.ribsMesh.scale.set(t.ribScale[0],t.ribScale[1],t.ribScale[2]),e.ribsMesh.position.set(t.ribPos[0],t.ribPos[1],t.ribPos[2]),e.head.scale.set(t.head[0],t.head[1],t.head[2]),e.head.position.set(0,t.headY,t.headZ),e.armL.position.set(-t.armPX,1.42,0),e.armR.position.set(t.armPX,1.42,0),e.armL.scale.set(t.arm[0],t.arm[1],t.arm[2]),e.armR.scale.set(t.arm[0],t.arm[1],t.arm[2]),t.sleeve===`torn`?(e.sleeveL.geometry=r2.sleeveTorn,e.sleeveR.geometry=r2.sleeveTorn,e.sleeveL.visible=!0,e.sleeveR.visible=!0):t.sleeve===`left`?(e.sleeveL.geometry=r2.sleeve,e.sleeveR.geometry=r2.sleeve,e.sleeveL.visible=!0,e.sleeveR.visible=!1):(e.sleeveL.geometry=r2.sleeve,e.sleeveR.geometry=r2.sleeve,e.sleeveL.visible=!0,e.sleeveR.visible=!0),function(e,t){e.hairVariant=((t|0)%3+3)%3,e.skullMesh.geometry=r2.skull[e.hairVariant]}(e,e.hairVariant||0)}(a),g2(a.shirtMat,_y[Math.random()*_y.length|0]),g2(a.pantsMat,vy[Math.random()*vy.length|0],2.4);let f=gy[a.type]||gy.normal;return _2(a.skinMat,f[Math.random()*f.length|0]),a.skinMat.emissiveIntensity=0,a.broken=Math.random()<.28?Math.random()<.5?-1:1:0,a.limp=+(Math.random()<.22),a.limpSide=Math.random()<.5?-1:1,a.headTilt=q(-.15,.15),a.shoulderBase=-q(i.reachMin,i.reachMax),a.armOffL=q(-.12,.12),a.armOffR=q(-.12,.12),a.elbowBase=q(i.elbowMin,i.elbowMax),a.hitSide=0,a.phase=Math.random()*l0,a.moveAmt=0,a.seed=Math.random()*10,a.lollT=Math.random()*10,a.jawT=Math.random()*10,a.state=`walk`,a.attackT=0,a.atkCd=q(0,.4),a.struck=!1,a.target=`bunker`,a.retargetT=q(0,.25),a.flash=0,a.flinch=0,a.staggerT=0,a.deathT=0,a.deathRoll=0,a.deathLean=1.45,a.moving=!1,w4(a,function(e,t,n){let r=e-J.pos.x,i=t-J.pos.z;return r*r+i*i<n*n}(u,d,hy.shadowDist)),y4(a,1,0),C2&&!a.root.parent&&C2.add(a.root),x2.push(a),e3(u,d),a}function e3(e,t){if(T2>0)return!1;let n=e-J.pos.x,r=t-J.pos.z,i=n*n+r*r;return i>hy.groanRadius*hy.groanRadius?!1:(T2=hy.groanCooldown,py.play(`groan`,{dist:Math.sqrt(i)}),!0)}function t3(e,t,n,r,i,a,o,s,c,l){let u=o-e,d=s-t,f=c-n,p=u*r+d*i+f*a;if(p<0)return-1;let m=u*u+d*d+f*f-p*p,h=l*l;if(m>h)return-1;let g=p-Math.sqrt(h-m);return g<0?0:g}function n3(){let e=0;for(let t=0;t<x2.length;t++){let n=x2[t];n.alive&&!n.dying&&e++}return e}var X={active:!1,number:0,name:``,cfg:null,total:0,toSpawn:0,spawnIndex:0,spawnT:0,breakT:0,bannerT:0},r3={x:0,z:0},i3={info:null,name:null,left:null,banner:null,bTitle:null,bSub:null};function a3(e){return e===`info`?i3.info||=document.getElementById(`waveInfo`):e===`name`?i3.name||=document.getElementById(`waveName`):e===`left`?i3.left||=document.getElementById(`waveLeft`):e===`banner`?i3.banner||=document.getElementById(`waveBanner`):e===`bTitle`?i3.bTitle||=document.getElementById(`waveBannerTitle`):i3.bSub||=document.getElementById(`waveBannerSub`)}function o3(e){let t=xy(e);X.active=!0,X.number=e,X.name=t.name,X.cfg=t,X.total=t.total,X.toSpawn=t.total,X.spawnIndex=0,X.spawnT=hy.firstSpawnDelay,X.breakT=0,X.bannerT=1.6,G.wave=e}function s3(){let e=a3(`info`),t=X.active?`block`:`none`;if(e._v!==t&&(e._v=t,e.style.display=t),!X.active)return;let n=a3(`name`);n._v!==X.name&&(n._v=X.name,n.textContent=X.name);let r=a3(`left`),i=X.toSpawn+n3()+` LEFT`;r._v!==i&&(r._v=i,r.textContent=i)}function c3(){X.active=!1,X.number=0,X.name=``,X.cfg=null,X.total=0,X.toSpawn=0,X.spawnIndex=0,X.spawnT=0,X.breakT=0,X.bannerT=0,G.wave=0;let e=a3(`banner`);e&&(e._show=!1,e.classList.add(`hidden`)),s3()}function l3(e,t,n){let r=W.bunker;if(Math.abs(e.x)<r.halfLen+.4){let n=Math.abs(e.z);if(n>r.wallZ&&n<r.radius+.7){let n=Math.abs(t)<r.wallZ;e.z=Math.sign(t||1)*(n?r.wallZ:r.radius+.7)}}let i=e.x-W.tank.pos.x,a=e.z-W.tank.pos.z,o=W.tank.radius+n,s=Math.hypot(i,a);if(s<o&&s>1e-4){let t=o/s;e.x=W.tank.pos.x+i*t,e.z=W.tank.pos.z+a*t}let c=e.x-W.mortarPos.x,l=e.z-W.mortarPos.z,u=1.1+n,d=Math.hypot(c,l);if(d<u&&d>1e-4){let t=u/d;e.x=W.mortarPos.x+c*t,e.z=W.mortarPos.z+l*t}let f=Math.hypot(e.x,e.z);if(f>W.mapLimit){let t=W.mapLimit/f;e.x*=t,e.z*=t}}var u3=Math.PI*2,d3=hy.attackStrike,f3=hy.attackRecover;function p3(e,t){let n=e.def,r=e.type===`tank`,i=e.type===`fast`,a=e.moving,o=e.staggerT>0?.45:1,s=a?e.speed*o:0,c=n.cycleLen*e.scale;s>.01?e.phase+=t*u3*s/c:e.state!==`attack`&&(e.phase+=t*2.2);let l=a?1:e.state===`attack`?0:.4;e.moveAmt=K(e.moveAmt,l,1-Math.exp(-9*t));let u=e.moveAmt,d=e.phase,f=Math.sin(d),p=Math.cos(d),m=e.seed,h=e.limp?e.limpSide<0?.45:1.05:1,g=e.limp?e.limpSide>0?.45:1.05:1,_=n.stride*u,v=-f*_*h,y=f*_*g,b=r?.1:.06,x=(r?.7:.9)*u,S=p>0?p:0,C=p<0?-p:0,w=b+x*S*S*(3-2*S)*(e.limp&&e.limpSide<0?.5:1),T=b+x*C*C*(3-2*C)*(e.limp&&e.limpSide>0?.5:1),E=f<0?-f:0,D=f>0?f:0;e.legL.rotation.x=v,e.legR.rotation.x=y,e.kneeL.rotation.x=w,e.kneeR.rotation.x=T,e.footL.rotation.x=u0(-(v+w)*.8+.5*u*E,-.65,.65),e.footR.rotation.x=u0(-(y+T)*.8+.5*u*D,-.65,.65);let O=e.limp?e.limpSide<0?f:-f:0,k=e.limp?u*(.035+.06*(O>0?O:0)):0,A=e.shoulderBase,j=-e.elbowBase,M=Math.sin(d+Math.PI)*.16*u,N=Math.sin(d)*.16*u,P=A+e.armOffL+M,ee=A+e.armOffR+N,te=0,ne=0,F=-n.armSpread-Math.sin(d+.5)*.05*u,re=n.armSpread+Math.sin(d+.5)*.05*u,ie=j+Math.sin(d+Math.PI+.7)*.1*u,ae=j+Math.sin(d+.7)*.1*u,oe=-(.35+.35*Math.sin(d*2+m)),se=-(.35+.35*Math.sin(d*2+m+2.1));i&&(P-=.08,ee-=.08),r&&(P+=.08,ee+=.08),e.broken<0?(P=-.22+Math.sin(d-.5)*.2*u,te=.08,F=-.16,ie=-.22,oe=.15+Math.sin(d+m)*.08):e.broken>0&&(ee=-.22+Math.sin(d-.5+Math.PI)*.2*u,ne=-.08,re=.16,ae=-.22,se=.15+Math.sin(d+m+1.3)*.08);let ce=e.lodFar===!0;ce||(e.lollT+=t,e.jawT+=t);let le=n.hunch,ue=n.lean*.5+le,de=f*.12*u,fe=f*n.bodyRoll*u,pe=-u*n.bob*(.5-.5*Math.cos(2*d))-k,me=0,he=(i?.18:.04)+(ce?0:Math.sin(e.lollT*.9+m*.7)*.05),ge=-de*.8,_e=e.headTilt+Math.sin(d*.5+m)*.07*u+(ce?0:Math.sin(e.lollT*1.3+m*1.7)*.06),ve=.07+(ce?0:.1*Math.max(0,Math.sin(e.jawT*3.1+m))+.07*Math.max(0,Math.sin(e.jawT*4.9+m*2.3+1.1)));if(e.state===`attack`){let t=e.attackT,r=n.atkWindup;if(t<r){let e=d0(0,1,t/r);P=K(P,-2.35,e),ee=K(ee,-2.3,e),te=K(te,.3,e),ne=K(ne,-.3,e),F=K(F,-.3,e),re=K(re,.3,e),ie=K(ie,-.85,e),ae=K(ae,-.8,e),ue=n.lean*.5+le-.22*e,de=K(de,.16,e),fe*=.3,me=-.04*e,he=K(he,-.2,e),ve=.15+.65*e}else if(t<r+d3){let e=(t-r)/d3,i=e*e;P=K(-2.35,-.55,i),ee=K(-2.3,-.45,i),te=K(.3,-.45,e),ne=K(-.3,.45,e),F=K(-.3,.22,e),re=K(.3,-.22,e),ie=K(-.85,-.1,i),ae=K(-.8,-.1,i),se=oe=-.7,ue=n.lean*.5+le+.36*i,de=K(.16,-.18,i),me=.13*i,he=K(-.2,.3,i),ve=.8-.55*i}else{let a=u0((t-r-d3)/f3,0,1),o=d0(0,.45,a)*(1-d0(.5,1,a));P=K(-.55,A+e.armOffL+M,a),ee=K(-.45,A+e.armOffR+N,a),te=K(-.45,0,a),ne=K(.45,0,a),F=K(.22,-n.armSpread,a),re=K(-.22,n.armSpread,a),ie=K(-.1,ie,a),ae=K(-.1,ae,a),ue=K(n.lean*.5+le+.36,n.lean*.5+le,a)-.08*o,de=K(-.18,0,a),me=K(.13,0,a)-.08*o,he=K(.3,i?.18:.04,a),ve=K(.25,ve,a)}e.broken<0?(P=-.22+Math.sin(d-.5)*.2*u-.2*Math.sin(t*6),te=.08,F=-.16,ie=-.22,oe=.15):e.broken>0&&(ee=-.22+Math.sin(d-.5+Math.PI)*.2*u-.2*Math.sin(t*6),ne=-.08,re=.16,ae=-.22,se=.15)}if(e.flinch>0){let t=e.flinch,n=e.hitSide===0?m>5?.35:-.35:e.hitSide;ue-=.24*t,de-=n*.2*t,fe+=n*.26*t,me-=.05*t,he-=.32*t,_e+=n*.24*t,P-=.2*t,ee-=.2*t}e.body.rotation.x=ue,e.body.rotation.y=de,e.body.rotation.z=fe,e.body.position.y=pe,e.body.position.z=me,e.head.rotation.x=he,e.head.rotation.y=ge,e.head.rotation.z=_e,e.jaw.rotation.x=ve,e.armL.rotation.set(P,te,F),e.armR.rotation.set(ee,ne,re),e.elbowL.rotation.x=ie,e.elbowR.rotation.x=ae,e.handL.rotation.x=oe,e.handR.rotation.x=se,y4(e,1,0),b4(e,!0)}function m3(e,t){e.deathT+=t;let n=e.deathT,r=u0(n/.62,0,1),i=r*r,a=0;if(n>.62&&n<.88){let e=(n-.62)/.26;a=Math.sin(e*Math.PI)*.09}let o=d0(.62,.88,n),s=d0(.341,.88,n);e.body.rotation.x=e.deathLean*(i-a*.4),e.body.rotation.y=0,e.body.rotation.z=e.deathRoll*i,e.body.position.y=a,e.body.position.z=0,e.armL.rotation.set(K(-1.3,e.deathArmL,s),0,K(-.12,-e.deathSpreadL,s)),e.armR.rotation.set(K(-1.3,e.deathArmR,s),0,K(.12,e.deathSpreadR,s)),e.elbowL.rotation.x=K(-.4,e.deathElbowL,s),e.elbowR.rotation.x=K(-.4,e.deathElbowR,s),e.handL.rotation.x=-.15-.2*s,e.handR.rotation.x=-.15-.2*s,e.legL.rotation.x=K(0,e.deathLegL,s),e.legR.rotation.x=K(0,e.deathLegR,s),e.kneeL.rotation.x=K(.1,e.deathKneeL,s),e.kneeR.rotation.x=K(.1,e.deathKneeR,s),e.footL.rotation.x=K(0,e.deathFootL,s),e.footR.rotation.x=K(0,e.deathFootR,s),e.head.rotation.set(K(0,.25*(e.deathLean>0?1:-1),s),0,e.headTilt+e.deathRoll*.4),e.jaw.rotation.x=.12+.5*s;let c=u0(n-2.2,0,1),l=1.05*c*c*(3-2*c);e.root.position.set(e.pos.x,e.pos.y-l,e.pos.z),y4(e,1-c,a>0?.55:Math.min(.35,o*.25)),b4(e,!1)}var h3=-W.mapLimit-4,g3=Math.ceil((W.mapLimit*2+8)/2)+1,_3=new Int32Array(g3*g3),v3=new Int32Array(W.poolSize+1),y3=new Int16Array(W.poolSize+1),b3=new Int16Array(W.poolSize+1);function x3(e){return u0(Math.floor((e-h3)/2),0,g3-1)}var S3={aliveList:E2,spawn:E4,damage:function(e,t,n){if(!e||!e.active||!e.alive||e.dying||!(t>0))return!1;if(e.hp-=t,e.flash=1,e.flinch=1,e.skinMat.emissiveIntensity=1,n){let t=n.x-e.pos.x,r=n.z-e.pos.z,i=t*Math.cos(e.yaw)-r*Math.sin(e.yaw);e.hitSide=Math.max(-1,Math.min(1,i/(e.radius+.15)))}else e.hitSide=0;return e.hp<=0?(e.hp=0,e.alive=!1,e.dying=!0,e.state=`dying`,e.deathT=0,e.deathRoll=(Math.random()-.5)*1.1,e.deathLean=Math.random()<.5?1.45:-1.45,e.deathArmL=-.3-Math.random()*2,e.deathArmR=-.3-Math.random()*2,e.deathElbowL=-Math.random()*.9,e.deathElbowR=-Math.random()*.9,e.deathSpreadL=.2+Math.random()*.9,e.deathSpreadR=.2+Math.random()*.9,e.deathLegL=-.7+Math.random()*1.3,e.deathLegR=-.7+Math.random()*1.3,e.deathKneeL=Math.random()*.9,e.deathKneeR=Math.random()*.9,e.deathFootL=(Math.random()-.5)*.8,e.deathFootR=(Math.random()-.5)*.8,e.moving=!1,G.kills++,!0):(e.staggerT=hy.flinchTime*(e.type===`tank`?.4:1),!1)},raycast:function(e,t,n){let r=n,i=null,a=!1,o=e.x,s=e.y,c=e.z,l=t.x,u=t.y,d=t.z;for(let e=0;e<x2.length;e++){let t=x2[e];if(!t.alive||t.dying)continue;let n=t.pos.x,f=t.pos.y,p=t.pos.z,m=t3(o,s,c,l,u,d,n,f+t.height*.91,p,.2*t.scale);m>=0&&m<r&&(r=m,i=t,a=!0);let h=t3(o,s,c,l,u,d,n,f+t.height*.55,p,t.radius);h>=0&&h<r&&(r=h,i=t,a=!1)}return i?{zombie:i,point:new z(o+l*r,s+u*r,c+d*r),dist:r,headshot:a}:null},forEachAlive:function(e){for(let t=0;t<x2.length;t++){let n=x2[t];n.alive&&!n.dying&&e(n)}},reset:function(){(function(){for(;x2.length;)T4(x2.length-1);T2=0})(),c3()},isWaveActive:function(){return X.active}};function C3({scene:e,world:t}){S4({scene:e,groundHeight:t.groundHeight}),c3(),hv({update(e){(function(e){if(!X.active)X.breakT>0&&(X.breakT-=e,X.breakT<=0&&o3(X.number+1));else if(X.toSpawn>0){if(X.spawnT-=e,X.spawnT<=0){if(n3()>=W.maxZombiesAlive)X.spawnT=hy.capRetry;else{let e=function(e,t){return e.tankEvery>0&&t%e.tankEvery===4?`tank`:e.fastChance>0&&Math.random()<e.fastChance?`fast`:`normal`}(X.cfg,X.spawnIndex),t=function(){let e=hy.minSpawnDist*hy.minSpawnDist,t=0,n=0;for(let r=0;r<8;r++){let r=Math.random()*l0,i=q(hy.spawnRingMin,hy.spawnRingMax);t=Math.cos(r)*i,n=Math.sin(r)*i;let a=t-J.pos.x,o=n-J.pos.z;if(a*a+o*o>=e)break}return r3.x=t,r3.z=n,r3}();E4(e,t.x,t.z,X.cfg)?(X.spawnIndex++,X.toSpawn--,X.spawnT=X.cfg.spawnInterval*q(.7,1.3)):X.spawnT=hy.capRetry}}}else n3()===0&&(X.active=!1,X.breakT=hy.waveBreak);s3(),function(e){let t=a3(`banner`);if(!t)return;let n=a3(`bTitle`),r=a3(`bSub`),i=!1,a=``,o=``;!X.active&&X.breakT>0?(i=!0,a=xy(X.number+1).name,o=`الموجة القادمة خلال `+Math.max(0,X.breakT).toFixed(1)+` ث · اضغط N للبدء الآن`):X.bannerT>0&&X.active&&(X.bannerT-=e,X.bannerT>0&&(i=!0,a=X.name,o=`الموجة `+X.number+` · `+X.total+` زومبي`)),t._show!==i&&(t._show=i,t.classList.toggle(`hidden`,!i)),i&&(n&&n._v!==a&&(n._v=a,n.textContent=a),r&&r._v!==o&&(r._v=o,r.textContent=o))}(e)})(e),function(e){(function(e){T2>0&&(T2-=e)})(e),a4&&(a4.updateMatrixWorld(),i4.multiplyMatrices(a4.projectionMatrix,a4.matrixWorldInverse),r4.setFromProjectionMatrix(i4));let t=1-Math.exp(-8*e),n=hy.aggroDist*hy.aggroDist,r=hy.shadowDist*hy.shadowDist;for(let i=E2.length-1;i>=0;i--){let a=E2[i],o=a.pos.x-J.pos.x,s=a.pos.z-J.pos.z;if(s4(a,o*o+s*s),o4(a),a.flash>0&&(a.flash=Math.max(0,a.flash-e/hy.hitFlash),a.skinMat.emissiveIntensity=a.flash),a.flinch>0&&(a.flinch=Math.max(0,a.flinch-e/hy.flinchTime)),a.staggerT>0&&(a.staggerT=Math.max(0,a.staggerT-e)),a.dying){m3(a,e),a.deathT>=hy.deathDuration&&T4(i);continue}let c=a.def;if(a.retargetT-=e,a.retargetT<=0){a.retargetT=hy.retargetInterval;let e=J.pos.x-a.pos.x,t=J.pos.z-a.pos.z,i=e*e+t*t;a.target=i<n?`player`:`bunker`,w4(a,i<r)}let l=a.pos.x,u=a.pos.z,d=!1,f=0,p=0,m=!1;if(a.target===`player`){let e=J.pos.x-a.pos.x,t=J.pos.z-a.pos.z;f=e,p=t,(m=e*e+t*t<=c.atkReach*c.atkReach)||(l=J.pos.x,u=J.pos.z,d=!0)}else{let e=W.bunker,t=u0(a.pos.x,-e.halfLen,e.halfLen),n=a.pos.x-t,r=a.pos.z,i=Math.hypot(n,r);i<1e-4&&(n=0,r=1,i=1),n/=i,r/=i;let o=Math.max(e.radius+a.radius+.15,e.radius+.72);l=t+n*o,u=r*o;let s=Math.hypot(l-a.pos.x,u-a.pos.z);d=s>.4,f=-n,p=-r;let c=Math.abs(a.pos.z),h=Math.abs(a.pos.x)<e.halfLen+.4;m=s<=.5||h&&c>=e.wallZ-.7&&c<=e.wallZ+.05}a.atkCd>0&&(a.atkCd-=e);let h=c.atkWindup+hy.attackStrike+hy.attackRecover;if(a.state===`attack`){if(a.attackT+=e,!a.struck&&a.attackT>=c.atkWindup){if(a.struck=!0,a.target===`player`){let e=J.pos.x-a.pos.x,t=J.pos.z-a.pos.z,n=c.atkReach+.3;if(e*e+t*t<=n*n){G.playerHP=Math.max(0,G.playerHP-a.dmgPlayer),J.shake=Math.min(1.4,J.shake+.5);let n=Math.sin(J.yaw),r=Math.cos(J.yaw),i=-e,o=-t,s=i*-n+o*-r,c=i*r+o*-n;J.damageDir=Math.atan2(c,s),J.damageT=.8}}else m&&(G.bunkerHP=Math.max(0,G.bunkerHP-a.dmgBunker))}a.attackT>=h&&(a.state=`walk`,a.attackT=0,a.atkCd=a.atkInterval)}else m&&a.atkCd<=0&&(a.state=`attack`,a.attackT=0,a.struck=!1,e3(a.pos.x,a.pos.z));if(a.moving=!1,a.state!==`attack`&&d){let t=l-a.pos.x,n=u-a.pos.z,r=Math.hypot(t,n);if(r>1e-4){let i=a.staggerT>0?.45:1,o=Math.min(r,a.speed*i*e),s=a.pos.z;a.pos.x+=t/r*o,a.pos.z+=n/r*o,l3(a.pos,s,a.radius),a.moving=!0,f=t,p=n}}a.pos.y=C4(a.pos.x,a.pos.z),(f!==0||p!==0)&&(a.yaw+=p0(a.yaw,Math.atan2(f,p))*t),a.root.position.copy(a.pos),a.root.rotation.y=a.yaw,p3(a,e)}{let e=E2.length;if(!(e<2)){_3.fill(-1);for(let t=0;t<e;t++){let e=E2[t];if(e.dying)continue;let n=x3(e.pos.x),r=x3(e.pos.z);y3[t]=n,b3[t]=r;let i=n*g3+r;v3[t]=_3[i],_3[i]=t}for(let t=0;t<e;t++){let e=E2[t];if(e.dying)continue;let n=y3[t],r=b3[t];for(let i=-1;i<=1;i++){let a=n+i;if(!(a<0||a>=g3))for(let n=-1;n<=1;n++){let i=r+n;if(i<0||i>=g3)continue;let o=_3[a*g3+i];for(;o!==-1;){if(o>t){let t=E2[o];if(!t.dying){let n=t.pos.x-e.pos.x,r=t.pos.z-e.pos.z,i=(e.radius+t.radius)*hy.separation,a=n*n+r*r;if(a<i*i&&a>1e-4){let o=Math.sqrt(a),s=(i-o)*.5,c=n/o*s,l=r/o*s;e.pos.x-=c,e.pos.z-=l,t.pos.x+=c,t.pos.z+=l,e.root.position.x=e.pos.x,e.root.position.z=e.pos.z,t.root.position.x=t.pos.x,t.root.position.z=t.pos.z}}}o=v3[o]}}}}}}}(e)},onGameStart(){S3.reset(),o3(1)},onPause(){}})}var w3={};function T3(e){let t=Math.max(0,Math.floor(e||0)),n=Math.floor(t/60),r=t%60;return n+`:`+(r<10?`0`+r:String(r))}var E3=0;function e6(){E3&&typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(E3),E3=0}function t6(){e6(),w3.start&&w3.start.classList.add(`hidden`),w3.pause&&w3.pause.classList.add(`hidden`),w3.over&&w3.over.classList.add(`hidden`)}var n6=[`pistol`,`mg`,`shotgun`],r6={swapLower:.16,swapRaise:.18,emptyCooldown:.25,pitchLimit:1.45,pelletMax:16,adsSens:.55,adsSpeed:.55,adsSpread:.35,adsTime:.16,recoilRecover:.7,recoilRecoverTime:.25,fovPunchTime:.12,slowMoScale:.85,slowMoTime:.12,slowMoCooldown:1},i6={pistol:{id:`pistol`,name:`PISTOL`,shortName:`PISTOL`,unlocked:!0,mode:`semi`,magSize:12,damage:26,pellets:1,headMult:2,fireInterval:.22,reloadTime:1.1,range:120,spread:.004,moveSpreadPenalty:0,sprintSpreadPenalty:.01,recoilPitch:.012,recoilYaw:.004,sound:`pistol`,vmKickBack:.055,vmKickUp:.012,vmKickPitch:.16,vmKickRoll:.05,vmRecover:16,muzzle:[0,.046,-.215],adsPos:[0,-.089,-.36],adsFov:62,fovPunch:0,eject:[.034,.062,-.01]},mg:{id:`mg`,name:`MACHINE GUN`,shortName:`MG`,unlocked:!1,mode:`auto`,magSize:30,damage:15,pellets:1,headMult:2,fireInterval:.085,reloadTime:1.9,range:120,spread:.014,moveSpreadPenalty:.012,sprintSpreadPenalty:.02,recoilPitch:.005,recoilYaw:.004,sound:`mg`,vmKickBack:.035,vmKickUp:.008,vmKickPitch:.08,vmKickRoll:.03,vmRecover:14,muzzle:[0,.034,-.55],adsPos:[0,-.093,-.33],adsFov:58,fovPunch:0,eject:[.036,.052,-.06]},shotgun:{id:`shotgun`,name:`SHOTGUN`,shortName:`SHOTGUN`,unlocked:!1,mode:`semi`,magSize:6,damage:9,pellets:8,headMult:1.5,fireInterval:.85,reloadTime:2,range:40,spread:.07,moveSpreadPenalty:0,sprintSpreadPenalty:.03,recoilPitch:.038,recoilYaw:.008,sound:`shotgun`,vmKickBack:.085,vmKickUp:.02,vmKickPitch:.26,vmKickRoll:.09,vmRecover:9,muzzle:[0,.046,-.61],adsPos:[0,-.068,-.33],adsFov:58,fovPunch:4,eject:[.032,.042,.01]}},a6=Object.create(null),o6={dx:0,dy:0,down:!1,right:!1},s6=null,c6=!0,l6=W.mouseClampPx;function u6(){return!!s6&&document.pointerLockElement===s6}function d6(){if(s6&&typeof s6.requestPointerLock==`function`)try{let e=s6.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}function f6(){G.mode!==`playing`&&(py.init(),G.mode=`playing`,t6(),d6(),mv(`onGameStart`))}function p6(){G.mode===`paused`&&(G.mode=`playing`,t6(),d6())}function m6({renderer:e}){s6=e.domElement,document.addEventListener(`pointerlockchange`,()=>{u6()?(c6=!0,G.mode===`paused`&&(G.mode=`playing`,t6())):(G.mode===`playing`&&!G.shopOpen&&function(){if(!(G.mode!==`playing`||G.shopOpen)){G.mode=`paused`,o6.down=!1,o6.right=!1,J.jumpBufT=0;for(let e in a6)a6[e]=!1;(function(){if(!w3.pauseStats)return;let e=(G.wave>=1?`الموجة `+G.wave+` · `+xy(G.wave).name:`—`)+` · القتلى: `+G.kills+` · الوقت: `+T3(G.time)+` · المال: $`+Math.floor(G.money).toLocaleString(`en-US`);w3.pauseStats._v!==e&&(w3.pauseStats._v=e,w3.pauseStats.textContent=e)})(),w3.pause&&w3.pause.classList.remove(`hidden`),mv(`onPause`)}}(),c6=!0)}),document.addEventListener(`pointerlockerror`,()=>{}),s6.addEventListener(`click`,()=>{G.mode===`playing`&&!G.shopOpen&&!u6()&&d6()}),window.addEventListener(`keydown`,e=>{e.code===`Tab`&&e.preventDefault(),(G.mode===`playing`||G.mode===`paused`)&&e.code===`KeyB`?(e.preventDefault(),mv(`onShopToggle`)):(a6[e.code]=!0,e.code===`Space`&&G.mode===`playing`&&!G.shopOpen&&!e.repeat&&(J.jumpBufT=W.jumpBuffer),[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyC`,`ControlLeft`,`ControlRight`,`Space`,`ShiftLeft`,`ShiftRight`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault())}),window.addEventListener(`keyup`,e=>{a6[e.code]=!1}),window.addEventListener(`blur`,()=>{for(let e in a6)a6[e]=!1;o6.down=!1,o6.right=!1,J.jumpBufT=0}),document.addEventListener(`mousemove`,e=>{if(!u6()||G.mode!==`playing`||G.shopOpen)return;if(c6){c6=!1,o6.dx=0,o6.dy=0;return}let t=u0(e.movementX||0,-l6,l6),n=u0(e.movementY||0,-l6,l6);o6.dx=t,o6.dy=n;let r=1-(1-r6.adsSens)*u0(J.adsK,0,1),i=W.mouseSens*r;J.yaw-=t*i,J.pitch-=n*i,J.pitch=u0(J.pitch,-r6.pitchLimit,r6.pitchLimit)}),document.addEventListener(`mousedown`,e=>{G.mode===`playing`&&u6()&&(e.button===0?(o6.down=!0,mv(`onFire`)):e.button===2&&(o6.right=!0))}),document.addEventListener(`mouseup`,e=>{e.button===0?o6.down=!1:e.button===2&&(o6.right=!1)}),document.addEventListener(`contextmenu`,e=>e.preventDefault())}var h6=new hl(1,1,1),g6=new vl(.5,.5,1,10),_6=Math.PI/2;function v6(e,t,n,r=0,i=0){let a=e.map.clone();a.repeat.set(t,n),a.offset.set(r,i),a.needsUpdate=!0;let o=e.bumpMap.clone();o.repeat.set(t,n),o.offset.set(r,i),o.needsUpdate=!0;let s=null;return e.roughnessMap&&((s=e.roughnessMap.clone()).repeat.set(t,n),s.offset.set(r,i),s.needsUpdate=!0),{map:a,bumpMap:o,roughnessMap:s}}var y6=E0(),b6=rv(),x6=tv(),S6=nv(),C6=v6(y6,.4,.4,.08,.1),w6=v6(y6,.55,.55,.3,.22),T6=v6(y6,.7,.7,.15,.4),E6=v6(b6,.6,.6,.1,.06),eb=v6(x6,2.5,2.5),tb=v6(S6,1.6,1.6),nb=function(){let e=y0(64,64,(e,t,n)=>{e.fillStyle=`#6f6152`,e.fillRect(0,0,t,n),e.lineWidth=2;for(let r=-n;r<t+n;r+=8)e.strokeStyle=`rgba(22,16,12,0.9)`,e.beginPath(),e.moveTo(r,0),e.lineTo(r+n,n),e.stroke(),e.beginPath(),e.moveTo(r+n,0),e.lineTo(r,n),e.stroke();e.lineWidth=1;for(let r=-n;r<t+n;r+=8)e.strokeStyle=`rgba(196,176,146,0.35)`,e.beginPath(),e.moveTo(r+3,0),e.lineTo(r+3,n),e.stroke(),e.beginPath(),e.moveTo(r+3+n,0),e.lineTo(r+3,n),e.stroke();e.fillStyle=`rgba(20,14,10,0.28)`,e.fillRect(0,0,t,4),e.fillRect(0,n-4,t,4)});return e.wrapS=or,e.wrapT=or,e.needsUpdate=!0,e}(),rb=function(){let e=y0(64,64,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#3a3e46`),r.addColorStop(.5,`#565b66`),r.addColorStop(1,`#2c2f36`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let t=0;t<2;t++)for(let n=0;n<4;n++){let r=8+n*16+t%2*8,i=20+t*24;e.fillStyle=`rgba(8,8,10,0.95)`,e.beginPath(),e.arc(r,i,4.2,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(170,178,190,0.5)`,e.lineWidth=1.2,e.beginPath(),e.arc(r,i,4.6,0,Math.PI*2),e.stroke()}});return e.wrapS=or,e.wrapT=or,e.needsUpdate=!0,e}();rb.repeat.set(2,1),rb.needsUpdate=!0;var Z={steel:new H({map:C6.map,bumpMap:C6.bumpMap,roughnessMap:C6.roughnessMap,bumpScale:.006,color:0x9aa6bb,metalness:.85,roughness:.62}),trim:new H({map:w6.map,bumpMap:w6.bumpMap,roughnessMap:w6.roughnessMap,bumpScale:.006,color:0xc4beb0,metalness:.8,roughness:.5}),dark:new H({map:T6.map,bumpMap:T6.bumpMap,roughnessMap:T6.roughnessMap,bumpScale:.005,color:6053734,metalness:.45,roughness:.66}),wood:new H({map:E6.map,bumpMap:E6.bumpMap,roughnessMap:E6.roughnessMap,bumpScale:.008,color:0xd2a878,metalness:.02,roughness:.85}),grip:new H({map:nb,bumpMap:nb,bumpScale:.006,color:0xa2907a,metalness:.05,roughness:.86}),shield:new H({map:rb,bumpMap:rb,bumpScale:.005,color:0xb0b8c4,metalness:.8,roughness:.55}),skin:new H({map:tb.map,bumpMap:tb.bumpMap,bumpScale:.004,color:0xb5947c,metalness:0,roughness:.65}),nails:new H({color:0xdcc8b4,metalness:0,roughness:.45}),sleeve:new H({map:eb.map,bumpMap:eb.bumpMap,bumpScale:.007,color:0xcbb994,metalness:0,roughness:.95}),cuff:new H({map:eb.map,bumpMap:eb.bumpMap,bumpScale:.006,color:0x9c8968,metalness:0,roughness:.95}),brass:new H({color:0xc09a4a,metalness:.8,roughness:.35}),shell:new H({color:0xa82a1e,metalness:.1,roughness:.55}),dot:new Ss({color:0xff6a3a,toneMapped:!1})};Z.steel.userData.envIntensity=.8,Z.trim.userData.envIntensity=.8,Z.shield.userData.envIntensity=.8,Z.brass.userData.envIntensity=.8,Z.dark.userData.envIntensity=.45;var ib={x:.27,y:-.25,z:-.5,rx:.02,ry:.06,rz:0};function Q(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=h6){let f=new V(d,t);return f.position.set(n,r,i),f.scale.set(a,o,s),f.rotation.set(c,l,u),f.castShadow=!1,f.receiveShadow=!1,f.frustumCulled=!1,e.add(f),f}function ab(e,t=0,n=0,r=0,i=0,a=0,o=0){let s=new ui;return s.position.set(t,n,r),s.rotation.set(i,a,o),e.add(s),s}function ob(e){let t=new sr,n=new dn,r=new _r,i=new z,a=new z(1,1,1),o=[],s=0;for(let c of e){let e=new hl(c.w,c.h,c.d);r.set(c.rx||0,c.ry||0,c.rz||0),n.setFromEuler(r),i.set(c.x||0,c.y||0,c.z||0),t.compose(i,n,a),e.applyMatrix4(t);let l=e.toNonIndexed();e.dispose(),o.push(l),s+=l.attributes.position.count}let c=new Float32Array(s*3),l=new Float32Array(s*3),u=0;for(let e of o)c.set(e.attributes.position.array,u*3),l.set(e.attributes.normal.array,u*3),u+=e.attributes.position.count,e.dispose();let d=new _o;return d.setAttribute(`position`,new Ea(c,3)),d.setAttribute(`normal`,new Ea(l,3)),d}function sb(e){return ob([{w:.021,h:.021,d:.056,x:0,y:0,z:-.028},{w:.05,h:.021,d:.021,x:-e*.024,y:0,z:-.066}])}function cb(e){return ob([{w:.023,h:.026,d:.05,x:0,y:0,z:.025},{w:.052,h:.026,d:.023,x:-e*.024,y:0,z:.056}])}var lb=sb(1),ub=sb(-1),db=cb(1),fb=cb(-1);function pb(e,t){let n=t.side,r=t.w,i=t.d,a=t.fscale||1,o=ab(e,t.pos[0],t.pos[1],t.pos[2],t.rot?t.rot[0]:0,t.rot?t.rot[1]:0,t.rot?t.rot[2]:0),s=[.036,.012,-.012,-.036].map(e=>e*(t.spread||1)*a),c=n*(r/2+.016),l=n*(r/2+.006),u=Math.min(i/2-.004,-i/2+.068*a+.008),d=new V(ob([{w:.034,h:.1,d:.082,x:c,y:0,z:.008},{w:.03,h:.06,d:.03,x:n*(r/2+.022),y:.044,z:.032,rx:.25},...s.map(e=>({w:.02,h:.02,d:.022,x:n*(r/2+.03),y:e,z:-.026}))]),Z.skin);o.add(d);let f=n>0?lb:ub;for(let e=0;e<4;e++){let t=new V(f,Z.skin);t.position.set(l,s[e],u),t.scale.setScalar(a),o.add(t)}let p=new V(n>0?db:fb,Z.skin);p.position.set(n*(r/2+.004),s[0]+.05*a,-i/2+.006),p.scale.setScalar(a),o.add(p);let m=s.map(e=>({w:.014,h:.013,d:.006,x:l-n*.046*a,y:e,z:u-.066*a-.0125*a}));m.push({w:.014,h:.014,d:.006,x:n*(r/2+.004)-n*.046*a,y:s[0]+.05*a+.006,z:-i/2+.006+.056*a+.0125*a,rx:_6});let h=new V(ob(m),Z.nails);o.add(h);let g=t.sleeve;return Q(o,Z.sleeve,g.pos[0],g.pos[1],g.pos[2],.1,.1,g.len,g.rot[0],g.rot[1],g.rot[2]),Q(o,Z.cuff,g.pos[0]*.46,g.pos[1]*.52,g.pos[2]*.46,.106,.106,.075,g.rot[0],g.rot[1],g.rot[2]),o}var mb={rec:0,slideT:0,boltT:0,pumpT:0,rlP:0,swayX:0,swayY:0,lastYaw:0,lastPitch:0,time:0},hb=new z,gb=new z,_b=new z,vb=new z,yb=new z,bb=new z(0,1,0);function xb(e){let t=e.spread;return Math.hypot(J.vel.x,J.vel.z)>.6&&(t+=e.moveSpreadPenalty||0),J.sprinting&&(t+=e.sprintSpreadPenalty||0),t*=1-(1-W.crouchSpreadMul)*u0(J.crouchK||0,0,1)}function Sb(e,t,n){vb.crossVectors(e,bb),vb.lengthSq()<1e-6&&vb.set(1,0,0),vb.normalize(),yb.crossVectors(vb,e).normalize();let r=t*Math.sqrt(Math.random()),i=Math.random()*l0,a=Math.tan(r),o=Math.cos(i)*a,s=Math.sin(i)*a;return n.set(e.x+vb.x*o+yb.x*s,e.y+vb.y*o+yb.y*s,e.z+vb.z*o+yb.z*s),n.normalize()}var Cb=null,wb=null,Tb=[],Eb=0,e8=0,t8=null,n8=0,r8=[],i8=0,a8=[],o8=0,s8=null,c8=null,l8=[],u8=0,d8=[],f8=0,p8=[],m8=0,h8=null,g8=0,_8=!1,v8=0,y8=-1e9,b8=new z,x8={x:0,y:0,z:0};function S8(){if(typeof performance>`u`)return;let e=performance.now();e-y8<r6.slowMoCooldown*1e3||(y8=e,v8=e+r6.slowMoTime*1e3)}function C8({scene:e,camera:t}){Cb=e,wb=t;let n=y0(64,64,(e,t,n)=>{let r=t/2,i=n/2,a=e.createRadialGradient(r,i,0,r,i,30);a.addColorStop(0,`rgba(255,252,226,1)`),a.addColorStop(.22,`rgba(255,206,98,0.92)`),a.addColorStop(.55,`rgba(255,124,34,0.38)`),a.addColorStop(1,`rgba(255,80,0,0)`),e.fillStyle=a,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(255,226,150,0.85)`,e.lineWidth=3,e.lineCap=`round`;for(let t=0;t<6;t++){let n=t/6*l0+.3,a=t%2?24:30;e.beginPath(),e.moveTo(r+Math.cos(n)*6,i+Math.sin(n)*6),e.lineTo(r+Math.cos(n)*a,i+Math.sin(n)*a),e.stroke()}}),r=new hu(1,1);Tb=[];for(let e=0;e<3;e++){let e=new ui;for(let t=0;t<2;t++){let i=new V(r,new Ss({map:n,color:0xffd28a,transparent:!0,blending:2,depthTest:!1,depthWrite:!1,side:2,toneMapped:!1}));i.rotation.y=t===0?0:Math.PI/2,i.renderOrder=20,i.frustumCulled=!1,e.add(i)}e.visible=!1,e.renderOrder=20,Cb.add(e),Tb.push(e)}e8=Eb=0,t8=new mf(0xffb060,0,9,2),Cb.add(t8),n8=0;let i=new hl(1,1,1);r8=[];for(let e=0;e<24;e++){let e=new V(i,new Ss({color:0xfff2c4,transparent:!0,opacity:.95,blending:2,depthWrite:!1}));e.visible=!1,e.frustumCulled=!1,Cb.add(e),r8.push({mesh:e,t:0})}i8=0;let a=new vu(.04);s8=new Ss({color:8002834}),c8=new Ss({color:3107621}),a8=[];for(let e=0;e<64;e++){let e=new V(a,s8);e.visible=!1,e.frustumCulled=!1,Cb.add(e),a8.push({mesh:e,vx:0,vy:0,vz:0,t:0,max:1,size:1})}o8=0;let o=y0(64,64,(e,t,n)=>{let r=t/2,i=n/2,a=e.createRadialGradient(r,i,0,r,i,31);a.addColorStop(0,`rgba(255,255,255,0.9)`),a.addColorStop(.4,`rgba(255,255,255,0.55)`),a.addColorStop(.75,`rgba(255,255,255,0.2)`),a.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=a,e.fillRect(0,0,t,n),e.globalCompositeOperation=`destination-out`;let o=[[20,24,9],[44,22,8],[34,44,10],[16,44,7],[48,42,9]];for(let t=0;t<o.length;t++){let n=o[t][0],r=o[t][1],i=o[t][2],a=e.createRadialGradient(n,r,0,n,r,i);a.addColorStop(0,`rgba(0,0,0,0.55)`),a.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=a,e.beginPath(),e.arc(n,r,i,0,l0),e.fill()}e.globalCompositeOperation=`source-over`});l8=[];for(let e=0;e<24;e++){let e=new hs(new ts({map:o,transparent:!0,opacity:0,depthWrite:!1,color:0xffffff,blending:1}));e.visible=!1,Cb.add(e),l8.push({sp:e,t:0,max:1,vx:0,vy:0,vz:0,s0:0,s1:0,op:0,drag:1.5})}u8=0;let s=new vl(.0065,.0065,.024,6);d8=[];for(let e=0;e<32;e++){let e=new H({color:0xc09a4a,metalness:.8,roughness:.35,transparent:!0,opacity:1});e.userData.envIntensity=.8;let t=new V(s,e);t.visible=!1,t.frustumCulled=!1,Cb.add(t),d8.push({mesh:t,t:0,max:1.4,vx:0,vy:0,vz:0,sx:0,sy:0,sz:0,bounced:!1,groundY:0,baseScale:1})}f8=0,p8=[],m8=0;let c=document.getElementById(`dmgLayer`);if(c)for(let e=0;e<32;e++){let e=document.createElement(`div`);e.style.cssText=`position:absolute;left:0;top:0;transform:translate(-50%,-50%);font-weight:bold;font-size:18px;color:#ffe14d;text-shadow:0 1px 3px #000,0 0 6px rgba(0,0,0,0.65);pointer-events:none;opacity:0;white-space:nowrap;will-change:transform,opacity;direction:ltr;`,c.appendChild(e),p8.push({el:e,t:0,max:.7,x:0,y:0,rise:40,head:!1,active:!1})}h8=document.getElementById(`hitmarker`),g8=0,_8=!1,v8=0,y8=-1e9}function w8(e,t){let n=t.x-e.x,r=t.y-e.y,i=t.z-e.z,a=Math.sqrt(n*n+r*r+i*i);if(a<.05)return;let o=r8[i8++%24];o.t=.055,o.mesh.visible=!0,o.mesh.position.set(e.x+n*.5,e.y+r*.5,e.z+i*.5),o.mesh.lookAt(t.x,t.y,t.z),o.mesh.scale.set(.008,.008,a),o.mesh.material.opacity=.95}function T8(e,t){for(let n=0;n<t;n++){let t=a8[o8++%64];t.mesh.position.set(e.x+q(-.06,.06),e.y+q(-.06,.06),e.z+q(-.06,.06));let n=Math.random()*l0,r=q(.6,2.4);t.vx=Math.cos(n)*r,t.vz=Math.sin(n)*r,t.vy=q(1,3),t.t=.35,t.max=.35,t.size=q(.7,1.3),t.mesh.material=Math.random()<.35?c8:s8,t.mesh.rotation.set(q(0,l0),q(0,l0),0),t.mesh.scale.setScalar(t.size),t.mesh.visible=!0}}function E8(e,t,n){if(!l8.length)return;let r=l8[u8++%24];r.t=r.max=t===0?.55:t===1?.6:.32,r.vx=q(-.25,.25),r.vy=t===0?q(.45,.8):t===1?q(.3,.6):q(.1,.3),r.vz=q(-.25,.25),r.s0=(t===0?.05:t===1?.08:.1)*n,r.s1=(t===0?.4:t===1?.55:.5)*n,r.op=t===0?.42:t===1?.55:.62,r.drag=t===2?2.2:1.6,r.sp.position.set(e.x,e.y,e.z),r.sp.material.color.setHex(t===0?9076594:t===1?0xc29a6a:4854800),r.sp.material.opacity=r.op,r.sp.scale.set(r.s0,r.s0,1),r.sp.visible=!0}function ex(e,t,n){if(!wb||!p8.length||(b8.copy(e).project(wb),b8.z>1)||b8.x<-1.05||b8.x>1.05||b8.y<-1.05||b8.y>1.05)return;let r=(b8.x*.5+.5)*window.innerWidth,i=(-b8.y*.5+.5)*window.innerHeight,a=p8[m8++%32];a.t=.7,a.max=.7,a.x=r,a.y=i,a.rise=n?50:40,a.active=!0,a.el.textContent=String(Math.round(t)),a.head!==n&&(a.head=n,a.el.style.fontSize=n?`23px`:`18px`,a.el.style.color=n?`#ff8a3c`:`#ffe14d`),a.el.style.opacity=`1`,a.el.style.transform=`translate(-50%,-50%) translate(${r.toFixed(1)}px,${i.toFixed(1)}px)`}function tx(e,t,n,r,i,a){let o=r-e,s=i-t,c=a-n,l=Math.sqrt(o*o+s*s+c*c);if(l<.5)return null;let u=W.bunker,d=u.halfLen+u.radius,f=u.radius+.5,p=vv(e,n),m=Math.abs(e)<d&&Math.abs(n)<f&&t<4.6&&t>p,h=Math.min(48,Math.ceil(l/3));for(let r=1;r<=h;r++){let i=r/h,a=e+o*i,l=t+s*i,u=n+c*i,p=vv(a,u);if(l<=p+.03)return x8.x=a,x8.y=p+.02,x8.z=u,x8;if(!m&&Math.abs(a)<d&&Math.abs(u)<f&&l>p&&l<4.6)return x8.x=a,x8.y=l,x8.z=u,x8}return null}function nx({muzzle:e,results:t,anyHit:n,anyKill:r,weaponId:i,eject:a}){for(let e=0;e<Tb.length;e++)Tb[e].visible=!1;let o=Tb[e8++%3];o.position.copy(e),wb&&o.quaternion.copy(wb.quaternion),o.rotateZ(q(0,l0));let s=q(.28,.44);o.scale.set(s,s,s);for(let e=0;e<o.children.length;e++)o.children[e].material.opacity=1;o.visible=!0,Eb=.05,t8.position.copy(e),t8.intensity=9,n8=.06,E8(e,0,q(.85,1.15)),a&&function(e,t){if(!d8.length)return;let n=d8[f8++%32];n.t=n.max=1.4,n.bounced=!1,n.groundY=J.pos.y+.012,n.baseScale=t?1.3:1,n.mesh.position.set(e.x,e.y,e.z);let r=Math.cos(J.yaw),i=Math.sin(J.yaw),a=q(1.6,2.3),o=q(1.1,1.7),s=q(.2,.7);n.vx=r*a+-i*s+J.vel.x,n.vz=-i*a+-r*s+J.vel.z,n.vy=o,n.sx=q(-10,10),n.sy=q(-7,7),n.sz=q(-10,10),n.mesh.rotation.set(q(0,l0),q(0,l0),q(0,l0));let c=n.mesh.material;t?(c.color.setHex(0xa82a1e),c.metalness=.1,c.roughness=.55):(c.color.setHex(0xc09a4a),c.metalness=.8,c.roughness=.35),c.opacity=1,n.mesh.scale.setScalar(n.baseScale),n.mesh.visible=!0}(a,i===`shotgun`);for(let n=0;n<t.length;n++){let r=t[n];if(w8(e,r.end),r.hit)T8(r.point,r.headshot?14:5),E8(r.point,2,r.headshot?1.6:1),ex(r.point,r.dmg,r.headshot);else{let t=tx(e.x,e.y,e.z,r.end.x,r.end.y,r.end.z);t&&E8(t,1,q(.8,1.15))}}if(n&&function(e){h8&&(g8=Math.max(g8,e?.14:.07),h8._kill!==!!e&&(h8._kill=!!e,h8.classList.toggle(`kill`,!!e)),_8||(_8=!0,h8.style.opacity=`1`))}(r),r){for(let e=0;e<t.length;e++)if(t[e].hit&&t[e].killed&&t[e].headshot){S8();break}}}var rx=null,ix=null,ax=null;function ox(e){let t=n6,n=i6[e.currentId];if(rx){let t=e.reloading?`تلقيم…`:n?e.mags[e.currentId]+` / ∞`:`—`;rx._v!==t&&(rx._v=t,rx.textContent=t);let r=!!n&&!e.reloading&&e.mags[e.currentId]<=Math.max(1,Math.ceil((n.magSize||0)*.25));rx._low!==r&&(rx._low=r,rx.classList.toggle(`low`,r))}if(ix&&n){let t=u0(J.adsK||0,0,1),r=3+xb(n)*(1-(1-r6.adsSpread)*t)*520,i=Math.hypot(J.vel.x,J.vel.z);i>.6&&(r+=Math.min(6,i*.4)*(1-t*.6)),e.reloading&&(r+=5),r=Math.round(u0(r,3,36)*10)/10,ix._gap!==r&&(ix._gap=r,ix.style.setProperty(`--gap`,r+`px`))}if(ax)for(let n=0;n<ax.length;n++){let r=t[n],i=i6[r],a=ax[n],o=r===e.currentId;a.act!==o&&(a.act=o,a.el.classList.toggle(`active`,o));let s=i.unlocked?e.mags[r]+` / ∞`:`LOCKED`;a.small&&a.small._v!==s&&(a.small._v=s,a.small.textContent=s)}}var sx=r6.swapLower,cx=r6.swapRaise,lx=sx+cx,ux=[`Digit1`,`Digit2`,`Digit3`],dx=[`Numpad1`,`Numpad2`,`Numpad3`],fx=null,px=null,mx=new z,hx=new z,gx=[!1,!1,!1],_x=!1,vx=null,$={currentId:`pistol`,mags:{pistol:12,mg:30,shotgun:6},cooldown:0,emptyCd:0,reloading:!1,reloadT:0,reloadDur:0,reloadSnd:!1,swapping:!1,swapT:0,swapTo:``,swapLower:0,semiQueued:!1,ads:!1,adsK:0,adsV:0,rcPitch:0,rcYaw:0,spray:0,sprayT:0,punchT:0};function yx(e){if(px)for(let t in px)px[t].rig.visible=t===e}function bx(e){return Math.max(0,Math.floor(e.magSize))}function xx(){(function(){for(let e=0;e<n6.length;e++){let t=n6[e];$.mags[t]=bx(i6[t])}})(),$.currentId=`pistol`,$.cooldown=0,$.emptyCd=0,$.reloading=!1,$.reloadT=0,$.reloadDur=0,$.reloadSnd=!1,$.swapping=!1,$.swapT=0,$.swapTo=``,$.swapLower=0,$.semiQueued=!1,$.ads=!1,$.adsK=0,$.adsV=0,$.rcPitch=0,$.rcYaw=0,$.spray=0,$.sprayT=0,$.punchT=0,J.adsK=0,vx&&(vx._op=.9,vx.style.opacity=`0.9`);for(let e=0;e<3;e++)gx[e]=!1;_x=!1,yx(`pistol`),mb.rec=0,mb.slideT=0,mb.boltT=0,mb.pumpT=0,mb.rlP=0,mb.swayX=0,mb.swayY=0,mb.time=0,mb.lastYaw=J.yaw,mb.lastPitch=J.pitch,function(){for(let e=0;e<Tb.length;e++)Tb[e].visible=!1;Eb=0,t8&&(t8.intensity=0),n8=0;for(let e=0;e<r8.length;e++)r8[e].t=0,r8[e].mesh.visible=!1;for(let e=0;e<a8.length;e++)a8[e].t=0,a8[e].mesh.visible=!1;for(let e=0;e<l8.length;e++)l8[e].t=0,l8[e].sp.visible=!1;for(let e=0;e<d8.length;e++)d8[e].t=0,d8[e].mesh.visible=!1;for(let e=0;e<p8.length;e++)p8[e].active=!1,p8[e].t=0,p8[e].el.style.opacity=`0`;g8=0,_8=!1,h8&&(h8.style.opacity=`0`,h8.classList.remove(`kill`),h8._kill=!1),v8=0,y8=-1e9}(),ox($)}function Sx(e){if($.swapping||e===$.currentId)return!1;let t=i6[e];return t?t.unlocked?($.reloading=!1,$.reloadT=0,$.ads=!1,$.swapping=!0,$.swapT=0,$.swapTo=e,$.swapLower=0,$.semiQueued=!1,py.play(`swap`),!0):($.emptyCd<=0&&(py.play(`empty`),$.emptyCd=r6.emptyCooldown),!1):!1}function Cx(){if(!fx||$.swapping||$.reloading||$.cooldown>0)return!1;let e=$.currentId,t=i6[e];if(!t||!t.unlocked)return!1;if($.mags[e]<=0)return $.emptyCd<=0&&(py.play(`empty`),$.emptyCd=r6.emptyCooldown),!1;$.mags[e]--,$.cooldown=Math.max(.01,t.fireInterval);let n=function(e,t){(function(e){let t=J.eyeHeight||W.eyeHeight;return e.set(J.pos.x,J.pos.y+t,J.pos.z)})(hb),function(e){let t=Math.cos(J.pitch);return e.set(-Math.sin(J.yaw)*t,Math.sin(J.pitch),-Math.cos(J.yaw)*t)}(gb);let n=hb.clone(),r=[],i=!1,a=!1,o=!1,s=u0(Math.round(e.pellets)||1,1,r6.pelletMax);for(let n=0;n<s;n++){Sb(gb,t,_b);let n=S3.raycast(hb,_b,e.range);if(n){let t=Math.max(1,Math.round(e.damage*(n.headshot?e.headMult:1))),s=S3.damage(n.zombie,t,n.point);r.push({hit:!0,end:n.point,point:n.point,dmg:t,killed:s,headshot:n.headshot}),i=!0,n.headshot&&(a=!0),s&&(o=!0)}else{let t=new z(hb.x+_b.x*e.range,hb.y+_b.y*e.range,hb.z+_b.z*e.range);r.push({hit:!1,end:t})}}return{origin:n,results:r,anyHit:i,anyHead:a,anyKill:o}}(t,xb(t)*(1-(1-r6.adsSpread)*u0(J.adsK,0,1)));J.sprinting&&(J.sprintBreakT=W.sprintBreakTime);let r=J.pitch,i=J.yaw;return function(e){J.pitch=u0(J.pitch+e.recoilPitch,-r6.pitchLimit,r6.pitchLimit),J.yaw+=(Math.random()-.5)*2*e.recoilYaw}(t),$.rcPitch+=J.pitch-r,$.rcYaw+=J.yaw-i,t.mode===`auto`&&($.spray=Math.min(14,$.spray+1),$.sprayT=.16,J.yaw+=(Math.random()-.5)*2*t.recoilYaw*(.35+$.spray*.14)),t.fovPunch>0&&($.punchT=r6.fovPunchTime),function(e){mb.rec=Math.min(1.6,mb.rec+1),e.id===`pistol`?mb.slideT=1:e.id===`mg`?mb.boltT=1:e.id===`shotgun`&&(mb.pumpT=1)}(t),py.play(t.sound),fx.updateMatrixWorld(!0),px[e].muzzle.getWorldPosition(mx),px[e].eject&&px[e].eject.getWorldPosition(hx),nx({muzzle:mx,results:n.results,anyHit:n.anyHit,anyKill:n.anyKill,weaponId:e,eject:px[e].eject?hx:null}),n.anyHit&&py.play(n.anyHead?`headshot`:`hit`),!0}var wx={getDef:function(e){return i6[e]||null},isUnlocked:function(e){let t=i6[e];return!!(t&&t.unlocked)},unlock:function(e){let t=i6[e];return t?(t.unlocked=!0,ox($),!0):!1},getCurrent:function(){return $.currentId},refresh:function(){for(let e=0;e<n6.length;e++){let t=n6[e],n=bx(i6[t]);$.mags[t]>n&&($.mags[t]=n),$.mags[t]<0&&($.mags[t]=0)}let e=i6[$.currentId];e&&e.unlocked||($.currentId=`pistol`,$.reloading=!1,$.reloadT=0,yx($.currentId)),$.reloading&&$.mags[$.currentId]>=bx(i6[$.currentId])&&($.reloading=!1,$.reloadT=0),ox($)},reset:function(){fx&&(xx(),fx.visible=!0)}};function Tx(e){if(!fx)return;if(fx.visible=!0,$.cooldown>0&&($.cooldown=Math.max(0,$.cooldown-e)),$.emptyCd>0&&($.emptyCd=Math.max(0,$.emptyCd-e)),$.swapping?($.swapT+=e,$.swapT>=sx&&$.currentId!==$.swapTo&&($.currentId=$.swapTo,yx($.currentId)),$.swapT>=lx?($.swapping=!1,$.swapT=0,$.swapLower=0):$.swapLower=$.swapT<sx?$.swapT/sx:1-($.swapT-sx)/cx):$.swapLower=0,$.rcPitch!==0||$.rcYaw!==0){let t=-Math.log(1-r6.recoilRecover)/r6.recoilRecoverTime,n=Math.exp(-t*e),r=$.rcPitch*n,i=$.rcYaw*n,a=$.rcPitch-r,o=$.rcYaw-i;$.rcPitch=Math.abs(r)<1e-5?0:r,$.rcYaw=Math.abs(i)<1e-5?0:i,J.pitch=u0(J.pitch-a,-r6.pitchLimit,r6.pitchLimit),J.yaw-=o}$.sprayT>0&&($.sprayT-=e,$.sprayT<=0&&($.spray=0));let t=i6[$.currentId],n=o6.right&&!$.swapping&&!$.reloading&&!J.sprinting&&t&&t.unlocked?1:0,r=e>.02?Math.ceil(e/.02):1,i=e/r;for(let e=0;e<r;e++){let e=484*(n-$.adsK)-31.68*$.adsV;$.adsV+=e*i,$.adsK+=$.adsV*i}Math.abs($.adsK-n)<.0015&&Math.abs($.adsV)<.02&&($.adsK=n,$.adsV=0);let a=u0($.adsK,0,1);$.ads=n===1,J.adsK=a;for(let e=0;e<n6.length;e++){let t=!!(a6[ux[e]]||a6[dx[e]]),n=t&&!gx[e];gx[e]=t,n&&!$.swapping&&Sx(n6[e])}let o=!!a6.KeyR,s=o&&!_x;if(_x=o,$.swapping)$.semiQueued=!1;else{let e=i6[$.currentId];$.semiQueued&&($.semiQueued=!1,e.mode===`semi`&&Cx()),e.mode===`auto`&&o6.down&&Cx(),s&&function(){if($.swapping||$.reloading)return!1;let e=$.currentId,t=i6[e];return!t||$.mags[e]>=bx(t)?!1:($.reloading=!0,$.reloadDur=Math.max(.2,t.reloadTime),$.reloadT=$.reloadDur,$.reloadSnd=!1,py.play(`reload`,{stage:`out`}),!0)}()}if($.reloading){$.reloadT-=e;let t=i6[$.currentId],n=$.reloadDur||t.reloadTime,r=1-$.reloadT/n;!$.reloadSnd&&r>=.58&&($.reloadSnd=!0,py.play(`reload`,{stage:`in`})),$.reloadT<=0&&($.reloading=!1,$.reloadT=0,$.mags[$.currentId]=bx(t))}$.punchT>0&&($.punchT=Math.max(0,$.punchT-e));let c=r6.fovPunchTime>0?$.punchT/r6.fovPunchTime:0;if(a>.002||c>.001){let e=i6[$.currentId],t=W.fovBase;J.fov=K(t,e&&e.adsFov?e.adsFov:t,a)+(e&&e.fovPunch?e.fovPunch:0)*c}if(vx||=document.getElementById(`crosshair`)){let e=Math.round(.9*(1-a)*100)/100;vx._op!==e&&(vx._op=e,vx.style.opacity=String(e))}if(Eb>0){if((Eb-=e)<=0)for(let e=0;e<Tb.length;e++)Tb[e].visible=!1;else{let e=Eb/.05;for(let t=0;t<Tb.length;t++){let n=Tb[t];if(n.visible)for(let t=0;t<n.children.length;t++)n.children[t].material.opacity=e}}}n8>0&&(n8-=e,t8.intensity=n8>0?n8/.06*9:0);for(let t=0;t<r8.length;t++){let n=r8[t];if(!(n.t<=0)){if(n.t-=e,n.t<=0)n.t=0,n.mesh.visible=!1;else{let e=n.t/.055;n.mesh.material.opacity=.95*e;let t=.008*(.55+.45*e);n.mesh.scale.x=t,n.mesh.scale.y=t}}}for(let t=0;t<a8.length;t++){let n=a8[t];n.t<=0||(n.t-=e,n.t<=0?(n.t=0,n.mesh.visible=!1):(n.vy-=9.5*e,n.mesh.position.x+=n.vx*e,n.mesh.position.y+=n.vy*e,n.mesh.position.z+=n.vz*e,n.mesh.scale.setScalar(n.size*(n.t/n.max))))}for(let t=0;t<l8.length;t++){let n=l8[t];if(n.t<=0)continue;if(n.t-=e,n.t<=0){n.t=0,n.sp.visible=!1;continue}let r=1-n.t/n.max,i=Math.exp(-n.drag*e);n.vx*=i,n.vz*=i,n.vy=n.vy*i+.12*e,n.sp.position.x+=n.vx*e,n.sp.position.y+=n.vy*e,n.sp.position.z+=n.vz*e;let a=n.s0+(n.s1-n.s0)*Math.sqrt(r);n.sp.scale.set(a,a,1);let o=1-r;n.sp.material.opacity=n.op*o*o}for(let t=0;t<d8.length;t++){let n=d8[t];if(n.t<=0)continue;if(n.t-=e,n.t<=0){n.t=0,n.mesh.visible=!1;continue}let r=n.mesh;n.vy-=9.5*e,r.position.x+=n.vx*e,r.position.y+=n.vy*e,r.position.z+=n.vz*e,r.position.y<=n.groundY&&n.vy<0&&(r.position.y=n.groundY,n.bounced?(n.vy=0,n.vx*=.7,n.vz*=.7,n.sx*=.7,n.sy*=.7,n.sz*=.7,r.rotation.x+=(Math.PI/2-r.rotation.x%Math.PI)*.25):(n.bounced=!0,n.vy=-n.vy*.35,n.vx*=.55,n.vz*=.55,n.sx*=.4,n.sy*=.4,n.sz*=.4)),r.rotation.x+=n.sx*e,r.rotation.y+=n.sy*e,r.rotation.z+=n.sz*e,r.material.opacity=n.t<.3?n.t/.3:1}for(let t=0;t<p8.length;t++){let n=p8[t];if(!n.active)continue;if(n.t-=e,n.t<=0){n.active=!1,n.el.style.opacity=`0`;continue}let r=1-n.t/n.max,i=n.y-n.rise*r;n.el.style.transform=`translate(-50%,-50%) translate(${n.x.toFixed(1)}px,${i.toFixed(1)}px)`,n.el.style.opacity=n.t<.25?(n.t/.25).toFixed(2):`1`}_8&&(g8-=e)<=0&&(_8=!1,h8&&(h8.style.opacity=`0`,h8._kill&&(h8._kill=!1,h8.classList.remove(`kill`))));let l=i6[$.currentId],u=$.reloading&&$.reloadDur>0?1-$.reloadT/$.reloadDur:0;(function(e,t,n,r,i){mb.time+=e,mb.rec*=Math.exp(-r.vmRecover*e),mb.rec<.001&&(mb.rec=0),mb.slideT=Math.max(0,mb.slideT-e/.11),mb.boltT=Math.max(0,mb.boltT-e/.08),mb.pumpT=Math.max(0,mb.pumpT-e/.55),mb.rlP=K(mb.rlP,i.reloading?u0(i.reloadP,0,1):0,1-Math.exp(-22*e));let a=u0(mb.rlP,0,1),o=d0(0,.14,a)*(1-d0(.86,1,a)),s=u0(i.adsK||0,0,1),c=J.yaw-mb.lastYaw,l=J.pitch-mb.lastPitch;mb.lastYaw=J.yaw,mb.lastPitch=J.pitch;let u=1-Math.exp(-10*e);mb.swayX=K(mb.swayX,u0(c*9,-.05,.05),u),mb.swayY=K(mb.swayY,u0(-l*9,-.04,.04),u);let d=1-.85*s,f=1-.82*s,p=J.bobX*.44*d,m=Math.max(0,-J.bobY)*.36*d,h=J.sprintK||0,g=h*.085,_=h*.045,v=(Math.sin(mb.time*1.7)*.0025+Math.sin(mb.time*.9)*.0015)*(1-.8*s),y=mb.rec,b=r.vmKickBack*y,x=r.vmKickUp*y,S=r.vmKickPitch*y,C=r.vmKickRoll*y,w=r.adsPos||[0,-.086,-.35],T=K(ib.x,w[0],s),E=K(ib.y,w[1],s),D=K(ib.z,w[2],s),O=u0(i.swapLower||0,0,1);t.position.set(T+(mb.swayX*.6+p)*f,E+(mb.swayY*.5-m+v)*f-_-O*.34,D+b*(.25+.25*s)+O*.04),t.rotation.set(K(ib.rx+mb.swayY*.5,0,s)-O*.55+S*.35,K(ib.ry-mb.swayX*.8,0,s),K(ib.rz+g-J.roll*.7,0,s)+C*.4),n.gun.position.set(-.04*o,-.09*o+x,.03*o+b),n.gun.rotation.set(-.3*o+S,0,.55*o+C);let k=n.parts;if(k.slide&&(k.slide.position.z=.05*Math.min(1,mb.slideT*2.2)),k.bolt){let e=k.boltRest,t=Math.min(1,mb.boltT*2.5),n=a>.84&&a<.96?Math.sin((a-.84)/.12*Math.PI):0;k.bolt.position.set(e.x,e.y,e.z+.035*t+.035*n)}let A=0;if(mb.pumpT>0){let e=1-mb.pumpT;A=e<.4?Math.sin(e/.4*(Math.PI/2)):Math.cos((e-.4)/.6*(Math.PI/2))}if(a>.66&&a<.86&&(A=Math.max(A,Math.sin((a-.66)/.2*Math.PI))),k.pump){let e=k.pumpRest;k.pump.position.set(e.x,e.y,e.z+.075*A)}let j=0,M=0,N=!1;if(a>.001){if(k.isShell){if(a>.16&&a<.56){N=!0;let e=d0(.16,.5,a);j=K(-.16,0,e),M=K(.05,0,e)}}else if(a>.12&&a<.34){let e=d0(.12,.34,a);j=-.28*e,M=.05*e}else if(a>=.34&&a<.56)j=-.28,M=.05;else if(a>=.56&&a<.82){let e=d0(.56,.82,a);j=-.28*(1-e),M=.05*(1-e)}}if(k.mag){let e=k.magRest;k.mag.position.set(e.x,e.y+j,e.z+M),k.isShell&&(k.mag.visible=N)}if(k.leftHand){let e=k.leftHand,t=e.rest,n=0,r=0,i=0;if(a>.001){if(a>.06&&a<.2){let e=d0(.06,.2,a);r=j*.3*e,n=-.02*e}else if(a>=.2&&a<.56)r=j*.95,n=-.03,i=M*.4;else if(a>=.56&&a<.84){let e=d0(.56,.84,a);r=j*.95,n=-.03*e,i=M*.4}}e.group.position.set(t.x+n,t.y+r,t.z+i)}})(e,fx,px[$.currentId],l,{reloading:$.reloading,reloadP:u,swapLower:$.swapLower,adsK:a}),ox($)}function Ex(){if(!fx)return;let e=i6[$.currentId];e&&e.mode===`semi`&&($.semiQueued=!0)}function e5(){fx&&(xx(),fx.visible=!0)}function t5({scene:e,camera:t}){t.parent||e.add(t);let n=function(){let e=new ui;e.position.set(ib.x,ib.y,ib.z),e.rotation.set(ib.rx,ib.ry,ib.rz),e.visible=!1;let t={pistol:function(){let e=new ui,t=ab(e),n=i6.pistol;Q(t,Z.dark,0,.012,-.075,.046,.034,.18),Q(t,Z.trim,0,.031,-.125,.034,.006,.1),Q(t,Z.steel,0,.046,-.2,.022,.04,.022,_6,0,0,g6),Q(t,Z.trim,0,.046,-.219,.016,.01,.016,_6,0,0,g6),Q(t,Z.dark,0,-.012,-.062,.038,.03,.008),Q(t,Z.dark,0,-.03,-.04,.036,.008,.09),Q(t,Z.dark,0,-.028,-.012,.036,.03,.007,.4),Q(t,Z.trim,0,-.012,-.052,.007,.02,.008,.35),Q(t,Z.trim,0,-.022,-.048,.007,.02,.008,-.15),Q(t,Z.trim,0,-.03,-.04,.007,.012,.008,-.5),Q(t,Z.dark,0,-.06,.035,.048,.14,.062,.22),Q(t,Z.grip,.026,-.062,.036,.006,.105,.048,.22),Q(t,Z.grip,-.026,-.062,.036,.006,.105,.048,.22),Q(t,Z.trim,.0295,-.064,.036,.002,.075,.05,.22),Q(t,Z.trim,.025,.004,-.012,.008,.012,.016),Q(t,Z.steel,0,.058,.033,.012,.026,.018,-.3),Q(t,Z.steel,.026,.03,-.04,.006,.008,.032);let r=ab(t);Q(r,Z.steel,0,.046,-.095,.052,.05,.215),Q(r,Z.trim,0,.073,-.1,.034,.012,.2),Q(r,Z.trim,.0265,.05,-.085,.002,.008,.13),Q(r,Z.trim,-.0265,.05,-.085,.002,.008,.13);for(let e=0;e<4;e++)Q(r,Z.dark,0,.046,-.004-e*.012,.054,.044,.005);Q(r,Z.dark,0,.084,-.015,.03,.012,.018),Q(r,Z.dark,0,.084,-.186,.008,.016,.018),Q(r,Z.dot,0,.087,-.1755,.005,.005,.002),Q(r,Z.trim,0,.046,.014,.04,.044,.004);let i={x:0,y:-.1,z:.045},a=ab(t,i.x,i.y,i.z,.22);Q(a,Z.steel,0,0,0,.036,.12,.048),Q(a,Z.dark,0,-.062,0,.046,.014,.058),Q(a,Z.brass,0,.058,.004,.03,.008,.034);let o=new li;o.position.fromArray(n.muzzle),t.add(o);let s=new li;s.position.fromArray(n.eject),t.add(s),pb(t,{side:1,pos:[.006,-.06,.04],rot:[.22,0,0],w:.052,d:.064,sleeve:{pos:[.075,-.17,.2],rot:[.55,-.15,.08],len:.32}});let c=pb(t,{side:-1,pos:[-.028,-.082,.006],rot:[.3,.22,-.25],w:.05,d:.06,sleeve:{pos:[-.12,-.23,.22],rot:[.55,.35,-.1],len:.34}});return{id:`pistol`,rig:e,gun:t,muzzle:o,eject:s,parts:{slide:r,mag:a,magRest:i,isShell:!1,leftHand:{group:c,rest:{x:c.position.x,y:c.position.y,z:c.position.z}}}}}(),mg:function(){let e=new ui,t=ab(e),n=i6.mg;Q(t,Z.steel,0,.025,-.05,.062,.085,.34),Q(t,Z.trim,.0325,.022,-.06,.003,.06,.2),Q(t,Z.trim,-.0325,.022,-.06,.003,.06,.2),Q(t,Z.dark,0,.072,-.06,.05,.016,.22),Q(t,Z.dark,.033,.048,-.1,.004,.02,.06),Q(t,Z.dark,0,.078,.025,.036,.014,.03),Q(t,Z.trim,0,.093,.02,.032,.028,.032,0,0,_6,g6),Q(t,Z.dark,0,.01,.2,.05,.08,.2,-.08),Q(t,Z.trim,0,.053,.2,.04,.012,.17,-.08),Q(t,Z.dark,0,-.012,.31,.055,.11,.03),Q(t,Z.steel,0,.034,-.33,.055,.24,.055,_6,0,0,g6),Q(t,Z.dark,0,.034,-.25,.064,.016,.064,_6,0,0,g6),Q(t,Z.dark,0,.034,-.4,.064,.016,.064,_6,0,0,g6),Q(t,Z.dark,0,.034,-.49,.022,.09,.022,_6,0,0,g6),Q(t,Z.trim,0,.034,-.53,.034,.04,.034,_6,0,0,g6),Q(t,Z.dark,0,.068,-.5,.018,.01,.03),Q(t,Z.dark,0,.081,-.5,.006,.024,.01),Q(t,Z.dot,0,.091,-.4935,.004,.004,.002),Q(t,Z.trim,0,.108,-.09,.014,.008,.11),Q(t,Z.dark,0,.09,-.14,.012,.03,.012),Q(t,Z.dark,0,.09,-.04,.012,.03,.012),Q(t,Z.dark,0,.008,-.44,.03,.02,.025),Q(t,Z.steel,-.018,.004,-.36,.008,.008,.16,0,.04,0),Q(t,Z.steel,.018,.004,-.36,.008,.008,.16,0,-.04,0),Q(t,Z.dark,-.024,.004,-.445,.016,.012,.016),Q(t,Z.dark,.024,.004,-.445,.016,.012,.016),Q(t,Z.dark,0,-.06,.06,.045,.11,.055,.25),Q(t,Z.grip,.0245,-.06,.06,.005,.085,.04,.25),Q(t,Z.grip,-.0245,-.06,.06,.005,.085,.04,.25),Q(t,Z.dark,0,-.028,0,.03,.008,.075),Q(t,Z.trim,0,-.012,-.002,.008,.02,.008,.3),Q(t,Z.trim,0,-.026,0,.008,.02,.008,-.3),Q(t,Z.dark,0,-.03,-.28,.042,.09,.05,-.15),Q(t,Z.brass,.034,-.01,-.08,.012,.09,.05),Q(t,Z.dark,.036,-.04,-.105,.012,.04,.03);let r={x:0,y:-.095,z:-.09},i=ab(t,r.x,r.y,r.z,-.12);Q(i,Z.steel,0,0,0,.045,.14,.085),Q(i,Z.dark,0,-.075,0,.05,.014,.095),Q(i,Z.trim,.024,.02,0,.004,.09,.06);let a={x:.036,y:.04,z:-.05},o=ab(t,a.x,a.y,a.z);Q(o,Z.steel,0,0,0,.03,.018,.04),Q(o,Z.dark,.022,0,0,.02,.024,.024);let s=new li;s.position.fromArray(n.muzzle),t.add(s);let c=new li;c.position.fromArray(n.eject),t.add(c),pb(t,{side:1,pos:[.006,-.058,.062],rot:[.25,0,0],w:.048,d:.058,sleeve:{pos:[.07,-.16,.22],rot:[.55,-.15,.08],len:.32}});let l=pb(t,{side:-1,pos:[-.004,-.032,-.278],rot:[-.15,.1,-.15],w:.046,d:.054,sleeve:{pos:[-.09,-.175,.15],rot:[.62,.3,.16],len:.38}});return{id:`mg`,rig:e,gun:t,muzzle:s,eject:c,parts:{bolt:o,boltRest:a,mag:i,magRest:r,isShell:!1,leftHand:{group:l,rest:{x:l.position.x,y:l.position.y,z:l.position.z}}}}}(),shotgun:function(){let e=new ui,t=ab(e),n=i6.shotgun;Q(t,Z.steel,0,.02,-.02,.058,.075,.21),Q(t,Z.trim,.03,.02,-.03,.003,.05,.12),Q(t,Z.trim,-.03,.02,-.03,.003,.05,.12),Q(t,Z.trim,.0305,.03,.03,.002,.008,.008),Q(t,Z.trim,.0305,.03,-.075,.002,.008,.008),Q(t,Z.steel,0,.046,-.36,.032,.48,.032,_6,0,0,g6),Q(t,Z.trim,0,.046,-.605,.038,.02,.038,_6,0,0,g6),Q(t,Z.steel,0,.014,-.33,.03,.4,.03,_6,0,0,g6),Q(t,Z.dark,0,.014,-.535,.034,.025,.034,_6,0,0,g6),Q(t,Z.dark,0,.03,-.5,.075,.05,.02),Q(t,Z.shield,0,.046,-.36,.062,.062,.26),Q(t,Z.trim,0,.062,-.585,.014,.006,.014),Q(t,Z.dot,0,.068,-.585,.01,.01,.01),Q(t,Z.wood,0,-.005,.21,.05,.085,.26,-.14),Q(t,Z.wood,0,.033,.22,.044,.024,.18,-.14),Q(t,Z.dark,0,-.035,.345,.055,.12,.025),Q(t,Z.trim,0,-.062,.31,.03,.012,.02),Q(t,Z.trim,0,-.02,-.52,.03,.012,.02),Q(t,Z.dark,0,-.026,0,.03,.008,.08),Q(t,Z.trim,0,-.014,-.004,.008,.018,.008,.3),Q(t,Z.trim,0,-.027,0,.008,.018,.008,-.3);let r={x:0,y:.014,z:-.3},i=ab(t,r.x,r.y,r.z);Q(i,Z.wood,0,0,0,.066,.06,.16);for(let e=0;e<4;e++)Q(i,Z.dark,0,.031,.045-e*.03,.068,.008,.012);pb(i,{side:-1,pos:[-.004,-.012,.005],rot:[-_6,0,0],w:.066,d:.06,sleeve:{pos:[-.09,-.175,.2],rot:[.75,.35,.1],len:.4}});let a={x:0,y:-.01,z:-.02},o=ab(t,a.x,a.y,a.z);Q(o,Z.shell,0,0,-.02,.024,.065,.024,_6,0,0,g6),Q(o,Z.brass,0,0,.035,.027,.016,.027,_6,0,0,g6),o.visible=!1;let s=new li;s.position.fromArray(n.muzzle),t.add(s);let c=new li;return c.position.fromArray(n.eject),t.add(c),pb(t,{side:1,pos:[.006,-.05,.075],rot:[.22,0,0],w:.05,d:.06,sleeve:{pos:[.075,-.17,.2],rot:[.55,-.15,.08],len:.32}}),{id:`shotgun`,rig:e,gun:t,muzzle:s,eject:c,parts:{pump:i,pumpRest:r,mag:o,magRest:a,isShell:!0}}}()};for(let n in t)t[n].rig.visible=!1,e.add(t[n].rig);return t.pistol.rig.visible=!0,{viewRoot:e,rigs:t}}();fx=n.viewRoot,px=n.rigs,t.add(fx),C8({scene:e,camera:t}),function(){rx=document.getElementById(`hudAmmo`),ix=document.getElementById(`crosshair`),ax=[];let e=document.getElementById(`weaponSlots`);if(e){let t=e.querySelectorAll(`.slot`);for(let e=0;e<n6.length&&e<t.length;e++)ax.push({el:t[e],small:t[e].querySelector(`small`),act:null})}}(),xx(),fx.visible=!1,hv({update:Tx,onFire:Ex,onGameStart:e5})}var n5={normal:2,fast:1,tank:8},r5={poolSize:48,pickupRadius:1.6,magnetRadius:3.2,magnetSpeed:7.5,bobAmp:.07,glowSize:1.15},i5={floor:2.2,peak:5.8,start:3.2,revert:.1,vol:.9,sampleEvery:.5,history:120,redrawEvery:.1,saleTickEvery:.45},a5={money:0,totalEarned:0,oil:0,oilStored:0,tankCap:60,sellRate:3,price:i5.start},o5={pistol:{damage:26,headMult:2,magSize:12,fireInterval:.22,reloadTime:1.1,unlocked:!0},mg:{damage:15,headMult:2,magSize:30,fireInterval:.085,reloadTime:1.9,unlocked:!1},shotgun:{damage:9,headMult:1.5,magSize:6,fireInterval:.85,reloadTime:2,unlocked:!1}},s5=r5.glowSize*.62,c5=[],l5=0,u5=null,d5=!1,f5=[],p5=0,m5=[],h5=0;function g5({scene:e,groundHeight:t}){u5=t||(()=>0);let n=new _u(.24,12,10),r=new H({color:791053,emissive:3119674,emissiveIntensity:.25,roughness:.15,metalness:.25});r.envMapIntensity=1.2,r.userData.envIntensity=1.2;let i=new ts({map:y0(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(160,220,130,0.65)`),r.addColorStop(.4,`rgba(90,190,90,0.3)`),r.addColorStop(1,`rgba(40,120,50,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),color:0x9fd890,transparent:!0,opacity:.42,depthWrite:!1});c5.length=0;for(let t=0;t<r5.poolSize;t++){let t=new ui,a=new V(n,r);a.scale.set(1.15,.76+Math.random()*.12,1.15),a.position.y=.1,a.castShadow=!0,t.add(a);let o=new hs(i);o.scale.set(s5,s5,1),o.position.y=.1,t.add(o),t.visible=!1,e.add(t),c5.push({group:t,blob:a,active:!1,amount:0,x:0,z:0,age:0,phase:0,trailT:0})}l5=0;let a=y0(48,48,(e,t,n)=>{let r=t/2,i=n/2,a=e.createRadialGradient(r,i,0,r,i,r);a.addColorStop(0,`rgba(10,14,10,0.95)`),a.addColorStop(.45,`rgba(22,32,18,0.85)`),a.addColorStop(.72,`rgba(70,170,70,0.55)`),a.addColorStop(1,`rgba(40,140,50,0)`),e.fillStyle=a,e.beginPath(),e.arc(r,i,r,0,l0),e.fill()});f5=[],p5=0;for(let t=0;t<40;t++){let t=new hs(new ts({map:a,transparent:!0,opacity:0,depthWrite:!1}));t.scale.set(.2,.2,1),t.visible=!1,e.add(t),f5.push({sp:t,t:0,max:.34})}let o=new gu(.52,.68,20);o.rotateX(-Math.PI/2),m5=[],h5=0;for(let t=0;t<8;t++){let t=new V(o,new Ss({color:2976554,transparent:!0,opacity:0,depthWrite:!1,side:2}));t.visible=!1,t.renderOrder=3,e.add(t),m5.push({mesh:t,t:0,max:.4})}d5=!0,_5()}function _5(){l5=0;for(let e=0;e<c5.length;e++){let t=c5[e];t.active=!1,t.amount=0,t.trailT=0,t.group.visible=!1}for(let e=0;e<f5.length;e++)f5[e].t=0,f5[e].sp.visible=!1;for(let e=0;e<m5.length;e++)m5[e].t=0,m5[e].mesh.visible=!1;h5=p5=0}function v5(e,t,n){if(!d5||!c5.length)return;let r=null;for(let e=0;e<c5.length;e++){let t=(l5+e)%c5.length;if(!c5[t].active){r=c5[t],l5=(t+1)%c5.length;break}}r||(r=c5[l5],l5=(l5+1)%c5.length);let i=u5(e,t);r.active=!0,r.amount=n,r.x=e,r.z=t,r.age=0,r.phase=Math.random()*l0,r.trailT=0,r.group.visible=!0,r.group.position.set(e,i+.28,t)}function y5(e,t,n){if(!f5.length)return;let r=f5[p5++%40];r.t=r.max,r.sp.position.set(e,t,n),r.sp.scale.set(.2,.28,1),r.sp.material.opacity=.85,r.sp.visible=!0}function b5(e,t,n){if(!m5.length)return;let r=m5[h5++%8];r.t=r.max,r.mesh.position.set(e,t+.04,n),r.mesh.scale.setScalar(.45),r.mesh.material.opacity=.8,r.mesh.visible=!0}var x5=Array(i5.history).fill(i5.start),S5=2,C5=0,w5=0,T5=0,E5=null,e7=null,t7=null,n7=null,r7=1,i7=230,a7=74;function o7(e,t){e&&e._v!==t&&(e._v=t,e.textContent=t)}function s7(){if(!e7||!t7)return;let e=e7.clientWidth||230,t=e7.clientHeight||74;r7=Math.min(2,typeof window<`u`&&window.devicePixelRatio||1),i7=e,a7=t,e7.width=Math.max(1,Math.round(e*r7)),e7.height=Math.max(1,Math.round(t*r7)),n7=null}function c7(){G.price=i5.start,x5.fill(i5.start),S5=2,T5=w5=C5=0,l7(),u7()}function l7(){if(!E5)return;let e=`$`+G.price.toFixed(2)+` / جالون`;o7(E5.mktPrice,e),o7(E5.mktRange,`الأدنى $`+i5.floor.toFixed(2)+` · الأعلى $`+i5.peak.toFixed(2)),o7(E5.mktTankTxt,Math.floor(G.oil)+` / `+Math.floor(G.tankCap)+` جالون`);let t=Math.round(u0(G.oil/Math.max(1,G.tankCap),0,1)*100),n=E5.mktTankFill;n&&n._v!==t&&(n._v=t,n.style.width=t+`%`),o7(E5.mktRate,G.sellRate.toFixed(1)+` جالون/ث`),o7(E5.mktMoney,`$`+Math.floor(G.money).toLocaleString(`en-US`)),o7(E5.mktEarned,`$`+Math.floor(G.totalEarned).toLocaleString(`en-US`));let r=Math.max(.05,G.sellRate*i5.redrawEvery*1.5),i=G.tankCap>0&&G.oil>=G.tankCap-r;o7(E5.mktStatus,i?`الخزان ممتلئ`:``)}function u7(){if(!t7||!e7)return;let e=i7,t=a7;t7.setTransform(r7,0,0,r7,0,0),t7.clearRect(0,0,e,t);let n=i5.floor-.15,r=i5.peak+.15,i=t-8-6,a=e=>8+(1-(e-n)/(r-n))*i,o=i5.history-1,s=i5.history-S5,c=t=>6+(s+t)/o*(e-12);t7.lineWidth=1,t7.strokeStyle=`rgba(255, 190, 120, 0.14)`;for(let t=0;t<=3;t++){let n=8+t/3*i;t7.beginPath(),t7.moveTo(6,n),t7.lineTo(e-6,n),t7.stroke()}if(t7.strokeStyle=`rgba(125, 255, 154, 0.35)`,t7.beginPath(),t7.moveTo(6,a(i5.floor)),t7.lineTo(e-6,a(i5.floor)),t7.stroke(),t7.strokeStyle=`rgba(255, 110, 90, 0.38)`,t7.beginPath(),t7.moveTo(6,a(i5.peak)),t7.lineTo(e-6,a(i5.peak)),t7.stroke(),S5>=2){n7||((n7=t7.createLinearGradient(0,8,0,t)).addColorStop(0,`rgba(125, 255, 154, 0.30)`),n7.addColorStop(1,`rgba(125, 255, 154, 0)`)),t7.beginPath();for(let e=0;e<S5;e++){let t=c(e),n=a(x5[e]);e===0?t7.moveTo(t,n):t7.lineTo(t,n)}t7.lineTo(c(S5-1),t-6),t7.lineTo(c(0),t-6),t7.closePath(),t7.fillStyle=n7,t7.fill(),t7.beginPath();for(let e=0;e<S5;e++){let t=c(e),n=a(x5[e]);e===0?t7.moveTo(t,n):t7.lineTo(t,n)}t7.strokeStyle=`#9dffb0`,t7.lineWidth=1.6,t7.stroke();let e=c(S5-1),n=a(x5[S5-1]);t7.beginPath(),t7.arc(e,n,2.6,0,Math.PI*2),t7.fillStyle=`#eaffef`,t7.fill()}}function d7(e,t,n){let r={};for(let i of[`map`,`bumpMap`,`roughnessMap`]){if(!e[i])continue;let a=e[i].clone();a.repeat.set(t,n),a.needsUpdate=!0,r[i]=a}return r}var f7={range:32,range2:1024,damage:9,fireInterval:.16,retargetEvery:.2,turnRate:9,soundRange:30,soundGap:.09,tracerLife:.07,flashLife:.045},p7=Math.PI/2,m7=[],h7=[],g7=null,_7=!1,v7=null,y7=null,b7=null,x7=null,S7=null,C7=null,w7=null,T7=[],E7=[],e9=0,t9=0,n9=0,r9=0,i9=new z,a9=new z;function o9(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=null,f=!1){let p=new V(d||v7,t);return p.position.set(n,r,i),p.scale.set(a,o,s),p.rotation.set(c,l,u),p.castShadow=f,p.receiveShadow=!1,e.add(p),p}function s9({scene:e,world:t}){g7=e,h7=t&&t.turretAnchors?t.turretAnchors:[],v7=new hl(1,1,1),y7=new vl(.5,.5,1,12),b7=new _u(.5,10,8);let n=E0();x7=new H({...d7(n,1,1),bumpScale:.012,color:6975608,metalness:.72,roughness:.42}),x7.userData.envIntensity=.75,S7=new H({...d7(n,1,1),bumpScale:.01,color:2764081,metalness:.45,roughness:.68}),C7=new H({color:0xc9782a,metalness:.3,roughness:.55,emissive:2757892,emissiveIntensity:.5}),w7=new H({color:3805712,emissive:0xff3b2a,emissiveIntensity:1.2,roughness:.4}),r9=0,T7=[],e9=0;for(let e=0;e<16;e++){let e=new Ss({color:0xffe6a0,transparent:!0,opacity:.85,blending:2,depthWrite:!1}),t=new V(v7,e);t.visible=!1,t.frustumCulled=!1,g7.add(t),T7.push({mesh:t,t:0})}E7=[],t9=0;let r=y0(32,32,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,250,220,1)`),r.addColorStop(.35,`rgba(255,200,90,0.85)`),r.addColorStop(1,`rgba(255,90,20,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)});for(let e=0;e<8;e++){let e=new hs(new ts({map:r,color:0xffd28a,transparent:!0,blending:2,depthTest:!1,depthWrite:!1}));e.visible=!1,e.renderOrder=15,g7.add(e),E7.push(e)}m7.length=0,n9=0,_7=!0}function c9(){if(!_7||!g7||m7.length>=u9())return!1;let e=h7[m7.length];return e?(m7.push(function(e,t){let n=new ui;n.position.copy(e);let r=t>=2;o9(n,S7,0,.06,0,1,.12,1,0,0,0,y7,!0),o9(n,x7,0,.15,0,.82,.14,.82,0,0,0,y7,!0),o9(n,x7,0,.25,0,.4,.4,.4,0,0,0,y7,!0);for(let e=0;e<4;e++){let t=e*Math.PI/2+Math.PI/4;o9(n,C7,Math.cos(t)*.43,.24,Math.sin(t)*.43,.07,.07,.07,0,0,0,y7,!1)}o9(n,S7,0,.42,0,.2,.18,.2,0,0,0,y7,!1);let i=new ui;i.position.set(0,.62,0),n.add(i);let a=new ui;i.add(a),o9(a,x7,0,0,.02,.44,.32,.52,0,0,0,v7,!0),o9(a,S7,0,.18,.02,.36,.07,.44),o9(a,S7,.245,-.02,.02,.07,.26,.4),o9(a,S7,-.245,-.02,.02,.07,.26,.4),o9(a,C7,0,.22,-.07,.2,.06,.22),o9(a,S7,0,-.01,-.27,.4,.24,.08),r?(o9(a,S7,0,.02,-.36,.2,.34,.2,p7,0,0,y7,!0),o9(a,S7,0,.02,-.6,.13,.78,.13,p7,0,0,y7,!0),o9(a,C7,0,.02,-.95,.18,.12,.18,p7,0,0,y7,!1)):(o9(a,S7,.105,.02,-.48,.075,.62,.075,p7,0,0,y7,!0),o9(a,S7,-.105,.02,-.48,.075,.62,.075,p7,0,0,y7,!0),o9(a,C7,.105,.02,-.79,.1,.07,.1,p7,0,0,y7,!1),o9(a,C7,-.105,.02,-.79,.1,.07,.1,p7,0,0,y7,!1)),o9(a,S7,.34,-.1,.12,.18,.26,.32,0,0,0,v7,!0),o9(a,C7,.26,.04,.1,.04,.06,.16);for(let e=0;e<3;e++)o9(a,C7,.25+e*.012,.08-e*.05,.03-e*.04,.03,.035,.03);o9(a,x7,-.14,.26,.1,.03,.24,.03),o9(a,S7,-.14,.4,.08,.1,.1,.12,0,0,0,v7);let o=w7.clone();o9(a,x7,-.14,.4,.1,.02,.065,.065,0,0,0,b7);let s=o9(a,o,-.14,.4,.15,.07,.07,.07,0,0,0,b7);s.material=o;let c=new li;c.position.set(0,.02,r?-1.02:-.84),a.add(c);let l=Math.atan2(-e.x,-e.z);return i.rotation.y=l,g7.add(n),{root:n,yawG:i,pitchG:a,muzzle:c,sensorMat:o,pos:e.clone(),yaw:l,pitch:0,restYaw:l,target:null,retargetT:Math.random()*f7.retargetEvery,fireT:0,recoil:0}}(e,m7.length)),!0):!1}function l9(){return m7.length}function u9(){return Math.min(4,h7?h7.length:0)}function d9(){for(let e=0;e<m7.length;e++){let t=m7[e].root;t.parent&&t.parent.remove(t)}m7.length=0;for(let e=0;e<T7.length;e++)T7[e].t=0,T7[e].mesh.visible=!1;for(let e=0;e<E7.length;e++)E7[e].visible=!1,E7[e]._t=0;r9=n9=t9=e9=0}var f9={tx:0,tz:0,best:null,bestD:0};function p9(e){let t=e.pos.x-f9.tx,n=e.pos.z-f9.tz,r=t*t+n*n;r<f9.bestD&&(f9.bestD=r,f9.best=e)}function m9(e){return f9.tx=e.pos.x,f9.tz=e.pos.z,f9.best=null,f9.bestD=f7.range2,S3.forEachAlive(p9),f9.best}function h9(e,t){let n=t.x-e.x,r=t.y-e.y,i=t.z-e.z,a=Math.sqrt(n*n+r*r+i*i);if(a<.05)return;let o=T7[e9++%16];o.t=f7.tracerLife,o.mesh.visible=!0,o.mesh.position.set(e.x+n*.5,e.y+r*.5,e.z+i*.5),o.mesh.lookAt(t.x,t.y,t.z),o.mesh.scale.set(.013,.013,a),o.mesh.material.opacity=.85}function g9(e){let t=E7[t9++%8];t.position.copy(e);let n=q(.16,.26);t.scale.set(n,n,1),t.material.rotation=q(0,l0),t.material.opacity=1,t.visible=!0,t._t=f7.flashLife}var _9=[{cooldown:6,damage:130,radius:6.5},{cooldown:5.5,damage:180,radius:7.25},{cooldown:5,damage:230,radius:8}],v9=Math.PI/2,y9=0,b9=0,x9=0,S9=!1,C9=null,w9=null,T9=0,E9=0,eS=0,tS=null,nS=null,rS=null,iS=0,aS=[],oS=[],sS=0,cS=[],lS=0,uS=[],dS=0,fS=[],pS=0,mS=0,hS=null,gS=0,_S=0,vS=new z,yS=new z,bS=new z,xS=[],SS={x:0,y:0,z:0,r:1,r2:1,dmg:0},CS=0,wS=0;function TS(e){let t=new ui,n=new V(e.cyl,e.matShell);n.rotation.x=v9,n.scale.set(.18,.4,.18),t.add(n);let r=new V(e.cone,e.matShell);r.rotation.x=v9,r.position.z=.27,r.scale.set(.18,.16,.18),t.add(r);for(let n=0;n<2;n++){let r=new V(e.box,e.matFin);r.position.z=-.22,r.rotation.z=n===0?0:v9,r.scale.set(.02,.24,.1),t.add(r)}return t.visible=!1,t}function ES({scene:e,world:t}){C9=e,w9=t&&t.groundHeight?t.groundHeight:(()=>0);let n=t&&t.mortarPos?t.mortarPos:null;T9=n?n.x:-5.4,E9=n?n.y:0,eS=n?n.z:8.4,tS=t&&t.mortarTube?t.mortarTube:null,nS=tS&&tS.userData.rest?tS.userData.rest:null,rS=tS&&tS.userData.axis?tS.userData.axis:null,iS=0;let r={box:new hl(1,1,1),cyl:new vl(.5,.5,1,10),cone:new yl(.5,1,10),sphere:new _u(1,16,12),tetra:new vu(.07),disc:new _l(1,24),matShell:new H({color:4869957,metalness:.6,roughness:.5}),matFin:new H({color:0xd07a2a,metalness:.3,roughness:.6})};aS=[],mS=0;for(let e=0;e<2;e++){let e=TS(r);C9.add(e),aS.push({group:e,active:!1,t:0,dur:1.5,trailT:0,from:new z,to:new z,arcH:14,tune:_9[0]})}oS=[],sS=0;let i=y0(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(215,205,195,0.75)`),r.addColorStop(.55,`rgba(170,160,150,0.4)`),r.addColorStop(1,`rgba(120,110,100,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)});for(let e=0;e<40;e++){let e=new hs(new ts({map:i,color:0xcfc4b8,transparent:!0,opacity:.5,depthWrite:!1}));e.visible=!1,C9.add(e),oS.push({sp:e,active:!1,t:0,max:1,vx:0,vy:0,vz:0,s0:.3,s1:.9})}cS=[],lS=0;for(let e=0;e<2;e++){let e=new Ss({color:0xffb24a,transparent:!0,opacity:.9,blending:2,depthWrite:!1}),t=new V(r.sphere,e);t.visible=!1,t.frustumCulled=!1,C9.add(t),cS.push({mesh:t,active:!1,t:0,max:.45,radius:6.5})}uS=[],dS=0;let a=new Ss({color:0xffc46a});for(let e=0;e<32;e++){let e=new V(r.tetra,a);e.visible=!1,e.frustumCulled=!1,C9.add(e),uS.push({mesh:e,active:!1,t:0,vx:0,vy:0,vz:0,size:1})}fS=[],pS=0;for(let e=0;e<6;e++){let e=new Ss({color:1708556,transparent:!0,opacity:.75,depthWrite:!1}),t=new V(r.disc,e);t.rotation.x=-v9,t.visible=!1,t.renderOrder=2,C9.add(t),fS.push({mesh:t,active:!1,t:0})}hS=new mf(0xffa050,0,30,2),C9.add(hS),gS=0,S9=!0,tC()}function eC(){return y9<_9.length&&y9++,y9}function tC(){iS=mS=_S=gS=x9=b9=y9=0,tS&&nS&&tS.position.copy(nS);for(let e=0;e<aS.length;e++)aS[e].active=!1,aS[e].group.visible=!1;for(let e=0;e<oS.length;e++)oS[e].active=!1,oS[e].sp.visible=!1;for(let e=0;e<cS.length;e++)cS[e].active=!1,cS[e].mesh.visible=!1;for(let e=0;e<uS.length;e++)uS[e].active=!1,uS[e].mesh.visible=!1;for(let e=0;e<fS.length;e++)fS[e].active=!1,fS[e].mesh.visible=!1;hS&&(hS.intensity=0)}function nC(e,t,n,r,i,a,o,s){let c=oS[sS++%40];c.active=!0,c.sp.position.set(e+q(-.15,.15),t+q(-.1,.1),n+q(-.15,.15)),c.s0=r,c.s1=i,c.t=a,c.max=a,c.vx=q(-s,s),c.vy=o,c.vz=q(-s,s),c.sp.material.opacity=.55,c.sp.scale.set(r,r,1),c.sp.visible=!0}function rC(e,t,n,r,i,a){let o=uS[dS++%32];o.active=!0,o.t=.8,o.vx=r,o.vy=i,o.vz=a,o.size=q(.7,1.4),o.mesh.position.set(e+q(-.4,.4),t+q(.1,.6),n+q(-.4,.4)),o.mesh.rotation.set(q(0,l0),q(0,l0),0),o.mesh.scale.setScalar(o.size),o.mesh.visible=!0}function iC(e){let t=e.pos.x-SS.x,n=e.pos.z-SS.z,r=t*t+n*n;if(r>SS.r2)return;let i=K(1,.45,u0(Math.sqrt(r)/SS.r,0,1)),a=Math.max(1,Math.round(SS.dmg*i));bS.set(e.pos.x,e.pos.y+e.height*.55,e.pos.z),S3.damage(e,a,bS)}function aC(e,t){let n=t.radius;SS.x=e.x,SS.y=e.y,SS.z=e.z,SS.r=n,SS.r2=n*n,SS.dmg=t.damage,S3.forEachAlive(iC);let r=cS[lS++%2];r.active=!0,r.t=.45,r.max=.45,r.radius=n,r.mesh.position.set(e.x,e.y+1.2,e.z),r.mesh.scale.setScalar(.5),r.mesh.material.opacity=.9,r.mesh.visible=!0;for(let t=0;t<18;t++){let t=Math.random()*l0,n=q(3,9);rC(e.x,e.y,e.z,Math.cos(t)*n,q(4,10),Math.sin(t)*n)}for(let t=0;t<8;t++){let t=Math.random()*l0,r=q(.5,n*.55);nC(e.x+Math.cos(t)*r,e.y+q(.4,1.6),e.z+Math.sin(t)*r,.7,q(1.6,2.6),q(1.1,1.8),q(.5,1.2),.4)}let i=fS[pS++%6];i.active=!0,i.t=8,i.mesh.position.set(e.x,e.y+.05,e.z),i.mesh.scale.set(n,n,1),i.mesh.material.opacity=.75,i.mesh.visible=!0,hS&&(hS.position.set(e.x,e.y+1.5,e.z),hS.intensity=100,gS=.3);let a=J.pos.x-e.x,o=J.pos.z-e.z;a*a+o*o<=784&&(J.shake=Math.max(J.shake,.7)),_S<=0&&(py.play(`explosion`),_S=.15)}function oC(e){xS.push(e)}var sC=[{id:`pistolDamage`,name:`قوة المسدس`,desc:`يزيد ضرر المسدس 6 لكل مستوى.`,base:120,mult:1.6,max:6},{id:`magSize`,name:`سعة المخازن`,desc:`يزيد مخزن المسدس 3، الرشاش 8، والبندقية 1 لكل مستوى.`,base:140,mult:1.55,max:5},{id:`mg`,name:`رشاش آلي`,desc:`يفتح الرشاش الآلي (مفتاح 2).`,base:450,mult:1,max:1},{id:`shotgun`,name:`بندقية رش`,desc:`يفتح بندقية الرش (مفتاح 3).`,base:380,mult:1,max:1},{id:`turret`,name:`مدفع آلي`,desc:`ينصب مدفعًا آليًا على منصة فارغة حول المخبأ.`,base:300,mult:1.5,max:4},{id:`mortar`,name:`هاون`,desc:`يفعّل الهاون الدوري؛ كل مستوى يزيد الضرر ومدى الانفجار.`,base:600,mult:1.6,max:3},{id:`tankCap`,name:`سعة الخزان`,desc:`يزيد سعة الخزان 20 جالون.`,base:160,mult:1.55,max:5},{id:`sellRate`,name:`سرعة البيع`,desc:`يزيد سرعة البيع 2 جالون/ث.`,base:180,mult:1.55,max:6},{id:`bunkerRepair`,name:`إصلاح المخبأ`,desc:`يعيد 40 نقطة صحة للمخبأ (حتى الحد الأقصى).`,base:90,mult:1.3,max:0,repeat:!0},{id:`playerHeal`,name:`علاج اللاعب`,desc:`يعيد 40 نقطة لصحة اللاعب (حتى الحد الأقصى).`,base:70,mult:1.3,max:0,repeat:!0}],cC={},lC={};for(let e=0;e<sC.length;e++)cC[sC[e].id]=sC[e],lC[sC[e].id]=0;function uC(e){let t=cC[e];if(!t)return null;let n=lC[e]||0,r=!t.repeat&&n>=t.max,i=!r&&function(e){switch(e){case`turret`:return l9()<u9();case`bunkerRepair`:return G.bunkerHP<G.bunkerMax-.5;case`playerHeal`:return G.playerHP<G.playerMax-.5;default:return!0}}(e),a=function(e){let t=cC[e];return t?Math.round(t.base*t.mult**+(lC[e]||0)):1/0}(e),o=G.money>=a;return{id:e,name:t.name,desc:t.desc,level:n,max:t.max,repeat:!!t.repeat,price:a,maxed:r,available:i,affordable:o,canBuy:!r&&i&&o}}function dC(e){let t=uC(e);return!t||!t.canBuy?!1:(G.money-=t.price,lC[e]=t.level+1,function(e){switch(e){case`pistolDamage`:{let e=wx.getDef(`pistol`);e&&(e.damage+=6,wx.refresh());break}case`magSize`:{let e=wx.getDef(`pistol`),t=wx.getDef(`mg`),n=wx.getDef(`shotgun`);e&&(e.magSize+=3),t&&(t.magSize+=8),n&&(n.magSize+=1),wx.refresh();break}case`mg`:wx.unlock(`mg`);break;case`shotgun`:wx.unlock(`shotgun`);break;case`turret`:c9();break;case`mortar`:eC();break;case`tankCap`:G.tankCap+=20;break;case`sellRate`:G.sellRate+=2;break;case`bunkerRepair`:G.bunkerHP=u0(G.bunkerHP+40,0,G.bunkerMax);break;case`playerHeal`:G.playerHP=u0(G.playerHP+40,0,G.playerMax)}}(e),py.play(`buy`),!0)}var fC=null,pC=null,mC=null,hC=null,gC={},_C=!1;function vC(){for(let e in a6)a6[e]=!1;o6.down=!1}function yC(e){return e.repeat?`الاستخدامات: `+e.level:e.id===`mg`||e.id===`shotgun`?e.level>0?`مفتوح`:`مغلق`:e.id===`turret`?`المركّب: `+e.level+` / `+e.max:`المستوى `+e.level+` / `+e.max}function bC(){if(mC){let e=`$`+Math.floor(G.money).toLocaleString(`en-US`);mC._v!==e&&(mC._v=e,mC.textContent=e)}for(let e=0;e<sC.length;e++){let t=sC[e].id,n=gC[t],r=uC(t);if(!n||!r)continue;let i=yC(r);n.lvl._v!==i&&(n.lvl._v=i,n.lvl.textContent=i);let a=`$`+r.price.toLocaleString(`en-US`),o,s;n.price._v!==a&&(n.price._v=a,n.price.textContent=a),r.maxed?(o=`مكتمل`,s=!0):r.available?r.affordable?(o=`شراء`,s=!1):(o=`لا يكفي`,s=!0):(o=`غير متاح`,s=!0),n.btn._v!==o&&(n.btn._v=o,n.btn.textContent=o),n.btn.disabled!==s&&(n.btn.disabled=s)}}function xC(){if(G.shopOpen){fC&&fC.classList.add(`hidden`),G.shopOpen=!1,vC();try{d6()}catch{}}}function SC(){G.money=a5.money,G.totalEarned=a5.totalEarned,G.oil=a5.oil,G.oilStored=a5.oilStored,G.tankCap=a5.tankCap,G.sellRate=a5.sellRate,G.price=a5.price,function(){for(let e=0;e<sC.length;e++)lC[sC[e].id]=0;for(let e in o5){let t=wx.getDef(e),n=o5[e];t&&n&&(t.damage=n.damage,t.headMult=n.headMult,t.magSize=n.magSize,t.fireInterval=n.fireInterval,t.reloadTime=n.reloadTime,t.unlocked=n.unlocked)}wx.refresh()}(),_5(),c7(),d9(),tC(),bC()}var CC={reset:SC,closeShop:xC,getUpgrades:function(){let e=[];for(let t=0;t<sC.length;t++)e.push(uC(sC[t].id));return e},turrets:{addTurret:c9,count:l9,max:u9,reset:d9},mortar:{level:function(){return y9},upgrade:eC,reset:tC}};function wC(e){(function(e){(function(e){let t=((i5.floor+i5.peak)*.5-G.price)*i5.revert,n=(Math.random()-.5)*i5.vol;G.price=u0(G.price+(t+n)*e,i5.floor,i5.peak),(C5+=e)>=i5.sampleEvery&&(C5%=i5.sampleEvery,S5<i5.history?x5[S5++]=G.price:(x5.copyWithin(0,1),x5[i5.history-1]=G.price))})(e),function(e){let t=!1;if(G.oil>1e-4&&G.sellRate>0){let n=Math.min(G.oil,G.sellRate*e);if(n>0){G.oil-=n,G.oil<1e-6&&(G.oil=0);let e=n*G.price;G.money+=e,G.totalEarned+=e,t=!0}}G.oilStored=G.oil,T5>0&&(T5-=e),t&&T5<=0&&(py.play(`sale`),T5=i5.saleTickEvery)}(e),(w5-=e)<=0&&(w5=i5.redrawEvery,l7(),u7())})(e),function(e){if(!d5)return;(function(){let e=S3.aliveList;for(let t=0;t<e.length;t++){let n=e[t];n.active&&(n.dying?n._oilMark||(n._oilMark=!0,v5(n.pos.x,n.pos.z,n5[n.type]||2)):n._oilMark&&=!1)}})(),function(e){for(let t=0;t<f5.length;t++){let n=f5[t];if(n.t<=0)continue;if(n.t-=e,n.t<=0){n.t=0,n.sp.visible=!1;continue}let r=n.t/n.max;n.sp.material.opacity=.85*r;let i=.2*(.55+.45*r);n.sp.scale.set(i,i*1.3,1)}for(let t=0;t<m5.length;t++){let n=m5[t];if(n.t<=0)continue;if(n.t-=e,n.t<=0){n.t=0,n.mesh.visible=!1;continue}let r=1-n.t/n.max,i=.45+r*1.15;n.mesh.scale.set(i,1,i),n.mesh.material.opacity=.8*(1-r)}}(e);let t=J.pos.x,n=J.pos.z,r=r5.magnetRadius*r5.magnetRadius,i=r5.pickupRadius*r5.pickupRadius;for(let a=0;a<c5.length;a++){let o=c5[a];if(!o.active)continue;o.age+=e;let s=!1,c=t-o.x,l=n-o.z,u=c*c+l*l;if(u<r&&G.oil<G.tankCap&&u>1e-6){let r=Math.sqrt(u),i=Math.min(r,r5.magnetSpeed*e);o.x+=c/r*i,o.z+=l/r*i,s=i>1e-4,c=t-o.x,l=n-o.z}if(c*c+l*l<=i){let e=G.tankCap-G.oil;if(e>.001){let t=Math.min(o.amount,e);if(G.oil+=t,G.oilStored=G.oil,o.amount-=t,py.play(`pickup`),o.amount<=.001){b5(o.x,u5(o.x,o.z),o.z),o.active=!1,o.group.visible=!1;continue}}}let d=u5(o.x,o.z);o.group.position.set(o.x,d+.28+Math.sin(o.age*2.6+o.phase)*r5.bobAmp,o.z),o.blob.rotation.y+=e*1.6,o.blob.rotation.x=Math.sin(o.age*1.3+o.phase)*.25,s?(o.trailT-=e,o.trailT<=0&&(o.trailT=.045,y5(o.x,o.group.position.y-.06,o.z))):o.trailT=0}}(e),function(e){if(function(e){for(let t=0;t<T7.length;t++){let n=T7[t];n.t<=0||(n.t-=e,n.t<=0?(n.t=0,n.mesh.visible=!1):n.mesh.material.opacity=.85*(n.t/f7.tracerLife))}for(let t=0;t<E7.length;t++){let n=E7[t];n.visible&&(n._t-=e,n._t<=0?n.visible=!1:n.material.opacity=n._t/f7.flashLife)}}(e),!m7.length)return;r9+=e,n9>0&&(n9-=e);let t=J.pos.x,n=J.pos.z,r=f7.soundRange*f7.soundRange;for(let i=0;i<m7.length;i++){let a=m7[i];a.retargetT-=e,a.retargetT<=0&&(a.retargetT=f7.retargetEvery,a.target=m9(a));let o=a.target;o&&(!o.active||!o.alive||o.dying)&&(o=null),o||(a.target=null);let s=a.restYaw,c=0,l=!1,u=0;if(o){let e=o.pos.x-a.pos.x,t=o.pos.z-a.pos.z,n=Math.hypot(e,t);n<=f7.range?(l=!0,u=o.pos.y+o.height*.55,s=Math.atan2(-e,-t),c=u0(Math.atan2(u-(a.pos.y+.58),Math.max(.1,n)),-.9,1.1)):(o=null,a.target=null)}let d=1-Math.exp(-f7.turnRate*e);if(a.yaw+=p0(a.yaw,s)*d,a.pitch+=(c-a.pitch)*d,a.yawG.rotation.y=a.yaw,a.pitchG.rotation.x=a.pitch,a.sensorMat&&(a.sensorMat.emissiveIntensity=l?1.5+.55*Math.sin(r9*13):.75+.25*Math.sin(r9*2.2+a.pos.x)),a.recoil>.001?a.recoil*=Math.exp(-20*e):a.recoil=0,a.pitchG.position.z=a.recoil*.05,!l)a.fireT=0;else if(a.fireT-=e,a.fireT<=0&&(a.fireT=f7.fireInterval,i9.set(o.pos.x,u,o.pos.z),S3.damage(o,f7.damage,i9),a.recoil=1,a.muzzle.getWorldPosition(a9),h9(a9,i9),g9(a9),n9<=0)){let e=t-a.pos.x,i=n-a.pos.z;e*e+i*i<=r&&(py.play(`turret`),n9=f7.soundGap)}}}(e),function(e){if(!S9||(function(e){if(_S>0&&(_S-=e),tS&&nS&&rS){if(iS>0){iS=Math.max(0,iS-e);let t=1-iS/.24,n=t<.2?t/.2:1-(t-.2)/.8;tS.position.copy(nS).addScaledVector(rS,-.14*n)}else tS.position.copy(nS)}hS&&gS>0&&(gS-=e,hS.intensity=gS>0?gS/.3*100:0);for(let t=0;t<oS.length;t++){let n=oS[t];if(!n.active)continue;if(n.t-=e,n.t<=0){n.active=!1,n.sp.visible=!1;continue}n.sp.position.x+=n.vx*e,n.sp.position.y+=n.vy*e,n.sp.position.z+=n.vz*e;let r=1-n.t/n.max,i=K(n.s0,n.s1,r);n.sp.scale.set(i,i,1),n.sp.material.opacity=.55*(n.t/n.max)}for(let t=0;t<cS.length;t++){let n=cS[t];if(!n.active)continue;if(n.t-=e,n.t<=0){n.active=!1,n.mesh.visible=!1;continue}let r=1-n.t/n.max;n.mesh.scale.setScalar(.5+(n.radius-.5)*Math.sqrt(r)),n.mesh.material.opacity=.9*(n.t/n.max)}for(let t=0;t<uS.length;t++){let n=uS[t];n.active&&(n.t-=e,n.t<=0?(n.active=!1,n.mesh.visible=!1):(n.vy-=12*e,n.mesh.position.x+=n.vx*e,n.mesh.position.y+=n.vy*e,n.mesh.position.z+=n.vz*e,n.mesh.scale.setScalar(n.size*(n.t/.8))))}for(let t=0;t<fS.length;t++){let n=fS[t];n.active&&(n.t-=e,n.t<=0?(n.active=!1,n.mesh.visible=!1):n.mesh.material.opacity=.75*(n.t/8))}}(e),function(e){for(let t=0;t<aS.length;t++){let n=aS[t];if(!n.active)continue;n.t+=e/n.dur;let r=Math.min(1,n.t),i=K(n.from.x,n.to.x,r),a=K(n.from.z,n.to.z,r),o=K(n.from.y,n.to.y,r)+4*r*(1-r)*n.arcH;vS.set(i,o,a),n.group.position.copy(vS);let s=Math.min(1,r+.02);yS.set(K(n.from.x,n.to.x,s),K(n.from.y,n.to.y,s)+4*s*(1-s)*n.arcH,K(n.from.z,n.to.z,s)),yS.distanceToSquared(vS)>1e-6&&n.group.lookAt(yS),n.trailT-=e,n.trailT<=0&&(n.trailT=.055,nC(i,o,a,.3,.85,.8,.35,.25)),n.t>=1&&(n.active=!1,n.group.visible=!1,aC(n.to,n.tune))}}(e),y9<=0)||(b9>0&&(b9-=e),x9>0&&(x9-=e),b9>0||x9>0))return;let t=_9[y9-1];(function(e){xS.length=0,S3.forEachAlive(oC);let t=xS.length;if(!t)return!1;let n=e*e,r=-1,i=0;for(let e=0;e<t;e++){let a=xS[e],o=a.pos.x-T9,s=a.pos.z-eS;if(o*o+s*s>4225)continue;let c=0;for(let e=0;e<t;e++){let t=xS[e],r=t.pos.x-a.pos.x,i=t.pos.z-a.pos.z;r*r+i*i<=n&&c++}c>i&&(i=c,r=e)}return r<0?!1:(CS=xS[r].pos.x,wS=xS[r].pos.z,!0)})(t.radius)?(function(e,t,n){let r=null;for(let e=0;e<aS.length;e++)if(!aS[e].active){r=aS[e];break}r||=aS[mS++%aS.length],r.active=!0,r.t=0,r.dur=1.5,r.tune=e,r.trailT=0,r.from.set(T9+.46,E9+2,eS+1.02),r.to.set(t,w9(t,n),n),r.arcH=Math.max(1,r.from.y+14-(r.from.y+r.to.y)*.5),r.group.position.copy(r.from),r.group.visible=!0,iS=.24,nC(r.from.x,r.from.y,r.from.z,.35,.9,.6,.8,.3)}(t,CS,wS),b9=t.cooldown):x9=.5}(e)}function TC(){xC(),SC()}function EC(){G.shopOpen?xC():G.mode===`playing`&&function(){if(!(G.mode!==`playing`||G.shopOpen)){G.shopOpen=!0,vC();try{typeof document.exitPointerLock==`function`&&document.exitPointerLock()}catch{}fC&&fC.classList.remove(`hidden`),bC()}}()}function ew({scene:e,world:t}){g5({scene:e,groundHeight:t.groundHeight}),function(){E5={};let e=[`mktPrice`,`mktRange`,`mktTankTxt`,`mktTankFill`,`mktRate`,`mktMoney`,`mktEarned`,`mktStatus`];for(let t=0;t<e.length;t++)E5[e[t]]=document.getElementById(e[t]);e7=document.getElementById(`priceChart`),(t7=e7&&e7.getContext?e7.getContext(`2d`):null)&&(s7(),typeof window<`u`&&window.addEventListener&&window.addEventListener(`resize`,s7)),c7()}(),s9({scene:e,world:t}),ES({scene:e,world:t}),fC=document.getElementById(`shopPanel`),pC=document.getElementById(`shopItems`),mC=document.getElementById(`shopMoney`),hC=document.getElementById(`shopClose`),fC&&fC.addEventListener(`click`,e=>{e&&e.target===fC&&xC()}),hC&&hC.addEventListener(`click`,e=>{e&&e.stopPropagation&&e.stopPropagation(),xC()}),_C||function(){if(pC){for(let e=0;e<sC.length;e++){let t=sC[e],n=document.createElement(`div`);n.className=`shopItem`;let r=document.createElement(`h3`);r.textContent=t.name;let i=document.createElement(`div`);i.className=`shopDesc`,i.textContent=t.desc;let a=document.createElement(`div`);a.className=`shopMeta`;let o=document.createElement(`span`);o.className=`shopLvl`;let s=document.createElement(`b`);s.className=`shopPrice`,a.appendChild(o),a.appendChild(s);let c=document.createElement(`button`);c.type=`button`,c.className=`shopBuy`,c.addEventListener(`click`,e=>{e&&e.stopPropagation&&e.stopPropagation(),dC(t.id)&&bC()}),n.appendChild(r),n.appendChild(i),n.appendChild(a),n.appendChild(c),pC.appendChild(n),gC[t.id]={card:n,lvl:o,price:s,btn:c}}_C=!0}}(),bC(),SC(),hv({update:wC,onGameStart:TC,onShopToggle:EC})}var tw=new z,nw={x:0,z:0},rw={x:0,v:0};function iw(e,t,n,r,i){let a=e-n,o=Math.exp(-r*i),s=t+r*a;return rw.x=n+(a+s*i)*o,rw.v=(t-r*s*i)*o,rw}function aw(){typeof py.step==`function`&&py.step(`sand`)}var ow=!1;function sw(e){a6.ControlLeft||a6.ControlRight||a6.KeyC?J.crouching=!0:J.crouching&&function(){let e=W.bunker;if(Math.abs(J.pos.x)<e.halfLen&&Math.abs(J.pos.z)<e.radius){let t=Math.sqrt(Math.max(0,e.radius*e.radius-J.pos.z*J.pos.z));return J.pos.y+W.eyeHeight+.05<t}return!0}()&&(J.crouching=!1);let t=+!!J.crouching;J.crouchK=K(J.crouchK,t,1-Math.exp(-12*e)),Math.abs(J.crouchK-t)<.001&&(J.crouchK=t),J.eyeHeight=K(W.eyeHeight,W.crouchEyeHeight,J.crouchK);let n=(a6.KeyW||a6.ArrowUp?1:0)-(a6.KeyS||a6.ArrowDown?1:0),r=(a6.KeyD||a6.ArrowRight?1:0)-(a6.KeyA||a6.ArrowLeft?1:0),i=Math.sin(J.yaw),a=Math.cos(J.yaw);tw.set(-i*n+a*r,0,-a*n-i*r);let o=tw.lengthSq()>1e-4;o&&tw.normalize(),J.sprintBreakT>0&&(J.sprintBreakT=Math.max(0,J.sprintBreakT-e));let s=!!(a6.ShiftLeft||a6.ShiftRight),c=o&&s&&n>W.sprintMinForward&&!J.crouching&&J.adsK<.5&&J.sprintBreakT<=0;J.sprinting=c;let l=+!!c,u=e/W.sprintRamp;J.sprintK<l?J.sprintK=Math.min(l,J.sprintK+u):J.sprintK>l&&(J.sprintK=Math.max(l,J.sprintK-u)),J.sprinting!==ow&&(ow=J.sprinting,typeof py.breath==`function`&&py.breath(J.sprinting));let d=d0(0,1,J.sprintK),f=1-(1-r6.adsSpeed)*u0(J.adsK,0,1),p=1-(1-W.crouchSpeedMul)*J.crouchK,m=n<0||r!==0?W.strafeSpeedMul:1,h=K(W.walkSpeed,W.sprintSpeed,d)*f*p*m;if(J.jumpBufT>0&&(J.jumpBufT=Math.max(0,J.jumpBufT-e)),J.grounded?J.coyoteT=W.coyoteTime:J.coyoteT>0&&(J.coyoteT=Math.max(0,J.coyoteT-e)),J.jumpBufT>0&&(J.grounded||J.coyoteT>0)&&J.adsK<.5&&!o6.right&&(J.vy=W.jumpVel,J.grounded=!1,J.coyoteT=0,J.jumpBufT=0,J.groundV=0),J.grounded){if(o){let t=1-Math.exp(-W.accel*e);J.vel.x=K(J.vel.x,tw.x*h,t),J.vel.z=K(J.vel.z,tw.z*h,t)}else{let t=Math.hypot(J.vel.x,J.vel.z);if(t>1e-4){let n=Math.max(0,t-W.friction*e)/t;J.vel.x*=n,J.vel.z*=n}else J.vel.x=0,J.vel.z=0}}else if(o){let t=1-Math.exp(-W.accel*W.airControl*e);J.vel.x=K(J.vel.x,tw.x*h,t),J.vel.z=K(J.vel.z,tw.z*h,t)}let g=J.pos.x,_=J.pos.z;nw.x=g+J.vel.x*e,nw.z=_+J.vel.z*e,l3(nw,_,W.playerRadius),e>0&&(J.vel.x=(nw.x-g)/e*.6+J.vel.x*.4,J.vel.z=(nw.z-_)/e*.6+J.vel.z*.4),J.pos.x=nw.x,J.pos.z=nw.z;let v=Math.hypot(J.pos.x-g,J.pos.z-_),y=vv(J.pos.x,J.pos.z);if(J.grounded){if(J.pos.y-y>.5)J.grounded=!1,J.vy=0,J.groundV=0;else{let t=iw(J.pos.y,J.groundV,y,W.groundFollow,e);J.pos.y=t.x,J.groundV=t.v,J.vy=0}}if(!J.grounded&&(J.vy+=W.gravity*e,J.pos.y+=J.vy*e,J.pos.y<=y&&J.vy<=0)){let e=-J.vy;J.pos.y=y,J.vy=0,J.groundV=0,J.grounded=!0,e>1.5&&function(e){let t=u0(e/W.jumpVel,.35,1);J.landDip=-W.landingDip*t,J.landDipV=0,typeof py.thud==`function`?py.thud(e):typeof py.play==`function`&&py.play(`land`),function(e,t,n,r){l8.length&&E8({x:e,y:t+.04,z:n},1,.75*(r||1))}(J.pos.x,J.pos.y,J.pos.z,t)}(e)}if(J.landDip!==0||J.landDipV!==0){let t=4.6/Math.max(.05,W.landingDipTime),n=iw(J.landDip,J.landDipV,0,t,e);J.landDip=n.x,J.landDipV=n.v,Math.abs(J.landDip)<2e-4&&Math.abs(J.landDipV)<.002&&(J.landDip=0,J.landDipV=0)}let b=-u0(r,-1,1)*W.rollMax;J.roll=K(J.roll,b,1-Math.exp(-9*e));let x=e>0?v/e:0,S=J.grounded&&x>.4,C=K(W.strideWalk,W.strideSprint,d);if(S){let e=J.bobPhase+l0*v/C;for(;e>=l0;)e-=l0,J.stepSide=-J.stepSide,aw();J.bobPhase=e}let w=+!!S;J.bobAmp=K(J.bobAmp,w,1-Math.exp(-9*e));let T=1-(1-W.bobAdsMul)*u0(J.adsK,0,1),E=1-(1-W.bobCrouchMul)*J.crouchK,D=J.bobAmp*T*E,O=K(W.bobAmpWalk,W.bobAmpSprint,d)*D,k=J.bobPhase/l0,A=O/W.bobAmpWalk;J.bobY=-O*(k<.16?Math.sin(k/.16*Math.PI*.5):Math.cos((k-.16)/.84*Math.PI*.5));let j=Math.sin(k*Math.PI)*W.bobSway*A*J.stepSide;J.bobX=j,J.bobRoll=-(j/W.bobSway)*W.bobRoll;let M=W.fovBase+(W.fovSprint-W.fovBase)*d;J.fov=K(J.fov,M,1-Math.exp(-10*e)),J.damageT>0&&(J.damageT=Math.max(0,J.damageT-e))}var cw=!1,lw=!1,uw=!1;function dw(){for(let e in a6)a6[e]=!1;o6.down=!1}function fw(){G.mode===`over`&&(lw=cw=!1,CC.closeShop(),dw(),J.pos.set(0,vv(0,15.5),15.5),J.vel.set(0,0,0),J.yaw=0,J.pitch=0,J.bobAmp=0,J.bobPhase=0,J.fov=W.fovBase,J.sprinting=!1,J.recoil=0,J.recoilApplied=0,J.shake=0,J.vy=0,J.grounded=!0,J.coyoteT=0,J.jumpBufT=0,J.groundV=0,J.landDip=0,J.landDipV=0,J.crouching=!1,J.crouchK=0,J.eyeHeight=W.eyeHeight,J.sprintK=0,J.sprintBreakT=0,J.sprinting=!1,J.roll=0,J.bobPhase=0,J.bobAmp=0,J.bobX=0,J.bobY=0,J.bobRoll=0,J.stepSide=1,J.damageT=0,J.damageDir=0,ow=!1,G.time=0,G.kills=0,G.wave=0,G.bunkerHP=G.bunkerMax,G.playerHP=G.playerMax,f6())}function pw(){if(cw)return;if(G.playerHP<=0||G.bunkerHP<=0){(function(){if(cw)return;cw=!0;let e=function(){let e=G.bunkerHP<=0,t=G.playerHP<=0,n=`سقطت في المعركة`;return e&&t?n=`دُمّر المخبأ وسقطت`:e&&(n=`دُمّر المخبأ`),{waves:Math.max(0,G.wave-+!!S3.isWaveActive()),waveReached:G.wave,kills:G.kills,earned:G.totalEarned,time:G.time,reason:n}}();G.mode=`over`,dw(),CC.closeShop();try{typeof document.exitPointerLock==`function`&&document.exitPointerLock()}catch{}(function(e){let t=(e,t)=>{let n=document.getElementById(e);n&&(n.textContent=t)};t(`goReason`,e.reason||``),t(`goWave`,`وصلت إلى الموجة: `+Math.max(0,e.waveReached|0));let n=Math.max(0,e.waves|0),r=Math.max(0,e.kills|0),i=Math.max(0,e.earned||0),a=Math.max(0,e.time||0),o=[],s=(e,t,n)=>{let r=document.getElementById(e);r&&(r.textContent=n(0),o.push({el:r,val:t,fmt:n}))};s(`goWaves`,n,e=>String(Math.round(e))),s(`goKills`,r,e=>String(Math.round(e))),s(`goEarned`,i,e=>`$`+Math.floor(e).toLocaleString(`en-US`)),s(`goTime`,a,e=>T3(e)),function(e,t){if(e6(),typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||typeof requestAnimationFrame!=`function`){for(let t=0;t<e.length;t++)e[t].el.textContent=e[t].fmt(e[t].val);return}let n=typeof performance<`u`?performance.now():Date.now(),r=i=>{let a=Math.min(1,Math.max(0,(i-n)/t)),o=1-(1-a)**3;for(let t=0;t<e.length;t++){let n=e[t];n.el.textContent=n.fmt(n.val*o)}if(a<1)E3=requestAnimationFrame(r);else{E3=0;for(let t=0;t<e.length;t++)e[t].el.textContent=e[t].fmt(e[t].val)}};E3=requestAnimationFrame(r)}(o,1100),w3.over&&w3.over.classList.remove(`hidden`)})(e),py.play(`gameover`)})();return}let e=!!a6.KeyN,t=e&&!lw;lw=e,t&&(X.active||X.breakT<=0||n3()>0||(X.breakT=0,o3(X.number+1)))}var mw=0,hw=0;function gw(e,t){let n=J.bobY,r=J.bobX,i=J.roll+J.bobRoll;J.shake>.001?(mw=(Math.random()-.5)*J.shake*.25,hw=(Math.random()-.5)*J.shake*.25,J.shake=Math.max(0,J.shake-e*2.4)):(hw=mw=0,J.shake=0),t.position.set(J.pos.x+r*Math.cos(J.yaw),J.pos.y+J.eyeHeight+n+J.landDip+hw,J.pos.z-r*Math.sin(J.yaw)),t.rotation.set(J.pitch+mw,J.yaw,i),Math.abs(t.fov-J.fov)>.01&&(t.fov=J.fov,t.updateProjectionMatrix()),function(e){if(!ov)return;let t=performance.now()*.001,n=Math.min(.1,Math.max(0,t-dv));if(dv=t,uv+=n,ov.position.copy(e.position),sv&&sv.lookAt(e.position),cv&&(cv.uniforms.uTime.value=uv),lv.length){let e=uv*.6;for(let t=0;t<lv.length;t++){let n=lv[t],r=n.userData.baseX+e;r=((r+700)%1400+1400)%1400-700,n.position.x=r}}}(t)}var _w={},vw=0;function yw(e){return _w[e]||(_w[e]=document.getElementById(e)),_w[e]}function bw(){let e=G.money,t=e-vw;G.mode===`playing`&&!G.shopOpen&&t>.25&&function(e){let t=yw(`money`);if(!t||!t.parentElement||t.parentElement.querySelectorAll(`.moneyFloat`).length>=3)return;let n=document.createElement(`span`);n.className=`moneyFloat`,n.setAttribute(`dir`,`ltr`),n.textContent=`+$`+Math.max(1,Math.round(e)).toLocaleString(`en-US`),n.addEventListener(`animationend`,()=>{n.parentNode&&n.parentNode.removeChild(n)}),t.parentElement.appendChild(n),setTimeout(()=>{n.parentNode&&n.parentNode.removeChild(n)},1400)}(t),vw=e;let n=yw(`money`);n._v!==G.money&&(n._v=G.money,n.textContent=`$`+Math.floor(G.money).toLocaleString(`en-US`));let r=yw(`hudOil`),i=Math.floor(G.oil);r._v!==i&&(r._v=i,r.textContent=String(i));let a=yw(`bunkerFill`),o=u0(G.bunkerHP/G.bunkerMax,0,1)*100;a._v!==o&&(a._v=o,a.style.width=o+`%`,yw(`bunkerTxt`).textContent=Math.max(0,Math.ceil(G.bunkerHP))+` / `+G.bunkerMax);let s=yw(`healthFill`),c=u0(G.playerHP/G.playerMax,0,1)*100;s._v!==c&&(s._v=c,s.style.width=c+`%`,yw(`healthTxt`).textContent=Math.max(0,Math.ceil(G.playerHP))+` / `+G.playerMax);let l=G.playerMax>0&&G.playerHP/G.playerMax<=.35,u=G.bunkerMax>0&&G.bunkerHP/G.bunkerMax<=.3,d=yw(`healthRow`);d&&d._warn!==l&&(d._warn=l,d.classList.toggle(`warn`,l));let f=yw(`bunkerRow`);f&&f._warn!==u&&(f._warn=u,f.classList.toggle(`warn`,u));let p=yw(`dangerVignette`);if(p){let e=G.mode===`playing`&&!G.shopOpen,t=e&&l?`player`:e&&u?`bunker`:``;p._cls!==t&&(p._cls=t,p.classList.toggle(`player`,t===`player`),p.classList.toggle(`bunker`,t===`bunker`));let n=0;if(t){let e=typeof performance<`u`&&performance.now?performance.now():Date.now();n=Math.round((.3+.22*Math.sin(e*.006))*100)/100}p._op!==n&&(p._op=n,p.style.opacity=String(n))}let m=G.mode===`playing`&&!G.shopOpen,h=yw(`damageArc`);if(h){let e=m?J.damageT:0,t=e>0?Math.round(Math.min(1,e/.8)*100)/100:0;h._op!==t&&(h._op=t,h.style.opacity=String(t));let n=Math.round(J.damageDir*100)/100;h._dir!==n&&(h._dir=n,h.style.transform=`rotate(${n}rad)`)}let g=yw(`sprintVignette`);if(g){let e=m?Math.round(u0(J.sprintK,0,1)*.65*100)/100:0;g._op!==e&&(g._op=e,g.style.opacity=String(e))}let _=yw(`heartbeatVignette`);if(_){let e=m&&G.playerHP>0&&G.playerHP<30;_._beat!==e&&(_._beat=e,_.classList.toggle(`on`,e))}}var xw=function(e){let t=null;try{t=new r0({antialias:!0,powerPreference:`high-performance`})}catch{return s0(`تعذر تشغيل الرسوميات (WebGL). جرّب متصفحًا أحدث أو فعّل تسارع العتاد.`),null}return c0(t,1.5),t.shadowMap.enabled=!0,t.shadowMap.type=2,t.outputColorSpace=ft,t.toneMapping=4,t.toneMappingExposure=o0.exposure,e.appendChild(t.domElement),t.domElement.addEventListener(`contextmenu`,e=>e.preventDefault()),t}(document.body);xw&&function(e){let t=new yi;t.background=a0.clone(),t.fog=new vi(a0,o0.fogNear,o0.fogFar);let n=new ff(W.fovBase,window.innerWidth/window.innerHeight,.08,1400);n.rotation.order=`YXZ`,function(e,t){let n=new Ed(o0.hemiSky,o0.hemiGround,o0.hemiIntensity);e.add(n);let r=i0.clone().multiplyScalar(110).add(new z(0,26,0)),i=new _f(0xffb070,2.6);i.position.copy(r),i.target.position.set(0,0,0),i.castShadow=!0,i.shadow.mapSize.set(o0.shadowMapSize,o0.shadowMapSize);let a=i.shadow.camera,o=o0.shadowExtent;a.near=10,a.far=260,a.left=-o,a.right=o,a.top=o,a.bottom=-o,a.updateProjectionMatrix(),i.shadow.bias=-8e-4,i.shadow.normalBias=.03,e.add(i,i.target);let s=new _f(o0.fillColor,o0.fillIntensity);s.position.set(o0.fillPos[0],o0.fillPos[1],o0.fillPos[2]),s.target.position.set(0,0,0),s.castShadow=!1,e.add(s,s.target);let c=o0.entranceLight,l=new mf(c.color,c.intensity,c.distance,2);l.position.set(c.pos[0],c.pos[1],c.pos[2]),l.castShadow=!1,e.add(l);let u=null;t&&(u=function(e){let t=new yi,n=new td({side:1,depthWrite:!1,toneMapped:!1,uniforms:{uTop:{value:new B(3089254)},uMid:{value:new B(0xd2567d)},uHorizon:{value:new B(0xff9a5e)},uGround:{value:new B(8014900)},uSunColor:{value:new B(0xffe2b4)},uSunDir:{value:i0.clone()}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.28, h));
        sky = mix(sky, uTop, smoothstep(0.24, 0.85, h));
        vec3 col = mix(uGround, sky, smoothstep(-0.12, 0.02, h));
        float sd = max(dot(d, uSunDir), 0.0);
        col += uSunColor * pow(sd, 22.0) * 0.9;
        col += uSunColor * pow(sd, 180.0) * 3.0;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),r=new V(new _u(18,32,16),n);t.add(r);let i=new V(new _u(1.4,16,10),new Ss({toneMapped:!1}));i.material.color.setRGB(7,5,3.2),i.position.copy(i0).multiplyScalar(16),t.add(i);let a=new um(e),o=a.fromScene(t,.035,.1,100);return a.dispose(),r.geometry.dispose(),n.dispose(),i.geometry.dispose(),i.material.dispose(),o}(t),e.environment=u.texture,e.environmentIntensity=o0.envIntensity);let d=r.clone().negate().normalize(),f=new z().crossVectors(d,new z(0,1,0)).normalize(),p=new z().crossVectors(f,d).normalize(),m=new z,h=o0.shadowSnap,g=!1;return e.onBeforeRender=(t,n,a)=>{if(!a)return;g||(g=!0,e.traverse(e=>{let t=e.material;if(!t)return;let n=Array.isArray(t)?t:[t];for(let e of n)e&&e.isMeshStandardMaterial&&!e.userData.envTuned&&(e.userData.envTuned=!0,e.envMapIntensity=e.userData.envIntensity==null?e.metalness>.3?o0.envIntensityMetal:o0.envIntensityMatte:e.userData.envIntensity,u&&(e.envMap=u.texture),e.needsUpdate=!0)}));let o=a.position,s=o.x*f.x+o.y*f.y+o.z*f.z,c=o.x*p.x+o.y*p.y+o.z*p.z,l=o.x*d.x+o.y*d.y+o.z*d.z;m.copy(f).multiplyScalar(Math.round(s/h)*h).addScaledVector(p,Math.round(c/h)*h).addScaledVector(d,l),i.position.copy(m).add(r),i.target.position.copy(m),i.updateMatrixWorld(),i.target.updateMatrixWorld()},{hemi:n,sunLight:i,fillLight:s,entranceLight:l,envRT:u}}(t,e),function(e){ov=new ui,ov.name=`skyRig`,cv=new td({side:1,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uTop:{value:new B(3089254)},uMid:{value:new B(0xd2567d)},uHorizon:{value:new B(0xff9a5e)},uSunColor:{value:new B(0xffd49a)},uSunDir:{value:i0.clone()},uTime:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vDir;

      float hash13(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        // below the horizon: fog-coloured haze so no dark gap shows
        vec3 col = mix(uHorizon, uMid, smoothstep(0.01, 0.26, h));
        col = mix(col, uTop, smoothstep(0.22, 0.82, h));
        col = mix(uHorizon, col, smoothstep(-0.08, 0.02, h));
        // faint stars in the upper dome (hash sparkle above h > 0.45)
        if (h > 0.45) {
          vec3 sp = d * 170.0;
          vec3 cell = floor(sp);
          vec3 fp = fract(sp) - 0.5;
          float rnd = hash13(cell);
          float starOn = step(0.9935, rnd);
          float tw = 0.65 + 0.35 * sin(uTime * (1.2 + rnd * 4.0) + rnd * 60.0);
          float core = 1.0 - smoothstep(0.02, 0.34, length(fp));
          float star = starOn * core * tw * smoothstep(0.45, 0.78, h);
          col += vec3(1.0, 0.94, 0.86) * star * 0.5;
        }
        // warm scatter around the sun
        float sd = max(dot(d, uSunDir), 0.0);
        col += uSunColor * pow(sd, 9.0) * 0.42;
        col += uSunColor * pow(sd, 70.0) * 0.9;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});let t=new V(new _u(900,40,24),cv);t.renderOrder=-10,t.frustumCulled=!1,ov.add(t);let n=i0.clone().multiplyScalar(640);sv=new V(new _l(52,40),new Ss({map:y0(256,256,(e,t,n)=>{e.clearRect(0,0,t,n);let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,246,216,1)`),r.addColorStop(.78,`rgba(255,242,206,1)`),r.addColorStop(.885,`rgba(255,250,226,1)`),r.addColorStop(.935,`rgba(255,255,246,1)`),r.addColorStop(.968,`rgba(255,244,214,0.92)`),r.addColorStop(1,`rgba(255,226,180,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),color:0xffffff,transparent:!0,fog:!1,toneMapped:!1,depthWrite:!1})),sv.renderOrder=-9,sv.position.copy(n),ov.add(sv);let r=new hs(new ts({map:y0(256,256,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,245,215,1)`),r.addColorStop(.16,`rgba(255,220,150,0.95)`),r.addColorStop(.38,`rgba(255,160,80,0.42)`),r.addColorStop(.7,`rgba(255,110,70,0.12)`),r.addColorStop(1,`rgba(255,90,60,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),color:0xffc98a,transparent:!0,depthWrite:!1,blending:2,fog:!1,toneMapped:!1,opacity:.95}));r.position.copy(n),r.scale.set(620,620,1),r.renderOrder=-8,ov.add(r);let i=[{x:-300,y:205,z:-560,sx:560,sy:140,color:0xffb48a,opacity:.5,seed:3},{x:320,y:250,z:-500,sx:480,sy:120,color:0xffa3a8,opacity:.42,seed:5},{x:-460,y:175,z:180,sx:520,sy:130,color:0xffc09a,opacity:.34,seed:7},{x:400,y:215,z:320,sx:500,sy:125,color:0xd89ad0,opacity:.32,seed:9},{x:40,y:310,z:520,sx:620,sy:150,color:0xff9e8c,opacity:.36,seed:11}];lv=[];for(let e of i){let t=new hs(new ts({map:fv(e.seed),color:e.color,transparent:!0,opacity:e.opacity,depthWrite:!1,fog:!1,toneMapped:!1}));t.position.set(e.x,e.y,e.z),t.scale.set(e.sx,e.sy,1),t.renderOrder=-7,t.userData.baseX=e.x,ov.add(t),lv.push(t)}return e.add(ov),uv=0,dv=performance.now()*.001,{rig:ov,dome:t,sunDisc:sv,glow:r}}(t);let r=function(e){var t;(function(e){let t=new hu(760,760,150,150);t.rotateX(-Math.PI/2);let n=t.attributes.position,r=new Float32Array(n.count*3),i=new B(0xa9683f),a=new B(0xd69a62),o=new B(0xf3c68d),s=new B(0xb98254),c=new B(0xc07a52),l=new B;for(let e=0;e<n.count;e++){let t=n.getX(e),u=n.getZ(e),d=Math.hypot(t,u),f=vv(t,u)+(d<40?0:Math.sin(t*.7+u*1.3)*.08);n.setY(e,f);let p=d0(-2.4,3.4,_v(t,u));l.copy(i).lerp(a,d0(0,.45,p)).lerp(o,d0(.55,1,p));let m=1-d0(18,34,d);l.lerp(s,m*.55),l.lerp(c,d0(120,320,d)*.7),r[e*3]=l.r,r[e*3+1]=l.g,r[e*3+2]=l.b}t.setAttribute(`color`,new Ea(r,3)),t.computeVertexNormals();let u=g0(`sand`,()=>{let e=_0(512,512),t=_0(512,512),n=_0(512,512),r=e.getContext(`2d`),i=t.getContext(`2d`),a=n.getContext(`2d`),o=r.createImageData(512,512),s=i.createImageData(512,512),c=a.createImageData(512,512),l=x0(512,4,4,1101),u=x0(512,8,3,2203),d=f0(3301),f=[184,158,126],p=[240,222,196];for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=e*512+t,r=n*4,i=l[n],a=u[n],m=d(),h=(l[(e+37)%512*512+(t+113)%512]-.5)*2.4,g=.5+.5*Math.sin(m0*(3*t+13*e)/512+h),_=w0(.38+(i-.5)*.95+(a-.5)*.32+(m-.5)*.2+(g-.5)*.14);o.data[r]=T0(f[0],p[0],_),o.data[r+1]=T0(f[1],p[1],_),o.data[r+2]=T0(f[2],p[2],_),o.data[r+3]=255,C0(s,r,.5+(g-.5)*.34+(m-.5)*.3+(a-.5)*.28),C0(c,r,.87+(m-.5)*.08+(a-.5)*.12+(g-.5)*.05)}r.putImageData(o,0,0),i.putImageData(s,0,0),a.putImageData(c,0,0);let m=f0(5511);for(let e=0;e<520;e++){let e=m()*512,t=m()*512,n=.6+m()*1.8,a=m()<.78,o=a?`rgba(${88+m()*26|0},${52+m()*18|0},${30+m()*14|0},${.35+m()*.4})`:`rgba(244,222,186,${.3+m()*.3})`;S0(r,512,512,e,t,e=>{e.fillStyle=o,e.beginPath(),e.arc(0,0,n,0,m0),e.fill()}),S0(i,512,512,e,t,e=>{e.fillStyle=a?`rgba(30,30,30,0.35)`:`rgba(230,230,230,0.3)`,e.beginPath(),e.arc(0,0,n,0,m0),e.fill()})}return{map:v0(e,{srgb:!0,repeat:!0,aniso:8}),bumpMap:v0(t,{srgb:!1,repeat:!0,aniso:4}),roughnessMap:v0(n,{srgb:!1,repeat:!0,aniso:4})}}),d=o0.sandRepeat;for(let e of[u.map,u.bumpMap,u.roughnessMap])e.repeat.set(d,d);let f=new H({vertexColors:!0,map:u.map,bumpMap:u.bumpMap,bumpScale:.45,roughnessMap:u.roughnessMap,roughness:1,metalness:0});f.color.setRGB(1.45,1.65,1.85);let p=new V(t,f);p.receiveShadow=!0,p.name=`dunes`,e.add(p)})(e),function(e){let t=ev();t.map.repeat.set(1,1),t.bumpMap.repeat.set(1,1),t.roughnessMap.repeat.set(1,1);let n=new H({map:t.map,bumpMap:t.bumpMap,bumpScale:.6,roughnessMap:t.roughnessMap,roughness:.95,metalness:0,flatShading:!0,color:0xc09a78});n.userData.envIntensity=o0.envIntensityMatte,function(e){let t=o0.grassCount,n=new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0,0,0,-.5,0,0,.5,0,1,.5,0,1,-.5]),r=new Float32Array([0,.35,1,0,.35,1,0,.35,1,0,.35,1,1,.35,0,1,.35,0,1,.35,0,1,.35,0]),i=new Float32Array([0,0,1,0,1,1,0,1,0,0,1,0,1,1,0,1]),a=[0,1,2,0,2,3,4,5,6,4,6,7],o=new _o;o.setAttribute(`position`,new Ea(n,3)),o.setAttribute(`normal`,new Ea(r,3)),o.setAttribute(`uv`,new Ea(i,2)),o.setIndex(a),o.computeBoundingSphere();let s=new H({map:g0(`grassTuft`,()=>y0(128,128,(e,t,n)=>{e.clearRect(0,0,t,n);let r=f0(13101),i=[`#b89a5e`,`#c9ad70`,`#9e8450`,`#d2b97e`,`#8a7344`];e.lineCap=`round`;for(let a=0;a<17;a++){let a=t*.5+(r()-.5)*46,o=(r()-.5)*104,s=a+o,c=10+r()*48,l=a+o*(.25+r()*.3),u=56+r()*18;e.strokeStyle=i[r()*i.length|0],e.lineWidth=2.2+r()*1.8,e.beginPath(),e.moveTo(a,n-2),e.quadraticCurveTo(l,u,s,c),e.stroke(),e.lineWidth=1.1,e.beginPath(),e.moveTo(l+(s-l)*.35,u+(c-u)*.35),e.lineTo(s,c),e.stroke(),r()<.3&&(e.fillStyle=`#dcc48a`,e.beginPath(),e.ellipse(s,c,2.2,4.2,Math.atan2(c-u,s-l)+Math.PI/2,0,m0),e.fill())}})),alphaTest:.42,side:2,roughness:1,metalness:0});s.userData.envIntensity=o0.envIntensityMatte;let c=new Cc(o,s,t),l=f0(7101),u=new sr,d=new dn,f=new _r,p=new z,m=new z,h=new B,g=0,_=0;for(;g<t&&_++<t*12;){let e=l()*l0,t=11+73*l()**.62,n=Math.cos(e)*t,r=Math.sin(e)*t;if(!bv(n,r)||t<24&&l()<.68)continue;let i=(t<24?.22:.28)+l()*.26,a=i*(1.7+l()*.9);f.set((l()-.5)*.16,l()*l0,(l()-.5)*.16),d.setFromEuler(f),p.set(n,vv(n,r)-.02,r),m.set(a,i,a),u.compose(p,d,m),c.setMatrixAt(g,u),h.setRGB(.86+l()*.28,.84+l()*.26,.78+l()*.22),c.setColorAt(g,h),g++}c.count=g,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1,c.name=`grassTufts`,e.add(c)}(e),function(e,t){let n=o0.pebbleCount,r=new Cc(new xl(1,0),t,n),i=f0(7207),a=new sr,o=new dn,s=new _r,c=new z,l=new z,u=new B,d=0,f=0;for(;d<n&&f++<n*10;){let e=i()*l0,t=9.5+74*i()**.7,n=Math.cos(e)*t,f=Math.sin(e)*t;if(!bv(n,f))continue;let p=.07+i()**1.6*.17;s.set(i()*.6,i()*l0,i()*.6),o.setFromEuler(s),c.set(n,vv(n,f)+p*.22,f),l.set(p*(.8+i()*.4),p*(.5+i()*.3),p*(.8+i()*.4)),a.compose(c,o,l),r.setMatrixAt(d,a);let m=.82+i()*.3;u.setRGB(m,m*.97,m*.93),r.setColorAt(d,u),d++}r.count=d,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=!1,r.receiveShadow=!0,r.frustumCulled=!1,r.name=`pebbles`,e.add(r)}(e,n),function(e){let t=o0.oilStainCount,n=new _l(1,18);n.rotateX(-Math.PI/2);let r=new H({color:1450008,roughness:.25,metalness:.28,transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});r.userData.envIntensity=.9;let i=new Cc(n,r,t),a=f0(7333),o=new sr,s=new dn,c=new _r,l=new z,u=new z,d=[];for(let e=0;e<11;e++){let e=a()*l0,t=2.6+a()*6;d.push({x:W.tank.pos.x+Math.cos(e)*t,z:W.tank.pos.z+Math.sin(e)*t,s:.34+a()*.95})}for(let e=11;e<t;e++){let e=0,t=0;for(let n=0;n<10&&(e=-11.5+a()*16.5,t=-4.5+a()*13,Math.abs(e)<7.4&&Math.abs(t)<5.5);n++);d.push({x:e,z:t,s:.3+a()*.8})}for(let e=0;e<t;e++){let t=d[e];c.set(0,a()*l0,0),s.setFromEuler(c),l.set(t.x,vv(t.x,t.z)+.014+e*2e-4,t.z),u.set(t.s,1,t.s*(.7+a()*.5)),o.compose(l,s,u),i.setMatrixAt(e,o)}i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,i.renderOrder=0,i.name=`oilStains`,e.add(i)}(e),function(e){let t=new iu([[.2,15.9],[-.5,14.3],[-1.2,12.6],[-1,10.9],[-.1,9.6],[.9,8.4],[1.4,7]].map(([e,t])=>new z(e,0,t))),n=[],r=[],i=new z,a=new z,o=new z;for(let e=-1;e<=1;e+=2){let s=n.length/3;for(let r=0;r<=40;r++){let s=r/40;t.getPointAt(s,i),t.getTangentAt(s,a),o.set(-a.z,0,a.x).normalize();for(let t=-1;t<=1;t+=2){let r=e*.74+t*.17,a=i.x+o.x*r,s=i.z+o.z*r;n.push(a,vv(a,s)+.022,s)}}for(let e=0;e<40;e++){let t=s+e*2,n=t+1,i=t+2,a=t+3;r.push(t,n,i,n,a,i)}}let s=new _o;s.setAttribute(`position`,new no(n,3)),s.setIndex(r),s.computeVertexNormals(),s.computeBoundingSphere();let c=new V(s,new Ss({color:4861466,transparent:!0,opacity:.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));c.name=`tireTracks`,c.renderOrder=0,e.add(c)}(e)}(e),function(e){let t=[{x:0,z:0,sx:30,sz:15.2},{x:W.tank.pos.x,z:W.tank.pos.z,sx:8.8,sz:8.8},{x:W.mortarPos.x,z:W.mortarPos.z,sx:3.6,sz:3.6}],n=o0.turretPadRadius;for(let e of o0.turretAngles)t.push({x:Math.cos(e)*n,z:Math.sin(e)*n,sx:2.1,sz:2.1});e.add(yv(t,`structureAO`))}(e),function(e){let t=f0(4242),n=new ui;n.name=`mountains`;let r=new H({vertexColors:!0,roughness:1,metalness:0,flatShading:!0});r.userData.envIntensity=o0.envIntensityMatte;for(let e=0;e<30;e++){let i=e/30*l0+(t()-.5)*.16,a=265+t()*120,o=48+t()*85,s=new V(xv(t,38+t()*52,o,9+(t()*5|0)),r);s.position.set(Math.cos(i)*a,2,Math.sin(i)*a),s.rotation.y=t()*l0,n.add(s)}for(let e=0;e<9;e++){let i=e/9*l0+.35+(t()-.5)*.3,a=250+t()*80,o=26+t()*34,s=16+t()*18,c=new V(Sv(t,s,s*(1.5+t()*.5),o,7+(t()*3|0)),r);c.position.set(Math.cos(i)*a,o*.5+3,Math.sin(i)*a),c.rotation.y=t()*l0,n.add(c)}e.add(n)}(e);let{dust:n}=(t=f0(1337),function(e,t){let n=new ui;n.name=`cacti`;let r=new vl(1,1.06,1,8,1,!1),i=new vl(1,1,1,7,1,!1),a=new _u(1,8,6),o=g0(`cactus`,()=>{let e=_0(256,256),t=_0(256,256),n=e.getContext(`2d`),r=t.getContext(`2d`),i=n.createImageData(256,256),a=r.createImageData(256,256),o=x0(256,4,3,12101),s=f0(12107),c=[38,78,46],l=[96,142,84];for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=e*256+t,r=n*4,u=(.5+.5*Math.cos(t/256*m0*8))**.75,d=.86+(o[n]-.5)*.4+(s()-.5)*.08;i.data[r]=T0(c[0],l[0],u)*d,i.data[r+1]=T0(c[1],l[1],u)*d,i.data[r+2]=T0(c[2],l[2],u)*d,i.data[r+3]=255,C0(a,r,.18+u*.74+(o[n]-.5)*.1)}n.putImageData(i,0,0),r.putImageData(a,0,0);let u=f0(12143);for(let e=0;e<8;e++){let t=e/8*256;for(let i=0;i<16;i++){let a=(i+.2+e%2*.5)*16+(u()-.5)*3,o=t+(u()-.5)*2.4;S0(n,256,256,o,a,e=>{e.fillStyle=`rgba(226,214,158,${.45+u()*.3})`,e.beginPath(),e.arc(0,0,1.15,0,m0),e.fill()}),S0(r,256,256,o,a,e=>{e.fillStyle=`rgba(255,255,255,0.6)`,e.beginPath(),e.arc(0,0,1.4,0,m0),e.fill()})}}return{map:v0(e,{srgb:!0,repeat:!0,aniso:8}),bumpMap:v0(t,{srgb:!1,repeat:!0,aniso:4})}}),s=new H({map:o.map,bumpMap:o.bumpMap,bumpScale:.55,roughness:.85,metalness:0,color:0xffffff});s.userData.envIntensity=o0.envIntensityMatte;let c=[],l=[],u=[],d=new sr,f=new sr,p=new sr,m=new dn,h=new _r,g=new z,_=new z,v=f0(907);for(let e=0;e<52;e++){let e=t()*l0,n=34+t()*48,r=Math.cos(e)*n,i=Math.sin(e)*n,a=vv(r,i),o=t()*l0;h.set(0,o,0),m.setFromEuler(h),d.compose(g.set(r,a-.08,i),m,_.set(1,1,1));let s=.8+v()*.34,y=new B(s*(.92+v()*.14),s*(.96+v()*.1),s*(.86+v()*.16)),b=2.5+t()*2.2,x=.24+t()*.12;m.identity(),f.compose(g.set(0,b/2,0),m,_.set(x,b,x)),c.push({matrix:p.multiplyMatrices(d,f).clone(),color:y}),f.compose(g.set(0,b,0),m,_.set(x,x*.7,x)),u.push({matrix:p.multiplyMatrices(d,f).clone(),color:y});let S=1+ +(t()<.55);for(let e=0;e<S;e++){let e=t()<.5?-1:1,n=b*(.38+t()*.22),r=x*(.62+t()*.16),i=.5+t()*.35,a=.7+t()*.8;h.set(0,0,e*Math.PI/2),m.setFromEuler(h),f.compose(g.set(e*(x+i*.5-.06),n,0),m,_.set(r,i,r)),l.push({matrix:p.multiplyMatrices(d,f).clone(),color:y}),m.identity(),f.compose(g.set(e*(x+i-.08),n+a*.5-.02,0),m,_.set(r,a,r)),l.push({matrix:p.multiplyMatrices(d,f).clone(),color:y}),f.compose(g.set(e*(x+i-.08),n+a-.02,0),m,_.set(r,r*.7,r)),u.push({matrix:p.multiplyMatrices(d,f).clone(),color:y})}}return n.add(Cv(r,s,c,`cactusTrunks`,!0)),n.add(Cv(i,s,l,`cactusArms`,!0)),n.add(Cv(a,s,u,`cactusCaps`,!1)),e.add(n),n}(e,t),function(e,t){let n=new ui;n.name=`rocks`;let r=ev();r.map.repeat.set(1,1),r.bumpMap.repeat.set(1,1),r.roughnessMap.repeat.set(1,1);let i=new H({map:r.map,bumpMap:r.bumpMap,bumpScale:.9,roughnessMap:r.roughnessMap,roughness:.95,metalness:0,flatShading:!0,vertexColors:!0,color:0xba9272});i.userData.envIntensity=o0.envIntensityMatte;let a=function(){let e=new xl(1,0),t=e.attributes.position,n=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=wv(Math.round(r*1e3)/1e3,Math.round(i*1e3)/1e3,Math.round(a*1e3)/1e3),s=o<.34,c=s?.8:.97+(o-.34)*.12;t.setXYZ(e,r*c,i*c,a*c);let l=(s?.46:.86)+(i>.25?.1:0);n[e*3]=l,n[e*3+1]=l,n[e*3+2]=l}return e.setAttribute(`color`,new Ea(n,3)),e.computeVertexNormals(),e}(),o=[],s=[],c=f0(911);for(let e=0;e<32;e++){let e=t()*l0,n=31+t()*52,r=Math.cos(e)*n,i=Math.sin(e)*n,a=.45+t()*1.4,l=a*(.8+t()*.5),u=a*(.55+t()*.5),d=a*(.8+t()*.5),f=new _r(t()*.6,t()*l0,t()*.6),p=new dn().setFromEuler(f),m=new sr().compose(new z(r,vv(r,i)+a*.28,i),p,new z(l,u,d)),h=.82+c()*.3;o.push({matrix:m,color:new B(h,h*.96,h*.92)}),a>.78&&s.push({x:r,z:i,sx:a*2.7,sz:a*2.7})}let l=e.getObjectByName(`pebbles`);l&&(l.parent&&l.parent.remove(l),l.geometry.dispose(),l.material.dispose());let u=(e,t)=>{if(Math.abs(e)<9.8&&Math.abs(t)<7.4)return!1;let n=e-W.tank.pos.x,r=t-W.tank.pos.z;if(n*n+r*r<5.2*5.2)return!1;let i=e-W.mortarPos.x,a=t-W.mortarPos.z;return!(i*i+a*a<4)},d=f0(7207),f=0,p=0;for(;f<o0.pebbleCount&&p++<o0.pebbleCount*10;){let e=d()*l0,t=9.5+74*d()**.7,n=Math.cos(e)*t,r=Math.sin(e)*t;if(!u(n,r))continue;let i=.07+d()**1.6*.17,a=new _r(d()*.6,d()*l0,d()*.6),s=new dn().setFromEuler(a),c=new sr().compose(new z(n,vv(n,r)+i*.22,r),s,new z(i*(.8+d()*.4),i*(.5+d()*.3),i*(.8+d()*.4))),l=.82+d()*.3;o.push({matrix:c,color:new B(l,l*.97,l*.93)}),f++}if(n.add(Cv(a,i,o,`rocksAndPebbles`,!0)),s.length){let e=yv(s,`rockAO`);n.add(e)}e.add(n)}(e,t),{dust:function(e){let t=Tv(e,{count:o0.dust.count,box:o0.dust.box,yMin:.2,yMax:11,size:o0.dust.size,opacity:o0.dust.opacity,color:0xffd7a8,speedMin:.5,speedMax:1.5,bob:.8,name:`dust`}),n=Tv(e,{count:o0.motes.count,box:o0.motes.box,yMin:.6,yMax:14,size:o0.motes.size,opacity:o0.motes.opacity,color:0xffe2b8,speedMin:.16,speedMax:.42,bob:.35,name:`sunMotes`}),r=[t,n],i=0;function a(e,t,n,r){let{positions:a,phases:o,speeds:s,box:c}=e,l=e.activeCount;for(let e=0;e<l;e++){let l=e*3;a[l]+=(.5+s[e]*.7)*t,a[l+1]+=Math.sin(o[e]+i*.8)*.16*t,a[l+2]+=.22*s[e]*t;let u=a[l]-n;u<-c?a[l]+=c*2:u>c&&(a[l]-=c*2);let d=a[l+2]-r;d<-c?a[l+2]+=c*2:d>c&&(a[l+2]-=c*2)}e.geo.attributes.position.needsUpdate=!0}return{points:t.points,motes:n.points,update(e,t,n){i+=e;for(let i of r)a(i,e,t,n)},setDensity(e){let t=e<.1?.1:e>1?1:e;for(let e of r){let n=Math.max(1,Math.floor(e.count*t));e.activeCount=n,e.geo.setDrawRange(0,n)}}}}(e)}),{group:r}=function(e){let t=new ui;t.name=`bunker`;let n=W.bunker.radius,r=W.bunker.halfLen*2,i=E0(),a=ev(),o=rv(),s=tv(),c=new H({...Ev(i,4,3),bumpScale:.025,color:0xa38c78,metalness:.45,roughness:.62,side:2,vertexColors:!0});c.userData.envIntensity=.55;let l=new vl(n,n,r,32,1,!0,0,Math.PI);l.rotateZ(Math.PI/2);{let e=l.attributes.position,t=new Float32Array(e.count*3);for(let n=0;n<e.count;n++){let r=e.getY(n),i=e.getX(n),a=e.getZ(n),o=(.4+.6*d0(0,1.9,r))*(.94+.06*Math.sin(i*1.7+a*.9));t[n*3]=o,t[n*3+1]=o*.95,t[n*3+2]=o*.9}l.setAttribute(`color`,new Ea(t,3))}let u=new V(l,c);u.castShadow=!0,u.receiveShadow=!0,t.add(u);let d=new H({...Ev(i,2,1),bumpScale:.02,color:5456954,metalness:.6,roughness:.55}),f=new H({map:ey(),color:0xffffff,roughness:.72,metalness:.15});for(let e=0;e<=8;e++){let i=e===0||e===8,a=new yu(n+.04,i?.22:.11,6,28,Math.PI);a.rotateY(Math.PI/2);let o=new V(a,i?f:d);o.position.x=-r/2+e/8*r,o.castShadow=!0,t.add(o)}for(let e=1;e<8;e++){let i=e/8*Math.PI,a=new V(new hl(r,.06,.14),d);a.position.set(0,Math.sin(i)*(n+.03),Math.cos(i)*(n+.03)),a.rotation.x=-Math.atan2(Math.sin(i),Math.cos(i)),t.add(a)}let p=new H({...Ev(i,1,1),color:6444363,metalness:.5,roughness:.6});for(let e of[-4.4,4.2]){let r=new V(new hl(1,.32,.8),p);r.position.set(e,n+.18,-1.2),r.rotation.x=.26,r.castShadow=!0,t.add(r)}let m=new H({color:3813417,metalness:.5,roughness:.6}),h=ey();h.repeat.set(24,1);let g=new H({map:h,roughness:.7,metalness:.1});for(let e of[-1,1]){let i=new V(new hl(r+.4,.34,.42),m);i.position.set(0,.17,e*(n-.05)),i.castShadow=!0,i.receiveShadow=!0,t.add(i);let a=new V(new hl(r+.42,.08,.44),g);a.position.set(0,.3,e*(n-.05)),t.add(a)}let _=new H({...Ev(a,5,2),bumpScale:.01,color:9077626,roughness:.92}),v=new V(new hl(r-.3,.12,9.6),_);v.position.y=.06,v.receiveShadow=!0,t.add(v);let y=new V(new _l(2,24),new H({color:3095084,roughness:.9}));y.rotation.x=-Math.PI/2,y.position.y=.125,t.add(y);let b=new H({color:1121043,roughness:.18,metalness:.35,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});b.userData.envIntensity=1.1;let x=[[-3.2,1.8,.9,.55,.4],[2.4,-1.1,1.2,.7,1.2],[4.8,1.4,.7,.5,2.3],[-1,-2.8,1,.45,.8]],S=new _l(1,18);S.rotateX(-Math.PI/2);let C=new Cc(S,b,x.length),w=new sr,T=new dn,E=new _r,D=new z,O=new z;for(let e=0;e<x.length;e++){let[t,n,r,i,a]=x[e];E.set(0,a,0),T.setFromEuler(E),D.set(t,.127,n),O.set(r,1,i),w.compose(D,T,O),C.setMatrixAt(e,w)}C.instanceMatrix.needsUpdate=!0,C.renderOrder=1,t.add(C);let k=new H({...Ev(o,1.4,1.4),bumpScale:.02,color:0xa07a52,roughness:.85}),A=new Ss({map:ty(`AMMO`),transparent:!0,depthWrite:!1,toneMapped:!1}),j=new Ss({map:ty(`OIL`,{color:`#c8f0a0`}),transparent:!0,depthWrite:!1,toneMapped:!1}),M=new Ss({map:ty(`ذخيرة`,{color:`#ffe8b4`,rtl:!0,font:`900 66px Tahoma, Arial, sans-serif`}),transparent:!0,depthWrite:!1,toneMapped:!1}),N=[{x:-5.4,y:.55,z:-2.8,s:1,mat:A},{x:-5.2,y:1.35,z:-2.9,s:.75,mat:j},{x:5.5,y:.5,z:2.7,s:.9,mat:M},{x:5.15,y:1.27,z:2.55,s:.62,mat:A}],P=new hl(1,1,1);for(let e of N){let n=new V(P,k);n.position.set(e.x,e.y+.12,e.z),n.scale.setScalar(e.s),n.rotation.y=(e.x+e.z)*.13,n.castShadow=!0,n.receiveShadow=!0;let r=new V(new hu(e.s*.72,e.s*.4),e.mat);r.position.set(0,.03,.505),n.add(r),t.add(n)}let ee=new H({...Ev(i,2,1),color:5205591,metalness:.45,roughness:.55}),te=new vl(.34,.34,.9,12);for(let[e,n]of[[5.6,-2.6],[5.1,-3.1],[-5.7,2.6]]){let r=new V(te,ee);r.position.set(e,.45+.12,n),r.castShadow=!0,t.add(r)}let ne=new H({...Ev(o,2,1),bumpScale:.015,color:0xa07850,roughness:.85}),F=new ui;F.position.set(-.8,0,-4.55);for(let e of[1.35,1.95]){let t=new V(new hl(3.6,.07,.4),ne);t.position.set(0,e,.22),t.castShadow=!0,F.add(t);for(let t of[-1.55,0,1.55]){let n=new V(new hl(.06,.3,.34),ne);n.position.set(t,e-.18,.2),F.add(n)}}let re=[new H({color:8219210,roughness:.6}),new H({color:5201992,roughness:.6}),new H({color:9062964,roughness:.6})],ie=new vl(.075,.075,.22,8);[[-1.3,1.5,.2],[-.95,1.49,.26],[-.55,1.51,.18],[.5,1.5,.24],[1.1,2.1,.2],[1.45,2.12,.3],[.2,2.1,.22],[-1.2,2.11,.25]].forEach(([e,t,n],r)=>{let i=new V(ie,re[r%re.length]);i.position.set(e,t+.11,.22+n-.15),i.castShadow=!0,F.add(i)}),t.add(F);let ae=new ui;ae.position.set(3.7,.12,-3.5),ae.rotation.y=.12;let oe=new H({...Ev(i,1,1),color:4866104,metalness:.5,roughness:.55}),se=new H({...Ev(s,3,1.5),bumpScale:.015,color:0x9a9274,roughness:.95});for(let e of[-.92,.92]){let t=new V(new hl(.06,.36,.82),oe);t.position.set(e,.18,0),t.castShadow=!0,ae.add(t)}let ce=new V(new hl(2,.16,.82),se);ce.position.set(0,.42,0),ce.castShadow=!0,ce.receiveShadow=!0,ae.add(ce);let le=new V(new hl(.42,.12,.56),se);le.position.set(.74,.55,0),le.rotation.z=-.06,le.castShadow=!0,ae.add(le),t.add(ae);let ue=new ui;ue.position.set(1.75,1.95,-4.62),ue.rotation.x=.08;let de=new H({...Ev(o,1,1),color:6967608,roughness:.85}),fe=new V(new hl(1.9,1.42,.06),de);fe.castShadow=!0,ue.add(fe);let pe=new V(new hu(1.76,1.28),new H({map:y0(256,192,(e,t,n)=>{let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#d9b47c`),r.addColorStop(1,`#bd925e`),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(70,45,25,0.22)`,e.lineWidth=1;for(let r=0;r<=t;r+=24)e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke();for(let r=0;r<=n;r+=24)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke();e.strokeStyle=`rgba(120,78,42,0.55)`;for(let n=0;n<7;n++){e.lineWidth=1.4,e.beginPath();for(let r=0;r<=t;r+=6){let t=22+n*25+Math.sin(r*.035+n*.9)*9+Math.sin(r*.08+n)*3;r===0?e.moveTo(r,t):e.lineTo(r,t)}e.stroke()}for(let[t,n]of[[62,62],[186,120],[96,148]]){let r=e.createRadialGradient(t,n,2,t,n,26);r.addColorStop(0,`rgba(34,58,32,0.8)`),r.addColorStop(1,`rgba(34,58,32,0)`),e.fillStyle=r,e.beginPath(),e.ellipse(t,n,28,18,.3,0,l0),e.fill()}e.strokeStyle=`rgba(60,35,18,0.75)`,e.setLineDash([4,4]),e.lineWidth=2,e.beginPath(),e.moveTo(128,176),e.quadraticCurveTo(120,140,128,104),e.stroke(),e.setLineDash([]),e.fillStyle=`#b03a2a`,e.fillRect(121,97,14,14),e.fillStyle=`rgba(58,32,16,0.85)`,e.font=`bold 12px Arial, sans-serif`,e.textAlign=`left`,e.fillText(`SECTOR 7 — OIL FIELD`,9,16),e.font=`10px Arial, sans-serif`,e.fillText(`N`,t-15,16),e.beginPath(),e.moveTo(t-12,22),e.lineTo(t-15,34),e.lineTo(t-9,34),e.closePath(),e.fill(),e.strokeStyle=`rgba(80,52,28,0.35)`,e.lineWidth=1,e.beginPath(),e.moveTo(t/2,0),e.lineTo(t/2+3,n),e.stroke(),e.beginPath(),e.moveTo(0,n/2),e.lineTo(t,n/2-2),e.stroke()}),roughness:.9}));pe.position.z=.034,ue.add(pe);let me=new H({color:0xc2352a,roughness:.45,metalness:.3}),he=new _u(.028,8,6);for(let[e,t]of[[-.38,.28],[.42,-.1],[-.12,-.32]]){let n=new V(he,me);n.position.set(e,t,.06),ue.add(n)}t.add(ue);let ge=new H({color:4012082,metalness:.65,roughness:.5,side:2}),_e=new H({color:1841173,roughness:.8}),ve=new H({color:0xffe6bc,emissive:0xffc47a,emissiveIntensity:2.6,roughness:.4}),ye=new vl(.016,.016,1,5),be=new yl(.34,.24,12,1,!0),xe=new _u(.075,8,6);for(let[e,r,i]of[[-4.6,0,3.55],[0,0,3.6],[4.6,0,3.55]]){let a=Math.sqrt(Math.max(.2,n*n-r*r)),o=Math.max(.1,a-i-.16),s=new V(ye,_e);s.scale.set(1,o,1),s.position.set(e,i+.16+o*.5,r),t.add(s);let c=new V(be,ge);c.position.set(e,i+.16,r),c.castShadow=!1,t.add(c);let l=new V(xe,ve);l.position.set(e,i,r),t.add(l)}let Se=new H({color:1906708,roughness:.85});function Ce(e){let n=new V(new bu(new iu(e.map(e=>new z(e[0],e[1],e[2]))),36,.022,5,!1),Se);t.add(n)}Ce([[-7.1,5.3,1.2],[-3.5,((e,t)=>[e-t*.45,4.75,e-t*.55])(5.3,.55)[0],1.15],[0,4.75,1.2],[3.5,4.82,1.25],[7.1,5.3,1.2]]),Ce([[-7.1,4.9,-1.7],[-3.4,4.45,-1.72],[0,4.25,-1.7],[3.6,4.5,-1.68],[7.1,4.9,-1.7]]),Ce([[-2.2,4.75,-3.3],[-2.1,4.35,-1.6],[-1.9,4.15,.2],[-1.7,4.35,1.8],[-1.4,4.8,3.3]]);let we=Math.sqrt(n*n-12.25),Te=y0(512,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.font=`900 92px Arial Black, Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=10,e.strokeStyle=`rgba(30,14,8,0.9)`,e.strokeText(`OIL CO.`,t/2,n/2+4),e.fillStyle=`#ffb347`,e.fillText(`OIL CO.`,t/2,n/2+4)}),Ee=new H({...Ev(i,2,1),color:5128248,metalness:.55,roughness:.55}),et=new V(new hl(5.5,1.55,.09),Ee);et.position.set(0,3.5,we-.01),et.rotation.x=-Math.atan2(3.5,we),et.castShadow=!0,t.add(et);let tt=new H({map:Te,emissiveMap:Te,emissive:0xffffff,emissiveIntensity:.78,color:0xffffff,transparent:!0,depthWrite:!1,roughness:.6}),nt=new V(new hu(5.2,1.3),tt);nt.position.set(0,3.5,we+.055),nt.rotation.x=-Math.atan2(3.5,we),t.add(nt);let rt=y0(512,96,(e,t,n)=>{e.clearRect(0,0,t,n),e.direction=`rtl`,e.font=`900 66px Tahoma, Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=8,e.strokeStyle=`rgba(30,14,8,0.9)`,e.strokeText(`شركة النفط`,t/2,n/2+4),e.fillStyle=`#ffcf6b`,e.fillText(`شركة النفط`,t/2,n/2+4)}),it=2.62,at=Math.sqrt(n*n-it*it),ot=new V(new hl(3.55,.78,.07),Ee);ot.position.set(0,it,at-.01),ot.rotation.x=-Math.atan2(it,at),t.add(ot);let st=new H({map:rt,emissiveMap:rt,emissive:0xffffff,emissiveIntensity:.72,transparent:!0,depthWrite:!1,roughness:.6}),ct=new V(new hu(3.3,.62),st);ct.position.set(0,it,at+.055),ct.rotation.x=-Math.atan2(it,at),t.add(ct);let I=new H({...Ev(i,1,1),color:4078134,metalness:.6,roughness:.5}),lt=new H({color:0xffe9c0,emissive:0xffd18a,emissiveIntensity:2.8,roughness:.3}),ut=new Ss({map:y0(32,64,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(255,214,150,0.85)`),r.addColorStop(.55,`rgba(255,190,110,0.28)`),r.addColorStop(1,`rgba(255,170,80,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),color:0xffd9a0,transparent:!0,opacity:.16,blending:2,depthWrite:!1,side:2,toneMapped:!1,fog:!1}),dt=new yl(1.35,4.2,16,1,!0);for(let e of[-1,1]){let n=e*(r/2+.16),i=new V(new hl(.24,.3,.38),I);i.position.set(n,4.55,0),i.rotation.z=e*-.35,t.add(i);let a=new V(new hu(.3,.2),lt);a.position.set(n+e*.13,4.5,0),a.rotation.y=e*Math.PI/2,t.add(a);let o=new V(dt,ut);o.position.set(n+e*2.15,3.55,0),o.rotation.z=e*(Math.PI/2-.38),o.renderOrder=6,t.add(o)}let ft=new mf(0xffa050,42,26,2);ft.position.set(-4.6,3.5,0),t.add(ft);let L=new mf(0xffb060,22,18,2);return L.position.set(4.6,3.5,0),t.add(L),e.add(t),{group:t}}(e),{group:i}=function(e){let t=new ui;t.name=`oilTank`;let n=E0(),r=new H({...ny(n,6,2),bumpScale:.025,color:0xb08a6c,metalness:.45,roughness:.56});r.userData.envIntensity=.55;let i=new H({map:function(){let e=y0(256,32,(e,t,n)=>{e.fillStyle=`#5d4436`,e.fillRect(0,0,t,n);let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(20,14,10,0.55)`),r.addColorStop(.22,`rgba(150,128,110,0.25)`),r.addColorStop(.78,`rgba(120,96,78,0.2)`),r.addColorStop(1,`rgba(15,10,8,0.6)`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`rgba(22,16,12,0.75)`,e.fillRect(0,15,t,2);for(let n=0;n<16;n++){let r=8+n*16;for(let n of[0,-t,t]){let i=r+n;if(i<-6||i>t+6)continue;let a=e.createRadialGradient(i-.8,8.2,0,i,9,3.4);a.addColorStop(0,`rgba(214,198,180,0.95)`),a.addColorStop(.6,`rgba(104,86,72,0.95)`),a.addColorStop(1,`rgba(26,20,16,0.9)`),e.fillStyle=a,e.beginPath(),e.arc(i,9,3.3,0,l0),e.fill();let o=e.createRadialGradient(i-.8,23.2,0,i,24,3.4);o.addColorStop(0,`rgba(214,198,180,0.95)`),o.addColorStop(.6,`rgba(104,86,72,0.95)`),o.addColorStop(1,`rgba(26,20,16,0.9)`),e.fillStyle=o,e.beginPath(),e.arc(i,24,3.3,0,l0),e.fill()}}e.fillStyle=`rgba(120,56,26,0.32)`;for(let t=0;t<9;t++)e.fillRect(12+t*29,12,4,20)});return e.wrapS=or,e.wrapT=or,e.repeat.set(6,1),e.needsUpdate=!0,e}(),color:0xffffff,metalness:.55,roughness:.5,side:2}),a=new H({...ny(n,2,1),bumpScale:.015,color:9271394,metalness:.6,roughness:.45}),o=new H({color:3813417,metalness:.5,roughness:.6}),s=new H({...ny(n,1,1),color:6969416,metalness:.65,roughness:.45}),c=new V(new vl(2.1,2.1,4.4,24),r);c.position.y=2.35,c.castShadow=!0,c.receiveShadow=!0,t.add(c);let l=new V(new _u(2.1,24,10,0,l0,0,Math.PI/2),r);l.position.y=4.550000000000001,l.castShadow=!0,t.add(l);let u=new V(new vl(2.2800000000000002,2.38,.3,24),new H({color:4865075,roughness:.9}));u.position.y=.15,u.castShadow=!0,u.receiveShadow=!0,t.add(u);for(let e of[.95,2.35,3.75]){let n=new V(new vl(2.125,2.125,.2,24,1,!0),i);n.position.y=e,t.add(n)}let d=new Ss({map:y0(64,256,(e,t,n)=>{e.clearRect(0,0,t,n);let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(132,62,28,0.85)`),r.addColorStop(.4,`rgba(104,48,22,0.55)`),r.addColorStop(1,`rgba(70,32,14,0)`),e.fillStyle=r,e.beginPath(),e.ellipse(t/2,n*.45,t*.42,n*.45,0,0,l0),e.fill(),e.fillStyle=`rgba(60,28,12,0.55)`,e.fillRect(t*.44,6,3,n*.75)}),transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!0});for(let e=0;e<7;e++){let n=-1+e*.34,r=new V(new hu(.34+e%3*.12,1.4+e%4*.4),d);r.position.set(Math.sin(n)*2.12,1.75+e%3*.55,Math.cos(n)*2.12),r.rotation.y=n,t.add(r)}let f=new V(new vl(.42,.46,.22,14),s);f.position.set(0,6.630000000000001,0),f.castShadow=!0,t.add(f);let p=new V(new vl(.5,.5,.07,14),i);p.position.set(0,6.7700000000000005,0),t.add(p);let m=new V(new yu(.12,.025,5,10,Math.PI),o);m.position.set(0,6.82,0),t.add(m);let h=new V(new yu(1.806,.035,5,26,Math.PI*1.15),o);h.rotation.x=Math.PI/2,h.rotation.z=-.5,h.position.y=4.95,t.add(h);for(let e=0;e<=4;e++){let n=-.5+e/4*Math.PI*1.15,r=new V(new vl(.028,.028,.5,6),o);r.position.set(Math.cos(n)*1.806,4.7,Math.sin(n)*1.806),t.add(r)}for(let e of[-.28,.28]){let n=new V(new hl(.06,4.9,.06),i);n.position.set(e,2.6,2.2600000000000002),n.castShadow=!0,t.add(n)}for(let e=0;e<10;e++){let n=new V(new hl(.56,.05,.05),i);n.position.set(0,.5+e*.48,2.2600000000000002),t.add(n)}let g=new ui;g.position.set(Math.sin(.62)*2.15,2.58,Math.cos(.62)*2.15),g.rotation.y=.62;let _=new V(new vl(.35,.35,.08,18),s);_.rotation.x=Math.PI/2,g.add(_);let v=new V(new hu(.62,.62),new Ss({map:y0(128,128,(e,t,n)=>{let r=t/2,i=n/2;e.fillStyle=`#2a2520`,e.fillRect(0,0,t,n),e.fillStyle=`#e8e0c8`,e.beginPath(),e.arc(r,i,50,0,l0),e.fill(),e.strokeStyle=`#3a3228`,e.lineWidth=3,e.beginPath(),e.arc(r,i,50,0,l0),e.stroke();for(let t=0;t<=10;t++){let n=Math.PI*5/6+t/10*(Math.PI*4/3),a=t%5==0?34:39;e.strokeStyle=`#2a221a`,e.lineWidth=t%5==0?2.4:1.4,e.beginPath(),e.moveTo(r+Math.cos(n)*a,i+Math.sin(n)*a),e.lineTo(r+Math.cos(n)*46,i+Math.sin(n)*46),e.stroke()}e.fillStyle=`#3a2a1a`,e.font=`bold 10px Arial, sans-serif`,e.textAlign=`center`,e.fillText(`OIL`,r,i+26),e.font=`8px Arial, sans-serif`,e.fillText(`0`,r-30,i+34),e.fillText(`100`,r+27,i+34),e.fillStyle=`#3a2a1a`,e.beginPath(),e.arc(r,i,4,0,l0),e.fill()}),toneMapped:!1}));v.position.z=.045,g.add(v);let y=new ui;y.position.z=.055;let b=new Ss({color:0xb52a1c,toneMapped:!1}),x=new V(new hl(.022,.26,.01),b);x.position.y=.11,y.add(x),g.add(y);let S=new V(new yu(.34,.03,6,20),s);S.position.z=.035,g.add(S),t.add(g),v.onBeforeRender=()=>{let e=Math.max(.001,G.tankCap||.001),t=u0((G.oil||0)/e,0,1);y.rotation.z=Math.PI*2/3-Math.PI*4/3*t};let C=y0(256,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.font=`900 88px Arial Black, Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=9,e.strokeStyle=`rgba(25,12,6,0.9)`,e.strokeText(`OIL`,t/2,n/2+4),e.fillStyle=`#ffcf6b`,e.fillText(`OIL`,t/2,n/2+4)}),w=new V(new hu(1.9,.95),new Ss({map:C,transparent:!0,depthWrite:!1,toneMapped:!1}));w.position.set(.2,3.1,2.15),w.rotation.y=.09,t.add(w);let T=new V(new vl(.22,.22,4.6,12),a);T.rotation.z=Math.PI/2,T.position.set(4.2,1.55,.85),T.castShadow=!0,t.add(T);let E=new V(new vl(.22,.22,1.2,12),a);E.position.set(1.9000000000000001,1,.85),t.add(E);let D=new V(new vl(.14,.14,4.4,10),a);D.rotation.z=Math.PI/2,D.position.set(4.05,.55,-.7),t.add(D);let O=new vl(.32,.32,.09,12),k=new vl(.22,.22,.08,12);for(let e of[3,4.2,5.4,6.25]){let n=new V(O,s);n.rotation.z=Math.PI/2,n.position.set(e,1.55,.85),t.add(n)}for(let e of[2.9000000000000004,5]){let n=new V(k,s);n.rotation.z=Math.PI/2,n.position.set(e,.55,-.7),t.add(n)}let A=new V(O,s);A.position.set(2.7,1.55,.85),t.add(A);let j=new H({color:0xb03a2a,metalness:.4,roughness:.5}),M=new V(new yu(.3,.05,6,14),j);M.position.set(4.1,1.95,.85),M.rotation.x=Math.PI/2,t.add(M);for(let e=0;e<4;e++){let n=new V(new hl(.56,.035,.035),j);n.position.set(4.1,1.95,.85),n.rotation.set(0,e*Math.PI/4,Math.PI/2),t.add(n)}let N=new V(new vl(.06,.06,.12,8),j);N.position.set(4.1,1.95,.85),N.rotation.x=Math.PI/2,t.add(N);for(let e of[3.3,5.5]){let n=new V(new hl(.22,1.3,.5),o);n.position.set(e,.65,.85),n.castShadow=!0,t.add(n)}let P=new H({color:1186322,roughness:.12,metalness:.35,transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});P.userData.envIntensity=1.2;let ee=new V(new _l(.78,20),P);ee.rotation.x=-Math.PI/2,ee.position.set(4.1,.03,.85),ee.scale.set(1.15,1,.78),ee.renderOrder=1,t.add(ee);let te=new V(new hu(.1,1.65),new Ss({color:1317394,transparent:!0,opacity:.72,depthWrite:!1}));return te.position.set(2.13,1.15,.85),te.rotation.y=Math.PI/2,t.add(te),t.position.copy(W.tank.pos),e.add(t),{group:t}}(e),a={groundHeight:vv,duneHeight:_v,bunkerGroup:r,tankGroup:i,mortarPos:W.mortarPos.clone(),mortarGroup:null,turretAnchors:[],dust:n};return function(e,t){let n=f0(2027),r=new ui;r.name=`defenses`,function(e,t){let n=new gl(.36,.85,4,8);n.rotateZ(Math.PI/2);let r=tv(),i=r.bumpMap.clone();i.repeat.set(2,1),i.needsUpdate=!0;let a=r.roughnessMap?r.roughnessMap.clone():null;a&&(a.repeat.set(2,1),a.needsUpdate=!0);let o=new H({map:function(){let e=tv(),t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`);n.drawImage(e.map.image,0,0,256,256),n.strokeStyle=`rgba(58,40,24,0.75)`,n.lineWidth=3,n.beginPath(),n.moveTo(128,0),n.lineTo(128,256),n.stroke(),n.strokeStyle=`rgba(224,204,168,0.6)`,n.lineWidth=1.4;for(let e=4;e<256;e+=16)n.beginPath(),n.moveTo(120,e),n.lineTo(136,e+4),n.stroke();n.strokeStyle=`rgba(50,34,20,0.45)`,n.lineWidth=5,n.beginPath(),n.moveTo(0,8),n.lineTo(256,8),n.moveTo(0,248),n.lineTo(256,248),n.stroke();let r=new dl(t);return r.colorSpace=ft,r.wrapS=r.wrapT=or,r.repeat.set(2,1),r.anisotropy=4,r.needsUpdate=!0,r}(),bumpMap:i,bumpScale:.02,roughnessMap:a,roughness:1,metalness:0,color:0xffffff});o.userData.envIntensity=.12;let s=[],c=new li,l=(e,n,r,i,a,o,l,u)=>{c.position.set(e,n,r),c.rotation.set(0,i,a),c.scale.set(o,l,u),c.updateMatrix(),s.push({matrix:c.matrix.clone(),tint:.82+t()*.26})};ry.forEach(([e,n],r)=>{for(let r=0;r<2;r++){let i=9.05+r*.42,a=15-r,o=r===0?.33:.95;for(let s=0;s<a;s++){let c=e+(s+(r?.5:0))/a*(n-e);if(c>n)continue;let u=-c+Math.PI/2+(t()-.5)*.18,d=(t()-.5)*.08,f=.94+t()*.16,p=.9+t()*.18,m=.9+t()*.18;l(Math.cos(c)*i,o,Math.sin(c)*i,u,d,f,p,m)}}let i=[.06,.15,.24,.76,.85,.94];for(let r=0;r<i.length;r++){let a=e+i[r]*(n-e),o=-a+Math.PI/2+(t()-.5)*.16;l(Math.cos(a)*9.89,1.55,Math.sin(a)*9.89,o,(t()-.5)*.07,.92+t()*.14,.88+t()*.16,.88+t()*.16)}let a=r===0?[.035,.985]:[.02,.97];for(let r of a){let i=e+r*(n-e),a=-i+Math.PI/2+(t()-.5)*.3;l(Math.cos(i)*9.2,.13,Math.sin(i)*9.2,a,.08,1.3+t()*.25,.3+t()*.1,1+t()*.2)}});let u=new Cc(n,o,s.length),d=new B;for(let e=0;e<s.length;e++){u.setMatrixAt(e,s[e].matrix);let t=s[e].tint;d.setRGB(t,t*.96,t*.86),u.setColorAt(e,d)}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,u.name=`sandbags`,e.add(u);let f=new yl(.52,.3,10),p=new H({color:0xc9a878,roughness:1}),m=[];ry.forEach(([e,t],n)=>{let r=n===0?[.035,.985]:[.02,.97];for(let n of r){let r=e+n*(t-e);m.push({x:Math.cos(r)*9.02,z:Math.sin(r)*9.02})}});let h=new Cc(f,p,m.length);for(let e=0;e<m.length;e++)c.position.set(m[e].x,.15,m[e].z),c.rotation.set(0,t()*l0,0),c.scale.set(.85+t()*.35,.85+t()*.3,.85+t()*.35),c.updateMatrix(),h.setMatrixAt(e,c.matrix);h.instanceMatrix.needsUpdate=!0,h.castShadow=!1,h.receiveShadow=!0,h.frustumCulled=!1,e.add(h)}(r,n),function(e,t){let n=new H({...iy(rv(),1,2),bumpScale:.015,color:9072208,roughness:.95}),r=new hl(.13,1.35,.13),i=10.4,a=[new H({color:9071186,metalness:.55,roughness:.65}),new H({color:7624255,metalness:.55,roughness:.68})],o=new H({color:8018500,metalness:.5,roughness:.62}),s=[],c=[],l=new li;ry.forEach(([n,r],o)=>{let u=Math.max(8,Math.round((r-n)*i/1.1));for(let e=0;e<=u;e++){let a=n+e/u*(r-n);l.position.set(Math.cos(a)*i,.66,Math.sin(a)*i),l.rotation.set((t()-.5)*.09,t()*.5,(t()-.5)*.14),l.scale.set(1,1,1),l.updateMatrix(),s.push(l.matrix.clone())}let d=[.19+t()*.03,.2+t()*.03];for(let t=0;t<2;t++){let[s,c]=t===0?[.62,0]:[1.12,2.1],l=[];for(let e=0;e<=110;e++){let a=n+e/110*(r-n),o=Math.sin(a*46+c)*d[t],u=i+Math.cos(a*46+c)*d[t];l.push(new z(Math.cos(a)*u,s+o,Math.sin(a)*u))}let u=new V(new bu(new iu(l),150,.022,4,!1),a[(o+t)%2]);e.add(u)}for(let e=0;e<34;e++){let a=n+(e+.5)/34*(r-n);l.position.set(Math.cos(a)*(i+.2*Math.cos(a*46)),.62+Math.sin(a*46)*.2,Math.sin(a)*(i+.2*Math.cos(a*46))),l.rotation.set(t()*2,a,t()*2),l.scale.set(1,1,1),l.updateMatrix(),c.push(l.matrix.clone())}});let u=new Cc(r,n,s.length);for(let e=0;e<s.length;e++)u.setMatrixAt(e,s[e]);u.instanceMatrix.needsUpdate=!0,u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,u.name=`wirePosts`,e.add(u);let d=new Cc(new hl(.16,.02,.02),o,c.length);for(let e=0;e<c.length;e++)d.setMatrixAt(e,c[e]);d.instanceMatrix.needsUpdate=!0,d.castShadow=!1,d.frustumCulled=!1,e.add(d)}(r,n);let i=new H({...iy(E0(),1,1),color:5591630,metalness:.7,roughness:.45}),a=new vl(.52,.6,.2,14);return[.98,2.18,4.1,5.3].forEach(e=>{let n=new z(Math.cos(e)*9.26,1.42,Math.sin(e)*9.26),o=new V(a,i);o.position.copy(n),o.position.y-=.08,o.castShadow=!0,r.add(o),t.turretAnchors.push(n)}),e.add(r),function(e,t){let n=new ui;n.name=`mortar`;let r=E0(),i=new H({...iy(r,2,1),bumpScale:.012,color:6052176,metalness:.72,roughness:.44});i.userData.envIntensity=.6;let a=new H({...iy(r,1,1),color:3486510,metalness:.65,roughness:.52}),o=rv(),s=new V(new vl(.82,.9,.14,18),i);s.position.y=.07,s.castShadow=!0,s.receiveShadow=!0,n.add(s);let c=new V(new hl(.62,.09,.46),a);c.position.set(0,.05,-.98),c.rotation.x=.24,c.castShadow=!0,n.add(c);for(let e of[-.2,.2]){let t=new V(new hl(.06,.16,.36),a);t.position.set(e,.12,-.92),t.rotation.x=.24,n.add(t)}let l=new ui,u=new _r(.42,0,-.2);l.position.set(.28,.95,.3),l.rotation.copy(u);let d=new V(new vl(.3,.34,1.95,16),i);d.castShadow=!0,l.add(d);for(let e of[-.62,-.38,-.14,.1,.34,.58]){let t=new V(new yu(.325,.038,6,16),a);t.rotation.x=Math.PI/2,t.position.y=e,t.castShadow=!0,l.add(t)}let f=new V(new yu(.3,.05,6,16),a);f.rotation.x=Math.PI/2,f.position.y=.975,l.add(f);let p=new V(new _u(.34,12,8),a);p.position.y=-.98,l.add(p),n.add(l);let m=new z(0,1,0).applyEuler(u).normalize();l.userData.rest=l.position.clone(),l.userData.axis=m,t.mortarTube=l;for(let e of[-1,1]){let t=new V(new vl(.035,.04,1.08,6),i);t.position.set(.36+e*.34,.52,.42),t.rotation.set(.2,0,e*.42),t.castShadow=!0,n.add(t);let r=new V(new vl(.09,.1,.05,8),a);r.position.set(.36+e*.5,.06,.55),n.add(r)}let h=new V(new hl(.72,.05,.06),i);h.position.set(.36,.6,.38),n.add(h);let g=new ui;g.position.set(.78,.72,.46),g.rotation.set(.2,0,.42);let _=new V(new yu(.11,.025,6,12),a);_.rotation.x=Math.PI/2,g.add(_);for(let e=0;e<3;e++){let t=new V(new hl(.2,.02,.02),a);t.rotation.y=e*Math.PI/3,g.add(t)}n.add(g);let v=new ui;v.position.set(-.08,1.18,.42),v.rotation.z=-.2;let y=new V(new hl(.14,.24,.3),a);v.add(y);let b=new V(new hu(.1,.12),new H({color:2569274,roughness:.2,metalness:.6}));b.position.set(0,.03,.155),v.add(b);let x=new V(new vl(.035,.035,.08,8),i);x.rotation.z=Math.PI/2,x.position.set(.1,0,0),v.add(x),n.add(v);let S=new li,C=new vl(.075,.075,.36,8),w=new vl(.072,.04,.1,8),T=new H({map:iy(o,1,1).map,color:9075272,metalness:.35,roughness:.55}),E=new H({color:0xffffff,metalness:.3,roughness:.5}),D=[[.95,.18,-.22,0],[1.08,.18,.08,1],[.92,.18,.32,0],[1,.54,-.08,1],[1.04,.54,.2,0]],O=new Cc(C,T,D.length),k=new Cc(w,E,D.length),A=[new B(0xc23a22),new B(0xd07a2a)];for(let e=0;e<D.length;e++){let[t,n,r,i]=D[e];S.position.set(t,n,r),S.rotation.set(0,e*.7,0),S.scale.set(1,1,1),S.updateMatrix(),O.setMatrixAt(e,S.matrix),S.position.y=n+.225,S.updateMatrix(),k.setMatrixAt(e,S.matrix),k.setColorAt(e,A[i])}O.instanceMatrix.needsUpdate=!0,k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),O.castShadow=!0,k.castShadow=!0,O.frustumCulled=!1,k.frustumCulled=!1,n.add(O),n.add(k);let j=new V(new _l(1,20),new Ss({map:av(),color:1314313,transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));j.rotation.x=-Math.PI/2,j.position.set(.16,.02,.62),j.scale.set(1.05,.85,1),j.renderOrder=2,n.add(j);let M=new V(new hl(.28,.34,.18),a);M.position.set(-.78,.17,-.1),M.rotation.y=.4,M.castShadow=!0,n.add(M),n.position.copy(W.mortarPos),e.add(n),t.mortarGroup=n}(e,t),function(e,t){let n=t&&t.groundHeight?t.groundHeight:(()=>0),r=E0(),i=rv(),a=new ui;a.name=`ambientProps`;let o=new li,s=new vl(.32,.32,.92,12),c=new H({...iy(r,2,1),bumpScale:.015,color:0x9a6a4a,metalness:.45,roughness:.65}),l=[[10.7,6.3,0],[11.3,5.5,0],[10.3,7.1,0],[-10.5,5.1,0],[-11.1,4.3,0],[11.9,7.4,1]],u=new Cc(s,c,l.length);for(let e=0;e<l.length;e++){let[t,r,i]=l[e],a=n(t,r);i?(o.position.set(t,a+.32,r),o.rotation.set(0,.4,Math.PI/2)):(o.position.set(t,a+.46,r),o.rotation.set(0,e*.8,0)),o.scale.set(1,1,1),o.updateMatrix(),u.setMatrixAt(e,o.matrix)}u.instanceMatrix.needsUpdate=!0,u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,a.add(u);let d=new hl(1,1,1),f=new H({...iy(i,1.3,1.3),bumpScale:.015,color:0x9a7a50,roughness:.85}),p=[[8.9,2.8,.9,.2],[9.55,3.55,.68,.75],[-9,-2.5,.92,-.3],[-9.6,-1.65,.7,.5]],m=new Cc(d,f,p.length);for(let e=0;e<p.length;e++){let[t,r,i,a]=p[e];o.position.set(t,n(t,r)+i*.5,r),o.rotation.set(0,a,0),o.scale.set(i,i,i),o.updateMatrix(),m.setMatrixAt(e,o.matrix)}m.instanceMatrix.needsUpdate=!0,m.castShadow=!0,m.receiveShadow=!0,m.frustumCulled=!1,a.add(m);let h=n(31,-25),g=new vl(1,1,1,6),_=new H({...iy(i,1,2),color:5916210,roughness:.95}),v=[[0,1.7,0,3.4,.2,.05,0,0],[.35,2.9,.1,1.7,.1,0,0,-.85],[-.4,2.6,-.1,1.5,.09,.1,0,.9],[.1,2.4,.4,1.3,.08,-.95,0,-.2],[.6,3.4,.05,1,.06,.1,0,-1.15]],y=new Cc(g,_,v.length);for(let e=0;e<v.length;e++){let[t,n,r,i,a,s,c,l]=v[e];o.position.set(31+t,h+n,-25+r),o.rotation.set(s,c,l),o.scale.set(a,i,a),o.updateMatrix(),y.setMatrixAt(e,o.matrix)}y.instanceMatrix.needsUpdate=!0,y.castShadow=!0,y.frustumCulled=!1,a.add(y);let b=new H({...iy(r,2,2),color:7228986,metalness:.4,roughness:.8}),x=[{r:62,a:4.18,yaw:.6},{r:68,a:5.35,yaw:-.9}],S=new Cc(new hl(1,1,1),b,x.length*4),C=new Cc(new vl(.34,.34,.26,10),new H({color:2762274,roughness:.9}),x.length*4),w=new dn,T=new _r,E=0,D=0;for(let e of x){let t=Math.cos(e.a)*e.r,r=Math.sin(e.a)*e.r,i=n(t,r);T.set(0,e.yaw,.04),w.setFromEuler(T);for(let[e,n,a,s,c,l]of[[0,.72,0,4.2,.82,1.85],[-.35,1.38,0,2.15,.72,1.65],[1.92,1.06,0,.9,.36,1.7],[0,.28,0,3.6,.22,1.95]]){let u=new z(e,n,a).applyQuaternion(w);o.position.set(t+u.x,i+u.y,r+u.z),o.quaternion.copy(w),o.scale.set(s,c,l),o.updateMatrix(),S.setMatrixAt(E++,o.matrix)}for(let e of[-1.35,1.35])for(let n of[-.92,.92]){let a=new z(e,.34,n).applyQuaternion(w);o.position.set(t+a.x,i+a.y,r+a.z),o.quaternion.copy(w),o.rotation.z=Math.PI/2,o.scale.set(1,1,1),o.updateMatrix(),C.setMatrixAt(D++,o.matrix)}}S.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,S.castShadow=!1,S.frustumCulled=!1,C.frustumCulled=!1,a.add(S),a.add(C);let O=Math.cos(4.62)*120,k=Math.sin(4.62)*120,A=n(O,k),j=new H({...iy(r,2,2),color:4076073,metalness:.45,roughness:.8}),M=new ui;M.position.set(O,A,k),M.name=`pumpjack`;let N=new V(new hl(5.2,.45,2.2),j);N.position.y=.22,M.add(N);for(let e of[-1,1]){let t=new V(new hl(.34,6.6,.34),j);t.position.set(e*.85,3.1,0),t.rotation.z=-e*.25,M.add(t)}let P=new ui;P.position.set(0,6.35,0),M.add(P);let ee=new V(new hl(9.6,.36,.4),j);ee.position.set(-.4,.2,0),P.add(ee);let te=new V(new hl(.6,1.5,.55),j);te.position.set(-5,.1,0),P.add(te);let ne=new V(new hl(1.15,.95,1),j);ne.position.set(3.8,.15,0),P.add(ne),ee.onBeforeRender=()=>{let e=(typeof performance<`u`?performance.now():Date.now())*.001;P.rotation.z=.03+Math.sin(e*.55)*.2},a.add(M),e.add(a)}(e,t),r}(e,a),a}(t);C3({scene:t,world:r}),t5({scene:t,camera:n}),ew({scene:t,world:r}),uw||(uw=!0,window.addEventListener(`keydown`,e=>{e.code===`Escape`&&G.mode===`paused`&&p6()}),hv({update:pw})),function(e){a4=e}(n),m6({renderer:e,camera:n}),function(e){w3.start=document.getElementById(`startScreen`),w3.pause=document.getElementById(`pauseScreen`),w3.over=document.getElementById(`gameOverScreen`),w3.mute=document.getElementById(`muteBtn`),w3.pauseStats=document.getElementById(`pauseStats`);let t=document.getElementById(`startBtn`);t&&t.addEventListener(`click`,t=>{t.stopPropagation(),e.onStart()});let n=document.getElementById(`resumeBtn`);n&&n.addEventListener(`click`,t=>{t.stopPropagation(),e.onResume()});let r=document.getElementById(`restartBtn`);r&&r.addEventListener(`click`,t=>{t.stopPropagation(),typeof e.onRestart==`function`&&e.onRestart()}),w3.pause&&w3.pause.addEventListener(`click`,t=>{t.target===w3.pause&&e.onResume()}),w3.mute&&w3.mute.addEventListener(`click`,()=>{G.muted=!G.muted,w3.mute.textContent=G.muted?`🔇`:`🔊`,w3.mute.title=G.muted?`تشغيل الصوت`:`كتم الصوت`,w3.mute.setAttribute(`aria-label`,w3.mute.title),py.setMuted(G.muted)})}({onStart:f6,onResume:p6,onRestart:fw}),function(){for(let e of[`money`,`hudOil`,`bunkerFill`,`bunkerTxt`,`healthFill`,`healthTxt`,`bunkerRow`,`healthRow`,`dangerVignette`,`damageArc`,`sprintVignette`,`heartbeatVignette`])yw(e);vw=G.money,bw()}();let i=[{pr:1.5,shadow:2048,dust:1,grass:!0},{pr:1.25,shadow:2048,dust:.75,grass:!0},{pr:1,shadow:1024,dust:.5,grass:!0},{pr:.85,shadow:1024,dust:.35,grass:!1}],a=i.length-1,o=i[a].pr,s=0,c=[];t.traverse(e=>{e.isLight&&e.castShadow&&e.shadow&&c.push(e)});let l=t.getObjectByName(`grassTufts`);function u(t,n){s=Math.max(0,Math.min(a,t));let u=i[s];c0(e,Math.max(o,u.pr));for(let e=0;e<c.length;e++){let t=c[e].shadow;(t.mapSize.x!==u.shadow||t.mapSize.y!==u.shadow)&&(t.mapSize.set(u.shadow,u.shadow),t.map&&=(t.map.dispose(),null),t.needsUpdate=!0)}e.shadowMap.needsUpdate=!0,r.dust&&r.dust.setDensity&&r.dust.setDensity(u.dust),l&&(l.visible=u.grass),n||console.debug(`[quality] step`,s,`pixelCap`,u.pr,`shadow`,u.shadow,`dust`,u.dust,`grass`,u.grass)}u(0,!0);let d=1/60,f=0,p=0;window.addEventListener(`resize`,()=>{n.aspect=window.innerWidth/window.innerHeight,n.updateProjectionMatrix(),c0(e,i[s].pr),mv(`onResize`)}),J.pos.y=r.groundHeight(J.pos.x,J.pos.z),gw(.016,n),bw();let m=document.getElementById(`loading`);m&&m.remove();let h=new ap,g=1/60,_=0,v=!1;function y(){requestAnimationFrame(y);let i=h.getDelta(),o=Math.min(i,.25),c=G.mode===`playing`&&!G.shopOpen;if(c){_+=o*(typeof performance>`u`?1:performance.now()<v8?r6.slowMoScale:1);let e=0;for(;_>=g&&e<4&&(G.time+=g,sw(g),gv(g),_-=g,e++,!(G.mode!==`playing`||G.shopOpen)););_>g&&(_=g)}else _=0;let l=Math.min(i,.25);if(d+=(l-d)*.05,c&&G.time>2?d>.026?(p=0,(f+=l)>=2&&s<a&&(u(s+1,!1),f=0,d=1/60)):d<.0175?(f=0,(p+=l)>=10&&s>0&&(u(s-1,!1),p=0,d=1/60)):(f=0,p=0):(f=0,p=0),G.mode===`menu`){let e=(typeof performance<`u`?performance.now():Date.now())*.001;J.yaw=Math.sin(e*.12)*.24,J.pitch=.03+Math.sin(e*.19+1.3)*.02,v=!0}else v&&=(J.yaw=0,J.pitch=0,!1);let m=Math.min(i,.05);gw(m,n),r.dust&&r.dust.update(m,n.position.x,n.position.z),bw(),e.render(t,n)}y()}(xw);
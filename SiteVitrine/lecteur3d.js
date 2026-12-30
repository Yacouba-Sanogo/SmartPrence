var Lecteur3D=(()=>{var bs=Object.defineProperty;var Ta=Object.getOwnPropertyDescriptor;var _a=Object.getOwnPropertyNames;var Ua=Object.prototype.hasOwnProperty;var Na=(i,t)=>{for(var e in t)bs(i,e,{get:t[e],enumerable:!0})},ba=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of _a(t))!Ua.call(i,s)&&s!==e&&bs(i,s,{get:()=>t[s],enumerable:!(n=Ta(t,s))||n.enumerable});return i};var Oa=i=>ba(bs({},"__esModule",{value:!0}),i);var bd={};Na(bd,{creer:()=>Nd});var Pa=0,$o=1,Ja=2;var na=1,Ga=2,$e=3,Mn=0,fe=1,en=2,wn=0,ii=1,tA=2,eA=3,nA=4,Ha=5,Ln=100,ka=101,Ka=102,Va=103,Ya=104,za=200,Wa=201,qa=202,Xa=203,Br=204,wr=205,Za=206,ja=207,$a=208,tc=209,ec=210,nc=211,ic=212,sc=213,rc=214,pr=0,Mr=1,Cr=2,Ai=3,Er=4,Qr=5,mr=6,xr=7,ia=0,oc=1,Ac=2,pn=0,ac=1,cc=2,lc=3,hc=4,gc=5,uc=6,To=7;var sa=300,ai=301,ci=302,Ir=303,Dr=304,vs=306,Sr=1e3,Tn=1001,yr=1002,Ne=1003,dc=1004;var Ji=1005;var Ge=1006,Os=1007;var _n=1008;var on=1009,ra=1010,oa=1011,Ti=1012,_o=1013,Un=1014,nn=1015,Ni=1016,Uo=1017,No=1018,li=1020,Aa=35902,aa=1021,ca=1022,Ue=1023,la=1024,ha=1025,si=1026,hi=1027,ga=1028,bo=1029,ua=1030,Oo=1031;var Po=1033,as=33776,cs=33777,ls=33778,hs=33779,Rr=35840,Lr=35841,Fr=35842,vr=35843,Tr=36196,_r=37492,Ur=37496,Nr=37808,br=37809,Or=37810,Pr=37811,Jr=37812,Gr=37813,Hr=37814,kr=37815,Kr=37816,Vr=37817,Yr=37818,zr=37819,Wr=37820,qr=37821,gs=36492,Xr=36494,Zr=36495,da=36283,jr=36284,$r=36285,to=36286;var us=2300,eo=2301,Ps=2302,iA=2400,sA=2401,rA=2402;var fc=3200,Bc=3201;var fa=0,wc=1,Bn="",Ce="srgb",Mi="srgb-linear",Ts="linear",zt="srgb";var Hn=7680;var oA=519,pc=512,Mc=513,Cc=514,Ba=515,Ec=516,Qc=517,mc=518,xc=519,AA=35044;var aA="300 es",sn=2e3,ds=2001,Cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Js=Math.PI/180,no=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ge[i&255]+ge[i>>8&255]+ge[i>>16&255]+ge[i>>24&255]+"-"+ge[t&255]+ge[t>>8&255]+"-"+ge[t>>16&15|64]+ge[t>>24&255]+"-"+ge[e&63|128]+ge[e>>8&255]+"-"+ge[e>>16&255]+ge[e>>24&255]+ge[n&255]+ge[n>>8&255]+ge[n>>16&255]+ge[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Ic(i,t){return(i%t+t)%t}function Gs(i,t,e){return(1-e)*i+e*t}function xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class i{constructor(t,e,n,s,r,o,A,a,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,A,a,c)}set(t,e,n,s,r,o,A,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=A,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],A=n[3],a=n[6],c=n[1],h=n[4],u=n[7],g=n[2],f=n[5],w=n[8],p=s[0],d=s[3],l=s[6],I=s[1],x=s[4],Q=s[7],N=s[2],D=s[5],S=s[8];return r[0]=o*p+A*I+a*N,r[3]=o*d+A*x+a*D,r[6]=o*l+A*Q+a*S,r[1]=c*p+h*I+u*N,r[4]=c*d+h*x+u*D,r[7]=c*l+h*Q+u*S,r[2]=g*p+f*I+w*N,r[5]=g*d+f*x+w*D,r[8]=g*l+f*Q+w*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],A=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*A*c-n*r*h+n*A*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],A=t[5],a=t[6],c=t[7],h=t[8],u=h*o-A*c,g=A*a-h*r,f=c*r-o*a,w=e*u+n*g+s*f;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/w;return t[0]=u*p,t[1]=(s*c-h*n)*p,t[2]=(A*n-s*o)*p,t[3]=g*p,t[4]=(h*e-s*a)*p,t[5]=(s*r-A*e)*p,t[6]=f*p,t[7]=(n*a-c*e)*p,t[8]=(o*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,A){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*A)+o+t,-s*c,s*a,-s*(-c*o+a*A)+A+e,0,0,1),this}scale(t,e){return this.premultiply(Hs.makeScale(t,e)),this}rotate(t){return this.premultiply(Hs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hs=new Lt;function wa(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dc(){let i=fs("canvas");return i.style.display="block",i}var cA={};function Li(i){i in cA||(cA[i]=!0,console.warn(i))}function Sc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yc(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rc(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===zt&&(i.r=rn(i.r),i.g=rn(i.g),i.b=rn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===zt&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?Ts:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ri(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lA=[.64,.33,.3,.6,.15,.06],hA=[.2126,.7152,.0722],gA=[.3127,.329],uA=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dA=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Mi]:{primaries:lA,whitePoint:gA,transfer:Ts,toXYZ:uA,fromXYZ:dA,luminanceCoefficients:hA,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:lA,whitePoint:gA,transfer:zt,toXYZ:uA,fromXYZ:dA,luminanceCoefficients:hA,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});var kn,io=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{kn===void 0&&(kn=fs("canvas")),kn.width=t.width,kn.height=t.height;let n=kn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=kn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rn(e[n]/255)*255):e[n]=rn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lc=0,Bs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lc++}),this.uuid=bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,A=s.length;o<A;o++)s[o].isDataTexture?r.push(ks(s[o].image)):r.push(ks(s[o]))}else r=ks(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ks(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fc=0,Ie=class i extends Cn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=Ge,o=_n,A=Ue,a=on,c=i.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=bi(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=A,this.internalFormat=null,this.type=a,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=sa;Ie.DEFAULT_ANISOTROPY=1;var Wt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],g=a[1],f=a[5],w=a[9],p=a[2],d=a[6],l=a[10];if(Math.abs(h-g)<.01&&Math.abs(u-p)<.01&&Math.abs(w-d)<.01){if(Math.abs(h+g)<.1&&Math.abs(u+p)<.1&&Math.abs(w+d)<.1&&Math.abs(c+f+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,Q=(f+1)/2,N=(l+1)/2,D=(h+g)/4,S=(u+p)/4,T=(w+d)/4;return x>Q&&x>N?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=D/n,r=S/n):Q>N?Q<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(Q),n=D/s,r=T/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=S/r,s=T/r),this.set(n,s,r,e),this}let I=Math.sqrt((d-w)*(d-w)+(u-p)*(u-p)+(g-h)*(g-h));return Math.abs(I)<.001&&(I=1),this.x=(d-w)/I,this.y=(u-p)/I,this.z=(g-h)/I,this.w=Math.acos((c+f+l-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends Cn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Wt(0,0,t,e),this.scissorTest=!1,this.viewport=new Wt(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ie(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let A=0;A<o;A++)this.textures[A]=r.clone(),this.textures[A].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Bs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends so{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ws=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,A){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],g=r[o+0],f=r[o+1],w=r[o+2],p=r[o+3];if(A===0){t[e+0]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(A===1){t[e+0]=g,t[e+1]=f,t[e+2]=w,t[e+3]=p;return}if(u!==p||a!==g||c!==f||h!==w){let d=1-A,l=a*g+c*f+h*w+u*p,I=l>=0?1:-1,x=1-l*l;if(x>Number.EPSILON){let N=Math.sqrt(x),D=Math.atan2(N,l*I);d=Math.sin(d*D)/N,A=Math.sin(A*D)/N}let Q=A*I;if(a=a*d+g*Q,c=c*d+f*Q,h=h*d+w*Q,u=u*d+p*Q,d===1-A){let N=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=N,c*=N,h*=N,u*=N}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let A=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],g=r[o+1],f=r[o+2],w=r[o+3];return t[e]=A*w+h*u+a*f-c*g,t[e+1]=a*w+h*g+c*u-A*f,t[e+2]=c*w+h*f+A*g-a*u,t[e+3]=h*w-A*u-a*g-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,A=Math.cos,a=Math.sin,c=A(n/2),h=A(s/2),u=A(r/2),g=a(n/2),f=a(s/2),w=a(r/2);switch(o){case"XYZ":this._x=g*h*u+c*f*w,this._y=c*f*u-g*h*w,this._z=c*h*w+g*f*u,this._w=c*h*u-g*f*w;break;case"YXZ":this._x=g*h*u+c*f*w,this._y=c*f*u-g*h*w,this._z=c*h*w-g*f*u,this._w=c*h*u+g*f*w;break;case"ZXY":this._x=g*h*u-c*f*w,this._y=c*f*u+g*h*w,this._z=c*h*w+g*f*u,this._w=c*h*u-g*f*w;break;case"ZYX":this._x=g*h*u-c*f*w,this._y=c*f*u+g*h*w,this._z=c*h*w-g*f*u,this._w=c*h*u+g*f*w;break;case"YZX":this._x=g*h*u+c*f*w,this._y=c*f*u+g*h*w,this._z=c*h*w-g*f*u,this._w=c*h*u-g*f*w;break;case"XZY":this._x=g*h*u-c*f*w,this._y=c*f*u-g*h*w,this._z=c*h*w+g*f*u,this._w=c*h*u+g*f*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],A=e[5],a=e[9],c=e[2],h=e[6],u=e[10],g=n+A+u;if(g>0){let f=.5/Math.sqrt(g+1);this._w=.25/f,this._x=(h-a)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>A&&n>u){let f=2*Math.sqrt(1+n-A-u);this._w=(h-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(A>u){let f=2*Math.sqrt(1+A-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+h)/f}else{let f=2*Math.sqrt(1+u-n-A);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(a+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,A=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*A+s*c-r*a,this._y=s*h+o*a+r*A-n*c,this._z=r*h+o*c+n*a-s*A,this._w=o*h-n*A-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,A=o*t._w+n*t._x+s*t._y+r*t._z;if(A<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,A=-A):this.copy(t),A>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let a=1-A*A;if(a<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,A),u=Math.sin((1-e)*h)/c,g=Math.sin(e*h)/c;return this._w=o*u+this._w*g,this._x=n*u+this._x*g,this._y=s*u+this._y*g,this._z=r*u+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fA.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fA.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,A=t.z,a=t.w,c=2*(o*s-A*n),h=2*(A*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-A*h,this.y=n+a*h+A*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,A=e.y,a=e.z;return this.x=s*a-r*A,this.y=r*o-n*a,this.z=n*A-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ks.copy(this).projectOnVector(t),this.sub(Ks)}reflect(t){return this.sub(Ks.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ks=new _,fA=new En,Nn=class{constructor(t=new _(1/0,1/0,1/0),e=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ve.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ve.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ve.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,A=r.count;o<A;o++)t.isMesh===!0?t.getVertexPosition(o,ve):ve.fromBufferAttribute(r,o),ve.applyMatrix4(t.matrixWorld),this.expandByPoint(ve);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gi.copy(n.boundingBox)),Gi.applyMatrix4(t.matrixWorld),this.union(Gi)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ve),ve.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ii),Hi.subVectors(this.max,Ii),Kn.subVectors(t.a,Ii),Vn.subVectors(t.b,Ii),Yn.subVectors(t.c,Ii),ln.subVectors(Vn,Kn),hn.subVectors(Yn,Vn),mn.subVectors(Kn,Yn);let e=[0,-ln.z,ln.y,0,-hn.z,hn.y,0,-mn.z,mn.y,ln.z,0,-ln.x,hn.z,0,-hn.x,mn.z,0,-mn.x,-ln.y,ln.x,0,-hn.y,hn.x,0,-mn.y,mn.x,0];return!Vs(e,Kn,Vn,Yn,Hi)||(e=[1,0,0,0,1,0,0,0,1],!Vs(e,Kn,Vn,Yn,Hi))?!1:(ki.crossVectors(ln,hn),e=[ki.x,ki.y,ki.z],Vs(e,Kn,Vn,Yn,Hi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ve).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ve).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(We[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),We[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),We[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),We[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),We[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),We[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),We[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),We[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(We),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},We=[new _,new _,new _,new _,new _,new _,new _,new _],ve=new _,Gi=new Nn,Kn=new _,Vn=new _,Yn=new _,ln=new _,hn=new _,mn=new _,Ii=new _,Hi=new _,ki=new _,xn=new _;function Vs(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xn.fromArray(i,r);let A=s.x*Math.abs(xn.x)+s.y*Math.abs(xn.y)+s.z*Math.abs(xn.z),a=t.dot(xn),c=e.dot(xn),h=n.dot(xn);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>A)return!1}return!0}var vc=new Nn,Di=new _,Ys=new _,_i=class{constructor(t=new _,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vc.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Di.subVectors(t,this.center);let e=Di.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Di,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ys.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Di.copy(t.center).add(Ys)),this.expandByPoint(Di.copy(t.center).sub(Ys))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qe=new _,zs=new _,Ki=new _,gn=new _,Ws=new _,Vi=new _,qs=new _,oo=class{constructor(t=new _,e=new _(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qe.copy(this.origin).addScaledVector(this.direction,e),qe.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zs.copy(t).add(e).multiplyScalar(.5),Ki.copy(e).sub(t).normalize(),gn.copy(this.origin).sub(zs);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ki),A=gn.dot(this.direction),a=-gn.dot(Ki),c=gn.lengthSq(),h=Math.abs(1-o*o),u,g,f,w;if(h>0)if(u=o*a-A,g=o*A-a,w=r*h,u>=0)if(g>=-w)if(g<=w){let p=1/h;u*=p,g*=p,f=u*(u+o*g+2*A)+g*(o*u+g+2*a)+c}else g=r,u=Math.max(0,-(o*g+A)),f=-u*u+g*(g+2*a)+c;else g=-r,u=Math.max(0,-(o*g+A)),f=-u*u+g*(g+2*a)+c;else g<=-w?(u=Math.max(0,-(-o*r+A)),g=u>0?-r:Math.min(Math.max(-r,-a),r),f=-u*u+g*(g+2*a)+c):g<=w?(u=0,g=Math.min(Math.max(-r,-a),r),f=g*(g+2*a)+c):(u=Math.max(0,-(o*r+A)),g=u>0?r:Math.min(Math.max(-r,-a),r),f=-u*u+g*(g+2*a)+c);else g=o>0?-r:r,u=Math.max(0,-(o*g+A)),f=-u*u+g*(g+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zs).addScaledVector(Ki,g),f}intersectSphere(t,e){qe.subVectors(t.center,this.origin);let n=qe.dot(this.direction),s=qe.dot(qe)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),A=n-o,a=n+o;return a<0?null:A<0?this.at(a,e):this.at(A,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,A,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,s=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,s=(t.min.x-g.x)*c),h>=0?(r=(t.min.y-g.y)*h,o=(t.max.y-g.y)*h):(r=(t.max.y-g.y)*h,o=(t.min.y-g.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(A=(t.min.z-g.z)*u,a=(t.max.z-g.z)*u):(A=(t.max.z-g.z)*u,a=(t.min.z-g.z)*u),n>a||A>s)||((A>n||n!==n)&&(n=A),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qe)!==null}intersectTriangle(t,e,n,s,r){Ws.subVectors(e,t),Vi.subVectors(n,t),qs.crossVectors(Ws,Vi);let o=this.direction.dot(qs),A;if(o>0){if(s)return null;A=1}else if(o<0)A=-1,o=-o;else return null;gn.subVectors(this.origin,t);let a=A*this.direction.dot(Vi.crossVectors(gn,Vi));if(a<0)return null;let c=A*this.direction.dot(Ws.cross(gn));if(c<0||a+c>o)return null;let h=-A*gn.dot(qs);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,o,A,a,c,h,u,g,f,w,p,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,A,a,c,h,u,g,f,w,p,d)}set(t,e,n,s,r,o,A,a,c,h,u,g,f,w,p,d){let l=this.elements;return l[0]=t,l[4]=e,l[8]=n,l[12]=s,l[1]=r,l[5]=o,l[9]=A,l[13]=a,l[2]=c,l[6]=h,l[10]=u,l[14]=g,l[3]=f,l[7]=w,l[11]=p,l[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zn.setFromMatrixColumn(t,0).length(),r=1/zn.setFromMatrixColumn(t,1).length(),o=1/zn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),A=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let g=o*h,f=o*u,w=A*h,p=A*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=f+w*c,e[5]=g-p*c,e[9]=-A*a,e[2]=p-g*c,e[6]=w+f*c,e[10]=o*a}else if(t.order==="YXZ"){let g=a*h,f=a*u,w=c*h,p=c*u;e[0]=g+p*A,e[4]=w*A-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-A,e[2]=f*A-w,e[6]=p+g*A,e[10]=o*a}else if(t.order==="ZXY"){let g=a*h,f=a*u,w=c*h,p=c*u;e[0]=g-p*A,e[4]=-o*u,e[8]=w+f*A,e[1]=f+w*A,e[5]=o*h,e[9]=p-g*A,e[2]=-o*c,e[6]=A,e[10]=o*a}else if(t.order==="ZYX"){let g=o*h,f=o*u,w=A*h,p=A*u;e[0]=a*h,e[4]=w*c-f,e[8]=g*c+p,e[1]=a*u,e[5]=p*c+g,e[9]=f*c-w,e[2]=-c,e[6]=A*a,e[10]=o*a}else if(t.order==="YZX"){let g=o*a,f=o*c,w=A*a,p=A*c;e[0]=a*h,e[4]=p-g*u,e[8]=w*u+f,e[1]=u,e[5]=o*h,e[9]=-A*h,e[2]=-c*h,e[6]=f*u+w,e[10]=g-p*u}else if(t.order==="XZY"){let g=o*a,f=o*c,w=A*a,p=A*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=g*u+p,e[5]=o*h,e[9]=f*u-w,e[2]=w*u-f,e[6]=A*h,e[10]=p*u+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tc,t,_c)}lookAt(t,e,n){let s=this.elements;return me.subVectors(t,e),me.lengthSq()===0&&(me.z=1),me.normalize(),un.crossVectors(n,me),un.lengthSq()===0&&(Math.abs(n.z)===1?me.x+=1e-4:me.z+=1e-4,me.normalize(),un.crossVectors(n,me)),un.normalize(),Yi.crossVectors(me,un),s[0]=un.x,s[4]=Yi.x,s[8]=me.x,s[1]=un.y,s[5]=Yi.y,s[9]=me.y,s[2]=un.z,s[6]=Yi.z,s[10]=me.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],A=n[4],a=n[8],c=n[12],h=n[1],u=n[5],g=n[9],f=n[13],w=n[2],p=n[6],d=n[10],l=n[14],I=n[3],x=n[7],Q=n[11],N=n[15],D=s[0],S=s[4],T=s[8],E=s[12],C=s[1],y=s[5],V=s[9],J=s[13],K=s[2],X=s[6],k=s[10],j=s[14],G=s[3],it=s[7],ct=s[11],wt=s[15];return r[0]=o*D+A*C+a*K+c*G,r[4]=o*S+A*y+a*X+c*it,r[8]=o*T+A*V+a*k+c*ct,r[12]=o*E+A*J+a*j+c*wt,r[1]=h*D+u*C+g*K+f*G,r[5]=h*S+u*y+g*X+f*it,r[9]=h*T+u*V+g*k+f*ct,r[13]=h*E+u*J+g*j+f*wt,r[2]=w*D+p*C+d*K+l*G,r[6]=w*S+p*y+d*X+l*it,r[10]=w*T+p*V+d*k+l*ct,r[14]=w*E+p*J+d*j+l*wt,r[3]=I*D+x*C+Q*K+N*G,r[7]=I*S+x*y+Q*X+N*it,r[11]=I*T+x*V+Q*k+N*ct,r[15]=I*E+x*J+Q*j+N*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],A=t[5],a=t[9],c=t[13],h=t[2],u=t[6],g=t[10],f=t[14],w=t[3],p=t[7],d=t[11],l=t[15];return w*(+r*a*u-s*c*u-r*A*g+n*c*g+s*A*f-n*a*f)+p*(+e*a*f-e*c*g+r*o*g-s*o*f+s*c*h-r*a*h)+d*(+e*c*u-e*A*f-r*o*u+n*o*f+r*A*h-n*c*h)+l*(-s*A*h-e*a*u+e*A*g+s*o*u-n*o*g+n*a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],A=t[5],a=t[6],c=t[7],h=t[8],u=t[9],g=t[10],f=t[11],w=t[12],p=t[13],d=t[14],l=t[15],I=u*d*c-p*g*c+p*a*f-A*d*f-u*a*l+A*g*l,x=w*g*c-h*d*c-w*a*f+o*d*f+h*a*l-o*g*l,Q=h*p*c-w*u*c+w*A*f-o*p*f-h*A*l+o*u*l,N=w*u*a-h*p*a-w*A*g+o*p*g+h*A*d-o*u*d,D=e*I+n*x+s*Q+r*N;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/D;return t[0]=I*S,t[1]=(p*g*r-u*d*r-p*s*f+n*d*f+u*s*l-n*g*l)*S,t[2]=(A*d*r-p*a*r+p*s*c-n*d*c-A*s*l+n*a*l)*S,t[3]=(u*a*r-A*g*r-u*s*c+n*g*c+A*s*f-n*a*f)*S,t[4]=x*S,t[5]=(h*d*r-w*g*r+w*s*f-e*d*f-h*s*l+e*g*l)*S,t[6]=(w*a*r-o*d*r-w*s*c+e*d*c+o*s*l-e*a*l)*S,t[7]=(o*g*r-h*a*r+h*s*c-e*g*c-o*s*f+e*a*f)*S,t[8]=Q*S,t[9]=(w*u*r-h*p*r-w*n*f+e*p*f+h*n*l-e*u*l)*S,t[10]=(o*p*r-w*A*r+w*n*c-e*p*c-o*n*l+e*A*l)*S,t[11]=(h*A*r-o*u*r-h*n*c+e*u*c+o*n*f-e*A*f)*S,t[12]=N*S,t[13]=(h*p*s-w*u*s+w*n*g-e*p*g-h*n*d+e*u*d)*S,t[14]=(w*A*s-o*p*s-w*n*a+e*p*a+o*n*d-e*A*d)*S,t[15]=(o*u*s-h*A*s+h*n*a-e*u*a-o*n*g+e*A*g)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,A=t.y,a=t.z,c=r*o,h=r*A;return this.set(c*o+n,c*A-s*a,c*a+s*A,0,c*A+s*a,h*A+n,h*a-s*o,0,c*a-s*A,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,A=e._z,a=e._w,c=r+r,h=o+o,u=A+A,g=r*c,f=r*h,w=r*u,p=o*h,d=o*u,l=A*u,I=a*c,x=a*h,Q=a*u,N=n.x,D=n.y,S=n.z;return s[0]=(1-(p+l))*N,s[1]=(f+Q)*N,s[2]=(w-x)*N,s[3]=0,s[4]=(f-Q)*D,s[5]=(1-(g+l))*D,s[6]=(d+I)*D,s[7]=0,s[8]=(w+x)*S,s[9]=(d-I)*S,s[10]=(1-(g+p))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zn.set(s[0],s[1],s[2]).length(),o=zn.set(s[4],s[5],s[6]).length(),A=zn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Te.copy(this);let c=1/r,h=1/o,u=1/A;return Te.elements[0]*=c,Te.elements[1]*=c,Te.elements[2]*=c,Te.elements[4]*=h,Te.elements[5]*=h,Te.elements[6]*=h,Te.elements[8]*=u,Te.elements[9]*=u,Te.elements[10]*=u,e.setFromRotationMatrix(Te),n.x=r,n.y=o,n.z=A,this}makePerspective(t,e,n,s,r,o,A=sn){let a=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),f,w;if(A===sn)f=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(A===ds)f=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+A);return a[0]=c,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=h,a[9]=g,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=w,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,r,o,A=sn){let a=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),g=(e+t)*c,f=(n+s)*h,w,p;if(A===sn)w=(o+r)*u,p=-2*u;else if(A===ds)w=r*u,p=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+A);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-g,a[1]=0,a[5]=2*h,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=p,a[14]=-w,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zn=new _,Te=new se,Tc=new _(0,0,0),_c=new _(1,1,1),un=new _,Yi=new _,me=new _,BA=new se,wA=new En,ke=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],A=s[8],a=s[1],c=s[5],h=s[9],u=s[2],g=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(we(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(A,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(A,f));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(A,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return BA.makeRotationFromQuaternion(t),this.setFromRotationMatrix(BA,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wA.setFromEuler(this),this.setFromQuaternion(wA,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ke.DEFAULT_ORDER="XYZ";var ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uc=0,pA=new _,Wn=new En,Xe=new se,zi=new _,Si=new _,Nc=new _,bc=new En,MA=new _(1,0,0),CA=new _(0,1,0),EA=new _(0,0,1),QA={type:"added"},Oc={type:"removed"},qn={type:"childadded",child:null},Xs={type:"childremoved",child:null},Ee=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uc++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new _,e=new ke,n=new En,s=new _(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Lt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wn.setFromAxisAngle(t,e),this.quaternion.multiply(Wn),this}rotateOnWorldAxis(t,e){return Wn.setFromAxisAngle(t,e),this.quaternion.premultiply(Wn),this}rotateX(t){return this.rotateOnAxis(MA,t)}rotateY(t){return this.rotateOnAxis(CA,t)}rotateZ(t){return this.rotateOnAxis(EA,t)}translateOnAxis(t,e){return pA.copy(t).applyQuaternion(this.quaternion),this.position.add(pA.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(MA,t)}translateY(t){return this.translateOnAxis(CA,t)}translateZ(t){return this.translateOnAxis(EA,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xe.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zi.copy(t):zi.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xe.lookAt(Si,zi,this.up):Xe.lookAt(zi,Si,this.up),this.quaternion.setFromRotationMatrix(Xe),s&&(Xe.extractRotation(s.matrixWorld),Wn.setFromRotationMatrix(Xe),this.quaternion.premultiply(Wn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(QA),qn.child=t,this.dispatchEvent(qn),qn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Oc),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xe.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(QA),qn.child=t,this.dispatchEvent(qn),qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Si,t,Nc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Si,bc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(A=>({boxInitialized:A.boxInitialized,boxMin:A.box.min.toArray(),boxMax:A.box.max.toArray(),sphereInitialized:A.sphereInitialized,sphereRadius:A.sphere.radius,sphereCenter:A.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(A,a){return A[a.uuid]===void 0&&(A[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let A=this.geometry.parameters;if(A!==void 0&&A.shapes!==void 0){let a=A.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let A=[];for(let a=0,c=this.material.length;a<c;a++)A.push(r(t.materials,this.material[a]));s.material=A}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let A=0;A<this.children.length;A++)s.children.push(this.children[A].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let A=0;A<this.animations.length;A++){let a=this.animations[A];s.animations.push(r(t.animations,a))}}if(e){let A=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),g=o(t.skeletons),f=o(t.animations),w=o(t.nodes);A.length>0&&(n.geometries=A),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),g.length>0&&(n.skeletons=g),f.length>0&&(n.animations=f),w.length>0&&(n.nodes=w)}return n.object=s,n;function o(A){let a=[];for(let c in A){let h=A[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new _(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _e=new _,Ze=new _,Zs=new _,je=new _,Xn=new _,Zn=new _,mA=new _,js=new _,$s=new _,tr=new _,er=new Wt,nr=new Wt,ir=new Wt,Fn=class i{constructor(t=new _,e=new _,n=new _){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_e.subVectors(t,e),s.cross(_e);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_e.subVectors(s,e),Ze.subVectors(n,e),Zs.subVectors(t,e);let o=_e.dot(_e),A=_e.dot(Ze),a=_e.dot(Zs),c=Ze.dot(Ze),h=Ze.dot(Zs),u=o*c-A*A;if(u===0)return r.set(0,0,0),null;let g=1/u,f=(c*a-A*h)*g,w=(o*h-A*a)*g;return r.set(1-f-w,w,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,je)===null?!1:je.x>=0&&je.y>=0&&je.x+je.y<=1}static getInterpolation(t,e,n,s,r,o,A,a){return this.getBarycoord(t,e,n,s,je)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,je.x),a.addScaledVector(o,je.y),a.addScaledVector(A,je.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return er.setScalar(0),nr.setScalar(0),ir.setScalar(0),er.fromBufferAttribute(t,e),nr.fromBufferAttribute(t,n),ir.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(er,r.x),o.addScaledVector(nr,r.y),o.addScaledVector(ir,r.z),o}static isFrontFacing(t,e,n,s){return _e.subVectors(n,e),Ze.subVectors(t,e),_e.cross(Ze).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _e.subVectors(this.c,this.b),Ze.subVectors(this.a,this.b),_e.cross(Ze).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,A;Xn.subVectors(s,n),Zn.subVectors(r,n),js.subVectors(t,n);let a=Xn.dot(js),c=Zn.dot(js);if(a<=0&&c<=0)return e.copy(n);$s.subVectors(t,s);let h=Xn.dot($s),u=Zn.dot($s);if(h>=0&&u<=h)return e.copy(s);let g=a*u-h*c;if(g<=0&&a>=0&&h<=0)return o=a/(a-h),e.copy(n).addScaledVector(Xn,o);tr.subVectors(t,r);let f=Xn.dot(tr),w=Zn.dot(tr);if(w>=0&&f<=w)return e.copy(r);let p=f*c-a*w;if(p<=0&&c>=0&&w<=0)return A=c/(c-w),e.copy(n).addScaledVector(Zn,A);let d=h*w-f*u;if(d<=0&&u-h>=0&&f-w>=0)return mA.subVectors(r,s),A=(u-h)/(u-h+(f-w)),e.copy(s).addScaledVector(mA,A);let l=1/(d+p+g);return o=p*l,A=g*l,e.copy(n).addScaledVector(Xn,o).addScaledVector(Zn,A)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function sr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Ic(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sr(o,r,t+1/3),this.g=sr(o,r,t),this.b=sr(o,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],A=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(A))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(A))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(A))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=pa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Jt.fromWorkingColorSpace(ue.copy(this),t),Math.round(we(ue.r*255,0,255))*65536+Math.round(we(ue.g*255,0,255))*256+Math.round(we(ue.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(ue.copy(this),e);let n=ue.r,s=ue.g,r=ue.b,o=Math.max(n,s,r),A=Math.min(n,s,r),a,c,h=(A+o)/2;if(A===o)a=0,c=0;else{let u=o-A;switch(c=h<=.5?u/(o+A):u/(2-o-A),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(ue.copy(this),e),t.r=ue.r,t.g=ue.g,t.b=ue.b,t}getStyle(t=Ce){Jt.fromWorkingColorSpace(ue.copy(this),t);let e=ue.r,n=ue.g,s=ue.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(dn),this.setHSL(dn.h+t,dn.s+e,dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(dn),t.getHSL(Wi);let n=Gs(dn.h,Wi.h,e),s=Gs(dn.s,Wi.s,e),r=Gs(dn.l,Wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ue=new _t;_t.NAMES=pa;var Pc=0,bn=class extends Cn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pc++}),this.uuid=bi(),this.name="",this.blending=ii,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Br,this.blendDst=wr,this.blendEquation=Ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hn,this.stencilZFail=Hn,this.stencilZPass=Hn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ii&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Br&&(n.blendSrc=this.blendSrc),this.blendDst!==wr&&(n.blendDst=this.blendDst),this.blendEquation!==Ln&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oA&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let A in r){let a=r[A];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},be=class extends bn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var oe=new _,qi=new Ht,le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=AA,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qi.fromBufferAttribute(this,e),qi.applyMatrix3(t),this.setXY(e,qi.x,qi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==AA&&(t.usage=this.usage),t}};var Ms=class extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cs=class extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jc=0,ye=new se,rr=new Ee,jn=new _,xe=new Nn,yi=new Nn,ce=new _,Ke=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wa(t)?Cs:Ms)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ye.makeRotationFromQuaternion(t),this.applyMatrix4(ye),this}rotateX(t){return ye.makeRotationX(t),this.applyMatrix4(ye),this}rotateY(t){return ye.makeRotationY(t),this.applyMatrix4(ye),this}rotateZ(t){return ye.makeRotationZ(t),this.applyMatrix4(ye),this}translate(t,e,n){return ye.makeTranslation(t,e,n),this.applyMatrix4(ye),this}scale(t,e,n){return ye.makeScale(t,e,n),this.applyMatrix4(ye),this}lookAt(t){return rr.lookAt(t),rr.updateMatrix(),this.applyMatrix4(rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jn).negate(),this.translate(jn.x,jn.y,jn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xe.setFromBufferAttribute(r),this.morphTargetsRelative?(ce.addVectors(this.boundingBox.min,xe.min),this.boundingBox.expandByPoint(ce),ce.addVectors(this.boundingBox.max,xe.max),this.boundingBox.expandByPoint(ce)):(this.boundingBox.expandByPoint(xe.min),this.boundingBox.expandByPoint(xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(t){let n=this.boundingSphere.center;if(xe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let A=e[r];yi.setFromBufferAttribute(A),this.morphTargetsRelative?(ce.addVectors(xe.min,yi.min),xe.expandByPoint(ce),ce.addVectors(xe.max,yi.max),xe.expandByPoint(ce)):(xe.expandByPoint(yi.min),xe.expandByPoint(yi.max))}xe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ce));if(e)for(let r=0,o=e.length;r<o;r++){let A=e[r],a=this.morphTargetsRelative;for(let c=0,h=A.count;c<h;c++)ce.fromBufferAttribute(A,c),a&&(jn.fromBufferAttribute(t,c),ce.add(jn)),s=Math.max(s,n.distanceToSquared(ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),A=[],a=[];for(let T=0;T<n.count;T++)A[T]=new _,a[T]=new _;let c=new _,h=new _,u=new _,g=new Ht,f=new Ht,w=new Ht,p=new _,d=new _;function l(T,E,C){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),g.fromBufferAttribute(r,T),f.fromBufferAttribute(r,E),w.fromBufferAttribute(r,C),h.sub(c),u.sub(c),f.sub(g),w.sub(g);let y=1/(f.x*w.y-w.x*f.y);isFinite(y)&&(p.copy(h).multiplyScalar(w.y).addScaledVector(u,-f.y).multiplyScalar(y),d.copy(u).multiplyScalar(f.x).addScaledVector(h,-w.x).multiplyScalar(y),A[T].add(p),A[E].add(p),A[C].add(p),a[T].add(d),a[E].add(d),a[C].add(d))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let T=0,E=I.length;T<E;++T){let C=I[T],y=C.start,V=C.count;for(let J=y,K=y+V;J<K;J+=3)l(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let x=new _,Q=new _,N=new _,D=new _;function S(T){N.fromBufferAttribute(s,T),D.copy(N);let E=A[T];x.copy(E),x.sub(N.multiplyScalar(N.dot(E))).normalize(),Q.crossVectors(D,E);let y=Q.dot(a[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,y)}for(let T=0,E=I.length;T<E;++T){let C=I[T],y=C.start,V=C.count;for(let J=y,K=y+V;J<K;J+=3)S(t.getX(J+0)),S(t.getX(J+1)),S(t.getX(J+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,f=n.count;g<f;g++)n.setXYZ(g,0,0,0);let s=new _,r=new _,o=new _,A=new _,a=new _,c=new _,h=new _,u=new _;if(t)for(let g=0,f=t.count;g<f;g+=3){let w=t.getX(g+0),p=t.getX(g+1),d=t.getX(g+2);s.fromBufferAttribute(e,w),r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),A.fromBufferAttribute(n,w),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,d),A.add(h),a.add(h),c.add(h),n.setXYZ(w,A.x,A.y,A.z),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let g=0,f=e.count;g<f;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(g+0,h.x,h.y,h.z),n.setXYZ(g+1,h.x,h.y,h.z),n.setXYZ(g+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ce.fromBufferAttribute(t,e),ce.normalize(),t.setXYZ(e,ce.x,ce.y,ce.z)}toNonIndexed(){function t(A,a){let c=A.array,h=A.itemSize,u=A.normalized,g=new c.constructor(a.length*h),f=0,w=0;for(let p=0,d=a.length;p<d;p++){A.isInterleavedBufferAttribute?f=a[p]*A.data.stride+A.offset:f=a[p]*h;for(let l=0;l<h;l++)g[w++]=c[f++]}return new le(g,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let A in s){let a=s[A],c=t(a,n);e.setAttribute(A,c)}let r=this.morphAttributes;for(let A in r){let a=[],c=r[A];for(let h=0,u=c.length;h<u;h++){let g=c[h],f=t(g,n);a.push(f)}e.morphAttributes[A]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let A=0,a=o.length;A<a;A++){let c=o[A];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,g=c.length;u<g;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let A=this.boundingSphere;return A!==null&&(t.data.boundingSphere={center:A.center.toArray(),radius:A.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let g=0,f=u.length;g<f;g++)h.push(u[g].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let A=t.boundingBox;A!==null&&(this.boundingBox=A.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xA=new se,In=new oo,Xi=new _i,IA=new _,Zi=new _,ji=new _,$i=new _,or=new _,ts=new _,DA=new _,es=new _,qt=class extends Ee{constructor(t=new Ke,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let A=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[A]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let A=this.morphTargetInfluences;if(r&&A){ts.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=A[a],u=r[a];h!==0&&(or.fromBufferAttribute(u,t),o?ts.addScaledVector(or,h):ts.addScaledVector(or.sub(e),h))}e.add(ts)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xi.copy(n.boundingSphere),Xi.applyMatrix4(r),In.copy(t.ray).recast(t.near),!(Xi.containsPoint(In.origin)===!1&&(In.intersectSphere(Xi,IA)===null||In.origin.distanceToSquared(IA)>(t.far-t.near)**2))&&(xA.copy(r).invert(),In.copy(t.ray).applyMatrix4(xA),!(n.boundingBox!==null&&In.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,In)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,A=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,g=r.groups,f=r.drawRange;if(A!==null)if(Array.isArray(o))for(let w=0,p=g.length;w<p;w++){let d=g[w],l=o[d.materialIndex],I=Math.max(d.start,f.start),x=Math.min(A.count,Math.min(d.start+d.count,f.start+f.count));for(let Q=I,N=x;Q<N;Q+=3){let D=A.getX(Q),S=A.getX(Q+1),T=A.getX(Q+2);s=ns(this,l,t,n,c,h,u,D,S,T),s&&(s.faceIndex=Math.floor(Q/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let w=Math.max(0,f.start),p=Math.min(A.count,f.start+f.count);for(let d=w,l=p;d<l;d+=3){let I=A.getX(d),x=A.getX(d+1),Q=A.getX(d+2);s=ns(this,o,t,n,c,h,u,I,x,Q),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let w=0,p=g.length;w<p;w++){let d=g[w],l=o[d.materialIndex],I=Math.max(d.start,f.start),x=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let Q=I,N=x;Q<N;Q+=3){let D=Q,S=Q+1,T=Q+2;s=ns(this,l,t,n,c,h,u,D,S,T),s&&(s.faceIndex=Math.floor(Q/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let w=Math.max(0,f.start),p=Math.min(a.count,f.start+f.count);for(let d=w,l=p;d<l;d+=3){let I=d,x=d+1,Q=d+2;s=ns(this,o,t,n,c,h,u,I,x,Q),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Gc(i,t,e,n,s,r,o,A){let a;if(t.side===fe?a=n.intersectTriangle(o,r,s,!0,A):a=n.intersectTriangle(s,r,o,t.side===Mn,A),a===null)return null;es.copy(A),es.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(es);return c<e.near||c>e.far?null:{distance:c,point:es.clone(),object:i}}function ns(i,t,e,n,s,r,o,A,a,c){i.getVertexPosition(A,Zi),i.getVertexPosition(a,ji),i.getVertexPosition(c,$i);let h=Gc(i,t,e,n,Zi,ji,$i,DA);if(h){let u=new _;Fn.getBarycoord(DA,Zi,ji,$i,u),s&&(h.uv=Fn.getInterpolatedAttribute(s,A,a,c,u,new Ht)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,A,a,c,u,new Ht)),o&&(h.normal=Fn.getInterpolatedAttribute(o,A,a,c,u,new _),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let g={a:A,b:a,c,normal:new _,materialIndex:0};Fn.getNormal(Zi,ji,$i,g.normal),h.face=g,h.barycoord=u}return h}var On=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let A=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],g=0,f=0;w("z","y","x",-1,-1,n,e,t,o,r,0),w("z","y","x",1,-1,n,e,-t,o,r,1),w("x","z","y",1,1,t,n,e,s,o,2),w("x","z","y",1,-1,t,n,-e,s,o,3),w("x","y","z",1,-1,t,e,n,s,r,4),w("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function w(p,d,l,I,x,Q,N,D,S,T,E){let C=Q/S,y=N/T,V=Q/2,J=N/2,K=D/2,X=S+1,k=T+1,j=0,G=0,it=new _;for(let ct=0;ct<k;ct++){let wt=ct*y-J;for(let Ft=0;Ft<X;Ft++){let Vt=Ft*C-V;it[p]=Vt*I,it[d]=wt*x,it[l]=K,c.push(it.x,it.y,it.z),it[p]=0,it[d]=0,it[l]=D>0?1:-1,h.push(it.x,it.y,it.z),u.push(Ft/S),u.push(1-ct/T),j+=1}}for(let ct=0;ct<T;ct++)for(let wt=0;wt<S;wt++){let Ft=g+wt+X*ct,Vt=g+wt+X*(ct+1),b=g+(wt+1)+X*(ct+1),q=g+(wt+1)+X*ct;a.push(Ft,Vt,q),a.push(Vt,b,q),G+=6}A.addGroup(f,G,E),f+=G,g+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=gi(i[e]);for(let s in n)t[s]=n[s]}return t}function Hc(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ma(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var kc={clone:gi,merge:Be},Kc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends bn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kc,this.fragmentShader=Vc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gi(t.uniforms),this.uniformsGroups=Hc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Es=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=sn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fn=new _,SA=new Ht,yA=new Ht,de=class extends Es{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=no*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fn.x,fn.y).multiplyScalar(-t/fn.z),fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fn.x,fn.y).multiplyScalar(-t/fn.z)}getViewSize(t,e){return this.getViewBounds(t,SA,yA),e.subVectors(yA,SA)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let A=this.filmOffset;A!==0&&(r+=t*A/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$n=-90,ti=1,Ao=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new de($n,ti,t,e);s.layers=this.layers,this.add(s);let r=new de($n,ti,t,e);r.layers=this.layers,this.add(r);let o=new de($n,ti,t,e);o.layers=this.layers,this.add(o);let A=new de($n,ti,t,e);A.layers=this.layers,this.add(A);let a=new de($n,ti,t,e);a.layers=this.layers,this.add(a);let c=new de($n,ti,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,A,a]=e;for(let c of e)this.remove(c);if(t===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),A.up.set(0,1,0),A.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),A.up.set(0,-1,0),A.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,A,a,c,h]=this.children,u=t.getRenderTarget(),g=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),w=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,A),t.setRenderTarget(n,3,s),t.render(e,a),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,g,f),t.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},Qs=class extends Ie{constructor(t,e,n,s,r,o,A,a,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ai,super(t,e,n,s,r,o,A,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ao=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qs(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ge}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fe,blending:wn});r.uniforms.tEquirect.value=e;let o=new qt(s,r),A=e.minFilter;return e.minFilter===_n&&(e.minFilter=Ge),new Ao(1,10,this).update(t,o),e.minFilter=A,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ar=new _,Yc=new _,zc=new Lt,tn=class{constructor(t=new _(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ar.subVectors(n,e).cross(Yc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ar),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zc.getNormalMatrix(t),s=this.coplanarPoint(Ar).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dn=new _i,is=new _,Ui=class{constructor(t=new tn,e=new tn,n=new tn,s=new tn,r=new tn,o=new tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let A=this.planes;return A[0].copy(t),A[1].copy(e),A[2].copy(n),A[3].copy(s),A[4].copy(r),A[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=sn){let n=this.planes,s=t.elements,r=s[0],o=s[1],A=s[2],a=s[3],c=s[4],h=s[5],u=s[6],g=s[7],f=s[8],w=s[9],p=s[10],d=s[11],l=s[12],I=s[13],x=s[14],Q=s[15];if(n[0].setComponents(a-r,g-c,d-f,Q-l).normalize(),n[1].setComponents(a+r,g+c,d+f,Q+l).normalize(),n[2].setComponents(a+o,g+h,d+w,Q+I).normalize(),n[3].setComponents(a-o,g-h,d-w,Q-I).normalize(),n[4].setComponents(a-A,g-u,d-p,Q-x).normalize(),e===sn)n[5].setComponents(a+A,g+u,d+p,Q+x).normalize();else if(e===ds)n[5].setComponents(A,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dn)}intersectsSprite(t){return Dn.center.set(0,0,0),Dn.radius=.7071067811865476,Dn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(is.x=s.normal.x>0?t.max.x:t.min.x,is.y=s.normal.y>0?t.max.y:t.min.y,is.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(is)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ca(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wc(i){let t=new WeakMap;function e(A,a){let c=A.array,h=A.usage,u=c.byteLength,g=i.createBuffer();i.bindBuffer(a,g),i.bufferData(a,c,h),A.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)A.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:u}}function n(A,a,c){let h=a.array,u=a.updateRanges;if(i.bindBuffer(c,A),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,w)=>f.start-w.start);let g=0;for(let f=1;f<u.length;f++){let w=u[g],p=u[f];p.start<=w.start+w.count+1?w.count=Math.max(w.count,p.start+p.count-w.start):(++g,u[g]=p)}u.length=g+1;for(let f=0,w=u.length;f<w;f++){let p=u[f];i.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(A){return A.isInterleavedBufferAttribute&&(A=A.data),t.get(A)}function r(A){A.isInterleavedBufferAttribute&&(A=A.data);let a=t.get(A);a&&(i.deleteBuffer(a.buffer),t.delete(A))}function o(A,a){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let h=t.get(A);(!h||h.version<A.version)&&t.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=t.get(A);if(c===void 0)t.set(A,e(A,a));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,A,a),c.version=A.version}}return{get:s,remove:r,update:o}}var ui=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,A=Math.floor(n),a=Math.floor(s),c=A+1,h=a+1,u=t/A,g=e/a,f=[],w=[],p=[],d=[];for(let l=0;l<h;l++){let I=l*g-o;for(let x=0;x<c;x++){let Q=x*u-r;w.push(Q,-I,0),p.push(0,0,1),d.push(x/A),d.push(1-l/a)}}for(let l=0;l<a;l++)for(let I=0;I<A;I++){let x=I+c*l,Q=I+c*(l+1),N=I+1+c*(l+1),D=I+1+c*l;f.push(x,Q,D),f.push(Q,N,D)}this.setIndex(f),this.setAttribute("position",new He(w,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xc=`#ifdef USE_ALPHAHASH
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
#endif`,Zc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$c=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,el=`#ifdef USE_AOMAP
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
#endif`,nl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,il=`#ifdef USE_BATCHING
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
#endif`,sl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ol=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Al=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,al=`#ifdef USE_IRIDESCENCE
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
#endif`,cl=`#ifdef USE_BUMPMAP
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
#endif`,ll=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ul=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pl=`#define PI 3.141592653589793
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
} // validated`,Ml=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cl=`vec3 transformedNormal = objectNormal;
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
#endif`,El=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ql=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ml=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Il="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sl=`#ifdef USE_ENVMAP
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
#endif`,yl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rl=`#ifdef USE_ENVMAP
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
#endif`,Ll=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fl=`#ifdef USE_ENVMAP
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
#endif`,vl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_l=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ul=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nl=`#ifdef USE_GRADIENTMAP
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
}`,bl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ol=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jl=`uniform bool receiveShadow;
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
#endif`,Gl=`#ifdef USE_ENVMAP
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
#endif`,Hl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yl=`PhysicalMaterial material;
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
#endif`,zl=`struct PhysicalMaterial {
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
}`,Wl=`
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
#endif`,ql=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$l=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,th=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ih=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sh=`#if defined( USE_POINTS_UV )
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
#endif`,rh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ah=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ah=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ch=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lh=`#ifdef USE_MORPHTARGETS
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
#endif`,hh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wh=`#ifdef USE_NORMALMAP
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
#endif`,ph=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ch=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ih=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Th=`float getShadowMask() {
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
}`,_h=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uh=`#ifdef USE_SKINNING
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
#endif`,Nh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bh=`#ifdef USE_SKINNING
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
#endif`,Oh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ph=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hh=`#ifdef USE_TRANSMISSION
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
#endif`,kh=`#ifdef USE_TRANSMISSION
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
#endif`,Kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qh=`uniform sampler2D t2D;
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
}`,Xh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$h=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,ng=`#define DISTANCE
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
}`,ig=`#define DISTANCE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#define LAMBERT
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
}`,hg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,dg=`#define NORMAL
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
}`,fg=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,pg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:qc,alphahash_pars_fragment:Xc,alphamap_fragment:Zc,alphamap_pars_fragment:jc,alphatest_fragment:$c,alphatest_pars_fragment:tl,aomap_fragment:el,aomap_pars_fragment:nl,batching_pars_vertex:il,batching_vertex:sl,begin_vertex:rl,beginnormal_vertex:ol,bsdfs:Al,iridescence_fragment:al,bumpmap_pars_fragment:cl,clipping_planes_fragment:ll,clipping_planes_pars_fragment:hl,clipping_planes_pars_vertex:gl,clipping_planes_vertex:ul,color_fragment:dl,color_pars_fragment:fl,color_pars_vertex:Bl,color_vertex:wl,common:pl,cube_uv_reflection_fragment:Ml,defaultnormal_vertex:Cl,displacementmap_pars_vertex:El,displacementmap_vertex:Ql,emissivemap_fragment:ml,emissivemap_pars_fragment:xl,colorspace_fragment:Il,colorspace_pars_fragment:Dl,envmap_fragment:Sl,envmap_common_pars_fragment:yl,envmap_pars_fragment:Rl,envmap_pars_vertex:Ll,envmap_physical_pars_fragment:Gl,envmap_vertex:Fl,fog_vertex:vl,fog_pars_vertex:Tl,fog_fragment:_l,fog_pars_fragment:Ul,gradientmap_pars_fragment:Nl,lightmap_pars_fragment:bl,lights_lambert_fragment:Ol,lights_lambert_pars_fragment:Pl,lights_pars_begin:Jl,lights_toon_fragment:Hl,lights_toon_pars_fragment:kl,lights_phong_fragment:Kl,lights_phong_pars_fragment:Vl,lights_physical_fragment:Yl,lights_physical_pars_fragment:zl,lights_fragment_begin:Wl,lights_fragment_maps:ql,lights_fragment_end:Xl,logdepthbuf_fragment:Zl,logdepthbuf_pars_fragment:jl,logdepthbuf_pars_vertex:$l,logdepthbuf_vertex:th,map_fragment:eh,map_pars_fragment:nh,map_particle_fragment:ih,map_particle_pars_fragment:sh,metalnessmap_fragment:rh,metalnessmap_pars_fragment:oh,morphinstance_vertex:Ah,morphcolor_vertex:ah,morphnormal_vertex:ch,morphtarget_pars_vertex:lh,morphtarget_vertex:hh,normal_fragment_begin:gh,normal_fragment_maps:uh,normal_pars_fragment:dh,normal_pars_vertex:fh,normal_vertex:Bh,normalmap_pars_fragment:wh,clearcoat_normal_fragment_begin:ph,clearcoat_normal_fragment_maps:Mh,clearcoat_pars_fragment:Ch,iridescence_pars_fragment:Eh,opaque_fragment:Qh,packing:mh,premultiplied_alpha_fragment:xh,project_vertex:Ih,dithering_fragment:Dh,dithering_pars_fragment:Sh,roughnessmap_fragment:yh,roughnessmap_pars_fragment:Rh,shadowmap_pars_fragment:Lh,shadowmap_pars_vertex:Fh,shadowmap_vertex:vh,shadowmask_pars_fragment:Th,skinbase_vertex:_h,skinning_pars_vertex:Uh,skinning_vertex:Nh,skinnormal_vertex:bh,specularmap_fragment:Oh,specularmap_pars_fragment:Ph,tonemapping_fragment:Jh,tonemapping_pars_fragment:Gh,transmission_fragment:Hh,transmission_pars_fragment:kh,uv_pars_fragment:Kh,uv_pars_vertex:Vh,uv_vertex:Yh,worldpos_vertex:zh,background_vert:Wh,background_frag:qh,backgroundCube_vert:Xh,backgroundCube_frag:Zh,cube_vert:jh,cube_frag:$h,depth_vert:tg,depth_frag:eg,distanceRGBA_vert:ng,distanceRGBA_frag:ig,equirect_vert:sg,equirect_frag:rg,linedashed_vert:og,linedashed_frag:Ag,meshbasic_vert:ag,meshbasic_frag:cg,meshlambert_vert:lg,meshlambert_frag:hg,meshmatcap_vert:gg,meshmatcap_frag:ug,meshnormal_vert:dg,meshnormal_frag:fg,meshphong_vert:Bg,meshphong_frag:wg,meshphysical_vert:pg,meshphysical_frag:Mg,meshtoon_vert:Cg,meshtoon_frag:Eg,points_vert:Qg,points_frag:mg,shadow_vert:xg,shadow_frag:Ig,sprite_vert:Dg,sprite_frag:Sg},st={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Je={basic:{uniforms:Be([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Be([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new _t(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Be([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Be([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Be([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new _t(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Be([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Be([st.points,st.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Be([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Be([st.common,st.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Be([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Be([st.sprite,st.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Be([st.common,st.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Be([st.lights,st.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Je.physical={uniforms:Be([Je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var ss={r:0,b:0,g:0},Sn=new ke,yg=new se;function Rg(i,t,e,n,s,r,o){let A=new _t(0),a=r===!0?0:1,c,h,u=null,g=0,f=null;function w(I){let x=I.isScene===!0?I.background:null;return x&&x.isTexture&&(x=(I.backgroundBlurriness>0?e:t).get(x)),x}function p(I){let x=!1,Q=w(I);Q===null?l(A,a):Q&&Q.isColor&&(l(Q,1),x=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(I,x){let Q=w(x);Q&&(Q.isCubeTexture||Q.mapping===vs)?(h===void 0&&(h=new qt(new On(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:gi(Je.backgroundCube.uniforms),vertexShader:Je.backgroundCube.vertexShader,fragmentShader:Je.backgroundCube.fragmentShader,side:fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,D,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Sn.copy(x.backgroundRotation),Sn.x*=-1,Sn.y*=-1,Sn.z*=-1,Q.isCubeTexture&&Q.isRenderTargetTexture===!1&&(Sn.y*=-1,Sn.z*=-1),h.material.uniforms.envMap.value=Q,h.material.uniforms.flipEnvMap.value=Q.isCubeTexture&&Q.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Sn)),h.material.toneMapped=Jt.getTransfer(Q.colorSpace)!==zt,(u!==Q||g!==Q.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=Q,g=Q.version,f=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):Q&&Q.isTexture&&(c===void 0&&(c=new qt(new ui(2,2),new Ve({name:"BackgroundMaterial",uniforms:gi(Je.background.uniforms),vertexShader:Je.background.vertexShader,fragmentShader:Je.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=Q,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(Q.colorSpace)!==zt,Q.matrixAutoUpdate===!0&&Q.updateMatrix(),c.material.uniforms.uvTransform.value.copy(Q.matrix),(u!==Q||g!==Q.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=Q,g=Q.version,f=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function l(I,x){I.getRGB(ss,Ma(i)),n.buffers.color.setClear(ss.r,ss.g,ss.b,x,o)}return{getClearColor:function(){return A},setClearColor:function(I,x=1){A.set(I),a=x,l(A,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,l(A,a)},render:p,addToRenderList:d}}function Lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,o=!1;function A(C,y,V,J,K){let X=!1,k=u(J,V,y);r!==k&&(r=k,c(r.object)),X=f(C,J,V,K),X&&w(C,J,V,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,Q(C,y,V,J),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function a(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,y,V){let J=V.wireframe===!0,K=n[C.id];K===void 0&&(K={},n[C.id]=K);let X=K[y.id];X===void 0&&(X={},K[y.id]=X);let k=X[J];return k===void 0&&(k=g(a()),X[J]=k),k}function g(C){let y=[],V=[],J=[];for(let K=0;K<e;K++)y[K]=0,V[K]=0,J[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:V,attributeDivisors:J,object:C,attributes:{},index:null}}function f(C,y,V,J){let K=r.attributes,X=y.attributes,k=0,j=V.getAttributes();for(let G in j)if(j[G].location>=0){let ct=K[G],wt=X[G];if(wt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(wt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(wt=C.instanceColor)),ct===void 0||ct.attribute!==wt||wt&&ct.data!==wt.data)return!0;k++}return r.attributesNum!==k||r.index!==J}function w(C,y,V,J){let K={},X=y.attributes,k=0,j=V.getAttributes();for(let G in j)if(j[G].location>=0){let ct=X[G];ct===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor));let wt={};wt.attribute=ct,ct&&ct.data&&(wt.data=ct.data),K[G]=wt,k++}r.attributes=K,r.attributesNum=k,r.index=J}function p(){let C=r.newAttributes;for(let y=0,V=C.length;y<V;y++)C[y]=0}function d(C){l(C,0)}function l(C,y){let V=r.newAttributes,J=r.enabledAttributes,K=r.attributeDivisors;V[C]=1,J[C]===0&&(i.enableVertexAttribArray(C),J[C]=1),K[C]!==y&&(i.vertexAttribDivisor(C,y),K[C]=y)}function I(){let C=r.newAttributes,y=r.enabledAttributes;for(let V=0,J=y.length;V<J;V++)y[V]!==C[V]&&(i.disableVertexAttribArray(V),y[V]=0)}function x(C,y,V,J,K,X,k){k===!0?i.vertexAttribIPointer(C,y,V,K,X):i.vertexAttribPointer(C,y,V,J,K,X)}function Q(C,y,V,J){p();let K=J.attributes,X=V.getAttributes(),k=y.defaultAttributeValues;for(let j in X){let G=X[j];if(G.location>=0){let it=K[j];if(it===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),it!==void 0){let ct=it.normalized,wt=it.itemSize,Ft=t.get(it);if(Ft===void 0)continue;let Vt=Ft.buffer,b=Ft.type,q=Ft.bytesPerElement,nt=b===i.INT||b===i.UNSIGNED_INT||it.gpuType===_o;if(it.isInterleavedBufferAttribute){let et=it.data,Ct=et.stride,xt=it.offset;if(et.isInstancedInterleavedBuffer){for(let St=0;St<G.locationSize;St++)l(G.location+St,et.meshPerAttribute);C.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let St=0;St<G.locationSize;St++)d(G.location+St);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let St=0;St<G.locationSize;St++)x(G.location+St,wt/G.locationSize,b,ct,Ct*q,(xt+wt/G.locationSize*St)*q,nt)}else{if(it.isInstancedBufferAttribute){for(let et=0;et<G.locationSize;et++)l(G.location+et,it.meshPerAttribute);C.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let et=0;et<G.locationSize;et++)d(G.location+et);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let et=0;et<G.locationSize;et++)x(G.location+et,wt/G.locationSize,b,ct,wt*q,wt/G.locationSize*et*q,nt)}}else if(k!==void 0){let ct=k[j];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(G.location,ct);break;case 3:i.vertexAttrib3fv(G.location,ct);break;case 4:i.vertexAttrib4fv(G.location,ct);break;default:i.vertexAttrib1fv(G.location,ct)}}}}I()}function N(){T();for(let C in n){let y=n[C];for(let V in y){let J=y[V];for(let K in J)h(J[K].object),delete J[K];delete y[V]}delete n[C]}}function D(C){if(n[C.id]===void 0)return;let y=n[C.id];for(let V in y){let J=y[V];for(let K in J)h(J[K].object),delete J[K];delete y[V]}delete n[C.id]}function S(C){for(let y in n){let V=n[y];if(V[C.id]===void 0)continue;let J=V[C.id];for(let K in J)h(J[K].object),delete J[K];delete V[C.id]}}function T(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:A,reset:T,resetDefaultState:E,dispose:N,releaseStatesOfGeometry:D,releaseStatesOfProgram:S,initAttributes:p,enableAttribute:d,disableUnusedAttributes:I}}function Fg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function A(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let w=0;w<u;w++)f+=h[w];e.update(f,n,1)}function a(c,h,u,g){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let w=0;w<c.length;w++)o(c[w],h[w],g[w]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,g,0,u);let w=0;for(let p=0;p<u;p++)w+=h[p]*g[p];e.update(w,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=A,this.renderMultiDrawInstances=a}function vg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Ue&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function A(S){let T=S===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==on&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==nn&&!T)}function a(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),Q=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=w>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:A,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:g,maxTextures:f,maxVertexTextures:w,maxTextureSize:p,maxCubemapSize:d,maxAttributes:l,maxVertexUniforms:I,maxVaryings:x,maxFragmentUniforms:Q,vertexTextures:N,maxSamples:D}}function Tg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new tn,A=new Lt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,g){let f=u.length!==0||g||n!==0||s;return s=g,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,g){e=h(u,g,0)},this.setState=function(u,g,f){let w=u.clippingPlanes,p=u.clipIntersection,d=u.clipShadows,l=i.get(u);if(!s||w===null||w.length===0||r&&!d)r?h(null):c();else{let I=r?0:n,x=I*4,Q=l.clippingState||null;a.value=Q,Q=h(w,g,x,f);for(let N=0;N!==x;++N)Q[N]=e[N];l.clippingState=Q,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=I}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,g,f,w){let p=u!==null?u.length:0,d=null;if(p!==0){if(d=a.value,w!==!0||d===null){let l=f+p*4,I=g.matrixWorldInverse;A.getNormalMatrix(I),(d===null||d.length<l)&&(d=new Float32Array(l));for(let x=0,Q=f;x!==p;++x,Q+=4)o.copy(u[x]).applyMatrix4(I,A),o.normal.toArray(d,Q),d[Q+3]=o.constant}a.value=d,a.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,d}}function _g(i){let t=new WeakMap;function e(o,A){return A===Ir?o.mapping=ai:A===Dr&&(o.mapping=ci),o}function n(o){if(o&&o.isTexture){let A=o.mapping;if(A===Ir||A===Dr)if(t.has(o)){let a=t.get(o).texture;return e(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let c=new ao(a.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let A=o.target;A.removeEventListener("dispose",s);let a=t.get(A);a!==void 0&&(t.delete(A),a.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ms=class extends Es{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,A=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,A-=h*this.view.offsetY,a=A-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,A,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ni=4,RA=[.125,.215,.35,.446,.526,.582],vn=20,ar=new ms,LA=new _t,cr=null,lr=0,hr=0,gr=!1,Rn=(1+Math.sqrt(5))/2,ei=1/Rn,FA=[new _(-Rn,ei,0),new _(Rn,ei,0),new _(-ei,0,Rn),new _(ei,0,Rn),new _(0,Rn,-ei),new _(0,Rn,ei),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)],di=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){cr=this._renderer.getRenderTarget(),lr=this._renderer.getActiveCubeFace(),hr=this._renderer.getActiveMipmapLevel(),gr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_A(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=TA(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cr,lr,hr),this._renderer.xr.enabled=gr,t.scissorTest=!1,rs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ai||t.mapping===ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cr=this._renderer.getRenderTarget(),lr=this._renderer.getActiveCubeFace(),hr=this._renderer.getActiveMipmapLevel(),gr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Ni,format:Ue,colorSpace:Mi,depthBuffer:!1},s=vA(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vA(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ug(r)),this._blurMaterial=Ng(r,t,e)}return s}_compileMaterial(t){let e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,ar)}_sceneToCubeUV(t,e,n,s){let A=new de(90,1,e,n),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,g=h.toneMapping;h.getClearColor(LA),h.toneMapping=pn,h.autoClear=!1;let f=new be({name:"PMREM.Background",side:fe,depthWrite:!1,depthTest:!1}),w=new qt(new On,f),p=!1,d=t.background;d?d.isColor&&(f.color.copy(d),t.background=null,p=!0):(f.color.copy(LA),p=!0);for(let l=0;l<6;l++){let I=l%3;I===0?(A.up.set(0,a[l],0),A.lookAt(c[l],0,0)):I===1?(A.up.set(0,0,a[l]),A.lookAt(0,c[l],0)):(A.up.set(0,a[l],0),A.lookAt(0,0,c[l]));let x=this._cubeSize;rs(s,I*x,l>2?x:0,x,x),h.setRenderTarget(s),p&&h.render(w,A),h.render(t,A)}w.geometry.dispose(),w.material.dispose(),h.toneMapping=g,h.autoClear=u,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ai||t.mapping===ci;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_A()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=TA());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),A=r.uniforms;A.envMap.value=t;let a=this._cubeSize;rs(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(o,ar)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),A=FA[(s-r-1)%FA.length];this._blur(t,r-1,r,o,A)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,A){let a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new qt(this._lodPlanes[s],c),g=c.uniforms,f=this._sizeLods[n]-1,w=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vn-1),p=r/w,d=isFinite(r)?1+Math.floor(h*p):vn;d>vn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${vn}`);let l=[],I=0;for(let S=0;S<vn;++S){let T=S/p,E=Math.exp(-T*T/2);l.push(E),S===0?I+=E:S<d&&(I+=2*E)}for(let S=0;S<l.length;S++)l[S]=l[S]/I;g.envMap.value=t.texture,g.samples.value=d,g.weights.value=l,g.latitudinal.value=o==="latitudinal",A&&(g.poleAxis.value=A);let{_lodMax:x}=this;g.dTheta.value=w,g.mipInt.value=x-n;let Q=this._sizeLods[s],N=3*Q*(s>x-ni?s-x+ni:0),D=4*(this._cubeSize-Q);rs(e,N,D,3*Q,2*Q),a.setRenderTarget(e),a.render(u,ar)}};function Ug(i){let t=[],e=[],n=[],s=i,r=i-ni+1+RA.length;for(let o=0;o<r;o++){let A=Math.pow(2,s);e.push(A);let a=1/A;o>i-ni?a=RA[o-i+ni-1]:o===0&&(a=0),n.push(a);let c=1/(A-2),h=-c,u=1+c,g=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,w=6,p=3,d=2,l=1,I=new Float32Array(p*w*f),x=new Float32Array(d*w*f),Q=new Float32Array(l*w*f);for(let D=0;D<f;D++){let S=D%3*2/3-1,T=D>2?0:-1,E=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];I.set(E,p*w*D),x.set(g,d*w*D);let C=[D,D,D,D,D,D];Q.set(C,l*w*D)}let N=new Ke;N.setAttribute("position",new le(I,p)),N.setAttribute("uv",new le(x,d)),N.setAttribute("faceIndex",new le(Q,l)),t.push(N),s>ni&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vA(i,t,e){let n=new An(i,t,e);return n.texture.mapping=vs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ng(i,t,e){let n=new Float32Array(vn),s=new _(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function TA(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function _A(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Jo(){return`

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
	`}function bg(i){let t=new WeakMap,e=null;function n(A){if(A&&A.isTexture){let a=A.mapping,c=a===Ir||a===Dr,h=a===ai||a===ci;if(c||h){let u=t.get(A),g=u!==void 0?u.texture.pmremVersion:0;if(A.isRenderTargetTexture&&A.pmremVersion!==g)return e===null&&(e=new di(i)),u=c?e.fromEquirectangular(A,u):e.fromCubemap(A,u),u.texture.pmremVersion=A.pmremVersion,t.set(A,u),u.texture;if(u!==void 0)return u.texture;{let f=A.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new di(i)),u=c?e.fromEquirectangular(A):e.fromCubemap(A),u.texture.pmremVersion=A.pmremVersion,t.set(A,u),A.addEventListener("dispose",r),u.texture):null}}}return A}function s(A){let a=0,c=6;for(let h=0;h<c;h++)A[h]!==void 0&&a++;return a===c}function r(A){let a=A.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Og(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Li("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Pg(i,t,e,n){let s={},r=new WeakMap;function o(u){let g=u.target;g.index!==null&&t.remove(g.index);for(let w in g.attributes)t.remove(g.attributes[w]);for(let w in g.morphAttributes){let p=g.morphAttributes[w];for(let d=0,l=p.length;d<l;d++)t.remove(p[d])}g.removeEventListener("dispose",o),delete s[g.id];let f=r.get(g);f&&(t.remove(f),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function A(u,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function a(u){let g=u.attributes;for(let w in g)t.update(g[w],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let w in f){let p=f[w];for(let d=0,l=p.length;d<l;d++)t.update(p[d],i.ARRAY_BUFFER)}}function c(u){let g=[],f=u.index,w=u.attributes.position,p=0;if(f!==null){let I=f.array;p=f.version;for(let x=0,Q=I.length;x<Q;x+=3){let N=I[x+0],D=I[x+1],S=I[x+2];g.push(N,D,D,S,S,N)}}else if(w!==void 0){let I=w.array;p=w.version;for(let x=0,Q=I.length/3-1;x<Q;x+=3){let N=x+0,D=x+1,S=x+2;g.push(N,D,D,S,S,N)}}else return;let d=new(wa(g)?Cs:Ms)(g,1);d.version=p;let l=r.get(u);l&&t.remove(l),r.set(u,d)}function h(u){let g=r.get(u);if(g){let f=u.index;f!==null&&g.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:A,update:a,getWireframeAttribute:h}}function Jg(i,t,e){let n;function s(g){n=g}let r,o;function A(g){r=g.type,o=g.bytesPerElement}function a(g,f){i.drawElements(n,f,r,g*o),e.update(f,n,1)}function c(g,f,w){w!==0&&(i.drawElementsInstanced(n,f,r,g*o,w),e.update(f,n,w))}function h(g,f,w){if(w===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,g,0,w);let d=0;for(let l=0;l<w;l++)d+=f[l];e.update(d,n,1)}function u(g,f,w,p){if(w===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let l=0;l<g.length;l++)c(g[l]/o,f[l],p[l]);else{d.multiDrawElementsInstancedWEBGL(n,f,0,r,g,0,p,0,w);let l=0;for(let I=0;I<w;I++)l+=f[I]*p[I];e.update(l,n,1)}}this.setMode=s,this.setIndex=A,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,A){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=A*(r/3);break;case i.LINES:e.lines+=A*(r/2);break;case i.LINE_STRIP:e.lines+=A*(r-1);break;case i.LINE_LOOP:e.lines+=A*r;break;case i.POINTS:e.points+=A*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hg(i,t,e){let n=new WeakMap,s=new Wt;function r(o,A,a){let c=o.morphTargetInfluences,h=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,u=h!==void 0?h.length:0,g=n.get(A);if(g===void 0||g.count!==u){let E=function(){S.dispose(),n.delete(A),A.removeEventListener("dispose",E)};g!==void 0&&g.texture.dispose();let f=A.morphAttributes.position!==void 0,w=A.morphAttributes.normal!==void 0,p=A.morphAttributes.color!==void 0,d=A.morphAttributes.position||[],l=A.morphAttributes.normal||[],I=A.morphAttributes.color||[],x=0;f===!0&&(x=1),w===!0&&(x=2),p===!0&&(x=3);let Q=A.attributes.position.count*x,N=1;Q>t.maxTextureSize&&(N=Math.ceil(Q/t.maxTextureSize),Q=t.maxTextureSize);let D=new Float32Array(Q*N*4*u),S=new ws(D,Q,N,u);S.type=nn,S.needsUpdate=!0;let T=x*4;for(let C=0;C<u;C++){let y=d[C],V=l[C],J=I[C],K=Q*N*4*C;for(let X=0;X<y.count;X++){let k=X*T;f===!0&&(s.fromBufferAttribute(y,X),D[K+k+0]=s.x,D[K+k+1]=s.y,D[K+k+2]=s.z,D[K+k+3]=0),w===!0&&(s.fromBufferAttribute(V,X),D[K+k+4]=s.x,D[K+k+5]=s.y,D[K+k+6]=s.z,D[K+k+7]=0),p===!0&&(s.fromBufferAttribute(J,X),D[K+k+8]=s.x,D[K+k+9]=s.y,D[K+k+10]=s.z,D[K+k+11]=J.itemSize===4?s.w:1)}}g={count:u,texture:S,size:new Ht(Q,N)},n.set(A,g),A.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];let w=A.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",w),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function kg(i,t,e,n){let s=new WeakMap;function r(a){let c=n.render.frame,h=a.geometry,u=t.get(a,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",A)===!1&&a.addEventListener("dispose",A),s.get(a)!==c&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),s.set(a,c))),a.isSkinnedMesh){let g=a.skeleton;s.get(g)!==c&&(g.update(),s.set(g,c))}return u}function o(){s=new WeakMap}function A(a){let c=a.target;c.removeEventListener("dispose",A),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var xs=class extends Ie{constructor(t,e,n,s,r,o,A,a,c,h=si){if(h!==si&&h!==hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===si&&(n=Un),n===void 0&&h===hi&&(n=li),super(null,s,r,o,A,a,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=A!==void 0?A:Ne,this.minFilter=a!==void 0?a:Ne,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ea=new Ie,UA=new xs(1,1),Qa=new ws,ma=new ro,xa=new Qs,NA=[],bA=[],OA=new Float32Array(16),PA=new Float32Array(9),JA=new Float32Array(4);function Ci(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=NA[s];if(r===void 0&&(r=new Float32Array(s),NA[s]=r),t!==0){n.toArray(r,0);for(let o=1,A=0;o!==t;++o)A+=e,i[o].toArray(r,A)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _s(i,t){let e=bA[t];e===void 0&&(e=new Int32Array(t),bA[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),ae(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),ae(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),ae(e,t)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ae(e,t)}else{if(Ae(e,n))return;JA.set(n),i.uniformMatrix2fv(this.addr,!1,JA),ae(e,n)}}function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ae(e,t)}else{if(Ae(e,n))return;PA.set(n),i.uniformMatrix3fv(this.addr,!1,PA),ae(e,n)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ae(e,t)}else{if(Ae(e,n))return;OA.set(n),i.uniformMatrix4fv(this.addr,!1,OA),ae(e,n)}}function Zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),ae(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),ae(e,t)}}function tu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),ae(e,t)}}function eu(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),ae(e,t)}}function iu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),ae(e,t)}}function su(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),ae(e,t)}}function ru(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(UA.compareFunction=Ba,r=UA):r=Ea,e.setTexture2D(t||r,s)}function ou(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ma,s)}function Au(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xa,s)}function au(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qa,s)}function cu(i){switch(i){case 5126:return Kg;case 35664:return Vg;case 35665:return Yg;case 35666:return zg;case 35674:return Wg;case 35675:return qg;case 35676:return Xg;case 5124:case 35670:return Zg;case 35667:case 35671:return jg;case 35668:case 35672:return $g;case 35669:case 35673:return tu;case 5125:return eu;case 36294:return nu;case 36295:return iu;case 36296:return su;case 35678:case 36198:case 36298:case 36306:case 35682:return ru;case 35679:case 36299:case 36307:return ou;case 35680:case 36300:case 36308:case 36293:return Au;case 36289:case 36303:case 36311:case 36292:return au}}function lu(i,t){i.uniform1fv(this.addr,t)}function hu(i,t){let e=Ci(t,this.size,2);i.uniform2fv(this.addr,e)}function gu(i,t){let e=Ci(t,this.size,3);i.uniform3fv(this.addr,e)}function uu(i,t){let e=Ci(t,this.size,4);i.uniform4fv(this.addr,e)}function du(i,t){let e=Ci(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fu(i,t){let e=Ci(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bu(i,t){let e=Ci(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wu(i,t){i.uniform1iv(this.addr,t)}function pu(i,t){i.uniform2iv(this.addr,t)}function Mu(i,t){i.uniform3iv(this.addr,t)}function Cu(i,t){i.uniform4iv(this.addr,t)}function Eu(i,t){i.uniform1uiv(this.addr,t)}function Qu(i,t){i.uniform2uiv(this.addr,t)}function mu(i,t){i.uniform3uiv(this.addr,t)}function xu(i,t){i.uniform4uiv(this.addr,t)}function Iu(i,t,e){let n=this.cache,s=t.length,r=_s(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ea,r[o])}function Du(i,t,e){let n=this.cache,s=t.length,r=_s(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ma,r[o])}function Su(i,t,e){let n=this.cache,s=t.length,r=_s(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xa,r[o])}function yu(i,t,e){let n=this.cache,s=t.length,r=_s(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qa,r[o])}function Ru(i){switch(i){case 5126:return lu;case 35664:return hu;case 35665:return gu;case 35666:return uu;case 35674:return du;case 35675:return fu;case 35676:return Bu;case 5124:case 35670:return wu;case 35667:case 35671:return pu;case 35668:case 35672:return Mu;case 35669:case 35673:return Cu;case 5125:return Eu;case 36294:return Qu;case 36295:return mu;case 36296:return xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Iu;case 35679:case 36299:case 36307:return Du;case 35680:case 36300:case 36308:case 36293:return Su;case 36289:case 36303:case 36311:case 36292:return yu}}var co=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cu(e.type)}},lo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ru(e.type)}},ho=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let A=s[r];A.setValue(t,e[A.id],n)}}},ur=/(\w+)(\])?(\[|\.)?/g;function GA(i,t){i.seq.push(t),i.map[t.id]=t}function Lu(i,t,e){let n=i.name,s=n.length;for(ur.lastIndex=0;;){let r=ur.exec(n),o=ur.lastIndex,A=r[1],a=r[2]==="]",c=r[3];if(a&&(A=A|0),c===void 0||c==="["&&o+2===s){GA(e,c===void 0?new co(A,i,t):new lo(A,i,t));break}else{let u=e.map[A];u===void 0&&(u=new ho(A),GA(e,u)),e=u}}}var oi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Lu(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let A=e[r],a=n[A.id];a.needsUpdate!==!1&&A.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function HA(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fu=37297,vu=0;function Tu(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let A=o+1;n.push(`${A===t?">":" "} ${A}: ${e[o]}`)}return n.join(`
`)}var kA=new Lt;function _u(i){Jt._getMatrix(kA,Jt.workingColorSpace,i);let t=`mat3( ${kA.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Ts:return[t,"LinearTransferOETF"];case zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function KA(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Tu(i.getShaderSource(t),o)}else return s}function Uu(i,t){let e=_u(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Nu(i,t){let e;switch(t){case ac:e="Linear";break;case cc:e="Reinhard";break;case lc:e="Cineon";break;case hc:e="ACESFilmic";break;case uc:e="AgX";break;case To:e="Neutral";break;case gc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var os=new _;function bu(){Jt.getLuminanceCoefficients(os);let i=os.x.toFixed(4),t=os.y.toFixed(4),e=os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ou(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fi).join(`
`)}function Pu(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ju(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,A=1;r.type===i.FLOAT_MAT2&&(A=2),r.type===i.FLOAT_MAT3&&(A=3),r.type===i.FLOAT_MAT4&&(A=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:A}}return e}function Fi(i){return i!==""}function VA(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function YA(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gu=/^[ \t]*#include +<([\w\d./]+)>/gm;function go(i){return i.replace(Gu,ku)}var Hu=new Map;function ku(i,t){let e=Tt[t];if(e===void 0){let n=Hu.get(t);if(n!==void 0)e=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return go(e)}var Ku=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zA(i){return i.replace(Ku,Vu)}function Vu(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function WA(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Yu(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===na?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ga?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$e&&(t="SHADOWMAP_TYPE_VSM"),t}function zu(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ai:case ci:t="ENVMAP_TYPE_CUBE";break;case vs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wu(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ci&&(t="ENVMAP_MODE_REFRACTION"),t}function qu(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ia:t="ENVMAP_BLENDING_MULTIPLY";break;case oc:t="ENVMAP_BLENDING_MIX";break;case Ac:t="ENVMAP_BLENDING_ADD";break}return t}function Xu(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Zu(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,A=e.fragmentShader,a=Yu(e),c=zu(e),h=Wu(e),u=qu(e),g=Xu(e),f=Ou(e),w=Pu(r),p=s.createProgram(),d,l,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w].filter(Fi).join(`
`),d.length>0&&(d+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w].filter(Fi).join(`
`),l.length>0&&(l+=`
`)):(d=[WA(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fi).join(`
`),l=[WA(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pn?"#define TONE_MAPPING":"",e.toneMapping!==pn?Tt.tonemapping_pars_fragment:"",e.toneMapping!==pn?Nu("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Uu("linearToOutputTexel",e.outputColorSpace),bu(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fi).join(`
`)),o=go(o),o=VA(o,e),o=YA(o,e),A=go(A),A=VA(A,e),A=YA(A,e),o=zA(o),A=zA(A),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,l=["#define varying in",e.glslVersion===aA?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===aA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);let x=I+d+o,Q=I+l+A,N=HA(s,s.VERTEX_SHADER,x),D=HA(s,s.FRAGMENT_SHADER,Q);s.attachShader(p,N),s.attachShader(p,D),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(y){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(p).trim(),J=s.getShaderInfoLog(N).trim(),K=s.getShaderInfoLog(D).trim(),X=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,N,D);else{let j=KA(s,N,"vertex"),G=KA(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+V+`
`+j+`
`+G)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(J===""||K==="")&&(k=!1);k&&(y.diagnostics={runnable:X,programLog:V,vertexShader:{log:J,prefix:d},fragmentShader:{log:K,prefix:l}})}s.deleteShader(N),s.deleteShader(D),T=new oi(s,p),E=Ju(s,p)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Fu)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vu++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=N,this.fragmentShader=D,this}var ju=0,uo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fo(t),e.set(t,n)),n}},fo=class{constructor(t){this.id=ju++,this.code=t,this.usedTimes=0}};function $u(i,t,e,n,s,r,o){let A=new ps,a=new uo,c=new Set,h=[],u=s.logarithmicDepthBuffer,g=s.vertexTextures,f=s.precision,w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(E){return c.add(E),E===0?"uv":`uv${E}`}function d(E,C,y,V,J){let K=V.fog,X=J.geometry,k=E.isMeshStandardMaterial?V.environment:null,j=(E.isMeshStandardMaterial?e:t).get(E.envMap||k),G=j&&j.mapping===vs?j.image.height:null,it=w[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=ct!==void 0?ct.length:0,Ft=0;X.morphAttributes.position!==void 0&&(Ft=1),X.morphAttributes.normal!==void 0&&(Ft=2),X.morphAttributes.color!==void 0&&(Ft=3);let Vt,b,q,nt;if(it){let Yt=Je[it];Vt=Yt.vertexShader,b=Yt.fragmentShader}else Vt=E.vertexShader,b=E.fragmentShader,a.update(E),q=a.getVertexShaderID(E),nt=a.getFragmentShaderID(E);let et=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),xt=J.isInstancedMesh===!0,St=J.isBatchedMesh===!0,ne=!!E.map,Ot=!!E.matcap,re=!!j,v=!!E.aoMap,De=!!E.lightMap,Ut=!!E.bumpMap,Nt=!!E.normalMap,Qt=!!E.displacementMap,jt=!!E.emissiveMap,Et=!!E.metalnessMap,m=!!E.roughnessMap,B=E.anisotropy>0,U=E.clearcoat>0,z=E.dispersion>0,Z=E.iridescence>0,Y=E.sheen>0,pt=E.transmission>0,ot=B&&!!E.anisotropyMap,ht=U&&!!E.clearcoatMap,Pt=U&&!!E.clearcoatNormalMap,$=U&&!!E.clearcoatRoughnessMap,gt=Z&&!!E.iridescenceMap,mt=Z&&!!E.iridescenceThicknessMap,It=Y&&!!E.sheenColorMap,ut=Y&&!!E.sheenRoughnessMap,bt=!!E.specularMap,vt=!!E.specularColorMap,Xt=!!E.specularIntensityMap,R=pt&&!!E.transmissionMap,rt=pt&&!!E.thicknessMap,H=!!E.gradientMap,W=!!E.alphaMap,lt=E.alphaTest>0,At=!!E.alphaHash,yt=!!E.extensions,ie=pn;E.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ie=i.toneMapping);let he={shaderID:it,shaderType:E.type,shaderName:E.name,vertexShader:Vt,fragmentShader:b,defines:E.defines,customVertexShaderID:q,customFragmentShaderID:nt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:St,batchingColor:St&&J._colorsTexture!==null,instancing:xt,instancingColor:xt&&J.instanceColor!==null,instancingMorph:xt&&J.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Mi,alphaToCoverage:!!E.alphaToCoverage,map:ne,matcap:Ot,envMap:re,envMapMode:re&&j.mapping,envMapCubeUVHeight:G,aoMap:v,lightMap:De,bumpMap:Ut,normalMap:Nt,displacementMap:g&&Qt,emissiveMap:jt,normalMapObjectSpace:Nt&&E.normalMapType===wc,normalMapTangentSpace:Nt&&E.normalMapType===fa,metalnessMap:Et,roughnessMap:m,anisotropy:B,anisotropyMap:ot,clearcoat:U,clearcoatMap:ht,clearcoatNormalMap:Pt,clearcoatRoughnessMap:$,dispersion:z,iridescence:Z,iridescenceMap:gt,iridescenceThicknessMap:mt,sheen:Y,sheenColorMap:It,sheenRoughnessMap:ut,specularMap:bt,specularColorMap:vt,specularIntensityMap:Xt,transmission:pt,transmissionMap:R,thicknessMap:rt,gradientMap:H,opaque:E.transparent===!1&&E.blending===ii&&E.alphaToCoverage===!1,alphaMap:W,alphaTest:lt,alphaHash:At,combine:E.combine,mapUv:ne&&p(E.map.channel),aoMapUv:v&&p(E.aoMap.channel),lightMapUv:De&&p(E.lightMap.channel),bumpMapUv:Ut&&p(E.bumpMap.channel),normalMapUv:Nt&&p(E.normalMap.channel),displacementMapUv:Qt&&p(E.displacementMap.channel),emissiveMapUv:jt&&p(E.emissiveMap.channel),metalnessMapUv:Et&&p(E.metalnessMap.channel),roughnessMapUv:m&&p(E.roughnessMap.channel),anisotropyMapUv:ot&&p(E.anisotropyMap.channel),clearcoatMapUv:ht&&p(E.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&p(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(E.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&p(E.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&p(E.iridescenceThicknessMap.channel),sheenColorMapUv:It&&p(E.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(E.sheenRoughnessMap.channel),specularMapUv:bt&&p(E.specularMap.channel),specularColorMapUv:vt&&p(E.specularColorMap.channel),specularIntensityMapUv:Xt&&p(E.specularIntensityMap.channel),transmissionMapUv:R&&p(E.transmissionMap.channel),thicknessMapUv:rt&&p(E.thicknessMap.channel),alphaMapUv:W&&p(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Nt||B),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!X.attributes.uv&&(ne||W),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:J.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Ft,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:ne&&E.map.isVideoTexture===!0&&Jt.getTransfer(E.map.colorSpace)===zt,decodeVideoTextureEmissive:jt&&E.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(E.emissiveMap.colorSpace)===zt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===en,flipSided:E.side===fe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:yt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&E.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function l(E){let C=[];if(E.shaderID?C.push(E.shaderID):(C.push(E.customVertexShaderID),C.push(E.customFragmentShaderID)),E.defines!==void 0)for(let y in E.defines)C.push(y),C.push(E.defines[y]);return E.isRawShaderMaterial===!1&&(I(C,E),x(C,E),C.push(i.outputColorSpace)),C.push(E.customProgramCacheKey),C.join()}function I(E,C){E.push(C.precision),E.push(C.outputColorSpace),E.push(C.envMapMode),E.push(C.envMapCubeUVHeight),E.push(C.mapUv),E.push(C.alphaMapUv),E.push(C.lightMapUv),E.push(C.aoMapUv),E.push(C.bumpMapUv),E.push(C.normalMapUv),E.push(C.displacementMapUv),E.push(C.emissiveMapUv),E.push(C.metalnessMapUv),E.push(C.roughnessMapUv),E.push(C.anisotropyMapUv),E.push(C.clearcoatMapUv),E.push(C.clearcoatNormalMapUv),E.push(C.clearcoatRoughnessMapUv),E.push(C.iridescenceMapUv),E.push(C.iridescenceThicknessMapUv),E.push(C.sheenColorMapUv),E.push(C.sheenRoughnessMapUv),E.push(C.specularMapUv),E.push(C.specularColorMapUv),E.push(C.specularIntensityMapUv),E.push(C.transmissionMapUv),E.push(C.thicknessMapUv),E.push(C.combine),E.push(C.fogExp2),E.push(C.sizeAttenuation),E.push(C.morphTargetsCount),E.push(C.morphAttributeCount),E.push(C.numDirLights),E.push(C.numPointLights),E.push(C.numSpotLights),E.push(C.numSpotLightMaps),E.push(C.numHemiLights),E.push(C.numRectAreaLights),E.push(C.numDirLightShadows),E.push(C.numPointLightShadows),E.push(C.numSpotLightShadows),E.push(C.numSpotLightShadowsWithMaps),E.push(C.numLightProbes),E.push(C.shadowMapType),E.push(C.toneMapping),E.push(C.numClippingPlanes),E.push(C.numClipIntersection),E.push(C.depthPacking)}function x(E,C){A.disableAll(),C.supportsVertexTextures&&A.enable(0),C.instancing&&A.enable(1),C.instancingColor&&A.enable(2),C.instancingMorph&&A.enable(3),C.matcap&&A.enable(4),C.envMap&&A.enable(5),C.normalMapObjectSpace&&A.enable(6),C.normalMapTangentSpace&&A.enable(7),C.clearcoat&&A.enable(8),C.iridescence&&A.enable(9),C.alphaTest&&A.enable(10),C.vertexColors&&A.enable(11),C.vertexAlphas&&A.enable(12),C.vertexUv1s&&A.enable(13),C.vertexUv2s&&A.enable(14),C.vertexUv3s&&A.enable(15),C.vertexTangents&&A.enable(16),C.anisotropy&&A.enable(17),C.alphaHash&&A.enable(18),C.batching&&A.enable(19),C.dispersion&&A.enable(20),C.batchingColor&&A.enable(21),E.push(A.mask),A.disableAll(),C.fog&&A.enable(0),C.useFog&&A.enable(1),C.flatShading&&A.enable(2),C.logarithmicDepthBuffer&&A.enable(3),C.reverseDepthBuffer&&A.enable(4),C.skinning&&A.enable(5),C.morphTargets&&A.enable(6),C.morphNormals&&A.enable(7),C.morphColors&&A.enable(8),C.premultipliedAlpha&&A.enable(9),C.shadowMapEnabled&&A.enable(10),C.doubleSided&&A.enable(11),C.flipSided&&A.enable(12),C.useDepthPacking&&A.enable(13),C.dithering&&A.enable(14),C.transmission&&A.enable(15),C.sheen&&A.enable(16),C.opaque&&A.enable(17),C.pointsUvs&&A.enable(18),C.decodeVideoTexture&&A.enable(19),C.decodeVideoTextureEmissive&&A.enable(20),C.alphaToCoverage&&A.enable(21),E.push(A.mask)}function Q(E){let C=w[E.type],y;if(C){let V=Je[C];y=kc.clone(V.uniforms)}else y=E.uniforms;return y}function N(E,C){let y;for(let V=0,J=h.length;V<J;V++){let K=h[V];if(K.cacheKey===C){y=K,++y.usedTimes;break}}return y===void 0&&(y=new Zu(i,C,E,r),h.push(y)),y}function D(E){if(--E.usedTimes===0){let C=h.indexOf(E);h[C]=h[h.length-1],h.pop(),E.destroy()}}function S(E){a.remove(E)}function T(){a.dispose()}return{getParameters:d,getProgramCacheKey:l,getUniforms:Q,acquireProgram:N,releaseProgram:D,releaseShaderCache:S,programs:h,dispose:T}}function td(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let A=i.get(o);return A===void 0&&(A={},i.set(o,A)),A}function n(o){i.delete(o)}function s(o,A,a){i.get(o)[A]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ed(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qA(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function XA(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,g,f,w,p,d){let l=i[t];return l===void 0?(l={id:u.id,object:u,geometry:g,material:f,groupOrder:w,renderOrder:u.renderOrder,z:p,group:d},i[t]=l):(l.id=u.id,l.object=u,l.geometry=g,l.material=f,l.groupOrder=w,l.renderOrder=u.renderOrder,l.z=p,l.group=d),t++,l}function A(u,g,f,w,p,d){let l=o(u,g,f,w,p,d);f.transmission>0?n.push(l):f.transparent===!0?s.push(l):e.push(l)}function a(u,g,f,w,p,d){let l=o(u,g,f,w,p,d);f.transmission>0?n.unshift(l):f.transparent===!0?s.unshift(l):e.unshift(l)}function c(u,g){e.length>1&&e.sort(u||ed),n.length>1&&n.sort(g||qA),s.length>1&&s.sort(g||qA)}function h(){for(let u=t,g=i.length;u<g;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:A,unshift:a,finish:h,sort:c}}function nd(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new XA,i.set(n,[o])):s>=r.length?(o=new XA,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function id(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new _,color:new _t};break;case"SpotLight":e={position:new _,direction:new _,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new _,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new _,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new _,halfWidth:new _,halfHeight:new _};break}return i[t.id]=e,e}}}function sd(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rd=0;function od(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ad(i){let t=new id,e=sd(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new _);let s=new _,r=new se,o=new se;function A(c){let h=0,u=0,g=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,w=0,p=0,d=0,l=0,I=0,x=0,Q=0,N=0,D=0,S=0;c.sort(od);for(let E=0,C=c.length;E<C;E++){let y=c[E],V=y.color,J=y.intensity,K=y.distance,X=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=V.r*J,u+=V.g*J,g+=V.b*J;else if(y.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(y.sh.coefficients[k],J);S++}else if(y.isDirectionalLight){let k=t.get(y);if(k.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let j=y.shadow,G=e.get(y);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=y.shadow.matrix,I++}n.directional[f]=k,f++}else if(y.isSpotLight){let k=t.get(y);k.position.setFromMatrixPosition(y.matrixWorld),k.color.copy(V).multiplyScalar(J),k.distance=K,k.coneCos=Math.cos(y.angle),k.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),k.decay=y.decay,n.spot[p]=k;let j=y.shadow;if(y.map&&(n.spotLightMap[N]=y.map,N++,j.updateMatrices(y),y.castShadow&&D++),n.spotLightMatrix[p]=j.matrix,y.castShadow){let G=e.get(y);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.spotShadow[p]=G,n.spotShadowMap[p]=X,Q++}p++}else if(y.isRectAreaLight){let k=t.get(y);k.color.copy(V).multiplyScalar(J),k.halfWidth.set(y.width*.5,0,0),k.halfHeight.set(0,y.height*.5,0),n.rectArea[d]=k,d++}else if(y.isPointLight){let k=t.get(y);if(k.color.copy(y.color).multiplyScalar(y.intensity),k.distance=y.distance,k.decay=y.decay,y.castShadow){let j=y.shadow,G=e.get(y);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,n.pointShadow[w]=G,n.pointShadowMap[w]=X,n.pointShadowMatrix[w]=y.shadow.matrix,x++}n.point[w]=k,w++}else if(y.isHemisphereLight){let k=t.get(y);k.skyColor.copy(y.color).multiplyScalar(J),k.groundColor.copy(y.groundColor).multiplyScalar(J),n.hemi[l]=k,l++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=g;let T=n.hash;(T.directionalLength!==f||T.pointLength!==w||T.spotLength!==p||T.rectAreaLength!==d||T.hemiLength!==l||T.numDirectionalShadows!==I||T.numPointShadows!==x||T.numSpotShadows!==Q||T.numSpotMaps!==N||T.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=p,n.rectArea.length=d,n.point.length=w,n.hemi.length=l,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=Q,n.spotShadowMap.length=Q,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=Q+N-D,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=S,T.directionalLength=f,T.pointLength=w,T.spotLength=p,T.rectAreaLength=d,T.hemiLength=l,T.numDirectionalShadows=I,T.numPointShadows=x,T.numSpotShadows=Q,T.numSpotMaps=N,T.numLightProbes=S,n.version=rd++)}function a(c,h){let u=0,g=0,f=0,w=0,p=0,d=h.matrixWorldInverse;for(let l=0,I=c.length;l<I;l++){let x=c[l];if(x.isDirectionalLight){let Q=n.directional[u];Q.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),Q.direction.sub(s),Q.direction.transformDirection(d),u++}else if(x.isSpotLight){let Q=n.spot[f];Q.position.setFromMatrixPosition(x.matrixWorld),Q.position.applyMatrix4(d),Q.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),Q.direction.sub(s),Q.direction.transformDirection(d),f++}else if(x.isRectAreaLight){let Q=n.rectArea[w];Q.position.setFromMatrixPosition(x.matrixWorld),Q.position.applyMatrix4(d),o.identity(),r.copy(x.matrixWorld),r.premultiply(d),o.extractRotation(r),Q.halfWidth.set(x.width*.5,0,0),Q.halfHeight.set(0,x.height*.5,0),Q.halfWidth.applyMatrix4(o),Q.halfHeight.applyMatrix4(o),w++}else if(x.isPointLight){let Q=n.point[g];Q.position.setFromMatrixPosition(x.matrixWorld),Q.position.applyMatrix4(d),g++}else if(x.isHemisphereLight){let Q=n.hemi[p];Q.direction.setFromMatrixPosition(x.matrixWorld),Q.direction.transformDirection(d),p++}}}return{setup:A,setupView:a,state:n}}function ZA(i){let t=new Ad(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function A(){t.setup(e)}function a(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:A,setupLightsView:a,pushLight:r,pushShadow:o}}function ad(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),A;return o===void 0?(A=new ZA(i),t.set(s,[A])):r>=o.length?(A=new ZA(i),o.push(A)):A=o[r],A}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bo=class extends bn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wo=class extends bn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},cd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ld=`uniform sampler2D shadow_pass;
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
}`;function hd(i,t,e){let n=new Ui,s=new Ht,r=new Ht,o=new Wt,A=new Bo({depthPacking:Bc}),a=new wo,c={},h=e.maxTextureSize,u={[Mn]:fe,[fe]:Mn,[en]:en},g=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:cd,fragmentShader:ld}),f=g.clone();f.defines.HORIZONTAL_PASS=1;let w=new Ke;w.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new qt(w,g),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let l=this.type;this.render=function(D,S,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||D.length===0)return;let E=i.getRenderTarget(),C=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),V=i.state;V.setBlending(wn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=l!==$e&&this.type===$e,K=l===$e&&this.type!==$e;for(let X=0,k=D.length;X<k;X++){let j=D[X],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();if(s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y)),G.map===null||J===!0||K===!0){let wt=this.type!==$e?{minFilter:Ne,magFilter:Ne}:{};G.map!==null&&G.map.dispose(),G.map=new An(s.x,s.y,wt),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let ct=G.getViewportCount();for(let wt=0;wt<ct;wt++){let Ft=G.getViewport(wt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),V.viewport(o),G.updateMatrices(j,wt),n=G.getFrustum(),Q(S,T,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===$e&&I(G,T),G.needsUpdate=!1}l=this.type,d.needsUpdate=!1,i.setRenderTarget(E,C,y)};function I(D,S){let T=t.update(p);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new An(s.x,s.y)),g.uniforms.shadow_pass.value=D.map.texture,g.uniforms.resolution.value=D.mapSize,g.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(S,null,T,g,p,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(S,null,T,f,p,null)}function x(D,S,T,E){let C=null,y=T.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(y!==void 0)C=y;else if(C=T.isPointLight===!0?a:A,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let V=C.uuid,J=S.uuid,K=c[V];K===void 0&&(K={},c[V]=K);let X=K[J];X===void 0&&(X=C.clone(),K[J]=X,S.addEventListener("dispose",N)),C=X}if(C.visible=S.visible,C.wireframe=S.wireframe,E===$e?C.side=S.shadowSide!==null?S.shadowSide:S.side:C.side=S.shadowSide!==null?S.shadowSide:u[S.side],C.alphaMap=S.alphaMap,C.alphaTest=S.alphaTest,C.map=S.map,C.clipShadows=S.clipShadows,C.clippingPlanes=S.clippingPlanes,C.clipIntersection=S.clipIntersection,C.displacementMap=S.displacementMap,C.displacementScale=S.displacementScale,C.displacementBias=S.displacementBias,C.wireframeLinewidth=S.wireframeLinewidth,C.linewidth=S.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=i.properties.get(C);V.light=T}return C}function Q(D,S,T,E,C){if(D.visible===!1)return;if(D.layers.test(S.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&C===$e)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,D.matrixWorld);let J=t.update(D),K=D.material;if(Array.isArray(K)){let X=J.groups;for(let k=0,j=X.length;k<j;k++){let G=X[k],it=K[G.materialIndex];if(it&&it.visible){let ct=x(D,it,E,C);D.onBeforeShadow(i,D,S,T,J,ct,G),i.renderBufferDirect(T,null,J,ct,D,G),D.onAfterShadow(i,D,S,T,J,ct,G)}}}else if(K.visible){let X=x(D,K,E,C);D.onBeforeShadow(i,D,S,T,J,X,null),i.renderBufferDirect(T,null,J,X,D,null),D.onAfterShadow(i,D,S,T,J,X,null)}}let V=D.children;for(let J=0,K=V.length;J<K;J++)Q(V[J],S,T,E,C)}function N(D){D.target.removeEventListener("dispose",N);for(let T in c){let E=c[T],C=D.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}var gd={[pr]:Mr,[Cr]:mr,[Er]:xr,[Ai]:Qr,[Mr]:pr,[mr]:Cr,[xr]:Er,[Qr]:Ai};function ud(i,t){function e(){let R=!1,rt=new Wt,H=null,W=new Wt(0,0,0,0);return{setMask:function(lt){H!==lt&&!R&&(i.colorMask(lt,lt,lt,lt),H=lt)},setLocked:function(lt){R=lt},setClear:function(lt,At,yt,ie,he){he===!0&&(lt*=ie,At*=ie,yt*=ie),rt.set(lt,At,yt,ie),W.equals(rt)===!1&&(i.clearColor(lt,At,yt,ie),W.copy(rt))},reset:function(){R=!1,H=null,W.set(-1,0,0,0)}}}function n(){let R=!1,rt=!1,H=null,W=null,lt=null;return{setReversed:function(At){if(rt!==At){let yt=t.get("EXT_clip_control");rt?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT);let ie=lt;lt=null,this.setClear(ie)}rt=At},getReversed:function(){return rt},setTest:function(At){At?et(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(At){H!==At&&!R&&(i.depthMask(At),H=At)},setFunc:function(At){if(rt&&(At=gd[At]),W!==At){switch(At){case pr:i.depthFunc(i.NEVER);break;case Mr:i.depthFunc(i.ALWAYS);break;case Cr:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case Er:i.depthFunc(i.EQUAL);break;case Qr:i.depthFunc(i.GEQUAL);break;case mr:i.depthFunc(i.GREATER);break;case xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}W=At}},setLocked:function(At){R=At},setClear:function(At){lt!==At&&(rt&&(At=1-At),i.clearDepth(At),lt=At)},reset:function(){R=!1,H=null,W=null,lt=null,rt=!1}}}function s(){let R=!1,rt=null,H=null,W=null,lt=null,At=null,yt=null,ie=null,he=null;return{setTest:function(Yt){R||(Yt?et(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(Yt){rt!==Yt&&!R&&(i.stencilMask(Yt),rt=Yt)},setFunc:function(Yt,Le,Ye){(H!==Yt||W!==Le||lt!==Ye)&&(i.stencilFunc(Yt,Le,Ye),H=Yt,W=Le,lt=Ye)},setOp:function(Yt,Le,Ye){(At!==Yt||yt!==Le||ie!==Ye)&&(i.stencilOp(Yt,Le,Ye),At=Yt,yt=Le,ie=Ye)},setLocked:function(Yt){R=Yt},setClear:function(Yt){he!==Yt&&(i.clearStencil(Yt),he=Yt)},reset:function(){R=!1,rt=null,H=null,W=null,lt=null,At=null,yt=null,ie=null,he=null}}}let r=new e,o=new n,A=new s,a=new WeakMap,c=new WeakMap,h={},u={},g=new WeakMap,f=[],w=null,p=!1,d=null,l=null,I=null,x=null,Q=null,N=null,D=null,S=new _t(0,0,0),T=0,E=!1,C=null,y=null,V=null,J=null,K=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=j>=2);let it=null,ct={},wt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Vt=new Wt().fromArray(wt),b=new Wt().fromArray(Ft);function q(R,rt,H,W){let lt=new Uint8Array(4),At=i.createTexture();i.bindTexture(R,At),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<H;yt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,W,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(rt+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return At}let nt={};nt[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),A.setClear(0),et(i.DEPTH_TEST),o.setFunc(Ai),Ut(!1),Nt($o),et(i.CULL_FACE),v(wn);function et(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Ct(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function xt(R,rt){return u[R]!==rt?(i.bindFramebuffer(R,rt),u[R]=rt,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function St(R,rt){let H=f,W=!1;if(R){H=g.get(rt),H===void 0&&(H=[],g.set(rt,H));let lt=R.textures;if(H.length!==lt.length||H[0]!==i.COLOR_ATTACHMENT0){for(let At=0,yt=lt.length;At<yt;At++)H[At]=i.COLOR_ATTACHMENT0+At;H.length=lt.length,W=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,W=!0);W&&i.drawBuffers(H)}function ne(R){return w!==R?(i.useProgram(R),w=R,!0):!1}let Ot={[Ln]:i.FUNC_ADD,[ka]:i.FUNC_SUBTRACT,[Ka]:i.FUNC_REVERSE_SUBTRACT};Ot[Va]=i.MIN,Ot[Ya]=i.MAX;let re={[za]:i.ZERO,[Wa]:i.ONE,[qa]:i.SRC_COLOR,[Br]:i.SRC_ALPHA,[ec]:i.SRC_ALPHA_SATURATE,[$a]:i.DST_COLOR,[Za]:i.DST_ALPHA,[Xa]:i.ONE_MINUS_SRC_COLOR,[wr]:i.ONE_MINUS_SRC_ALPHA,[tc]:i.ONE_MINUS_DST_COLOR,[ja]:i.ONE_MINUS_DST_ALPHA,[nc]:i.CONSTANT_COLOR,[ic]:i.ONE_MINUS_CONSTANT_COLOR,[sc]:i.CONSTANT_ALPHA,[rc]:i.ONE_MINUS_CONSTANT_ALPHA};function v(R,rt,H,W,lt,At,yt,ie,he,Yt){if(R===wn){p===!0&&(Ct(i.BLEND),p=!1);return}if(p===!1&&(et(i.BLEND),p=!0),R!==Ha){if(R!==d||Yt!==E){if((l!==Ln||Q!==Ln)&&(i.blendEquation(i.FUNC_ADD),l=Ln,Q=Ln),Yt)switch(R){case ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tA:i.blendFunc(i.ONE,i.ONE);break;case eA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nA:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tA:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nA:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}I=null,x=null,N=null,D=null,S.set(0,0,0),T=0,d=R,E=Yt}return}lt=lt||rt,At=At||H,yt=yt||W,(rt!==l||lt!==Q)&&(i.blendEquationSeparate(Ot[rt],Ot[lt]),l=rt,Q=lt),(H!==I||W!==x||At!==N||yt!==D)&&(i.blendFuncSeparate(re[H],re[W],re[At],re[yt]),I=H,x=W,N=At,D=yt),(ie.equals(S)===!1||he!==T)&&(i.blendColor(ie.r,ie.g,ie.b,he),S.copy(ie),T=he),d=R,E=!1}function De(R,rt){R.side===en?Ct(i.CULL_FACE):et(i.CULL_FACE);let H=R.side===fe;rt&&(H=!H),Ut(H),R.blending===ii&&R.transparent===!1?v(wn):v(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let W=R.stencilWrite;A.setTest(W),W&&(A.setMask(R.stencilWriteMask),A.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),A.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),jt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(R){C!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),C=R)}function Nt(R){R!==Pa?(et(i.CULL_FACE),R!==y&&(R===$o?i.cullFace(i.BACK):R===Ja?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),y=R}function Qt(R){R!==V&&(k&&i.lineWidth(R),V=R)}function jt(R,rt,H){R?(et(i.POLYGON_OFFSET_FILL),(J!==rt||K!==H)&&(i.polygonOffset(rt,H),J=rt,K=H)):Ct(i.POLYGON_OFFSET_FILL)}function Et(R){R?et(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function m(R){R===void 0&&(R=i.TEXTURE0+X-1),it!==R&&(i.activeTexture(R),it=R)}function B(R,rt,H){H===void 0&&(it===null?H=i.TEXTURE0+X-1:H=it);let W=ct[H];W===void 0&&(W={type:void 0,texture:void 0},ct[H]=W),(W.type!==R||W.texture!==rt)&&(it!==H&&(i.activeTexture(H),it=H),i.bindTexture(R,rt||nt[R]),W.type=R,W.texture=rt)}function U(){let R=ct[it];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function pt(){try{i.texSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Pt(){try{i.texStorage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function $(){try{i.texStorage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function mt(){try{i.texImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function It(R){Vt.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Vt.copy(R))}function ut(R){b.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),b.copy(R))}function bt(R,rt){let H=c.get(rt);H===void 0&&(H=new WeakMap,c.set(rt,H));let W=H.get(R);W===void 0&&(W=i.getUniformBlockIndex(rt,R.name),H.set(R,W))}function vt(R,rt){let W=c.get(rt).get(R);a.get(rt)!==W&&(i.uniformBlockBinding(rt,W,R.__bindingPointIndex),a.set(rt,W))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,ct={},u={},g=new WeakMap,f=[],w=null,p=!1,d=null,l=null,I=null,x=null,Q=null,N=null,D=null,S=new _t(0,0,0),T=0,E=!1,C=null,y=null,V=null,J=null,K=null,Vt.set(0,0,i.canvas.width,i.canvas.height),b.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),A.reset()}return{buffers:{color:r,depth:o,stencil:A},enable:et,disable:Ct,bindFramebuffer:xt,drawBuffers:St,useProgram:ne,setBlending:v,setMaterial:De,setFlipSided:Ut,setCullFace:Nt,setLineWidth:Qt,setPolygonOffset:jt,setScissorTest:Et,activeTexture:m,bindTexture:B,unbindTexture:U,compressedTexImage2D:z,compressedTexImage3D:Z,texImage2D:gt,texImage3D:mt,updateUBOMapping:bt,uniformBlockBinding:vt,texStorage2D:Pt,texStorage3D:$,texSubImage2D:Y,texSubImage3D:pt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ht,scissor:It,viewport:ut,reset:Xt}}function jA(i,t,e,n){let s=dd(n);switch(e){case aa:return i*t;case la:return i*t;case ha:return i*t*2;case ga:return i*t/s.components*s.byteLength;case bo:return i*t/s.components*s.byteLength;case ua:return i*t*2/s.components*s.byteLength;case Oo:return i*t*2/s.components*s.byteLength;case ca:return i*t*3/s.components*s.byteLength;case Ue:return i*t*4/s.components*s.byteLength;case Po:return i*t*4/s.components*s.byteLength;case as:case cs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ls:case hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lr:case vr:return Math.max(i,16)*Math.max(t,8)/4;case Rr:case Fr:return Math.max(i,8)*Math.max(t,8)/2;case Tr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case br:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Or:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gs:case Xr:case Zr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case da:case jr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $r:case to:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dd(i){switch(i){case on:case ra:return{byteLength:1,components:1};case Ti:case oa:case Ni:return{byteLength:2,components:1};case Uo:case No:return{byteLength:2,components:4};case Un:case _o:case nn:return{byteLength:4,components:1};case Aa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function fd(i,t,e,n,s,r,o){let A=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,u,g=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(m,B){return f?new OffscreenCanvas(m,B):fs("canvas")}function p(m,B,U){let z=1,Z=Et(m);if((Z.width>U||Z.height>U)&&(z=U/Math.max(Z.width,Z.height)),z<1)if(typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&m instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&m instanceof ImageBitmap||typeof VideoFrame<"u"&&m instanceof VideoFrame){let Y=Math.floor(z*Z.width),pt=Math.floor(z*Z.height);u===void 0&&(u=w(Y,pt));let ot=B?w(Y,pt):u;return ot.width=Y,ot.height=pt,ot.getContext("2d").drawImage(m,0,0,Y,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Y+"x"+pt+")."),ot}else return"data"in m&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),m;return m}function d(m){return m.generateMipmaps}function l(m){i.generateMipmap(m)}function I(m){return m.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:m.isWebGL3DRenderTarget?i.TEXTURE_3D:m.isWebGLArrayRenderTarget||m.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(m,B,U,z,Z=!1){if(m!==null){if(i[m]!==void 0)return i[m];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+m+"'")}let Y=B;if(B===i.RED&&(U===i.FLOAT&&(Y=i.R32F),U===i.HALF_FLOAT&&(Y=i.R16F),U===i.UNSIGNED_BYTE&&(Y=i.R8)),B===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.R8UI),U===i.UNSIGNED_SHORT&&(Y=i.R16UI),U===i.UNSIGNED_INT&&(Y=i.R32UI),U===i.BYTE&&(Y=i.R8I),U===i.SHORT&&(Y=i.R16I),U===i.INT&&(Y=i.R32I)),B===i.RG&&(U===i.FLOAT&&(Y=i.RG32F),U===i.HALF_FLOAT&&(Y=i.RG16F),U===i.UNSIGNED_BYTE&&(Y=i.RG8)),B===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RG8UI),U===i.UNSIGNED_SHORT&&(Y=i.RG16UI),U===i.UNSIGNED_INT&&(Y=i.RG32UI),U===i.BYTE&&(Y=i.RG8I),U===i.SHORT&&(Y=i.RG16I),U===i.INT&&(Y=i.RG32I)),B===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),U===i.UNSIGNED_INT&&(Y=i.RGB32UI),U===i.BYTE&&(Y=i.RGB8I),U===i.SHORT&&(Y=i.RGB16I),U===i.INT&&(Y=i.RGB32I)),B===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),U===i.UNSIGNED_INT&&(Y=i.RGBA32UI),U===i.BYTE&&(Y=i.RGBA8I),U===i.SHORT&&(Y=i.RGBA16I),U===i.INT&&(Y=i.RGBA32I)),B===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.RGBA){let pt=Z?Ts:Jt.getTransfer(z);U===i.FLOAT&&(Y=i.RGBA32F),U===i.HALF_FLOAT&&(Y=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Y=pt===zt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function Q(m,B){let U;return m?B===null||B===Un||B===li?U=i.DEPTH24_STENCIL8:B===nn?U=i.DEPTH32F_STENCIL8:B===Ti&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===Un||B===li?U=i.DEPTH_COMPONENT24:B===nn?U=i.DEPTH_COMPONENT32F:B===Ti&&(U=i.DEPTH_COMPONENT16),U}function N(m,B){return d(m)===!0||m.isFramebufferTexture&&m.minFilter!==Ne&&m.minFilter!==Ge?Math.log2(Math.max(B.width,B.height))+1:m.mipmaps!==void 0&&m.mipmaps.length>0?m.mipmaps.length:m.isCompressedTexture&&Array.isArray(m.image)?B.mipmaps.length:1}function D(m){let B=m.target;B.removeEventListener("dispose",D),T(B),B.isVideoTexture&&h.delete(B)}function S(m){let B=m.target;B.removeEventListener("dispose",S),C(B)}function T(m){let B=n.get(m);if(B.__webglInit===void 0)return;let U=m.source,z=g.get(U);if(z){let Z=z[B.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(m),Object.keys(z).length===0&&g.delete(U)}n.remove(m)}function E(m){let B=n.get(m);i.deleteTexture(B.__webglTexture);let U=m.source,z=g.get(U);delete z[B.__cacheKey],o.memory.textures--}function C(m){let B=n.get(m);if(m.depthTexture&&(m.depthTexture.dispose(),n.remove(m.depthTexture)),m.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(B.__webglFramebuffer[z]))for(let Z=0;Z<B.__webglFramebuffer[z].length;Z++)i.deleteFramebuffer(B.__webglFramebuffer[z][Z]);else i.deleteFramebuffer(B.__webglFramebuffer[z]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[z])}else{if(Array.isArray(B.__webglFramebuffer))for(let z=0;z<B.__webglFramebuffer.length;z++)i.deleteFramebuffer(B.__webglFramebuffer[z]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let z=0;z<B.__webglColorRenderbuffer.length;z++)B.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[z]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let U=m.textures;for(let z=0,Z=U.length;z<Z;z++){let Y=n.get(U[z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(U[z])}n.remove(m)}let y=0;function V(){y=0}function J(){let m=y;return m>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+m+" texture units while this GPU supports only "+s.maxTextures),y+=1,m}function K(m){let B=[];return B.push(m.wrapS),B.push(m.wrapT),B.push(m.wrapR||0),B.push(m.magFilter),B.push(m.minFilter),B.push(m.anisotropy),B.push(m.internalFormat),B.push(m.format),B.push(m.type),B.push(m.generateMipmaps),B.push(m.premultiplyAlpha),B.push(m.flipY),B.push(m.unpackAlignment),B.push(m.colorSpace),B.join()}function X(m,B){let U=n.get(m);if(m.isVideoTexture&&Qt(m),m.isRenderTargetTexture===!1&&m.version>0&&U.__version!==m.version){let z=m.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{b(U,m,B);return}}e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+B)}function k(m,B){let U=n.get(m);if(m.version>0&&U.__version!==m.version){b(U,m,B);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+B)}function j(m,B){let U=n.get(m);if(m.version>0&&U.__version!==m.version){b(U,m,B);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+B)}function G(m,B){let U=n.get(m);if(m.version>0&&U.__version!==m.version){q(U,m,B);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+B)}let it={[Sr]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[yr]:i.MIRRORED_REPEAT},ct={[Ne]:i.NEAREST,[dc]:i.NEAREST_MIPMAP_NEAREST,[Ji]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[Os]:i.LINEAR_MIPMAP_NEAREST,[_n]:i.LINEAR_MIPMAP_LINEAR},wt={[pc]:i.NEVER,[xc]:i.ALWAYS,[Mc]:i.LESS,[Ba]:i.LEQUAL,[Cc]:i.EQUAL,[mc]:i.GEQUAL,[Ec]:i.GREATER,[Qc]:i.NOTEQUAL};function Ft(m,B){if(B.type===nn&&t.has("OES_texture_float_linear")===!1&&(B.magFilter===Ge||B.magFilter===Os||B.magFilter===Ji||B.magFilter===_n||B.minFilter===Ge||B.minFilter===Os||B.minFilter===Ji||B.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(m,i.TEXTURE_WRAP_S,it[B.wrapS]),i.texParameteri(m,i.TEXTURE_WRAP_T,it[B.wrapT]),(m===i.TEXTURE_3D||m===i.TEXTURE_2D_ARRAY)&&i.texParameteri(m,i.TEXTURE_WRAP_R,it[B.wrapR]),i.texParameteri(m,i.TEXTURE_MAG_FILTER,ct[B.magFilter]),i.texParameteri(m,i.TEXTURE_MIN_FILTER,ct[B.minFilter]),B.compareFunction&&(i.texParameteri(m,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(m,i.TEXTURE_COMPARE_FUNC,wt[B.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===Ne||B.minFilter!==Ji&&B.minFilter!==_n||B.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(m,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function Vt(m,B){let U=!1;m.__webglInit===void 0&&(m.__webglInit=!0,B.addEventListener("dispose",D));let z=B.source,Z=g.get(z);Z===void 0&&(Z={},g.set(z,Z));let Y=K(B);if(Y!==m.__cacheKey){Z[Y]===void 0&&(Z[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),Z[Y].usedTimes++;let pt=Z[m.__cacheKey];pt!==void 0&&(Z[m.__cacheKey].usedTimes--,pt.usedTimes===0&&E(B)),m.__cacheKey=Y,m.__webglTexture=Z[Y].texture}return U}function b(m,B,U){let z=i.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),B.isData3DTexture&&(z=i.TEXTURE_3D);let Z=Vt(m,B),Y=B.source;e.bindTexture(z,m.__webglTexture,i.TEXTURE0+U);let pt=n.get(Y);if(Y.version!==pt.__version||Z===!0){e.activeTexture(i.TEXTURE0+U);let ot=Jt.getPrimaries(Jt.workingColorSpace),ht=B.colorSpace===Bn?null:Jt.getPrimaries(B.colorSpace),Pt=B.colorSpace===Bn||ot===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let $=p(B.image,!1,s.maxTextureSize);$=jt(B,$);let gt=r.convert(B.format,B.colorSpace),mt=r.convert(B.type),It=x(B.internalFormat,gt,mt,B.colorSpace,B.isVideoTexture);Ft(z,B);let ut,bt=B.mipmaps,vt=B.isVideoTexture!==!0,Xt=pt.__version===void 0||Z===!0,R=Y.dataReady,rt=N(B,$);if(B.isDepthTexture)It=Q(B.format===hi,B.type),Xt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,It,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,It,$.width,$.height,0,gt,mt,null));else if(B.isDataTexture)if(bt.length>0){vt&&Xt&&e.texStorage2D(i.TEXTURE_2D,rt,It,bt[0].width,bt[0].height);for(let H=0,W=bt.length;H<W;H++)ut=bt[H],vt?R&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,ut.width,ut.height,gt,mt,ut.data):e.texImage2D(i.TEXTURE_2D,H,It,ut.width,ut.height,0,gt,mt,ut.data);B.generateMipmaps=!1}else vt?(Xt&&e.texStorage2D(i.TEXTURE_2D,rt,It,$.width,$.height),R&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$.width,$.height,gt,mt,$.data)):e.texImage2D(i.TEXTURE_2D,0,It,$.width,$.height,0,gt,mt,$.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){vt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,It,bt[0].width,bt[0].height,$.depth);for(let H=0,W=bt.length;H<W;H++)if(ut=bt[H],B.format!==Ue)if(gt!==null)if(vt){if(R)if(B.layerUpdates.size>0){let lt=jA(ut.width,ut.height,B.format,B.type);for(let At of B.layerUpdates){let yt=ut.data.subarray(At*lt/ut.data.BYTES_PER_ELEMENT,(At+1)*lt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,At,ut.width,ut.height,1,gt,yt)}B.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,ut.width,ut.height,$.depth,gt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,It,ut.width,ut.height,$.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?R&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,ut.width,ut.height,$.depth,gt,mt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,H,It,ut.width,ut.height,$.depth,0,gt,mt,ut.data)}else{vt&&Xt&&e.texStorage2D(i.TEXTURE_2D,rt,It,bt[0].width,bt[0].height);for(let H=0,W=bt.length;H<W;H++)ut=bt[H],B.format!==Ue?gt!==null?vt?R&&e.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,ut.width,ut.height,gt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,H,It,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?R&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,ut.width,ut.height,gt,mt,ut.data):e.texImage2D(i.TEXTURE_2D,H,It,ut.width,ut.height,0,gt,mt,ut.data)}else if(B.isDataArrayTexture)if(vt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,It,$.width,$.height,$.depth),R)if(B.layerUpdates.size>0){let H=jA($.width,$.height,B.format,B.type);for(let W of B.layerUpdates){let lt=$.data.subarray(W*H/$.data.BYTES_PER_ELEMENT,(W+1)*H/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,$.width,$.height,1,gt,mt,lt)}B.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,gt,mt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,$.width,$.height,$.depth,0,gt,mt,$.data);else if(B.isData3DTexture)vt?(Xt&&e.texStorage3D(i.TEXTURE_3D,rt,It,$.width,$.height,$.depth),R&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,gt,mt,$.data)):e.texImage3D(i.TEXTURE_3D,0,It,$.width,$.height,$.depth,0,gt,mt,$.data);else if(B.isFramebufferTexture){if(Xt)if(vt)e.texStorage2D(i.TEXTURE_2D,rt,It,$.width,$.height);else{let H=$.width,W=$.height;for(let lt=0;lt<rt;lt++)e.texImage2D(i.TEXTURE_2D,lt,It,H,W,0,gt,mt,null),H>>=1,W>>=1}}else if(bt.length>0){if(vt&&Xt){let H=Et(bt[0]);e.texStorage2D(i.TEXTURE_2D,rt,It,H.width,H.height)}for(let H=0,W=bt.length;H<W;H++)ut=bt[H],vt?R&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,gt,mt,ut):e.texImage2D(i.TEXTURE_2D,H,It,gt,mt,ut);B.generateMipmaps=!1}else if(vt){if(Xt){let H=Et($);e.texStorage2D(i.TEXTURE_2D,rt,It,H.width,H.height)}R&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,mt,$)}else e.texImage2D(i.TEXTURE_2D,0,It,gt,mt,$);d(B)&&l(z),pt.__version=Y.version,B.onUpdate&&B.onUpdate(B)}m.__version=B.version}function q(m,B,U){if(B.image.length!==6)return;let z=Vt(m,B),Z=B.source;e.bindTexture(i.TEXTURE_CUBE_MAP,m.__webglTexture,i.TEXTURE0+U);let Y=n.get(Z);if(Z.version!==Y.__version||z===!0){e.activeTexture(i.TEXTURE0+U);let pt=Jt.getPrimaries(Jt.workingColorSpace),ot=B.colorSpace===Bn?null:Jt.getPrimaries(B.colorSpace),ht=B.colorSpace===Bn||pt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Pt=B.isCompressedTexture||B.image[0].isCompressedTexture,$=B.image[0]&&B.image[0].isDataTexture,gt=[];for(let W=0;W<6;W++)!Pt&&!$?gt[W]=p(B.image[W],!0,s.maxCubemapSize):gt[W]=$?B.image[W].image:B.image[W],gt[W]=jt(B,gt[W]);let mt=gt[0],It=r.convert(B.format,B.colorSpace),ut=r.convert(B.type),bt=x(B.internalFormat,It,ut,B.colorSpace),vt=B.isVideoTexture!==!0,Xt=Y.__version===void 0||z===!0,R=Z.dataReady,rt=N(B,mt);Ft(i.TEXTURE_CUBE_MAP,B);let H;if(Pt){vt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,bt,mt.width,mt.height);for(let W=0;W<6;W++){H=gt[W].mipmaps;for(let lt=0;lt<H.length;lt++){let At=H[lt];B.format!==Ue?It!==null?vt?R&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,lt,0,0,At.width,At.height,It,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,lt,bt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,lt,0,0,At.width,At.height,It,ut,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,lt,bt,At.width,At.height,0,It,ut,At.data)}}}else{if(H=B.mipmaps,vt&&Xt){H.length>0&&rt++;let W=Et(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,bt,W.width,W.height)}for(let W=0;W<6;W++)if($){vt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,gt[W].width,gt[W].height,It,ut,gt[W].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,bt,gt[W].width,gt[W].height,0,It,ut,gt[W].data);for(let lt=0;lt<H.length;lt++){let yt=H[lt].image[W].image;vt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,lt+1,0,0,yt.width,yt.height,It,ut,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,lt+1,bt,yt.width,yt.height,0,It,ut,yt.data)}}else{vt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,It,ut,gt[W]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,bt,It,ut,gt[W]);for(let lt=0;lt<H.length;lt++){let At=H[lt];vt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,lt+1,0,0,It,ut,At.image[W]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,lt+1,bt,It,ut,At.image[W])}}}d(B)&&l(i.TEXTURE_CUBE_MAP),Y.__version=Z.version,B.onUpdate&&B.onUpdate(B)}m.__version=B.version}function nt(m,B,U,z,Z,Y){let pt=r.convert(U.format,U.colorSpace),ot=r.convert(U.type),ht=x(U.internalFormat,pt,ot,U.colorSpace),Pt=n.get(B),$=n.get(U);if($.__renderTarget=B,!Pt.__hasExternalTextures){let gt=Math.max(1,B.width>>Y),mt=Math.max(1,B.height>>Y);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,Y,ht,gt,mt,B.depth,0,pt,ot,null):e.texImage2D(Z,Y,ht,gt,mt,0,pt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,m),Nt(B)?A.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,Z,$.__webglTexture,0,Ut(B)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,Z,$.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(m,B,U){if(i.bindRenderbuffer(i.RENDERBUFFER,m),B.depthBuffer){let z=B.depthTexture,Z=z&&z.isDepthTexture?z.type:null,Y=Q(B.stencilBuffer,Z),pt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Ut(B);Nt(B)?A.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Y,B.width,B.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Y,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,Y,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,m)}else{let z=B.textures;for(let Z=0;Z<z.length;Z++){let Y=z[Z],pt=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),ht=x(Y.internalFormat,pt,ot,Y.colorSpace),Pt=Ut(B);U&&Nt(B)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,ht,B.width,B.height):Nt(B)?A.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,ht,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,ht,B.width,B.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(m,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,m),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(B.depthTexture);z.__renderTarget=B,(!z.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)&&(B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0),X(B.depthTexture,0);let Z=z.__webglTexture,Y=Ut(B);if(B.depthTexture.format===si)Nt(B)?A.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(B.depthTexture.format===hi)Nt(B)?A.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function xt(m){let B=n.get(m),U=m.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==m.depthTexture){let z=m.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),z){let Z=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,z.removeEventListener("dispose",Z)};z.addEventListener("dispose",Z),B.__depthDisposeCallback=Z}B.__boundDepthTexture=z}if(m.depthTexture&&!B.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Ct(B.__webglFramebuffer,m)}else if(U){B.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[z]),B.__webglDepthbuffer[z]===void 0)B.__webglDepthbuffer[z]=i.createRenderbuffer(),et(B.__webglDepthbuffer[z],m,!1);else{let Z=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=B.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=i.createRenderbuffer(),et(B.__webglDepthbuffer,m,!1);else{let z=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=B.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(m,B,U){let z=n.get(m);B!==void 0&&nt(z.__webglFramebuffer,m,m.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&xt(m)}function ne(m){let B=m.texture,U=n.get(m),z=n.get(B);m.addEventListener("dispose",S);let Z=m.textures,Y=m.isWebGLCubeRenderTarget===!0,pt=Z.length>1;if(pt||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=B.version,o.memory.textures++),Y){U.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(B.mipmaps&&B.mipmaps.length>0){U.__webglFramebuffer[ot]=[];for(let ht=0;ht<B.mipmaps.length;ht++)U.__webglFramebuffer[ot][ht]=i.createFramebuffer()}else U.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){U.__webglFramebuffer=[];for(let ot=0;ot<B.mipmaps.length;ot++)U.__webglFramebuffer[ot]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(pt)for(let ot=0,ht=Z.length;ot<ht;ot++){let Pt=n.get(Z[ot]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(m.samples>0&&Nt(m)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ot=0;ot<Z.length;ot++){let ht=Z[ot];U.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ot]);let Pt=r.convert(ht.format,ht.colorSpace),$=r.convert(ht.type),gt=x(ht.internalFormat,Pt,$,ht.colorSpace,m.isXRRenderTarget===!0),mt=Ut(m);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,gt,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,U.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),m.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),et(U.__webglDepthRenderbuffer,m,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,B);for(let ot=0;ot<6;ot++)if(B.mipmaps&&B.mipmaps.length>0)for(let ht=0;ht<B.mipmaps.length;ht++)nt(U.__webglFramebuffer[ot][ht],m,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else nt(U.__webglFramebuffer[ot],m,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);d(B)&&l(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let ot=0,ht=Z.length;ot<ht;ot++){let Pt=Z[ot],$=n.get(Pt);e.bindTexture(i.TEXTURE_2D,$.__webglTexture),Ft(i.TEXTURE_2D,Pt),nt(U.__webglFramebuffer,m,Pt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),d(Pt)&&l(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&(ot=m.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,z.__webglTexture),Ft(ot,B),B.mipmaps&&B.mipmaps.length>0)for(let ht=0;ht<B.mipmaps.length;ht++)nt(U.__webglFramebuffer[ht],m,B,i.COLOR_ATTACHMENT0,ot,ht);else nt(U.__webglFramebuffer,m,B,i.COLOR_ATTACHMENT0,ot,0);d(B)&&l(ot),e.unbindTexture()}m.depthBuffer&&xt(m)}function Ot(m){let B=m.textures;for(let U=0,z=B.length;U<z;U++){let Z=B[U];if(d(Z)){let Y=I(m),pt=n.get(Z).__webglTexture;e.bindTexture(Y,pt),l(Y),e.unbindTexture()}}}let re=[],v=[];function De(m){if(m.samples>0){if(Nt(m)===!1){let B=m.textures,U=m.width,z=m.height,Z=i.COLOR_BUFFER_BIT,Y=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(m),ot=B.length>1;if(ot)for(let ht=0;ht<B.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ht=0;ht<B.length;ht++){if(m.resolveDepthBuffer&&(m.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),m.stencilBuffer&&m.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ht]);let Pt=n.get(B[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,U,z,0,0,U,z,Z,i.NEAREST),a===!0&&(re.length=0,v.length=0,re.push(i.COLOR_ATTACHMENT0+ht),m.depthBuffer&&m.resolveDepthBuffer===!1&&(re.push(Y),v.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,v)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let ht=0;ht<B.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ht]);let Pt=n.get(B[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(m.depthBuffer&&m.resolveDepthBuffer===!1&&a){let B=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[B])}}}function Ut(m){return Math.min(s.maxSamples,m.samples)}function Nt(m){let B=n.get(m);return m.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function Qt(m){let B=o.render.frame;h.get(m)!==B&&(h.set(m,B),m.update())}function jt(m,B){let U=m.colorSpace,z=m.format,Z=m.type;return m.isCompressedTexture===!0||m.isVideoTexture===!0||U!==Mi&&U!==Bn&&(Jt.getTransfer(U)===zt?(z!==Ue||Z!==on)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),B}function Et(m){return typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement?(c.width=m.naturalWidth||m.width,c.height=m.naturalHeight||m.height):typeof VideoFrame<"u"&&m instanceof VideoFrame?(c.width=m.displayWidth,c.height=m.displayHeight):(c.width=m.width,c.height=m.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=V,this.setTexture2D=X,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=St,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Nt}function Bd(i,t){function e(n,s=Bn){let r,o=Jt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Aa)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ra)return i.BYTE;if(n===oa)return i.SHORT;if(n===Ti)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===aa)return i.ALPHA;if(n===ca)return i.RGB;if(n===Ue)return i.RGBA;if(n===la)return i.LUMINANCE;if(n===ha)return i.LUMINANCE_ALPHA;if(n===si)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===ga)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===ua)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===as||n===cs||n===ls||n===hs)if(o===zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===as)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===as)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ls)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rr||n===Lr||n===Fr||n===vr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tr||n===_r||n===Ur)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tr||n===_r)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ur)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nr||n===br||n===Or||n===Pr||n===Jr||n===Gr||n===Hr||n===kr||n===Kr||n===Vr||n===Yr||n===zr||n===Wr||n===qr)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===br)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Or)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qr)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gs||n===Xr||n===Zr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gs)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===da||n===jr||n===$r||n===to)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var po=class extends de{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Re=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},wd={type:"move"},vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,A=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let p of t.hand.values()){let d=e.getJointPose(p,n),l=this._getHandJoint(c,p);d!==null&&(l.matrix.fromArray(d.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=d.radius),l.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],g=h.position.distanceTo(u.position),f=.02,w=.005;c.inputState.pinching&&g>f+w?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=f-w&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));A!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(A.matrix.fromArray(s.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,s.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(s.linearVelocity)):A.hasLinearVelocity=!1,s.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(s.angularVelocity)):A.hasAngularVelocity=!1,this.dispatchEvent(wd)))}return A!==null&&(A.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Md=`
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

}`,Mo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ie,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:pd,fragmentShader:Md,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Co=class extends Cn{constructor(t,e){super();let n=this,s=null,r=1,o=null,A="local-floor",a=1,c=null,h=null,u=null,g=null,f=null,w=null,p=new Mo,d=e.getContextAttributes(),l=null,I=null,x=[],Q=[],N=new Ht,D=null,S=new de;S.viewport=new Wt;let T=new de;T.viewport=new Wt;let E=[S,T],C=new po,y=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(b){let q=x[b];return q===void 0&&(q=new vi,x[b]=q),q.getTargetRaySpace()},this.getControllerGrip=function(b){let q=x[b];return q===void 0&&(q=new vi,x[b]=q),q.getGripSpace()},this.getHand=function(b){let q=x[b];return q===void 0&&(q=new vi,x[b]=q),q.getHandSpace()};function J(b){let q=Q.indexOf(b.inputSource);if(q===-1)return;let nt=x[q];nt!==void 0&&(nt.update(b.inputSource,b.frame,c||o),nt.dispatchEvent({type:b.type,data:b.inputSource}))}function K(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",X);for(let b=0;b<x.length;b++){let q=Q[b];q!==null&&(Q[b]=null,x[b].disconnect(q))}y=null,V=null,p.reset(),t.setRenderTarget(l),f=null,g=null,u=null,s=null,I=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(b){r=b,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(b){A=b,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(b){c=b},this.getBaseLayer=function(){return g!==null?g:f},this.getBinding=function(){return u},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(b){if(s=b,s!==null){if(l=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",K),s.addEventListener("inputsourceschange",X),d.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let q={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),I=new An(f.framebufferWidth,f.framebufferHeight,{format:Ue,type:on,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let q=null,nt=null,et=null;d.depth&&(et=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=d.stencil?hi:si,nt=d.stencil?li:Un);let Ct={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=new XRWebGLBinding(s,e),g=u.createProjectionLayer(Ct),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),I=new An(g.textureWidth,g.textureHeight,{format:Ue,type:on,depthTexture:new xs(g.textureWidth,g.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(A),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(b){for(let q=0;q<b.removed.length;q++){let nt=b.removed[q],et=Q.indexOf(nt);et>=0&&(Q[et]=null,x[et].disconnect(nt))}for(let q=0;q<b.added.length;q++){let nt=b.added[q],et=Q.indexOf(nt);if(et===-1){for(let xt=0;xt<x.length;xt++)if(xt>=Q.length){Q.push(nt),et=xt;break}else if(Q[xt]===null){Q[xt]=nt,et=xt;break}if(et===-1)break}let Ct=x[et];Ct&&Ct.connect(nt)}}let k=new _,j=new _;function G(b,q,nt){k.setFromMatrixPosition(q.matrixWorld),j.setFromMatrixPosition(nt.matrixWorld);let et=k.distanceTo(j),Ct=q.projectionMatrix.elements,xt=nt.projectionMatrix.elements,St=Ct[14]/(Ct[10]-1),ne=Ct[14]/(Ct[10]+1),Ot=(Ct[9]+1)/Ct[5],re=(Ct[9]-1)/Ct[5],v=(Ct[8]-1)/Ct[0],De=(xt[8]+1)/xt[0],Ut=St*v,Nt=St*De,Qt=et/(-v+De),jt=Qt*-v;if(q.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(jt),b.translateZ(Qt),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),Ct[10]===-1)b.projectionMatrix.copy(q.projectionMatrix),b.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Et=St+Qt,m=ne+Qt,B=Ut-jt,U=Nt+(et-jt),z=Ot*ne/m*Et,Z=re*ne/m*Et;b.projectionMatrix.makePerspective(B,U,z,Z,Et,m),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}}function it(b,q){q===null?b.matrixWorld.copy(b.matrix):b.matrixWorld.multiplyMatrices(q.matrixWorld,b.matrix),b.matrixWorldInverse.copy(b.matrixWorld).invert()}this.updateCamera=function(b){if(s===null)return;let q=b.near,nt=b.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(nt=p.depthFar)),C.near=T.near=S.near=q,C.far=T.far=S.far=nt,(y!==C.near||V!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),y=C.near,V=C.far),S.layers.mask=b.layers.mask|2,T.layers.mask=b.layers.mask|4,C.layers.mask=S.layers.mask|T.layers.mask;let et=b.parent,Ct=C.cameras;it(C,et);for(let xt=0;xt<Ct.length;xt++)it(Ct[xt],et);Ct.length===2?G(C,S,T):C.projectionMatrix.copy(S.projectionMatrix),ct(b,C,et)};function ct(b,q,nt){nt===null?b.matrix.copy(q.matrixWorld):(b.matrix.copy(nt.matrixWorld),b.matrix.invert(),b.matrix.multiply(q.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(q.projectionMatrix),b.projectionMatrixInverse.copy(q.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=no*2*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(g===null&&f===null))return a},this.setFoveation=function(b){a=b,g!==null&&(g.fixedFoveation=b),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=b)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)};let wt=null;function Ft(b,q){if(h=q.getViewerPose(c||o),w=q,h!==null){let nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(I,f.framebuffer),t.setRenderTarget(I));let et=!1;nt.length!==C.cameras.length&&(C.cameras.length=0,et=!0);for(let xt=0;xt<nt.length;xt++){let St=nt[xt],ne=null;if(f!==null)ne=f.getViewport(St);else{let re=u.getViewSubImage(g,St);ne=re.viewport,xt===0&&(t.setRenderTargetTextures(I,re.colorTexture,g.ignoreDepthValues?void 0:re.depthStencilTexture),t.setRenderTarget(I))}let Ot=E[xt];Ot===void 0&&(Ot=new de,Ot.layers.enable(xt),Ot.viewport=new Wt,E[xt]=Ot),Ot.matrix.fromArray(St.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(St.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(ne.x,ne.y,ne.width,ne.height),xt===0&&(C.matrix.copy(Ot.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),et===!0&&C.cameras.push(Ot)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let xt=u.getDepthInformation(nt[0]);xt&&xt.isValid&&xt.texture&&p.init(t,xt,s.renderState)}}for(let nt=0;nt<x.length;nt++){let et=Q[nt],Ct=x[nt];et!==null&&Ct!==void 0&&Ct.update(et,q,c||o)}wt&&wt(b,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),w=null}let Vt=new Ca;Vt.setAnimationLoop(Ft),this.setAnimationLoop=function(b){wt=b},this.dispose=function(){}}},yn=new ke,Cd=new se;function Ed(i,t){function e(d,l){d.matrixAutoUpdate===!0&&d.updateMatrix(),l.value.copy(d.matrix)}function n(d,l){l.color.getRGB(d.fogColor.value,Ma(i)),l.isFog?(d.fogNear.value=l.near,d.fogFar.value=l.far):l.isFogExp2&&(d.fogDensity.value=l.density)}function s(d,l,I,x,Q){l.isMeshBasicMaterial||l.isMeshLambertMaterial?r(d,l):l.isMeshToonMaterial?(r(d,l),u(d,l)):l.isMeshPhongMaterial?(r(d,l),h(d,l)):l.isMeshStandardMaterial?(r(d,l),g(d,l),l.isMeshPhysicalMaterial&&f(d,l,Q)):l.isMeshMatcapMaterial?(r(d,l),w(d,l)):l.isMeshDepthMaterial?r(d,l):l.isMeshDistanceMaterial?(r(d,l),p(d,l)):l.isMeshNormalMaterial?r(d,l):l.isLineBasicMaterial?(o(d,l),l.isLineDashedMaterial&&A(d,l)):l.isPointsMaterial?a(d,l,I,x):l.isSpriteMaterial?c(d,l):l.isShadowMaterial?(d.color.value.copy(l.color),d.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(d,l){d.opacity.value=l.opacity,l.color&&d.diffuse.value.copy(l.color),l.emissive&&d.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(d.map.value=l.map,e(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.bumpMap&&(d.bumpMap.value=l.bumpMap,e(l.bumpMap,d.bumpMapTransform),d.bumpScale.value=l.bumpScale,l.side===fe&&(d.bumpScale.value*=-1)),l.normalMap&&(d.normalMap.value=l.normalMap,e(l.normalMap,d.normalMapTransform),d.normalScale.value.copy(l.normalScale),l.side===fe&&d.normalScale.value.negate()),l.displacementMap&&(d.displacementMap.value=l.displacementMap,e(l.displacementMap,d.displacementMapTransform),d.displacementScale.value=l.displacementScale,d.displacementBias.value=l.displacementBias),l.emissiveMap&&(d.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,d.emissiveMapTransform)),l.specularMap&&(d.specularMap.value=l.specularMap,e(l.specularMap,d.specularMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest);let I=t.get(l),x=I.envMap,Q=I.envMapRotation;x&&(d.envMap.value=x,yn.copy(Q),yn.x*=-1,yn.y*=-1,yn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(yn.y*=-1,yn.z*=-1),d.envMapRotation.value.setFromMatrix4(Cd.makeRotationFromEuler(yn)),d.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=l.reflectivity,d.ior.value=l.ior,d.refractionRatio.value=l.refractionRatio),l.lightMap&&(d.lightMap.value=l.lightMap,d.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,d.lightMapTransform)),l.aoMap&&(d.aoMap.value=l.aoMap,d.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,d.aoMapTransform))}function o(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,l.map&&(d.map.value=l.map,e(l.map,d.mapTransform))}function A(d,l){d.dashSize.value=l.dashSize,d.totalSize.value=l.dashSize+l.gapSize,d.scale.value=l.scale}function a(d,l,I,x){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.size.value=l.size*I,d.scale.value=x*.5,l.map&&(d.map.value=l.map,e(l.map,d.uvTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function c(d,l){d.diffuse.value.copy(l.color),d.opacity.value=l.opacity,d.rotation.value=l.rotation,l.map&&(d.map.value=l.map,e(l.map,d.mapTransform)),l.alphaMap&&(d.alphaMap.value=l.alphaMap,e(l.alphaMap,d.alphaMapTransform)),l.alphaTest>0&&(d.alphaTest.value=l.alphaTest)}function h(d,l){d.specular.value.copy(l.specular),d.shininess.value=Math.max(l.shininess,1e-4)}function u(d,l){l.gradientMap&&(d.gradientMap.value=l.gradientMap)}function g(d,l){d.metalness.value=l.metalness,l.metalnessMap&&(d.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,d.metalnessMapTransform)),d.roughness.value=l.roughness,l.roughnessMap&&(d.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,d.roughnessMapTransform)),l.envMap&&(d.envMapIntensity.value=l.envMapIntensity)}function f(d,l,I){d.ior.value=l.ior,l.sheen>0&&(d.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),d.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(d.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,d.sheenColorMapTransform)),l.sheenRoughnessMap&&(d.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,d.sheenRoughnessMapTransform))),l.clearcoat>0&&(d.clearcoat.value=l.clearcoat,d.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(d.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,d.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(d.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===fe&&d.clearcoatNormalScale.value.negate())),l.dispersion>0&&(d.dispersion.value=l.dispersion),l.iridescence>0&&(d.iridescence.value=l.iridescence,d.iridescenceIOR.value=l.iridescenceIOR,d.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(d.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,d.iridescenceMapTransform)),l.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),l.transmission>0&&(d.transmission.value=l.transmission,d.transmissionSamplerMap.value=I.texture,d.transmissionSamplerSize.value.set(I.width,I.height),l.transmissionMap&&(d.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,d.transmissionMapTransform)),d.thickness.value=l.thickness,l.thicknessMap&&(d.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=l.attenuationDistance,d.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(d.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(d.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=l.specularIntensity,d.specularColor.value.copy(l.specularColor),l.specularColorMap&&(d.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,d.specularColorMapTransform)),l.specularIntensityMap&&(d.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,d.specularIntensityMapTransform))}function w(d,l){l.matcap&&(d.matcap.value=l.matcap)}function p(d,l){let I=t.get(l).light;d.referencePosition.value.setFromMatrixPosition(I.matrixWorld),d.nearDistance.value=I.shadow.camera.near,d.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qd(i,t,e,n){let s={},r={},o=[],A=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function a(I,x){let Q=x.program;n.uniformBlockBinding(I,Q)}function c(I,x){let Q=s[I.id];Q===void 0&&(w(I),Q=h(I),s[I.id]=Q,I.addEventListener("dispose",d));let N=x.program;n.updateUBOMapping(I,N);let D=t.render.frame;r[I.id]!==D&&(g(I),r[I.id]=D)}function h(I){let x=u();I.__bindingPointIndex=x;let Q=i.createBuffer(),N=I.__size,D=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,Q),i.bufferData(i.UNIFORM_BUFFER,N,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,Q),Q}function u(){for(let I=0;I<A;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(I){let x=s[I.id],Q=I.uniforms,N=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let D=0,S=Q.length;D<S;D++){let T=Array.isArray(Q[D])?Q[D]:[Q[D]];for(let E=0,C=T.length;E<C;E++){let y=T[E];if(f(y,D,E,N)===!0){let V=y.__offset,J=Array.isArray(y.value)?y.value:[y.value],K=0;for(let X=0;X<J.length;X++){let k=J[X],j=p(k);typeof k=="number"||typeof k=="boolean"?(y.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,V+K,y.__data)):k.isMatrix3?(y.__data[0]=k.elements[0],y.__data[1]=k.elements[1],y.__data[2]=k.elements[2],y.__data[3]=0,y.__data[4]=k.elements[3],y.__data[5]=k.elements[4],y.__data[6]=k.elements[5],y.__data[7]=0,y.__data[8]=k.elements[6],y.__data[9]=k.elements[7],y.__data[10]=k.elements[8],y.__data[11]=0):(k.toArray(y.__data,K),K+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(I,x,Q,N){let D=I.value,S=x+"_"+Q;if(N[S]===void 0)return typeof D=="number"||typeof D=="boolean"?N[S]=D:N[S]=D.clone(),!0;{let T=N[S];if(typeof D=="number"||typeof D=="boolean"){if(T!==D)return N[S]=D,!0}else if(T.equals(D)===!1)return T.copy(D),!0}return!1}function w(I){let x=I.uniforms,Q=0,N=16;for(let S=0,T=x.length;S<T;S++){let E=Array.isArray(x[S])?x[S]:[x[S]];for(let C=0,y=E.length;C<y;C++){let V=E[C],J=Array.isArray(V.value)?V.value:[V.value];for(let K=0,X=J.length;K<X;K++){let k=J[K],j=p(k),G=Q%N,it=G%j.boundary,ct=G+it;Q+=it,ct!==0&&N-ct<j.storage&&(Q+=N-ct),V.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=Q,Q+=j.storage}}}let D=Q%N;return D>0&&(Q+=N-D),I.__size=Q,I.__cache={},this}function p(I){let x={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(x.boundary=4,x.storage=4):I.isVector2?(x.boundary=8,x.storage=8):I.isVector3||I.isColor?(x.boundary=16,x.storage=12):I.isVector4?(x.boundary=16,x.storage=16):I.isMatrix3?(x.boundary=48,x.storage=48):I.isMatrix4?(x.boundary=64,x.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),x}function d(I){let x=I.target;x.removeEventListener("dispose",d);let Q=o.indexOf(x.__bindingPointIndex);o.splice(Q,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function l(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:a,update:c,dispose:l}}var Is=class{constructor(t={}){let{canvas:e=Dc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:A=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let w=new Uint32Array(4),p=new Int32Array(4),d=null,l=null,I=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=pn,this.toneMappingExposure=1;let Q=this,N=!1,D=0,S=0,T=null,E=-1,C=null,y=new Wt,V=new Wt,J=null,K=new _t(0),X=0,k=e.width,j=e.height,G=1,it=null,ct=null,wt=new Wt(0,0,k,j),Ft=new Wt(0,0,k,j),Vt=!1,b=new Ui,q=!1,nt=!1,et=new se,Ct=new se,xt=new _,St=new Wt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function re(){return T===null?G:1}let v=n;function De(M,L){return e.getContext(M,L)}try{let M={alpha:!0,depth:s,stencil:r,antialias:A,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",W,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",At,!1),v===null){let L="webgl2";if(v=De(L,M),v===null)throw De(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ut,Nt,Qt,jt,Et,m,B,U,z,Z,Y,pt,ot,ht,Pt,$,gt,mt,It,ut,bt,vt,Xt,R;function rt(){Ut=new Og(v),Ut.init(),vt=new Bd(v,Ut),Nt=new vg(v,Ut,t,vt),Qt=new ud(v,Ut),Nt.reverseDepthBuffer&&g&&Qt.buffers.depth.setReversed(!0),jt=new Gg(v),Et=new td,m=new fd(v,Ut,Qt,Et,Nt,vt,jt),B=new _g(Q),U=new bg(Q),z=new Wc(v),Xt=new Lg(v,z),Z=new Pg(v,z,jt,Xt),Y=new kg(v,Z,z,jt),It=new Hg(v,Nt,m),$=new Tg(Et),pt=new $u(Q,B,U,Ut,Nt,Xt,$),ot=new Ed(Q,Et),ht=new nd,Pt=new ad(Ut),mt=new Rg(Q,B,U,Qt,Y,f,a),gt=new hd(Q,Y,Nt),R=new Qd(v,jt,Nt,Qt),ut=new Fg(v,Ut,jt),bt=new Jg(v,Ut,jt),jt.programs=pt.programs,Q.capabilities=Nt,Q.extensions=Ut,Q.properties=Et,Q.renderLists=ht,Q.shadowMap=gt,Q.state=Qt,Q.info=jt}rt();let H=new Co(Q,v);this.xr=H,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let M=Ut.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ut.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(k,j,!1))},this.getSize=function(M){return M.set(k,j)},this.setSize=function(M,L,O=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=M,j=L,e.width=Math.floor(M*G),e.height=Math.floor(L*G),O===!0&&(e.style.width=M+"px",e.style.height=L+"px"),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(k*G,j*G).floor()},this.setDrawingBufferSize=function(M,L,O){k=M,j=L,G=O,e.width=Math.floor(M*O),e.height=Math.floor(L*O),this.setViewport(0,0,M,L)},this.getCurrentViewport=function(M){return M.copy(y)},this.getViewport=function(M){return M.copy(wt)},this.setViewport=function(M,L,O,P){M.isVector4?wt.set(M.x,M.y,M.z,M.w):wt.set(M,L,O,P),Qt.viewport(y.copy(wt).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Ft)},this.setScissor=function(M,L,O,P){M.isVector4?Ft.set(M.x,M.y,M.z,M.w):Ft.set(M,L,O,P),Qt.scissor(V.copy(Ft).multiplyScalar(G).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(M){Qt.setScissorTest(Vt=M)},this.setOpaqueSort=function(M){it=M},this.setTransparentSort=function(M){ct=M},this.getClearColor=function(M){return M.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(M=!0,L=!0,O=!0){let P=0;if(M){let F=!1;if(T!==null){let tt=T.texture.format;F=tt===Po||tt===Oo||tt===bo}if(F){let tt=T.texture.type,at=tt===on||tt===Un||tt===Ti||tt===li||tt===Uo||tt===No,dt=mt.getClearColor(),ft=mt.getClearAlpha(),Dt=dt.r,Rt=dt.g,Bt=dt.b;at?(w[0]=Dt,w[1]=Rt,w[2]=Bt,w[3]=ft,v.clearBufferuiv(v.COLOR,0,w)):(p[0]=Dt,p[1]=Rt,p[2]=Bt,p[3]=ft,v.clearBufferiv(v.COLOR,0,p))}else P|=v.COLOR_BUFFER_BIT}L&&(P|=v.DEPTH_BUFFER_BIT),O&&(P|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ht.dispose(),Pt.dispose(),Et.dispose(),B.dispose(),U.dispose(),Y.dispose(),Xt.dispose(),R.dispose(),pt.dispose(),H.dispose(),H.removeEventListener("sessionstart",Vo),H.removeEventListener("sessionend",Yo),Qn.stop()};function W(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let M=jt.autoReset,L=gt.enabled,O=gt.autoUpdate,P=gt.needsUpdate,F=gt.type;rt(),jt.autoReset=M,gt.enabled=L,gt.autoUpdate=O,gt.needsUpdate=P,gt.type=F}function At(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function yt(M){let L=M.target;L.removeEventListener("dispose",yt),ie(L)}function ie(M){he(M),Et.remove(M)}function he(M){let L=Et.get(M).programs;L!==void 0&&(L.forEach(function(O){pt.releaseProgram(O)}),M.isShaderMaterial&&pt.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,O,P,F,tt){L===null&&(L=ne);let at=F.isMesh&&F.matrixWorld.determinant()<0,dt=La(M,L,O,P,F);Qt.setMaterial(P,at);let ft=O.index,Dt=1;if(P.wireframe===!0){if(ft=Z.getWireframeAttribute(O),ft===void 0)return;Dt=2}let Rt=O.drawRange,Bt=O.attributes.position,Gt=Rt.start*Dt,Zt=(Rt.start+Rt.count)*Dt;tt!==null&&(Gt=Math.max(Gt,tt.start*Dt),Zt=Math.min(Zt,(tt.start+tt.count)*Dt)),ft!==null?(Gt=Math.max(Gt,0),Zt=Math.min(Zt,ft.count)):Bt!=null&&(Gt=Math.max(Gt,0),Zt=Math.min(Zt,Bt.count));let $t=Zt-Gt;if($t<0||$t===1/0)return;Xt.setup(F,P,dt,O,ft);let pe,kt=ut;if(ft!==null&&(pe=z.get(ft),kt=bt,kt.setIndex(pe)),F.isMesh)P.wireframe===!0?(Qt.setLineWidth(P.wireframeLinewidth*re()),kt.setMode(v.LINES)):kt.setMode(v.TRIANGLES);else if(F.isLine){let Mt=P.linewidth;Mt===void 0&&(Mt=1),Qt.setLineWidth(Mt*re()),F.isLineSegments?kt.setMode(v.LINES):F.isLineLoop?kt.setMode(v.LINE_LOOP):kt.setMode(v.LINE_STRIP)}else F.isPoints?kt.setMode(v.POINTS):F.isSprite&&kt.setMode(v.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)kt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))kt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Mt=F._multiDrawStarts,ze=F._multiDrawCounts,Kt=F._multiDrawCount,Fe=ft?z.get(ft).bytesPerElement:1,Gn=Et.get(P).currentProgram.getUniforms();for(let Qe=0;Qe<Kt;Qe++)Gn.setValue(v,"_gl_DrawID",Qe),kt.render(Mt[Qe]/Fe,ze[Qe])}else if(F.isInstancedMesh)kt.renderInstances(Gt,$t,F.count);else if(O.isInstancedBufferGeometry){let Mt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ze=Math.min(O.instanceCount,Mt);kt.renderInstances(Gt,$t,ze)}else kt.render(Gt,$t)};function Yt(M,L,O){M.transparent===!0&&M.side===en&&M.forceSinglePass===!1?(M.side=fe,M.needsUpdate=!0,Pi(M,L,O),M.side=Mn,M.needsUpdate=!0,Pi(M,L,O),M.side=en):Pi(M,L,O)}this.compile=function(M,L,O=null){O===null&&(O=M),l=Pt.get(O),l.init(L),x.push(l),O.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(l.pushLight(F),F.castShadow&&l.pushShadow(F))}),M!==O&&M.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(l.pushLight(F),F.castShadow&&l.pushShadow(F))}),l.setupLights();let P=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let tt=F.material;if(tt)if(Array.isArray(tt))for(let at=0;at<tt.length;at++){let dt=tt[at];Yt(dt,O,F),P.add(dt)}else Yt(tt,O,F),P.add(tt)}),x.pop(),l=null,P},this.compileAsync=function(M,L,O=null){let P=this.compile(M,L,O);return new Promise(F=>{function tt(){if(P.forEach(function(at){Et.get(at).currentProgram.isReady()&&P.delete(at)}),P.size===0){F(M);return}setTimeout(tt,10)}Ut.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Le=null;function Ye(M){Le&&Le(M)}function Vo(){Qn.stop()}function Yo(){Qn.start()}let Qn=new Ca;Qn.setAnimationLoop(Ye),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(M){Le=M,H.setAnimationLoop(M),M===null?Qn.stop():Qn.start()},H.addEventListener("sessionstart",Vo),H.addEventListener("sessionend",Yo),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(L),L=H.getCamera()),M.isScene===!0&&M.onBeforeRender(Q,M,L,T),l=Pt.get(M,x.length),l.init(L),x.push(l),Ct.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),b.setFromProjectionMatrix(Ct),nt=this.localClippingEnabled,q=$.init(this.clippingPlanes,nt),d=ht.get(M,I.length),d.init(),I.push(d),H.enabled===!0&&H.isPresenting===!0){let tt=Q.xr.getDepthSensingMesh();tt!==null&&Ns(tt,L,-1/0,Q.sortObjects)}Ns(M,L,0,Q.sortObjects),d.finish(),Q.sortObjects===!0&&d.sort(it,ct),Ot=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Ot&&mt.addToRenderList(d,M),this.info.render.frame++,q===!0&&$.beginShadows();let O=l.state.shadowsArray;gt.render(O,M,L),q===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let P=d.opaque,F=d.transmissive;if(l.setupLights(),L.isArrayCamera){let tt=L.cameras;if(F.length>0)for(let at=0,dt=tt.length;at<dt;at++){let ft=tt[at];Wo(P,F,M,ft)}Ot&&mt.render(M);for(let at=0,dt=tt.length;at<dt;at++){let ft=tt[at];zo(d,M,ft,ft.viewport)}}else F.length>0&&Wo(P,F,M,L),Ot&&mt.render(M),zo(d,M,L);T!==null&&(m.updateMultisampleRenderTarget(T),m.updateRenderTargetMipmap(T)),M.isScene===!0&&M.onAfterRender(Q,M,L),Xt.resetDefaultState(),E=-1,C=null,x.pop(),x.length>0?(l=x[x.length-1],q===!0&&$.setGlobalState(Q.clippingPlanes,l.state.camera)):l=null,I.pop(),I.length>0?d=I[I.length-1]:d=null};function Ns(M,L,O,P){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)O=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)l.pushLight(M),M.castShadow&&l.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||b.intersectsSprite(M)){P&&St.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ct);let at=Y.update(M),dt=M.material;dt.visible&&d.push(M,at,dt,O,St.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||b.intersectsObject(M))){let at=Y.update(M),dt=M.material;if(P&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),St.copy(M.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),St.copy(at.boundingSphere.center)),St.applyMatrix4(M.matrixWorld).applyMatrix4(Ct)),Array.isArray(dt)){let ft=at.groups;for(let Dt=0,Rt=ft.length;Dt<Rt;Dt++){let Bt=ft[Dt],Gt=dt[Bt.materialIndex];Gt&&Gt.visible&&d.push(M,at,Gt,O,St.z,Bt)}}else dt.visible&&d.push(M,at,dt,O,St.z,null)}}let tt=M.children;for(let at=0,dt=tt.length;at<dt;at++)Ns(tt[at],L,O,P)}function zo(M,L,O,P){let F=M.opaque,tt=M.transmissive,at=M.transparent;l.setupLightsView(O),q===!0&&$.setGlobalState(Q.clippingPlanes,O),P&&Qt.viewport(y.copy(P)),F.length>0&&Oi(F,L,O),tt.length>0&&Oi(tt,L,O),at.length>0&&Oi(at,L,O),Qt.buffers.depth.setTest(!0),Qt.buffers.depth.setMask(!0),Qt.buffers.color.setMask(!0),Qt.setPolygonOffset(!1)}function Wo(M,L,O,P){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[P.id]===void 0&&(l.state.transmissionRenderTarget[P.id]=new An(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?Ni:on,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let tt=l.state.transmissionRenderTarget[P.id],at=P.viewport||y;tt.setSize(at.z,at.w);let dt=Q.getRenderTarget();Q.setRenderTarget(tt),Q.getClearColor(K),X=Q.getClearAlpha(),X<1&&Q.setClearColor(16777215,.5),Q.clear(),Ot&&mt.render(O);let ft=Q.toneMapping;Q.toneMapping=pn;let Dt=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),l.setupLightsView(P),q===!0&&$.setGlobalState(Q.clippingPlanes,P),Oi(M,O,P),m.updateMultisampleRenderTarget(tt),m.updateRenderTargetMipmap(tt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Bt=0,Gt=L.length;Bt<Gt;Bt++){let Zt=L[Bt],$t=Zt.object,pe=Zt.geometry,kt=Zt.material,Mt=Zt.group;if(kt.side===en&&$t.layers.test(P.layers)){let ze=kt.side;kt.side=fe,kt.needsUpdate=!0,qo($t,O,P,pe,kt,Mt),kt.side=ze,kt.needsUpdate=!0,Rt=!0}}Rt===!0&&(m.updateMultisampleRenderTarget(tt),m.updateRenderTargetMipmap(tt))}Q.setRenderTarget(dt),Q.setClearColor(K,X),Dt!==void 0&&(P.viewport=Dt),Q.toneMapping=ft}function Oi(M,L,O){let P=L.isScene===!0?L.overrideMaterial:null;for(let F=0,tt=M.length;F<tt;F++){let at=M[F],dt=at.object,ft=at.geometry,Dt=P===null?at.material:P,Rt=at.group;dt.layers.test(O.layers)&&qo(dt,L,O,ft,Dt,Rt)}}function qo(M,L,O,P,F,tt){M.onBeforeRender(Q,L,O,P,F,tt),M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(Q,L,O,P,M,tt),F.transparent===!0&&F.side===en&&F.forceSinglePass===!1?(F.side=fe,F.needsUpdate=!0,Q.renderBufferDirect(O,L,P,F,M,tt),F.side=Mn,F.needsUpdate=!0,Q.renderBufferDirect(O,L,P,F,M,tt),F.side=en):Q.renderBufferDirect(O,L,P,F,M,tt),M.onAfterRender(Q,L,O,P,F,tt)}function Pi(M,L,O){L.isScene!==!0&&(L=ne);let P=Et.get(M),F=l.state.lights,tt=l.state.shadowsArray,at=F.state.version,dt=pt.getParameters(M,F.state,tt,L,O),ft=pt.getProgramCacheKey(dt),Dt=P.programs;P.environment=M.isMeshStandardMaterial?L.environment:null,P.fog=L.fog,P.envMap=(M.isMeshStandardMaterial?U:B).get(M.envMap||P.environment),P.envMapRotation=P.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Dt===void 0&&(M.addEventListener("dispose",yt),Dt=new Map,P.programs=Dt);let Rt=Dt.get(ft);if(Rt!==void 0){if(P.currentProgram===Rt&&P.lightsStateVersion===at)return Zo(M,dt),Rt}else dt.uniforms=pt.getUniforms(M),M.onBeforeCompile(dt,Q),Rt=pt.acquireProgram(dt,ft),Dt.set(ft,Rt),P.uniforms=dt.uniforms;let Bt=P.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Bt.clippingPlanes=$.uniform),Zo(M,dt),P.needsLights=va(M),P.lightsStateVersion=at,P.needsLights&&(Bt.ambientLightColor.value=F.state.ambient,Bt.lightProbe.value=F.state.probe,Bt.directionalLights.value=F.state.directional,Bt.directionalLightShadows.value=F.state.directionalShadow,Bt.spotLights.value=F.state.spot,Bt.spotLightShadows.value=F.state.spotShadow,Bt.rectAreaLights.value=F.state.rectArea,Bt.ltc_1.value=F.state.rectAreaLTC1,Bt.ltc_2.value=F.state.rectAreaLTC2,Bt.pointLights.value=F.state.point,Bt.pointLightShadows.value=F.state.pointShadow,Bt.hemisphereLights.value=F.state.hemi,Bt.directionalShadowMap.value=F.state.directionalShadowMap,Bt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Bt.spotShadowMap.value=F.state.spotShadowMap,Bt.spotLightMatrix.value=F.state.spotLightMatrix,Bt.spotLightMap.value=F.state.spotLightMap,Bt.pointShadowMap.value=F.state.pointShadowMap,Bt.pointShadowMatrix.value=F.state.pointShadowMatrix),P.currentProgram=Rt,P.uniformsList=null,Rt}function Xo(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=oi.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Zo(M,L){let O=Et.get(M);O.outputColorSpace=L.outputColorSpace,O.batching=L.batching,O.batchingColor=L.batchingColor,O.instancing=L.instancing,O.instancingColor=L.instancingColor,O.instancingMorph=L.instancingMorph,O.skinning=L.skinning,O.morphTargets=L.morphTargets,O.morphNormals=L.morphNormals,O.morphColors=L.morphColors,O.morphTargetsCount=L.morphTargetsCount,O.numClippingPlanes=L.numClippingPlanes,O.numIntersection=L.numClipIntersection,O.vertexAlphas=L.vertexAlphas,O.vertexTangents=L.vertexTangents,O.toneMapping=L.toneMapping}function La(M,L,O,P,F){L.isScene!==!0&&(L=ne),m.resetTextureUnits();let tt=L.fog,at=P.isMeshStandardMaterial?L.environment:null,dt=T===null?Q.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Mi,ft=(P.isMeshStandardMaterial?U:B).get(P.envMap||at),Dt=P.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Rt=!!O.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),Bt=!!O.morphAttributes.position,Gt=!!O.morphAttributes.normal,Zt=!!O.morphAttributes.color,$t=pn;P.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&($t=Q.toneMapping);let pe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,kt=pe!==void 0?pe.length:0,Mt=Et.get(P),ze=l.state.lights;if(q===!0&&(nt===!0||M!==C)){let Se=M===C&&P.id===E;$.setState(P,M,Se)}let Kt=!1;P.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==ze.state.version||Mt.outputColorSpace!==dt||F.isBatchedMesh&&Mt.batching===!1||!F.isBatchedMesh&&Mt.batching===!0||F.isBatchedMesh&&Mt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Mt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Mt.instancing===!1||!F.isInstancedMesh&&Mt.instancing===!0||F.isSkinnedMesh&&Mt.skinning===!1||!F.isSkinnedMesh&&Mt.skinning===!0||F.isInstancedMesh&&Mt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Mt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Mt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Mt.instancingMorph===!1&&F.morphTexture!==null||Mt.envMap!==ft||P.fog===!0&&Mt.fog!==tt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==$.numPlanes||Mt.numIntersection!==$.numIntersection)||Mt.vertexAlphas!==Dt||Mt.vertexTangents!==Rt||Mt.morphTargets!==Bt||Mt.morphNormals!==Gt||Mt.morphColors!==Zt||Mt.toneMapping!==$t||Mt.morphTargetsCount!==kt)&&(Kt=!0):(Kt=!0,Mt.__version=P.version);let Fe=Mt.currentProgram;Kt===!0&&(Fe=Pi(P,L,F));let Gn=!1,Qe=!1,Qi=!1,te=Fe.getUniforms(),Pe=Mt.uniforms;if(Qt.useProgram(Fe.program)&&(Gn=!0,Qe=!0,Qi=!0),P.id!==E&&(E=P.id,Qe=!0),Gn||C!==M){Qt.buffers.depth.getReversed()?(et.copy(M.projectionMatrix),yc(et),Rc(et),te.setValue(v,"projectionMatrix",et)):te.setValue(v,"projectionMatrix",M.projectionMatrix),te.setValue(v,"viewMatrix",M.matrixWorldInverse);let an=te.map.cameraPosition;an!==void 0&&an.setValue(v,xt.setFromMatrixPosition(M.matrixWorld)),Nt.logarithmicDepthBuffer&&te.setValue(v,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&te.setValue(v,"isOrthographic",M.isOrthographicCamera===!0),C!==M&&(C=M,Qe=!0,Qi=!0)}if(F.isSkinnedMesh){te.setOptional(v,F,"bindMatrix"),te.setOptional(v,F,"bindMatrixInverse");let Se=F.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),te.setValue(v,"boneTexture",Se.boneTexture,m))}F.isBatchedMesh&&(te.setOptional(v,F,"batchingTexture"),te.setValue(v,"batchingTexture",F._matricesTexture,m),te.setOptional(v,F,"batchingIdTexture"),te.setValue(v,"batchingIdTexture",F._indirectTexture,m),te.setOptional(v,F,"batchingColorTexture"),F._colorsTexture!==null&&te.setValue(v,"batchingColorTexture",F._colorsTexture,m));let mi=O.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&It.update(F,O,Fe),(Qe||Mt.receiveShadow!==F.receiveShadow)&&(Mt.receiveShadow=F.receiveShadow,te.setValue(v,"receiveShadow",F.receiveShadow)),P.isMeshGouraudMaterial&&P.envMap!==null&&(Pe.envMap.value=ft,Pe.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),P.isMeshStandardMaterial&&P.envMap===null&&L.environment!==null&&(Pe.envMapIntensity.value=L.environmentIntensity),Qe&&(te.setValue(v,"toneMappingExposure",Q.toneMappingExposure),Mt.needsLights&&Fa(Pe,Qi),tt&&P.fog===!0&&ot.refreshFogUniforms(Pe,tt),ot.refreshMaterialUniforms(Pe,P,G,j,l.state.transmissionRenderTarget[M.id]),oi.upload(v,Xo(Mt),Pe,m)),P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(oi.upload(v,Xo(Mt),Pe,m),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&te.setValue(v,"center",F.center),te.setValue(v,"modelViewMatrix",F.modelViewMatrix),te.setValue(v,"normalMatrix",F.normalMatrix),te.setValue(v,"modelMatrix",F.matrixWorld),P.isShaderMaterial||P.isRawShaderMaterial){let Se=P.uniformsGroups;for(let an=0,cn=Se.length;an<cn;an++){let jo=Se[an];R.update(jo,Fe),R.bind(jo,Fe)}}return Fe}function Fa(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function va(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(M,L,O){Et.get(M.texture).__webglTexture=L,Et.get(M.depthTexture).__webglTexture=O;let P=Et.get(M);P.__hasExternalTextures=!0,P.__autoAllocateDepthBuffer=O===void 0,P.__autoAllocateDepthBuffer||Ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),P.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,L){let O=Et.get(M);O.__webglFramebuffer=L,O.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,O=0){T=M,D=L,S=O;let P=!0,F=null,tt=!1,at=!1;if(M){let ft=Et.get(M);if(ft.__useDefaultFramebuffer!==void 0)Qt.bindFramebuffer(v.FRAMEBUFFER,null),P=!1;else if(ft.__webglFramebuffer===void 0)m.setupRenderTarget(M);else if(ft.__hasExternalTextures)m.rebindTextures(M,Et.get(M.texture).__webglTexture,Et.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Bt=M.depthTexture;if(ft.__boundDepthTexture!==Bt){if(Bt!==null&&Et.has(Bt)&&(M.width!==Bt.image.width||M.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");m.setupDepthRenderbuffer(M)}}let Dt=M.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(at=!0);let Rt=Et.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[L])?F=Rt[L][O]:F=Rt[L],tt=!0):M.samples>0&&m.useMultisampledRTT(M)===!1?F=Et.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?F=Rt[O]:F=Rt,y.copy(M.viewport),V.copy(M.scissor),J=M.scissorTest}else y.copy(wt).multiplyScalar(G).floor(),V.copy(Ft).multiplyScalar(G).floor(),J=Vt;if(Qt.bindFramebuffer(v.FRAMEBUFFER,F)&&P&&Qt.drawBuffers(M,F),Qt.viewport(y),Qt.scissor(V),Qt.setScissorTest(J),tt){let ft=Et.get(M.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+L,ft.__webglTexture,O)}else if(at){let ft=Et.get(M.texture),Dt=L||0;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,ft.__webglTexture,O||0,Dt)}E=-1},this.readRenderTargetPixels=function(M,L,O,P,F,tt,at){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Et.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&at!==void 0&&(dt=dt[at]),dt){Qt.bindFramebuffer(v.FRAMEBUFFER,dt);try{let ft=M.texture,Dt=ft.format,Rt=ft.type;if(!Nt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-P&&O>=0&&O<=M.height-F&&v.readPixels(L,O,P,F,vt.convert(Dt),vt.convert(Rt),tt)}finally{let ft=T!==null?Et.get(T).__webglFramebuffer:null;Qt.bindFramebuffer(v.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(M,L,O,P,F,tt,at){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Et.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&at!==void 0&&(dt=dt[at]),dt){let ft=M.texture,Dt=ft.format,Rt=ft.type;if(!Nt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=M.width-P&&O>=0&&O<=M.height-F){Qt.bindFramebuffer(v.FRAMEBUFFER,dt);let Bt=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Bt),v.bufferData(v.PIXEL_PACK_BUFFER,tt.byteLength,v.STREAM_READ),v.readPixels(L,O,P,F,vt.convert(Dt),vt.convert(Rt),0);let Gt=T!==null?Et.get(T).__webglFramebuffer:null;Qt.bindFramebuffer(v.FRAMEBUFFER,Gt);let Zt=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Sc(v,Zt,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Bt),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,tt),v.deleteBuffer(Bt),v.deleteSync(Zt),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,L=null,O=0){M.isTexture!==!0&&(Li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,M=arguments[1]);let P=Math.pow(2,-O),F=Math.floor(M.image.width*P),tt=Math.floor(M.image.height*P),at=L!==null?L.x:0,dt=L!==null?L.y:0;m.setTexture2D(M,0),v.copyTexSubImage2D(v.TEXTURE_2D,O,0,0,at,dt,F,tt),Qt.unbindTexture()},this.copyTextureToTexture=function(M,L,O=null,P=null,F=0){M.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture function signature has changed."),P=arguments[0]||null,M=arguments[1],L=arguments[2],F=arguments[3]||0,O=null);let tt,at,dt,ft,Dt,Rt,Bt,Gt,Zt,$t=M.isCompressedTexture?M.mipmaps[F]:M.image;O!==null?(tt=O.max.x-O.min.x,at=O.max.y-O.min.y,dt=O.isBox3?O.max.z-O.min.z:1,ft=O.min.x,Dt=O.min.y,Rt=O.isBox3?O.min.z:0):(tt=$t.width,at=$t.height,dt=$t.depth||1,ft=0,Dt=0,Rt=0),P!==null?(Bt=P.x,Gt=P.y,Zt=P.z):(Bt=0,Gt=0,Zt=0);let pe=vt.convert(L.format),kt=vt.convert(L.type),Mt;L.isData3DTexture?(m.setTexture3D(L,0),Mt=v.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(m.setTexture2DArray(L,0),Mt=v.TEXTURE_2D_ARRAY):(m.setTexture2D(L,0),Mt=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,L.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,L.unpackAlignment);let ze=v.getParameter(v.UNPACK_ROW_LENGTH),Kt=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Fe=v.getParameter(v.UNPACK_SKIP_PIXELS),Gn=v.getParameter(v.UNPACK_SKIP_ROWS),Qe=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,$t.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,$t.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,ft),v.pixelStorei(v.UNPACK_SKIP_ROWS,Dt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Rt);let Qi=M.isDataArrayTexture||M.isData3DTexture,te=L.isDataArrayTexture||L.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Pe=Et.get(M),mi=Et.get(L),Se=Et.get(Pe.__renderTarget),an=Et.get(mi.__renderTarget);Qt.bindFramebuffer(v.READ_FRAMEBUFFER,Se.__webglFramebuffer),Qt.bindFramebuffer(v.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let cn=0;cn<dt;cn++)Qi&&v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Et.get(M).__webglTexture,F,Rt+cn),M.isDepthTexture?(te&&v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Et.get(L).__webglTexture,F,Zt+cn),v.blitFramebuffer(ft,Dt,tt,at,Bt,Gt,tt,at,v.DEPTH_BUFFER_BIT,v.NEAREST)):te?v.copyTexSubImage3D(Mt,F,Bt,Gt,Zt+cn,ft,Dt,tt,at):v.copyTexSubImage2D(Mt,F,Bt,Gt,Zt+cn,ft,Dt,tt,at);Qt.bindFramebuffer(v.READ_FRAMEBUFFER,null),Qt.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else te?M.isDataTexture||M.isData3DTexture?v.texSubImage3D(Mt,F,Bt,Gt,Zt,tt,at,dt,pe,kt,$t.data):L.isCompressedArrayTexture?v.compressedTexSubImage3D(Mt,F,Bt,Gt,Zt,tt,at,dt,pe,$t.data):v.texSubImage3D(Mt,F,Bt,Gt,Zt,tt,at,dt,pe,kt,$t):M.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,F,Bt,Gt,tt,at,pe,kt,$t.data):M.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,F,Bt,Gt,$t.width,$t.height,pe,$t.data):v.texSubImage2D(v.TEXTURE_2D,F,Bt,Gt,tt,at,pe,kt,$t);v.pixelStorei(v.UNPACK_ROW_LENGTH,ze),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Kt),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Fe),v.pixelStorei(v.UNPACK_SKIP_ROWS,Gn),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Qe),F===0&&L.generateMipmaps&&v.generateMipmap(Mt),Qt.unbindTexture()},this.copyTextureToTexture3D=function(M,L,O=null,P=null,F=0){return M.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,P=arguments[1]||null,M=arguments[2],L=arguments[3],F=arguments[4]||0),Li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,L,O,P,F)},this.initRenderTarget=function(M){Et.get(M).__webglFramebuffer===void 0&&m.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?m.setTextureCube(M,0):M.isData3DTexture?m.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?m.setTexture2DArray(M,0):m.setTexture2D(M,0),Qt.unbindTexture()},this.resetState=function(){D=0,S=0,T=null,Qt.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var fi=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ds=class extends Ie{constructor(t,e,n,s,r,o,A,a,c){super(t,e,n,s,r,o,A,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends bn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ss=class extends Bi{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function As(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function md(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let A=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===A)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let A=e[1];t<A&&(n=2,r=A);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let A=n+o>>>1;t<e[A]?o=A:n=A+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eo=class extends wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iA,endingEnd:iA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,A=s[r],a=s[o];if(A===void 0)switch(this.getSettings_().endingStart){case sA:r=t,A=2*e-n;break;case rA:r=s.length-2,A=e+s[r]-s[r+1];break;default:r=t,A=n}if(a===void 0)switch(this.getSettings_().endingEnd){case sA:o=t,a=2*n-e;break;case rA:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-A),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,A=this.valueSize,a=t*A,c=a-A,h=this._offsetPrev,u=this._offsetNext,g=this._weightPrev,f=this._weightNext,w=(n-e)/(s-e),p=w*w,d=p*w,l=-g*d+2*g*p-g*w,I=(1+g)*d+(-1.5-2*g)*p+(-.5+g)*w+1,x=(-1-f)*d+(1.5+f)*p+.5*w,Q=f*d-f*p;for(let N=0;N!==A;++N)r[N]=l*o[h+N]+I*o[c+N]+x*o[a+N]+Q*o[u+N];return r}},Qo=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,A=this.valueSize,a=t*A,c=a-A,h=(n-e)/(s-e),u=1-h;for(let g=0;g!==A;++g)r[g]=o[c+g]*u+o[a+g]*h;return r}},mo=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=As(e,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:As(t.times,Array),values:As(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case us:e=this.InterpolantFactoryMethodDiscrete;break;case eo:e=this.InterpolantFactoryMethodLinear;break;case Ps:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return us;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Ps}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let A=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*A,o*A)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let A=0;A!==r;A++){let a=n[A];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,A,a),t=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,A,a,o),t=!1;break}o=a}if(s!==void 0&&md(s))for(let A=0,a=s.length;A!==a;++A){let c=s[A];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,A,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ps,r=t.length-1,o=1;for(let A=1;A<r;++A){let a=!1,c=t[A],h=t[A+1];if(c!==h&&(A!==1||c!==t[0]))if(s)a=!0;else{let u=A*n,g=u-n,f=u+n;for(let w=0;w!==n;++w){let p=e[u+w];if(p!==e[g+w]||p!==e[f+w]){a=!0;break}}}if(a){if(A!==o){t[o]=t[A];let u=A*n,g=o*n;for(let f=0;f!==n;++f)e[g+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let A=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[A+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Oe.prototype.TimeBufferType=Float32Array;Oe.prototype.ValueBufferType=Float32Array;Oe.prototype.DefaultInterpolation=eo;var Pn=class extends Oe{constructor(t,e,n){super(t,e,n)}};Pn.prototype.ValueTypeName="bool";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=us;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Oe{};xo.prototype.ValueTypeName="color";var Io=class extends Oe{};Io.prototype.ValueTypeName="number";var Do=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,A=this.valueSize,a=(n-e)/(s-e),c=t*A;for(let h=c+A;c!==h;c+=4)En.slerpFlat(r,0,o,c-A,o,c,a);return r}},ys=class extends Oe{InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Oe{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=us;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Oe{};So.prototype.ValueTypeName="vector";var yo=class{constructor(t,e,n){let s=this,r=!1,o=0,A=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){A++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,A),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,A),o===A&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,g=c.length;u<g;u+=2){let f=c[u],w=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return w}return null}}},xd=new yo,Ro=class{constructor(t){this.manager=t!==void 0?t:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var dr=new se,$A=new _,ta=new _,Ls=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$A.setFromMatrixPosition(t.matrixWorld),e.position.copy($A),ta.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ta),e.updateMatrixWorld(),dr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ea=new se,Ri=new _,fr=new _,Lo=class extends Ls{constructor(){super(new de(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new _(1,0,0),new _(-1,0,0),new _(0,0,1),new _(0,0,-1),new _(0,1,0),new _(0,-1,0)],this._cubeUps=[new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,0,1),new _(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ri.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ri),fr.copy(n.position),fr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fr),n.updateMatrixWorld(),s.makeTranslation(-Ri.x,-Ri.y,-Ri.z),ea.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ea)}},Fs=class extends Rs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Fo=class extends Ls{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pi=class extends Rs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Fo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Go="\\[\\]\\.:\\/",Id=new RegExp("["+Go+"]","g"),Ho="[^"+Go+"]",Dd="[^"+Go.replace("\\.","")+"]",Sd=/((?:WC+[\/:])*)/.source.replace("WC",Ho),yd=/(WCOD+)?/.source.replace("WCOD",Dd),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ho),Ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ho),Fd=new RegExp("^"+Sd+yd+Rd+Ld+"$"),vd=["material","materials","bones","map"],vo=class{constructor(t,e,n){let s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(t){let e=Fd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let A=r[o];if(A.name===e||A.uuid===e)return A;let a=n(A.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let A=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?A=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(A=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][A]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=vo;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pd=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Us=class extends fi{constructor(){super();let t=new On;t.deleteAttribute("uv");let e=new Bi({side:fe}),n=new Bi,s=new Fs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new qt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let A=new qt(t,n);A.position.set(-5.607,-.754,-.758),A.rotation.set(0,.994,0),A.scale.set(1.97,1.534,3.955),this.add(A);let a=new qt(t,n);a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),this.add(a);let c=new qt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new qt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new qt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let g=new qt(t,Ei(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let f=new qt(t,Ei(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let w=new qt(t,Ei(17));w.position.set(14.904,12.198,-1.832),w.scale.set(.15,4.265,6.331),this.add(w);let p=new qt(t,Ei(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let d=new qt(t,Ei(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let l=new qt(t,Ei(100));l.position.set(0,20,0),l.scale.set(1,.1,1),this.add(l)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ei(i){let t=new be;return t.color.setScalar(i),t}function Ia(i,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,s=[new _,new _,new _],r=new _,o=new _,A=new _,a=new _;function c(p){let d=~~(p.x*n),l=~~(p.y*n),I=~~(p.z*n);return`${d},${l},${I}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,g={};for(let p=0,d=u.count/3;p<d;p++){let l=3*p,I=s[0].fromBufferAttribute(u,l+0),x=s[1].fromBufferAttribute(u,l+1),Q=s[2].fromBufferAttribute(u,l+2);r.subVectors(Q,x),o.subVectors(I,x);let N=new _().crossVectors(r,o).normalize();for(let D=0;D<3;D++){let S=s[D],T=c(S);T in g||(g[T]=[]),g[T].push(N)}}let f=new Float32Array(u.count*3),w=new le(f,3,!1);for(let p=0,d=u.count/3;p<d;p++){let l=3*p,I=s[0].fromBufferAttribute(u,l+0),x=s[1].fromBufferAttribute(u,l+1),Q=s[2].fromBufferAttribute(u,l+2);r.subVectors(Q,x),o.subVectors(I,x),A.crossVectors(r,o).normalize();for(let N=0;N<3;N++){let D=s[N],S=c(D),T=g[S];a.set(0,0,0);for(let E=0,C=T.length;E<C;E++){let y=T[E];A.dot(y)>e&&a.add(y)}a.normalize(),w.setXYZ(l+N,a.x,a.y,a.z)}}return h.setAttribute("normal",w),h}var Da={coque:["mQDUASwB2gB5ASwBJQElASwBOACeAiwBYwA2AiwBGQAJAywBBgB4AywBFgFYAiwB+gBwAiwBIAFiAiwB+gD2AiwBeQHaACwB1AGZACwBNgJjACwBNALFASwBqwFYAiwBxQE0AiwB+QH5ASwBKgJYAiwBRwIsAiwBNwIlAywBAADoAywBJQHOAywBLAHoAywBKgLoAywBRALoAywBRwIUBCwBngI4ACwBdAKXASwBuAJxASwBvAJwASwBvALGASwBCQMZACwB4gL6ACwBaQIFAiwBkALjASwBvAJYAiwBwgLQAiwB1QKrAiwBzAK9AiwBtgL3AiwBsgIgAywBtgJJAywBvALTAiwBwgJwAywB1QKVAywB8AKMAiwBDwNxAiwBWwNSAiwBNANeAiwB8AK0AywBeAMGACwB6AMAACwBpAP6ACwBEwQsASwBTAQsASwBTATGASwBhANOAiwBrQNSAiwB1ANeAiwB+QNxAiwBGASMAiwBMwSrAiwBRgTQAiwBeATjASwBTATjAiwBGAS0AywBRgRwAywBMwSVAywBUgT3AiwBVgQgAywBUgRJAywBaQI7BCwBkAJdBCwBvAJ6BCwBDwPPAywB6wKSBCwBHAOiBCwBNAPiAywBWwPuAywBUAOtBCwBhAPyAywBrQPuAywBhAOwBCwBuAOtBCwB1APiAywB+QPPAywB7AOiBCwBHQSSBCwBTAR6BCwBeARdBCwBnwQFAiwBwQQsAiwB3gRYAiwB9gSHAiwBBgW4AiwBEQXsAiwBFAUgAywB9gS5AywBEQVUAywBBgWIAywB3gToAywBwQQUBCwBnwQ7BCwBwgLQAhQF1QKrAhQFtgL3AhQFsgIgAxQFtgJJAxQFwgJwAxQF1QKVAxQF8AKMAhQFDwNxAhQFWwNSAhQFNANeAhQF8AK0AxQFhANOAhQFrQNSAhQF1ANeAhQF+QNxAhQFGASMAhQFMwSrAhQFRgTQAhQFGAS0AxQFRgRwAxQFMwSVAxQFUgT3AhQFVgQgAxQFUgRJAxQFDwPPAxQFNAPiAxQFWwPuAxQFhAPyAxQFrQPuAxQF1APiAxQF+QPPAxQF6hCHAiwB2hC4AiwBAhFYAiwBHxEsAiwBzxDsAiwBzBAgAywBzxBUAywB2hCIAywB6hC5AywBlBEsASwBlBHGASwBQREFAiwBaBHjASwBmhHQAiwByBGMAiwBrRGrAiwBjhH3AiwBlBHjAiwBihEgAywBjhFJAywBmhFwAywBrRGVAywByBG0AywB5xFxAiwBDBJeAiwBJxJWAiwBMxJSAiwBAhHoAywBHxEUBCwBQRE7BCwBaBFdBCwBlBF6BCwBwxGSBCwB5xHPAywBDBLiAywB9BGiBCwBMxLuAywBKBKtBCwBmhHQAhQFyBGMAhQFrRGrAhQFjhH3AhQFihEgAxQFjhFJAxQFmhFwAxQFrRGVAxQFyBG0AxQF5xFxAhQFDBJeAhQFMxJSAhQF5xHPAxQFDBLiAxQFMxLuAxQFhA2qGSADJA6qGSADmQDUAfAK2gB5AfAKJQElAfAKmgDVARQL2wB5ARQLngDXATcL3gB8ATcLowDaAVsL4wCAAVsLOACeAvAKYwA2AvAKGQAJA/AKBgB4A/AKOQCeAhQLPQCfAjcLZAA3AhQLaAA4AjcLQwCiAlsLbQA7AlsLGgAKAxQLHgALAzcLCAB4AxQLCwB5AzcLJAAMA1sLEgB5A1sLeQHaAPAK1AGZAPAKNgJjAPAKeQHbABQLfAHeADcLgAHjAFsLJgEmARQLKQEpATcLLQEtAVsL1QGaABQL1wGeADcLNwJkABQLOAJoADcL2gGjAFsLOwJtAFsLAADoA/AKAQDoAxQLBQDoAzcLDADoA1sLngI4APAKCQMZAPAKngI5ABQLnwI9ADcLogJDAFsLCgMaABQLCwMeADcLDAMkAFsLeAMGAPAK6AMAAPAKeAMIABQLeQMLADcL6AMBABQL6AMFADcLeQMSAFsL6AMMAFsLqwDfAX8L6gCGAX8L9ACNAaMLAAGXAcYLDwGiAeoLIAGwAQ4MdgA/An8LTAClAn8LgQBEAqMLjgBLAsYLVwCpAqMLZgCuAsYLLQAOA38LGwB6A38LOQARA6MLSAAUA8YLJwB8A6MLNgB9A8YLtQDmAaMLwgDuAcYLdwC0AuoLjQC7Ag4MSQCAA+oLWgAYA+oLcAAdAw4MXwCCAw4MnwBTAuoL0gD4AeoLtABdAg4M5QAEAg4MhgHqAH8LNAE0AX8LPAE8AaMLRwFHAcYLjQH0AKMLlwEAAcYL3wGrAH8LPwJ2AH8L5gG1AKML7gHCAMYLRAKBAKMLSwKOAMYLNALFAbgLVAFUAeoLogEPAeoLZAFkAQ4MsAEgAQ4M+AHSAOoLBALlAA4MqwFYArgLxQE0ArgL+QH5AbgLKgJYArgLRwIsArgLiwAkAzEMewCFAzEMpwDEAjEMzABpAjEMxgDPAlUM/AASAjEMGAEkAlUM6gB3AlUMDwGJAnkMqwArA1UMmwCJA1UM0wA0A3kMxACNA3kM7ADdAnkMHQHuAp0MBQE/A50M9wCTA50MNgHBATEMUAHWAVUMeAF4ATEMjwGPAVUMrAGsAXkMwQE2ATEM1gFQAVUMEgL8ADEMJAIYAVUM7wFvAXkMOQI7AXkM0AHQAZ0MEAKYAZ0MPQLQAcAMOwE5AnkMbwHvAXkMZwFVAp0MPQGfAp0MmAEQAp0MfgG/AsAMpAF7AsAMYQEGA8AMPwGbA8AMTAFPA8AM0AE9AsAMAwIDAsAMAQJ5A+QM9wGwA+QMEAJDA+QMJgIPA+QMQQLeAuQMFQDoA38LIQDoA6MLMADoA8YLQwDoA+oLWgDoAw4MLAHoA7gLKgLoA7gLRwIUBLgLdQDoAzEMlgDoA1UMvwDoA3kM8gDoA50MOgHoA8AM9AHoA+QMpQJMAH8LqQJXAKMLrgJmAMYLdAKXAbgLuAJxAbgLvAJwAbgLvALGAbgLDgMtAH8LEQM5AKMLFANIAMYLUwKfAOoLtAJ3AOoLXQK0AA4MuwKNAA4MGANaAOoLHQNwAA4MaQIFArgLkALjAbgLegMbAH8L6AMVAH8LfAMnAKMLfQM2AMYL6AMhAKML6AMwAMYLTAQsAbgLTATGAbgLgANJAOoL6ANDAOoLggNfAA4M6ANaAA4MeATjAbgLaQLMADEMdwLqAFUMxAKnADEMzwLGAFUM3QLsAHkMiQIPAXkMJAOLADEMKwOrAFUMNAPTAHkMVQJnAZ0MnwI9AZ0MewKkAcAMvwJ+AcAM7gIdAZ0MPwMFAZ0MBgNhAcAMTwNMAcAMYQKwAuQMhgKGAuQM3gJBAuQMsAJhAuQMDwMmAuQMQwMQAuQMhQN7ADEMiQObAFUM6AN1ADEM6AOWAFUMjQPEAHkM6AO/AHkMkwP3AJ0M6APyAJ0MmwM/AcAM6AM6AcAMeQMBAuQMsAP3AeQM6AP0AeQMaQI7BLgLkAJdBLgLvAJ6BLgL6wKSBLgLHAOiBLgLUAOtBLgLhAOwBLgLuAOtBLgL7AOiBLgLHQSSBLgLTAR6BLgLeARdBLgLnwQFArgLwQQsArgL3gRYArgL9gSHArgLBgW4ArgLEQXsArgLFAUgA7gL9gS5A7gLEQVUA7gLBgWIA7gL3gToA7gLwQQUBLgLnwQ7BLgL4AXRBqgM4AU7B6gMDwbCBqgMPQa3BqgMDgYmB6gMOgYWB6gM4AXRBuQM4AU7B+QMDwbCBuQMPQa3BuQMDgYmB+QMOgYWB+QMbAaxBqgMZQYNB6gMjgYJB6gMaAaCB6gMmQZ4B6gMmgavBqgMsgYNB6gMzQYXB6gM3QYoB6gMvgZtB6gM1AZhB6gM3wZSB6gMbAaxBuQMZQYNB+QMjgYJB+QMaAaCB+QMmQZ4B+QMmgavBuQMsgYNB+QMzQYXB+QM3QYoB+QMvgZtB+QM1AZhB+QM3wZSB+QM8Aa4BqgM4wY+B6gMLAfWBqgMUAcHB6gMXAdNB6gMUweEB6gM8Aa4BuQM4wY+B+QMLAfWBuQMUAcHB+QMXAdNB+QMUweEB+QMyge4BqgMyge4BuQMQQi4BqgMQQi4BuQMsQgVB6gMAAkVB6gMsQgVB+QMAAkVB+QM/gW0B6gM5AXcB6gM3AUQCKgM6AVRCKgMKQaXB6gMTgYZCKgM/gW0B+QM5AXcB+QM3AUQCOQM6AVRCOQMKQaXB+QMTgYZCOQMCwaACKgMRAadCKgMCwaACOQMRAadCOQMXAb7B6gMcQbxB6gMkQboB6gMUQYICKgMUwYwCKgMYwZACKgMfwZJCKgMxgbdB6gMpgZMCKgMyQZKCKgMXAb7B+QMcQbxB+QMkQboB+QMUQYICOQMUwYwCOQMYwZACOQMfwZJCOQMxgbdB+QMpgZMCOQMyQZKCOQMkganCKgMugamCKgMkganCOQMugamCOQMDAfJB6gM7gZDCKgMFAc4CKgMOQesB6gMPAcoCKgMDAfJB+QM7gZDCOQMFAc4COQMOQesB+QMPAcoCOQM5AahCKgMDweZCKgMPAePCKgM5AahCOQMDweZCOQMPAePCOQMygeeCKgMygeeCOQMQQgcCKgMQQgcCOQMaQieCKgMaQieCOQM2AiaB6gM2AiaB+QMcAm4BqgMcAm4BuQM5wm4BqgMKAq4BqgM5wm4BuQMKAq4BuQMpgq4BqgMxQoRB6gM5AprB6gMpgq4BuQMxQoRB+QM5AprB+QMaQtrB6gMaQtrB+QMpwu4BqgMiQsRB6gMpwu4BuQMiQsRB+QMJQy4BqgMZgy4BqgMJQy4BuQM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yCGcOSwB4yGTOCwB9iG4OCwBAiLfOCwBBiIIOSwBAiIxOSwB4yF9OSwB9iFYOSwB8iHKOSwB8yHYOSwB/CHQOSwBKCJFOiwBTyIjOiwBlyEuOywBryEPPCwB/CFiOiwB/CG4OiwBACK3OiwBRCKROiwBGiLwOywBcSIUOCwBjiJAOCwBjCNAOCwBuCRAOCwBcSL8OSwBjiLQOSwBvyIvOiwB8yL0OSwBDSPQOSwBhCJjOiwBgiLFOywB5CKPOywBPyNOOywBviP1OCwBviO4OSwBoiPQOSwBsiSwOCwBnyQfOSwBVSTyOSwBgCSKOSwBkyMDOywB3iOvOiwBHyRUOiwBvyBZOBQF5CBGOBQFCyE6OBQFNCE2OBQFXSE6OBQFhCFGOBQFqSFZOBQFZiDfOBQFYiAIORQFZiAxORQFhSCTOBQFciC4OBQFoCB0OBQFciBYORQFhSB9ORQFoCCcORQFvyC3ORQF5CDKORQFCyHWORQFNCHaORQFyCF0OBQFhCHKORQFXSHWORQFqSG3ORQFyCGcORQF4yGTOBQF9iG4OBQFAiLfOBQFBiIIORQFAiIxORQF4yF9ORQF9iFYORQFLxpxJWAJSBo/JWAJ5RqiJGAJZxoQJWAJjBrmJGAJthrBJGAJ3xqWJWAJ8hp7JWAJFxuJJGAJTRt3JGAJhBtsJGAJCBtiJWAJIRtMJWAJPBs5JWAJehsgJWAJWhsqJWAJEhreJWAJDhoWJmAJEhpOJmAJHRqnJWAJHRqFJmAJLxq7JmAJSBrtJmAJ0Bq0JWAJxhrUJWAJvxr1JWAJvRoWJmAJvxo3JmAJxhpYJmAJ0Bp4JmAJZxocJ2AJjBpGJ2AJ3xqWJmAJ8hqxJmAJthprJ2AJCBvKJmAJIRvgJmAJPBvzJmAJWhsCJ2AJehsMJ2AJ5RqKJ2AJFxujJ2AJTRu1J2AJhBvAJ2AJghTWH6gMghTWH+QMghQmIKgMghQmIOQMghRbIeQMghT8IbgLpBT+IbgLghT8IRsMpBT+IRsM4RTbH6gM4RTbH+QMPxXrH6gMPxXrH+QM2BQrIKgMLRU5IKgM2BQrIOQMLRU5IOQMthReIeQM4hRmIeQM6RRnIeQM7xRpIeQMGhV1IeQMgBVRIKgMmxUGIKgMgBVRIOQMmxUGIOQMShWJIeQMRBWGIeQMUBWMIeQMdxWiIeQMoRXAIeQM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5ADuAO8A5gDvACAB7gDyAO8A7wDyAG8B7gDwAPEA8AD1APEA8QD1APYA7gDxAPIA8QD2APIA8gD2APkA8gD5AIEB8wD3APUA8wD0APcA9QD4APYA9QD3APgA9gD4APkA+QD6AIEB+AD6APkAxgD8APsA+wD8AP0A+wD9AA0B4AAaAfwA/AAaARsB/AAbAf0A/QAOAQ0B/QAbAf4A/QD+AA4B/gD/AA4B/wAWAQ4B/gAmAf8A/wAAARYBAAFCATYBAgEFAQkB+wADAQEB0AABAQIBAQEDAQIBAgEDAQUBAwEGAQUBBQEGAQkBAwEEAQYB1gAHAQgB1gACAQcBAgEJAQcBBwEJAQgBCAELAWEBCAEJAQsBCQEKAQsBCgEMAQsBCwEMAWMBBgEKAQkBxgD7AAEB+wANAQMBAwENAQ4BAwEOAQQBBAEVAQYBBgEVAQ8BDwEVARABCgESAQwBDAESAREBDAERAWMBBgESAQoBBgEPARIBDwEQARIBEQESARQBEgETARQBEAETARIBEAExARMBEwExARQBEQEUAWUBFAExATIBFAEyAWkBBAEOARUBDgEWARUBFQEWARcBFgEYARcBFwE2ATQBEAEVARcBEAEXATQBEAE0ATMBAAEYARYBAAE2ARgBFwEYATYBEAEzATEBGQEfAR0BHQEiAR4B4AAZARoBGQEbARoBGQEdARsB/gAbARwBGwEeARwBGwEdAR4B5QAfARkB5QAgAR8BHQEfASEBHwEgASMBHwEjASEBHQEhASIBIQEjASIBIgEjASQBHgEiAScB/gAcASYBHAEeASYB/wAmASgBHgEnASYBJgEnASgB/wAoAQABAAFEAUIBAAEoAUQBJwEpASgBKAEpAUQBKQFHAUQBIgEqAScBIgF5ASoBIgEkAXkBKgF5AXsBKgF7ASsBKwF7AUkBSQF7AY4BJwEqASkBKQEqASsBKQFJAUcBKQErAUkBMQE6ATIBMgE7AWkBMwE0ATUBNAE4ATUBNAE2ATgBNgFCATcBNgE3ATgBNwFQATgBNQE4ATkBNQE5AT4BOAFQATkBOQFTAT4BMQEzATUBMQE1AToBMgE6ATsBNQE+ATwBNQE8AToBOgE9ATsBOwE9AWsBOgE8AT0BPAFBAT0BPQFBAWsBPAE+AUABPgFTAT8BPgE/AUABPAFAAUEBQAFYAUEBQQFYAW0BQgFEAUUBQgFFAUMBRQFHAUgBRAFHAUUBQwFFAVEBRQFGAVEBRgFNAVEBRwFJAUoBRwFKAUgBSQGPAUoBSAFKAUsBRQFIAUsBRQFLAUYBRgFLAU0BSgFMAUsBSgGPAUwBSwFMAZcBSwFOAU0BSwGXAU4BTQFOAU8BTQFPAVsBTgGXAU8BNwFCAUMBNwFDAVEBNwFRAVABUAFRAVIBOQFQAVMBUAFSAVMBUgFWAVMBUwFVAVcBUQFUAVIBTQFUAVEBUgFUAVoBUwFWAVUBUgFaAVYBPwFTAVcBPwFXAUABQAFXAVkBQAFZAVgBVwFcAVkBVQFfAVcBWAFZAVwBTQFaAVQBTQFbAVoBVQFWAV8BVgFaAWABWgFbAaABTwGgAVsBVgFgAV8BWgGfAWABWgGgAZ8BVwFfAV4BVwFeAVwBWAFcAV0BWAFdAW4BXAFuAV0BXAFeAV8BXAFfAWABXAFgAW4B6gAIAWEBCwFiAWEBCwFjAWIBEQFkAWMBEQFlAWQBFAFpAWUBOwFqAWkBOwFrAWoBQQFsAWsBQQFtAWwBWAFuAW0B7wBvASABIAFvASMBIwFvAXABbwF3AXABIwFwAXEBIwFxASQBcAF3AXEB8gB2AW8BbwF2AXcB8gCBAXYBdgGBAXcBdwGBAYMBcQF3AXgBdwGDAXgBeAGDAYQBJAFxAXkBcQF6AXkBcQF9AXoBegF9AXwBeQF6AXwBeQF8AXsBewF8AY4BfAGQAY4BcQF4AX0BeAGEAX0BfQGEAYkBfQGJAYsBfAF9AX4BfAF+AZQBfAGUAZABfQGLAX4BfgGLAZQBiwGlAZQBgQGCAYMB+gCCAYEBggGFAYMBgwGGAYQBgwGFAYYBhAGGAYkBhgGKAYkBiQGKAYwBiQGMAYsBiwGnAaUBiwGMAacBSQGOAY8BjgGRAY8BjgGQAZEBjwGRAZMBkQGSAZMBTAGPAZMBTAGTAZgBkgGYAZMBkAGUAZEBkQGUAZUBlAGlAZUBlQGlAaYBkQGWAZIBkQGVAZYBkgGWAZwBlQGmAakBlQGpAZYBTAGYAZcBTwGXAZkBlwGYAZkBkgGbAZgBmAGbAZ0BmAGdAZoBmAGaAZkBmQGaAaMBlgGrAZwBkgGcAZsBmwGcAZ0BnAGeAZ0BnAGtAZ4BmgGdAaMBnQGkAaMBnQGeAa8BnQGvAaQBTwGZAaEBTwGiAaABYAGfAaABYAGgAaEBTwGhAaIBmQGjAaEBoAGiAaEBYAGhAa8BoQGjAa8BowGkAa8BYAGvAbEBpQGnAaYBpgGnAagBpgGqAakBlgGpAasBqQGqAasBpgGoAaoBqgGsAasBnAGrAa0BqwGuAa0BqwGsAa4BngGtAa8BrQGwAa8BrQGuAbEBrQGxAbABrwGwAbEBYAHTAdEBYAHRAdIBYAHUAdMBYAHjAdQBYAHoAeMBYAH1AegBYAH8AfUBYAHSAQoCYAEKAgsCYAELAgwCYAH+AfwBYAFEAv4BCQLSAQ0C1gENAtUB1QENAtIBDQLWAeYB5AHmAdYB5QHmAeQB5QHnAeYB5QHpAecB6gHnAekB7gHsAecB6wHnAeoB6wH2AecB7gHnAfYB7AHuAe0BYAFHAkQCYAFIAkcCYAFMAkgC9QH8AfcB9wH8AfgB+AH8ATwCYAFTAkwCYAFXAlMCYAFYAlcCYAFdAlgC/gEBAj4C/gFEAgECAQJEAgICCgLSAQkCHQIiAiACIAIiAg4CDgIiAiECHgIiAh0CHwIiAh4CHwIjAiICJgIkAjACIwIfAiQCIwIkAiUCJQIkAiYCJgIwAjECMAIyAjECMgIwAjQC+gE8AjMCMwI8AjACMAI8AjQCNAI8AjoC+AE8AvkB+QE8AvoBQAJCAnACEgJUAxECKQJOAxICOAJOAyoCOQJOAzgCKgJOAykCFQDnAMEG5wDoAMIG6ADpAMIG6QDqAMMG6gBhAf0GYQFiAf0GYgFjAf8GYwFkAf8GZAFlAQEHZQFpAQUHaQFqAQYHagFrAQYHawFsAQcHbAFtAQgHbQFuAQkHYAEKB24BYAEMAvAFDAIRAvAFEQJUA/AFYAHyBfMFYAHvBfIFYAHwBe8FYAHzBfQFYAH0BaYGYAGnBqgGYAGmBqcGYAGoBqkG9AB+CoAK9ACACoIK9ACCCoQK9ACECoYK9ACGCogK9ACICooK9ACKCowK9ACMCo4K9ACOCpAK9ACQCpIK9AByDvcA9wB1DvgA+AB4DvoAYAFqAl0CYAGgAmoCbgICAkQCRwJIAnQCYAGiAqACYAGkAqICYAG9AqQCTAJUAk0CTAJTAlQC+gCuDoIBggGuDoUBhQGwDoYBhgG2DooBigG2DowBjAHKDqcBpwHLDqgBqAHLDqoBqgHODqwBrAHSDq4BrgHUDrEBYAGxAdQOYAG+Ar0CYAHFAr4CegJXAlgCYAHGCsUCYAHRCsYKYAHYCtEKXQJfAl4CXQJgAl8CXQJnAmACXQJoAmcCaAJdAmkCXQJqAmkCRwJ0AnICQAJ9AzwCTgJQAnYCQAJwAvsCcAJyAvsCOgJOAzkCOgI8Ak4DVwJ6AngCcgJ0AvwCeAL8AnQCfwKBAoACjwKCAoECgAKBAoICjwKTAoICkAKRAo8ClAKPApECjwKUApUCjwKSApMCjwKVApIClgKXApgCawKYApcCbAKYAmsCnALnApsCeAJ6AgkDhAICA3oCPAJ9A34DQAL7An0DPAJ+A04DcgL8Av0CcgL9AvsCeAL6AvwCYAHZCtgKYAHgCtkKoALpAp8CoAKiAukCYAHrCuAKYAHuCusKYAHvCu4KYAH9Cu8KYAEDC/0KpAK9AusCYAHNCwMLvgLCAr8CvgLFAsICwgLFAsMCwwLFAisDKwPFAi0DLQPFAi4DbALpApgCmALpAuEC4gLlAuMC4wLnAuQC4wLlAucCnwLpAmwC4QLpAuIC4gLpAuUC5ALnApwCmwIDA4QCmwLnAgMDvQLtAusCvQIPA+0C7QIPA+8C7wIFA+cC5wIFAwQD7wI6AwUDeAIJA/oCegICAwkDhAIDAwID5wIEAwMDDAMZAw0DGwMaAxkDDQMZAxoDGgMbAx8DHAMdAxsDGwMdAyADGwMgAyEDGwMeAx8DGwMhAx4D7wIPAzsDDwMkAzwD7wI7AzoDDwM8AzsDJQNJAyQDJANJAzwDLwMxAywDLgMxAy8DLAMxAyUDxQIxAy4DJQMxA0oDJQNKA0kDMQMxC0oDEgJOA1QDTwOTA1UDVgObA1cDJgTxBfAFJgQJBvEFJgQOBgkGJgQRBg4GJgQtBhEGJgQxBi0GnQPwBVQDnQOeA/AFqQPwBZ4DqQOqA/AFsQPwBaoDsQOyA/AF3wPwBbID6wPwBd8D6wMmBPAFJgQGCDEGJgQOCAYIJgQPCA4IJgS/CA8ITgN+A38DTgN/A4ADTgOAA4EDTgOLA5IDTgOBA4oDTgOKA4sDkgOLA5QDlAOMA6IDogOMA6MDlAOLA4wDowOMA40DrQONA44D+wO5A44DVQOTA5oDkgOUA5MDVwObA5wDngOaA5MDmgOeA5sDngOcA5sDnAOeA50DngOTA5QDogOjA6gDpAOqA6kDowONA60DrQOOA64DsgOtA64DrQOyA7EDjgO5A64DuQPZA9YDuQPaA9kDuQO6A9oDuQO8A7oDvAO5A7sD+wO9A7kDuwO5A70D1wPbA9gD2APbA90D3APdA9sD3APeA90D3APkA94D4APiA9wD3APjA+UD4wPcA+ID3APlA+QD4QPmA+gD5wPoA+YDvgPoA+cDvgPpA+gD+wP8A70DvQP8AwgECAQdBAkECAQKBAsECAQLBB0ECAT8A/0DCAT9AzEECAQMBAoECAQxBAwECQQeBL4DvgMeBOkD6QMfBBsEGwQgBBwEHAQgBOoDCQQdBB4E6QMeBB8EGwQfBCAE6gMgBCQE6gMkBOwD7ANPBOsD7AMkBCUE7AMlBE8E6wNPBCYEJgRPBFAEMQT9AzMEMwT9AzQEMgQ1BA4EDgQ1BDYEDgQ3BA0EDgQ2BDcEDQQ3BDgEYwQ0BP0DNARjBDkEDQRZBCEEIQRYBCIEIgRYBCMEIwRYBEwEDQQ4BFcEDQRXBFkETARYBE0EIQRZBFgETQRYBE4EUgRQBE8EUARSBFUEUwRVBFIEVARQBFUEVQRTBHIEWwRyBFMEVQRyBFoEOQRjBGUEOQRlBGYEOQRmBDoEOgRmBGQEZARmBG4EbgRmBG8EdwRmBGUEcQRyBHAEbwRmBHIEbwRyBHEEXARyBFsEcARyBFwEWgRyBHMEWgRzBHwEdwR4BGYEbQx4BHcEeARtDHoEeAR6BHkEZwR8BHMEZwR5BHwEfAR5BHoEWgR8BIYMUQTKCCYEJgTACL8IUQTPCNQIUQTRCM8IJgTKCMAIUQTMCMoIUQTUCMwIVgQNCVEEDQlWBFoEUQQNCdEIFwDyBH4EFQDtBPIEfgTuBIEEFQDBBu0EfgTyBO4EgQTuBO8E8gTzBPQE8gT0BPUE7gTyBPYE8gT8BPYE8gT6BPwE8gT1BAUF8gQFBfoE9QT3BPgE9QT4BAUF+gQFBfsE+wT/BP0E/QT/BP4E+wQABf8E+AT5BAUF+wQFBTUF+wQ1BQAFBQUHBTcFBwUIBTcFAAU1BQYFBgU1BTEFBQU2BTUFMQU1BTIFMgU1BTQFBQVMBTYFBQU3BUwFNgVMBTgFOAVMBTkFNwU6BUwFOQVMBUoFOgVLBUwFSgVMBU4F7QTBBvIE8gTGBvME8wTGBvQE9ATIBvUE9QTIBvcE9wTWBvgE+ATWBvkE+QTeBgUFBQXeBgcFBwXfBggFCAXtBjcFNwXuBjoFOgX1BksFSwX1BkwFTgX0EE8FTAX4EE4F5wDCBsEG6QDDBsIG6gDEBsMG6gD9BsQGYgH+Bv0GYgH/Bv4GZAEAB/8GZAEBBwAHZQEFBwEHaQEGBwUHawEHBwYHbAEIBwcHbQEJBwgHbgEKBwkHYAG1BwoHYAGpBrUH+AWmBvQF+QWmBvgFCgYPBggGCAYPBhAGCAYSBgsGDAYjBg0GCwYUBgwGCAYQBhIGCwYSBhMGCwYTBjAGCwYwBhQGDAYUBiMGDQYjBh0GHQYjBh4GHgYjBiAGIAYjBiEGLQYxBi4GLgYxBi8GLwYxBjIGMgYxBjMGMwYxBjwGOwY8BjoGNAY8BjsGMwY8BjQG+gVYBvkFHwZZBvoFIgZiBh8GJAZiBiIGJAY5BmIGHwZaBlkGHwZiBloG+QVYBqYG+gVZBlgGOgZiBjkGOgY8BmIGPAZjBmIGCwhkBjwGPAZkBmMGtQepBqoGtQeqBrMG8gTBBsUG8gTFBsYG9ATGBscG9ATHBsgG9wTIBtUG9wTVBtYG+QTWBtcG+QTXBt4GBwXeBt8GCAXfBuAGCAXgBu0GNwXtBu4GOgXuBvUGTAX1BvYGwQbCBsUGwgbDBskGwwbEBs0GwgbJBsUGxQbJBssGxQbLBsYGxgbLBscGxwbLBs8GxwbPBtEGxwbRBsgGyAbRBtUG0QbYBtUGwwbKBskGyQbKBswGyQbMBssGywbMBtAGwwbNBsoGygbNBs4GxAYLB80GzQYLB84GygbOBswGzAbOBtAGywbQBs8GzwbQBtEG0AbSBtEG0QbSBtgG0gbaBtgGzgbTBtAGzgYRB9MG0AbTBtIG0gbTBtQG0wYSB9QG0gbcBtoG0gbUBtwG1AYSB9wG1QbYBtYG1gbYBtkG1gbZBuEG1gbhBtcG2AbbBtkG2AbaBtsG2QbiBuEG2QbbBuIG2gbcBt0G2gbdBtsG3AYkB90G2wbdBuIG3QbjBuIG3QYkB+MG1wbhBt4G3gbhBuQG3gbkBucG3gbnBt8G3wbnBukG3wbpBuAG4QbiBuQG4gblBuQG4gbjBuYG4gbmBuUG4wYzB+YG5AblBucG5QboBucG5QbmBugG5gYzB+sG5wboBuoG5wbqBukG5gbrBugG6AbrBuoG6gbrBuwG6wY2B+wG4AbpBu0G6QbvBu0G7QbvBvIG7QbyBu4G7gbyBvUG8gb3BvUG6QbwBu8G6QbqBvAG7wbwBvIG6gbsBvEG6gbxBvAG7AY2B/EG8AbxBvQG8QaDB/QG8AbzBvIG8gbzBvcG8wb4BvcG8Ab0BvMG8wb0BvgG9Ab7BvgG9AaQB/sG9Qb3BvkG9Qb5BvYG9wb4BvoG9wb6BvkG+Ab7BvoG+waQB/wG+gb7BvwGxAb9BgsH/Qb+Bg0H/gb/Bg0H/wYABxkHAAcBBxkHAQcFBxsHBQcGB0MHBgcHB0MHBwcIB08HCAcJB08HCQcKB1QH/QYNBwsHCwcNBw8HzgYLBwwHzgYMBxEHCwcPBwwHDAcPBxEH/wYOBw0HDQcOBxAHDQcQBw8HDwcQBxQHDwcTBxEH0wYRBxIHEQcVBxIHEQcTBxUHEgcVByMHDwcUBxMHEwcUBxUHFAcWBxUH3AYSByMHFQcXByMHFQcYBxcHFQcWBxgH/wYZBw4HDgcZBxoHDgcaBxAHGQcbBxoHEAcaBxQHFAcaBx0HGgceBx0HAQcbBxkHBQdBBxsHGwdBB0IHGgcbBxwHGgccBx4HGwdCBxwHHAdCBx4HFAcfBxYHFAcdBx8HHQceBx8HHgdCB0gHFgcfBxgHGAcfByAHHwchByAHHgchBx8HHgdIB0kHHgdJByEHIAchByIHIQdJB0wHIAciBygHIQdMByIHIgdMBygH3AYjByQHIwclByQHFwclByMHJAclBy8H4wYkBy4HJAcvBy4HFwcYByUHJQcmBy8HGAcmByUHGAcnByYHGAcgBycHJgcnBzsHIAcoBycHKAdMB2MH4wYuBzMHLgcvBzMHLwcxBzMHJgcwBy8HLwcwBzIHLwcyBzEHMQc1BzMHMQcyBzgH6wYzBzUH6wY1BzYHMQc3BzUHNQc5BzYHNQc3BzkHMQc4BzcHNwc4BzkHOAc6BzkHJwc9BzsHJgc7BzAHMAc7BzIHMgc7BzwHOwc9BzwHJwcoBz0HKAdjB2UHKAdlBz0HPAc9Bz4HPQdlBz4HPgdlB2gHMgc8BzgHPAc+Bz8HPgdABz8HPgdoB2oHPgdqB0AHOAc8Bz8HOAc/B4kHOAeJBzoHPweLB4kHPwdAB4sHQAdqB4sHagejB4sHBQdDB0EHQQdEB0IHQQdDB0QHQgdKB0gHQgdEB0oHBwdFB0MHQwdFB0QHRAdFB0YHBwdPB0UHRQdPB0YHRAdGB0oHRgdHB0oHRgdQB0cHSAdKB0kHSQdKB0sHSQdLB0wHTAdNB2MHSwdNB0wHSgdOB0sHRwdOB0oHSwdOB1IHRwdXB04HSwdSB00HRgdPB1AHCQdUB08HTwdUB1AHRwdQB1EHRwdRB1cHTQdkB2MHTgdXB1IHTQdTB2QHTQdSB1MHUgdYB1MHUAdUB1UHUAdWB1EHUAdVB1YHUQdWB1cHVAddB1UHVQddB1YHVgdfB1oHUgdXB1gHVgdaB1cHVwdbB1gHVwdaB1sHWAdbB2EHUwdYB1kHUwdZB24HWAdhB1kHCgdcB1QHVAdcB10HCgddB1wHCgdeB10HVgddB14HVgdeB18HCgecB14HXgdgB18HXgecB2AHWQdhB24HYQdiB24HWgdfB1sHWwdgB2EHWwdfB2AHYAecB2EHYQecB50HYQedB2IHYgedB3AHYwdmB2UHYwdkB2YHZQdmB2gHZgdpB2gHUwdmB2QHUwdnB2YHUwduB2cHaAdrB2oHaAdpB2sHagdrB6QHZgdsB2kHZgdnB2wHZwduB2wHaQdsB2sHawdsB20HawdtB6QHbAerB20HbAduB28HbAdvB6sHbgdwB28HYgdwB24HbwdwB6sH8QY2B4MHNgc5B4MHOQeEB4MHgweEB4cHOQc6B4UHOQeFB4QHhAeFB4cH9AaDB4YHgweHB4YH9AaGB5AHhgeHB5AHhweSB5AHhQeIB4cHhweIB5IHiAeTB5IHOgeJB4UHhQeJB4oHiQeMB4oHhQeKB40HigeMB40HiQeLB4wHiwejB4wHjAejB6UHhQeNB4gHiAeNB5MHjQeYB5MHjQeaB5gHjAeoB44HjAelB6gHjAeOB40HjQeOB5oHjgeoB5oHmgeoB7YHkAeSB5EH/AaQB5EHkQeSB5QHkgeTB5UHkgeVB5QHkweYB5UHlQeYB5kHmAebB5kHmAeaB5sHmge2B7kHmge5B5sHCge1B5wHnAeeB50HcAefB60HcAedB54HnAegB54HcAeeB58HnwegB60HngegB58HnAe1B6AHoAezB6EHbQeiB6QHbQesB6IHogesB6cHagekB6MHowekB6YHowemB6UHogemB6QHogenB6YHpQemB6gHpgepB6gHqAepB7YHqQe3B7YHpgenB6oHpgeqB6kHpwewB6oHqQeqB7oHqQe6B7cHcAetB6sHqwetB6wHbQerB6wHrAetB64HpwesB68HrAexB68HrAeuB7EHoAeuB60HpwevB7AHrwexB7AHsAexB7IHsAeyB74HoAexB64HoAehB7EHsQezB7IHoQezB7EHqgewB7wHoAe1B7MHswe1B7QHtge3B7kHtwe4B7kHtwe6B7sHqge8B7oHuge8B7sHtwe7B7gHsAe+B7wHvAe+B78HvAe/B70HsgezB74Hswe0B74HtQe/B74HtAe1B74Huwe8B70HtQezBrQGtQe0BrUGtQe1Br0GtQe9Br4GtQe+Br8GtQe/BsAGtQfABqwIBggOCAcICAgSCAsICwhlBmQGCwgrCGUGCwgSCCsIEwgsCCsIEwgtCCwIEwgrCBIICQgPCD4ICQg+CBMIEwg+CC0ILggtCD4ILgg+CJcIDwg1CDQIDwi/CDYIDwg2CDUIDwg7CD8IDwg/CD4IDwg0CDoIDwg6CDsIQwj/CEQIRAgHCUgISAgICUkImAiXCJ4ImAieCJkIiAiKCJ4ImgiZCJ4ImgieCJsIigibCJ4IwAaHCKsIhwiJCJ4IiQiICJ4Ilwg+CJ4IhwieCKsIwAarCKwIHQmhCEkIHQmiCKEIHQmwCKIIsAg9CbEIxAgECTcIxQgFCcQIwQgLCcUIxAgFCQQJxQgKCQUJwQjLCNYIxQgLCQkJxQgJCQoJwQjWCAsJzQjXCMsI2gjNCNUI1QjdCN8I1gjLCNcIzQjYCNcI2QjNCNoI2QjYCM0I2gjVCN8I4wjdCN4IDwngCN4I3QjiCN8I4QjdCOMI4QjiCN0I4wjeCOAIRQgDCUMINwgCCUUIRAgGCQcJRQgBCQMJNwgECQIJRQgCCQAJRQgACQEJQwgDCf8IRAj/CP4IRAj+CAYJSAgHCQgJSQgICR0JDwkQCeAIDwl4ERAJsAgdCR4JsAgeCTsJuQixCD8JsAg6CTwJsAg7CToJsAg8CT0JsQg9CT4JsQg+CT8JuQg/CUAJuQhACUEJuQhBCboIughCCTgJOAlSCTkJughBCUIJOAlCCVEJOAlRCVIJVAlICTkJOQlSCVMJVAk5CVMJVQlNCUgJVAlVCUgJVglNCVUJVglXCU0JVwlYCVAJWAlZCVAJWglhCVkJWglbCWEJWwlcCWYJXAldCWYJbglnCV0JVwlQCU0JWQlhCVAJWwlmCWEJXQlnCWYJbglwCWcJbgnVEXAJTAX2BpoVtQesCK0ItQetCLcItQe3CLgItQe4CLsItQe7CEYJtQdGCUcJtQdHCU4JtQdOCU8JtQdPCWAJtQegCaEJtQehCZ4JtQeECaAJtQeNCYQJtQeOCY0JtQdyCY4JtQdgCWMJtQdjCWkJtQdpCXIJ9gb5BpwV+Qb6BpwV+gb8BqAV/AaRB6AVtQeeCZ8JtQeoCakJtQefCagJtQepCaoJtQeqCasJtQerCawJtQesCa0JtQetCcQJtQfECc4JtQfOCc8JtQfPCdAJtQfQCdEJtQfRCf8JtQf/CQAKtQcACgEKtQcBCgQKtQcECgUKtQcFCqYTkQeUB+UVlAeVB+cVlQeZB+sVmQebB+sVmwe5BwUWuAcEFrkHuAe7BwQWuwe9BwgWvQe/BwoWtQcMFr8HjglyCY8JkAlyCeMJjwlyCZAJ4wlyCeQJ5AlyCeUJ5QlyCegJ6AlyCekJcgnZEekJtQemE6cTBwo9CjwKUgpTClEKUgpRClQKUgpWClMKVgpVClMKVgpeClUKUgpUClcKUgpXClkKUgpbClYKUgpZClwKVgpbCl8KVgpfCl4KUgpcCl0KUgpoClsKUgpdCmoKUgpqCmwKUgpsCm0KWwpgCl8KWwpkCmAKWwpmCmQKWwp8CmYKaAprCmkKUgp7CmgKaApzCmsKUgptCnsKaAp7CnMKcwp1CnQKcwp2CnUKcwp3CnYKbQpuCnsKbgpvCnsKbwpwCnsKcApxCnsKcQpyCnsKcwp7CncKdwp5CngKdwp7CnkKcgp6CnsKWwpaDXwKegqeEHsKWwpoCoIOaAppCoMOaQprCoQOawpzCoQOcwp0CpIOdAp1CpIOdQp2CpoOdgp3CpsOdwp4CpwOeAp5CpwOeQp7CqoOWwp7DloNewqeEKIQ9ACSCjUN9AA1DXIOxgrICscKxgrJCsgKxgrRCtIKxgrLCsoKxgrKCskKxgrSCssKYAFcD80L2ArZCtUK1ArZCkEL1QrZCtQKQQvZCkILQgvZCkML2wrhCk8LTwvhCnYL4ArjCuEKdgvhCuMK4ArrCuIK4AriCuMKhwvsCogL7QqIC+wK8ArxCu0KiAvtCvEK8QrwCv4K/gr/CvEKAAv/Cv4K/woACwEL/woBCwQL/woHCwIL/woECwUL/woFCwcLAgsHCwYLKAsqCykLKQsqCy0LKwstCyoLLAs8CysLPwsrCzwLKws/C0ALKwsvCy0LKwsuCy8LKwtACy4LPQs+C0EL0wpBCz4L1ApBC9MKSQtLC0gLSgMxC0gLSgNIC0sLSgN7C0sDQwtLC0QLRAtLC0ULQwvZCksLSQtFC0sLSgNLC30LSwPnC2ALSgN9C3sLSwN7C5ILYAvnC2ELYQvnC2ILUAt3C1ELUQt3C3gLdgvjCncLeAt3C+MKewt9C3gLeAvjCuwKeAuHC3kLeAvsCocLeAt5C3oLeAt6C3sLSwOSC5MLSwOTC6YLSwOmC6cLSwOnC6gLSwOoC6kLYgvnC2MLYwvnC2cLZwvnC2gLSwOpC+ULSwPlC+cLaAvnC2kLaQvnC7QLtAvnC7ULiQuOC4wLjAuOC4sLiwuOC40LiguOC4kLmwuOC4oLmwuPC44LjwubC5wLjwucC50LnQucC54LngucC58LngufC6ALnwuhC6ALtQvnC7YLtgvnC7cL9wByDnQO9wB0DnUO+AB1DngO+gB4Dq4OhQGuDrAOhgGwDrEOhgGxDrYOjAG2DrgOjAG4DsoOpwHKDssOqgHLDs4OrAHODtAOrAHQDtIOrgHSDtQOYAHUDlwPAwvNC8gLyAvNC8kLyQvNC+cLzwvTC+sL6wvTC/EL0gvVC9ML0wvVC/cL1wvaC/kL3gt5DXoN3gvfCwAM3gt6Dd8LoQufC+ML4gvnC58LnwvnC+MLyQvnC8oLywvnC+ILygvnC8sL4wvnC+UL7AvyC+0L7QvyC/ML8QvTC/cL8Qv3C/IL8wvyC/cL8wv3C/ULtwsdDLsLuwscDMALwAscDMELwQslDcILwgsjDcMLtwvnCxYOtwseDB0MuwsdDBwM5wv1CxQO9Qv3CxMO+wsTDvcL2wv9C/sL3gsADAMMAwwADAEMAwwBDKkNAwypDaoN+wv9CxcOAwwYDv0L5wsUDhUO5wsVDhYOtwsdDh4MtwsWDh0OwQscDCUNwgslDSMN9QsTDhQO+wsXDhMO/QsYDhcOHgwdDh4OHwweDh8OHw4gDiAMHwweDB4OIAwfDB8OIQwgDCAOIgwhDCEOZgxnDJoMsQybDGcMegRtDG8MeQx6BG8MeQx6DHoEbgx7DHMMcwx7DIMMWgSGDIcMWgSHDJMMdAyEDHUMdQyEDIUMWgSTDJUMeQx9DHoMegx9DHsMfAx9DHkMfAyLDH0MhwyDDHsMhwx7DH0MgwyHDIQMhwyFDIQMhQyHDIYMWgSVDKAMWgSgDKEMZQyZDHwMfAyZDIsMkgyLDIwMjAyLDJkMZgyZDGUMjAyZDI0MnwyNDJkMWgShDNkMlAyVDJMMWgTZDNsMZgyaDJkMmgxnDJsMmgybDKEMWgTbDOIMWgTiDOMMmgyhDKAMWgTjDO0MsgzMDLEMtAzPDLIMswzeDLQMtAzeDM8MtQznDLMMswzmDN4MswznDOYMtQz4DOcMsQzMDJsMwQzNDMUMxQzNDNYMWgTtDO4MxgzXDMcMxwzXDNgMWgTuDP4MsgzODMwMsgzPDM4MzAzODM0M1gzNDNsM1gzbDNcM2AzXDNsM2wzNDM4M2AzbDNkM2gzPDN4M3wzjDOIM7wzmDOcM5gzsDO4M5gzuDO0M5gzvDOwMDQlaBP4MDQn+DOsP6w92EQ0JvwwpDbUMwwskDbwMvAwkDb0MuwwnDb4MvQwmDbsMvgwoDb8MtQwpDfgM+AzpD/0M+Az9DPwM6w/+DP0MwwsjDSQNvQwkDSYNuwwmDScNvgwnDSgNvwwoDSkN+AwpDSoN+AwqDeQP+AzkD+YP+AzmD+kP/QzpD+oP6w/9DOoPKg0rDeQPKw0zDeUPMw0sDeMPLA0xDecP4w/lDzMNKw3lD+QP6w/sD4ER7A/tD44R7Q/yD5oR8g/zD6ER8w/0DzES9A/1DzQS9Q8SEDQSEhAWEDQSFhAXEDQSFxAYEDQSGBApEDQSKRAnEDQSJxAoEEIS6w9/EXYR6w+BEX8R7A+OEYER7Q+YEY4R7Q+aEZgR8g+gEZoR8g+hEaAR8w8xEqER9A8zEjES9A80EjMSJxBCEjQSKBBDEkISKBBGEkMSKBBJEkYSKBBWEkkSKBBtElYSKBBuEm0SKBCSEm4SKBCyEpISKBCzErISWwqCDnsOaAqDDoIOaQqEDoMOcwqRDoQOcwqSDpEOdQqTDpIOdQqaDpMOdgqbDpoOdwqcDpsOeQqdDpwOeQqqDp0Oew5cDVoNew5gDVwNeg5eDWANeg5iDV4Neg5jDWINcw5nDWYNcg41DXMNcg5zDWoNcg5tDWwNcg5sDWcNcg5qDW0Neg5wDWMNeg5mDXANeg5gDXsOXA/SC80L3gt7DXkN3guDDXsNXA/VC9ILhA2FDYgNhA2TDXwNfA2UDasNhA2IDZENhA2RDZMNfA2TDZQNXA/XC9ULXA/aC9cLqw2UDZYNkg2YDZUNlQ2YDZYNsw2WDZgNXA/eC9oLXA+DDd4Lmg2eDVAOXA+GDYMNXA+HDYYNXA+QDYcNXA+SDZANUA6eDVYOXA+YDZINXA+dDZgNXA9XDlYOXA9YDlcOAwyqDa4NAwyuDbgNqw2WDawNrA2WDbINlg2zDbINAwy4DTUOuQ01DrgNsw2YDbQNtA2YDb8Nvw2YDcENwQ2YDcANwA2YDcINwg3KDcgNwg2YDcoNNQ7GDccNNQ7HDcgNNQ7IDcoNug01DrkNNQ66DcYNNQ7KDVoOAwwZDhgOAwwaDhkOAwwbDhoOAwwcDhsOAwwwDhwOAww0DjAOAww1DjQOIQwgDiEOIgwhDiIOLQ0iDCIOIw4lDisOLQ0iDvcPIg4jDvcPJg4cDjMOJw4mDjEOKA4nDjIOHA4wDjMOJg4zDjEOJw4xDjIOJQ4kDiwOKg4pDi0OJA4qDi0OKQ4oDjcOIw4rDvcPJQ4sDisOJA4tDiwOKQ4uDi0OOA4uDikOMg43DigOKQ43DjgOLg44DjkOLw45DjwOPA49DjoOLw4uDjkOPA46Di8OPQ47DjoOBRA7Dj4OPQ4+DjsOBRA+DkYOBhAFEEYOBhBGDkoORw5FDksORQ5IDkwORg5HDkoORA5DDkwOSQ5EDkwOSA5JDkwOSw5KDkcORQ5MDksOUQ5XDlIOUg5XDlgOXA81DloOXA82DjUOXA8/DjYOXA9ADj8OXA9BDkAOXA9CDkEOXA9DDkIOXA9MDkMOXA9uDkwOXA9vDm4OXA9wDm8OXA9xDnAOXA9GEHEOXA9MEEYQXA9NEEwQcg5nDXMOcw5mDXoOcg5zDnQOcw52DnQOdA52DnUOdQ52DncOdQ55DngOdQ53DnkOeA55Dq8Ocw58DnYOcw56DnwOeg57DnwOew5/DnwOew6FDn8Oew6CDoUOdg58Dn0Odg59DncOfA6ADn0Odw5+DnkOdw59Dn4OeQ5+Dq8OfQ6ADn4OfA5/DoAOfw6FDoAOgA6FDoYOfg6ADoEOfg6BDr8OgA6GDoEOgQ6GDokOgQ6JDu4Ogg6DDoUOgw6HDoUOgw6EDocOhA6LDocOhA6ODosOhA6RDo4OhQ6HDoYOhg6HDogOhg6KDokOiQ6KDu4Ohg6IDooOiA6NDooOhw6LDowOhw6MDogOiA6MDo0Oig6NDvUOiw6ODo8Oiw6PDowOjA6PDo0OjQ6PDpAOjQ6QDvUOjg6RDpIOjg6SDpUOkg6WDpUOkg6TDpYOjg6VDo8Ojw6VDpQOlA6VDpYOlA6WDpcOjw6YDpAOjw6UDpgOkA6YDggPlA6XDpgOlw6ZDpgOmA6ZDggPkw6aDp4Okw6eDpYOmg6bDp4Omw6gDp4Omw6kDqAOmw6cDqQOnA6dDqQOnQ6mDqQOnQ6rDqYOlg6eDp8Olg6fDpcOng6hDp8Ong6gDqEOoA6kDqEOlw6fDpkOmQ6fDqIOmQ6iDhAPnw6hDqMOnw6jDqIOog6jDhAPoQ6oDqMOow6oDhEPpA6mDqUOoQ6kDqUOpQ6mDqcOpg6sDqcOoQ6lDqgOpQ6nDqgOpw6pDqgOpw6sDqkOqA6pDhcPqQ6tDhcPnQ6qDqsOpg6rDqwOqQ6sDq0OeA6vDq4Org6yDrAOrg6vDrIOsA6yDrEOsQ6yDrMOsQ63DrYOtg63DrgOsQ6zDrcOuA65DsoOtw65DrgOuQ7MDsoOfg66Dq8Orw67DrIOrw66DrsOfg6/DroOug6/DrsOsg67DrwOsg68DrMOuw7BDrwOuw6/DsAOgQ7uDr8Ovw7wDsAOvw7uDvAOuw7ADsEOwA7wDsEOwQ7wDvEOsw7EDrcOsw68DsQOtw7EDrkOvA7BDsQOuQ7EDsUOuQ7YDswOuQ7FDtgOxA7IDsUOxQ7IDtgOyA7aDtgOwQ7GDsQOxA7GDsgOxg7HDsgOwQ7HDsYOwQ7xDscOyA7cDtoOxw7JDsgOyA7JDtwOyg7NDssOyg7MDs0Oyw7NDs4OzQ7PDs4Ozg7PDtEOzw7ZDtEOzg7RDtAO0A7RDtIO0Q7TDtIO0Q7gDtMO0g7TDtQO0w7VDtQO0w7iDtYO0w7WDtUO1A7VDtYO1A7WDugOzA7YDtcOzA7XDs0O2A7aDtsO1w7YDtsOzQ7XDs8Ozw7XDtkO1w7bDtkO2Q7bDt4O2Q7eDuAO2g7cDtsO3A4mD90O2w7cDt0O2w7fDt4O2w7dDt8O3g7fDuQO3Q4qD98O3w4qD+QO0Q7ZDuAO0w7gDuIO4A7jDuIO3g7hDuAO4A7hDuMO1g7iDuMO1g7jDugO4w7mDukO4w7pDugO3g7kDuEO4Q7kDuMO4w7kDuYO5A7nDuYO5A4qD+UO5A7lDucO5Q4zD+cO5g7nDukO1A7oDuwO6A7pDuoO6A7qDuwO5w7qDukO6g4zD+sO1A7sDlwP6g7rDuwO5w4zD+oO6w4zD+wO7A7tDjgPXA+eDZ0NXA9WDp4NXA9aDlgO7g7vDvAO7w7yDvAOig7vDu4Oig71Du8O7w73DvIO8A7yDvMO8A7zDvEO8g73DvMO7w71DvcO8w73DvgO9Q75DvcOkA72DvUO9Q72DvkO9w75DvgO+A75DvoO+Q4LD/oOxw7xDvMOxw7zDvsOxw77DskO8w79DvsOyQ77DvwOyQ4mD9wOyQ78DiYP+w79Dv8O+w7/DvwO/A7/DiYP/w4oDyYP8w74Dv0O+A7+Dv0O/Q7+DgAP+A76Dv4O+g4LD/4O/g4MDwAP/Q4AD/8O/w4sDygP/w4ADywPAA8MDw0PAA8NDywPDQ8uDywPkA4ID/YO9g4ID/kO+Q4IDwoPmQ4JDwgPCA8JDwoPCQ8ODwoP+Q4KDwsPCg8PDwsPCg8ODw8P/g4LDwwPCw8PDwwPDA8PDxwPDA8cDw0PDQ9FDy4PmQ4QDwkPCQ8SDw4PDg8SDw8PDw8SDxMPCQ8QDxIPow4RDxAPEA8RDxIPEQ8UDxIPEQ8YDxQPEg8UDxUPFA8YDxUPEg8VDxMPqA4WDxEPqA4XDxYPEQ8WDxgPFg8XDxgPFw8aDxgPFw9XDxoPFQ8YDxkPGA8aDxkPGQ8aDxsPGg9ZDxsPDw8dDxwPDw8TDx0PHA8dDx8PDQ8cDx4PDQ8eD0UPHg8fD0UPHA8fDx4PHw9ID0UPHQ8hDx8PHw8hD0gPIQ9JD0gPIQ9RD0kPEw8VDx0PFQ8gDx0PHQ8gDyEPFQ8ZDyIPFQ8iDyAPIA8iDyEPIg8jDyUPGQ8bDyIPGw8jDyIPGw9ZDyMPIQ8iDyQPIg8lDyQPIQ8kD1EPJA8lD1EPIw9bDyUPJQ9SD1EPJQ9gD1IP3Q4mDycPJg8oDycPJw8oDykP3Q4nDyoPJw8rDyoP5Q4qDysPJw8pDysPKQ8tDysPKw8tDzAPKw8wDzIPKA8tDykPKA8sDy0PLA8uDy0PLQ8uDy8PLQ8vDzQPLQ80DzAPMA80DzIP5Q4rDzEP5Q4xDzMPMQ8yDzMPMg82DzMPKw8yDzEPLg9GDy8PLw9GDzQPNA9GDzUPNA81Dz4PNQ9LDz8PMg83DzYPMg89DzcP7A4zDzYP7A42DzcP7A43D+0O7Q43DzgPOA9ADzkPNw9ADzgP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ZBSeFJ0UZBSgFJ4UnxRlFJ0UZhSfFKcUoRSiFLQUoRS1FKMUoxS5FKQUpBS/FKgUoRS0FLUUoxS1FLcUoxS3FLgUoxS4FLkUpBS5FL8UthTTFLoUuhTTFLsUwBSUFL8UvxSUFJMUwBRVFZQUVRULFVYVVhULFVgVwBTaFFUVVRXaFAsVVxVYFREV2hS7FNMUuxTaFLwU1RTUFNYU1hTUFO8U1xTyFNsUvBTaFMAU2xTyFAkV7xTUFPAU1BTuFPEU8BTUFPEU1BT4FO4U8xQJFfIU9RT2FPMU9xTzFPYU8xT3FA0V9BT5FPwU+xT8FPkU+hT8FPsU+hT9FPwU/RT6FP8UCRXzFAoV8xQMFQoV8xQNFQwVWBULFQ4VWBUOFQ8VWBUPFREVaxZLFWIVaxZiFWMVaxZjFWQVaxZkFVkVaxZZFVcVaxb6FP4Uaxb+FBMVaxb/FPoUaxYQFf8UaxYRFRAVaxZXFREVXA9rFhMVqw6qFasVqw6rFawVrQ6sFa0VrQ6tFSgWVw8oFikWWQ8pFioWWQ8qFisWWw8rFiwWWw8sFjEWXA8tFmsWXA8uFi0WXw8vFjAWXw8wFjIWYA8xFi8WXQ8yFi4W+BCaFZsV+BCbFaIVERGiFaMVHBGjFa4VHRGuFa8VHhGwFc0VHhGvFbAVIhG9FaoVIxG+Fb0VIxHAFb4VKBHPFb8VJRG/FcAVJhHNFc4VKBHOFc8VaxbSE0sVaxbnE9ITaxboE+cTaxbpE+gTaxbqE+kTaxbzE+oTaxb0E/MTaxb1E/QTaxb2E/UTaxYRFBMUaxYTFPITaxbxE/YTaxbyE/ETmhWcFZsVmxWcFZ4VnBWdFZ4VnRWfFZ4VnRWgFaEVnRWhFZ8VoBXmFaEVmxWeFaQVmxWkFaIVohWkFaMVoxWkFacVoxWnFbEVoxWxFa4VnhWlFaQVnhWfFaUVpBWlFagVnxWhFaYVnxWmFaUVoRXmFaYVpRWmFagVpBWoFacVpxWoFbEVqBWyFbEVphWpFagVphX4FakVqBWpFbIVqRW1FbIVqRU5FrUVqhW9FasVqxXBFawVrBXFFa0VrhWxFa8VrxWxFbMVsBW6FbcVsBW3Fc0VsBWzFboVrxWzFbAVsRWyFbMVshW0FbMVshW1FbYVtRU5FrYVshW2FbQVtBW2FbwVtxW6FbgVuBW6FbsVuBW7FbwVuBW8FbkVuRW8FUQWsxW7FboVsxW0FbsVtBW8FbsVthVEFrwVqxW9FcEVvRXDFcEVvRW+FcMVvhXAFcMVvxXPFccVxxXPFdIVvxXHFcAVwBXJFcMVwBXHFckVrBXBFcIVwRXEFcIVwRXDFcQVwxXKFcQVrBXCFcUVwhXGFcUVrRXFFU0WxRXGFU0WxBXKFcYVwhXEFcYVxxXIFcoVxxXSFcgVyBXSFdMVwxXJFcoVxxXKFckVyBXMFcoVyBXLFcwVyxVUFswVyBXTFdUVyBXVFcsVyxXVFVQWxhXKFcwVxhXMFVMWtxXOFc0VtxXRFc4VzhXRFdIVzhXSFc8VtxW4FdEVuBXQFdEV0BXSFdEV0BXTFdIVuBW5FdQVuBXUFdAVuRVjFtQV0BXUFdMV0xXUFdUV1BVjFtUVoBXlFeYV5RXnFekV5RXpFeYV5xXoFekV6BXqFekV6BXrFewV6xXtFewV6BXsFeoV7RUFFu4V7BXtFe4V7hUFFgYWphXmFfEV5hXpFfIV5hXyFfEVphXxFfgV8RXyFfgV6RXzFfIV6RXqFfMV8hXzFfoV8hX5FfgVqRX4FTkW+BX5FTsW+BU7FjkW8hX6FfkV+hU8FjsW+RX6FTsW6hXsFfsV6hX7FfMV7BXuFfsV8xX7FfoV7hX8FfsV7hUGFhUW7hUVFvwV/BUVFv8V/xUVFhgW+xX8Ff8V/RX/Ff4V+hX7Ff0V+xX/Ff0V+hX9Ff4V+hX+FTwW/xUYFhoW/hX/FQAW/xUaFgAWAhYOFgMWBBYHFgUWBRYHFgYWBBYIFgcWBxYIFgkWCBYLFgkWCRYLFhYWChYMFgsWCxYMFg0WCxYNFh0WARYNFgwWARYCFg0WAxYfFg0WAhYDFg0WCBYKFgsWAhYRFg4WAhZrFhEWDhYRFg8WEBYRFhIWDxYRFiQWEBaHFhEWERZrFhIWEhZrFhMWERaHFiQWEBYSFocWBhYUFhUWBhYHFhQWFRYZFhgWFBYZFhUWCRYWFhQWBxYJFhQWFBYWFhkWFhYcFhkWFhYdFhwWFxYcFiEWFxZ+FhsWFxYhFn4WGBYZFhoWGhYbFnoWGRYbFhoWFxYZFhwWFxYbFhkWDRYfFh0WHRYfFiAWHBYdFh4WHRYgFh4WAxYgFh8WAxYOFiAWDxYjFiAWDhYPFiAWCxYdFhYWIRYjFiQWHBYeFiEWHhYgFiEWIBYjFiEWIRYkFiIWIhYkFocWIRYiFn4WDxYkFiMWrRVNFigWKBZPFikWKRZPFioWKxZeFiwWKhZeFisWLBZfFjEWLRYuFnMWLxaIFjAWLxYxFogWMBaWFjIWLhYyFpYWORY7FjoWOhY7Fj0WthU5FjoWthU6FkQWOhY9FkAWOxY+Fj0WOxY8Fj4WPRY+FkAWQBZCFkQWuRVEFj8WPxZEFkIWQBZBFkIWQRZDFkIWQhZDFmYWOhZAFkQWPhZBFkAWRRZJFkcWRRZGFkkWRhZ6FkkWSRZ6FnwW/hU+FjwW/hVFFj4W/hUAFkUWPhZFFkcWABZGFkUWABYaFnoWABZ6FkYWQRZHFkgWRxZKFkgWSBZKFmcWQRZIFkMWQxZIFmYWRxZJFkoWSRZ8FoAWSRaAFkoWShZoFmcWShaAFmgWaBaAFoIWPhZHFkEW1RVkFlQWSxZXFmQWSxZMFlcWTBZYFlcWTRZRFk8WKBZNFk8WxhVTFk4WxhVOFk0WTRZOFlEWThZTFlEWURZWFlIWKhZPFlAWTxZSFlAWTxZRFlIWzBVUFlMWUxZUFlcWUxZXFlUWVBZkFlcWURZTFlUWURZVFlYWVRZXFlYWVhZXFlgWYhaRFpUWTBZZFloWTBZaFlgWWRZcFloWWRZoFlsWWxaOFlwWWxZoFo4WWhZcFmIWYhaQFpEWXBaQFmIWWRZbFlwWXBaOFpAWXRZfFl4WUhZWFl0WVhZhFl0WXRZhFmIWKhZQFl4WUBZdFl4WUBZSFl0WLBZeFl8WMRZfFpQWXxaVFpQWXRZiFmAWXRZgFl8WXxZgFpUWYBZiFpUWVhZYFloWVhZaFmEWWhZiFmEWQhZlFmMWuRU/FmMWPxZCFmMW1RVjFmQWYxZlFmQWSxZkFmUWQhZmFmUWTBZlFmYWSxZlFkwWSBZnFmYWTBZmFmcWTBZnFlkWWRZnFmgWaBaCFo4WghaDFo8WahZ2FpMWaRaPFoMWaRZqFo8WaRZ3FmoWLRZvFmsWaxZvFmwWbBZvFm0WLRZuFm8WLRZzFm4WbhZzFm8WbRZvFnQWbBZtFnQWcBZxFoYWcRZ1FoYWEhYTFnEWExZrFnEWaxZsFngWEhZwFocWEhZxFnAWaxZ4FnEWbBZ5FngWchZzFpcWdBaXFpgWchaXFnQWdBaYFnYWbxZzFnIWbBZ0FnkWbxZyFnQWcRZ4FncWdhZ4FnkWaRaGFnUWaRZ1FncWcRZ3FnUWahZ3FnYWdBZ2FnkWdhZ3FngWGxZ7FnoWehZ7FnwWexZ9FnwWGxZ+FnsWexZ+Fn8WIhZ/Fn4WfRZ/FoEWfxaEFoEWfxaGFoQWexZ/Fn0WfBaBFoAWfBZ9FoEWgBaBFoIWgRaDFoIWaRaDFoEWaRaBFoQWaRaEFoYWIhaFFn8WIhaHFoUWhRaHFoYWcBaGFocWfxaFFoYWiBaUFokWkRaSFpUWiRaVFpIWihaXFowWiRaMFosWMBaIFosWiBaJFosWMBaLFpYWixaMFpYWiRaSFowWihaMFpIWghaPFo4WjRaQFo4WjRaOFo8WkBaSFpEWjRaSFpAWahaTFo0WjRaTFpIWihaSFpMWdhaKFpMWahaNFo8WMRaUFogWiRaUFpUWjBaXFpYWLhaWFnMWcxaWFpcWihaYFpcWdhaYFooWDgAlARwADwAsARAAEAAtAREADgARAC4BHAByAR0AHQBzAR4ANwCHAZEAFwB+BLQFDgAuASUBEAAsAS0BEQAtAS4BHAAlAXIBHQByAXMBHgBzAXQBFwC0BWYBJQEuAYABLAEvAS0BLQEwAS4BLQEvATABLgEwAX8BZgFoAWcBZgGyAWgBZgGzAbIBZgG0AbMBZgG1AbQBJQF0AXIBJQGAAXUBJQF1AXQBcgF0AXMBLgF/AYABhwGIAa4CiAGNAa8CjQG+AbECvgG/AbACvwHAAagCwAHBAacCwQHCAaUCwgHDAaYCwwHEAakCxAHGAaoCxgHHAasCxQGsAscBZgFUC7UBuQG4AroBugG3ArsByAHJAbICyQHKAbMCvAG1Ar0BuwG2ArwBvQG0AsoBxQHIAa0CtQFUC7YBtgFUC7cBtwFUC7gBuAFUC7kBZgG0BbYFZgG2BbUFZgG1BboFZgG8Bb0FZgG6BbsFZgG7BbwFZgG9Bb4FZgG+Bb8FZgG/BcAFZgHABcEFZgHBBcIFZgHCBcMFZgHDBcQFZgHEBVgDkQCHAa4CiAGvAq4CjQGxAq8CvwGoArACwAGnAqgCvgGwArECwQGlAqcCwgGmAqUCwwGpAqYCxAGqAqkCxgGrAqoCxwGsAqsCxQGtAqwCyAGyAq0CyQGzArICygG0ArMCvQG1ArQCvAG2ArUCuwG3ArYCugG4ArcCuQG5ArgCuQFUC7kCZgH0AvECZgHxAvICZgH1AvMCZgHzAvQCZgHwAvUCZgHyAjMDZgEzAzIDZgFxA/ACZgFyA3EDZgFzA3IDZgF0A3MDZgEyAzQDZgE0AzUDZgE1AzYDZgE2A1ILZgFSC1MLZgFTC1QLZgFYA30EZgGoEXQDZgF9BKgRdgPwDHcDdwPwDO0DdAPAEXUDdQPAEXYDgQTvBAIH/gT/BCoH/wQABSsHAAUGBTQHBgUxBX8HMQUyBYAHMgU0BYIHgQQCB7cFyAVoBskFyQVoBsoFygVoBssFtwUCB7gFuAUCB7kFuQUCB8YFxgUCB8cFxwUCB8gFyAUCB2gG3QXgBd4FywVoBswFzAVoBs0FzQVnBs4FzgVmBs8FzwVmBtAF0AXfBdEF0QXhBd0F2AXeBeIF2AXjBdsF2wXkBdwF2gXcBeUF2QXaBeYFzgVnBmYGzQVoBmcG0QXfBeEF2AXiBeMF3gXgBeIF3QXhBeAF0AVmBt8FWAPEBcUFWAPFBdIFWAPSBdMFWAPTBdQFWAPUBdUFWAPVBdYFWAPWBdcFWAPXBdkFWAPZBeYF2wXjBeQF3AXkBeUF2gXlBeYFaAYCB2kGaQYCB2oGagYCB2sGawYCB2wGbAYCB20GbQYCB24GbgYCB28GbwYCB3AG/gQqBykH/wQrByoHAAU0BysHBgV/BzQHMQWAB38HMgWCB4AHAgcDB3EHAgcEBwMHAgdxB3IHKQcqBywHKgcrBywHKwctBywHKwd9By0HKwc0B30HNAd+B30HNAeBB34HNAd/B4EHfweAB4EHgAeCB4EHcAYCB6MIAgd9CaMIAgd+CX0JAgdyB34Jcwd0B34JcgdzB34JdAd1B34JdQd2B34Jdgd3B34Jdwd4B34JeAd5B5EJeQd6B5EJegd7B5EJewd8B5EJfAfAB5EJwAfBB5EJwQfCB5EJwgfDB5EJWAPmBecFWAPnBegFWAPoBfkHWAP5B/oHWAP6B/sHWAP7B/wHWAP8B/0HWAP9B/4HWAP+B/8HWAP/BwAIWAMACAEIWAMBCFcIWANXCFkIWANZCFoIWANaCFsIWANbCFgIWANYCKQIcAalCHEGcQalCHIGcgalCHMGcwalCHQGdAalCFMIUwilCFQIVAilCFUIUgilCFwIVQilCFYIUAhWCKUIUAilCFEIUQilCFIIcAajCKUIWAhdCKUIXAilCF0IWAilCKQIowimCKUIfQTsCOQIfQTqCOwIfQTrCOoIfQTkCOUIfQTlCOcIfQTnCOgIfQToCOkIfQTpCOYIfQTmCO0IfQTtCO4IfQTvCPAIfQTuCO8IfQTwCBEJfQQRCRIJfQQfCesIfQQSCXoRHwkXCesIHwkYCRcJHwkZCRgJHwkgCRkJHwkhCSAJHwkiCSEJHwkjCSIJpQimCDQJHwkkCSMJHwklCSQJHwkmCSUJHwknCSYJHwkoCScJHwkpCSgJHwlqCSkJHwlrCWoJHwnREWsJpQg0CfYRNAk1CfYRTwXkFZcHeAeRCX4JfgmCCYAJfgmACYEJfgmTCX8JfgmUCZMJfgmVCZQJfgmSCZUJfgl/CYIJfgmBCdQJfgnUCdIJfgnSCdMJfgnTCdUJfgnVCdYJfgmWCZIJfgmRCZYJlgmXCZIJlgmYCZcJlgmZCZgJlgm8CZkJwwe7CZEJlgm9CbwJlgm+Cb0Jlgm/Cb4JjweZFcgHjweWB+MVlgeXB+MVpwh+CTUJfgnWCdcJfgnXCdgJNQl+CfcRfgnYCcMTlgnzCb8J8wnACb8J8wnsCcAJ8wntCewJ8wnuCe0J8wnvCe4J8wnwCe8J8wnxCfAJlgnBCfMJ8wnyCfEJwwfEB5IVxAfFB5AVxQfGB5EVxgfHB5MVxwfMB5QVyweVFcwHygeWFcsHyQeXFcoHyAeZFckHwweSFbsJ8wmbE/IJ8wn0CZsTBwoxCj0KBwo0CjEKBwo1CjQKBwo3CjUKBwo5CjcKBwo7CjkKBwp/CjsKBwqqCn8KVwpUClgKVwpaClkKVwpYCloKWQpaCmEKWQpiClwKWQphCmIKXApiCmMKXApjCmUKXAplCmcKXApnCn0KXAp9ClsNXArCDl0KXQrDDmoKagr0DmwKbAoBD20KbQoCD24KbgoDD28KbwoED3AKcAoFD3EKcQoGD3IKcgoHD3oKXApbDcIOegpWD54QqgqBCn8KqgqDCoEKqgqFCoMKqgqHCoUKqgqJCocKqgqLCokKqgqNCosKqgqPCo0KuQJUC7cKtwpUC7gKuApUC8wNVAtVC8sNVQtWCw8MVgtXCw4MVwuqCw0MqgurCwQMqwusCwkMrAutCwYMqgq0Do8KtA6RCo8KtA6TCpEKqgqrCrQOqwqsCvQOrAqtCgEPrQquCgEPrgqvCgIPrwqwCgMPsAqxCgMPsQqyCgQPsgqzCgUPswq0CgUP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GhUnFhwVGxUcFScWIBUiFScWGxUnFiIVHxUgFScWHxUnFn4VfhUnFn8VfxUnFoAVgBUnFoEVgRUnFoIVghUnFoMVhBUnFoUVhRUnFoYVihWLFScWhhUnFosVgxUnFoQVihUnFowVFBGMFScWDhH2FfUVDxH3FfYVEBE4FvcVGBE2FjUWGRE3FjYWGxE1FjgWNRIfEycWwxMnFsQTHxPEEycWPhMnFj8TPxMnFkATQBMnFkETQRMnFhQVFBUnFhUVFRUnFhYVFhUnFhcVFxUnFhgV2xONFdYV2xPWFdcV2xPXFdgVBBSSFY8VBBSOFY0VBBSPFY4VwxPaFdsVwxPbFdwVwxPcFd0VwxPdFd4V2xPZFdoVwxPeFd8VwxPfFeAV2xPYFdkVwxPgFScW7xU1FvAV9RX2FfcV9BX1FTgW7xX0FTgW9RX3FTgW4BXhFScW4RUlFicWJRYmFicW8BU1FjMWMxY2FjQWMxY1FjYWNBY2FjcW7xU4FjUWAgUEBQMF8ATxBBEF8AQSBQkFCQUVBQoFCgUVBQsFCwUVBQwF8AQRBRIFCQUSBRUFDAUVBQ0FDQUVBQ8FDwUVBRMFEwUVBRYFEwUWBRgFEwUZBRQFFAU/BRcFEwUYBRkFFAUZBT8FFwVABRoFFwU/BUAFGgVBBRsFGgVABUEFAQUDBSQFAQUqBSIFAwUEBSQFAQUkBSUFAQUzBSoFAQUlBTMFIgUqBSMFKgUnBSMFKgUmBScFKQUmBSoFKQUqBS0FGwVBBUMFGwVJBRwFHAVYBVAFGwVDBUkFSQVDBUQFSQVEBUUFSQVFBUIFHAVJBVgFSQVCBU0FUAVZBVEFUQVaBVIFUQVZBVoFUgVbBVMFUwVcBVQFUgVaBVsFUwVbBVwFVAVXBVUFVAVcBVcFVQVXBVYFUAVYBVkF8AQDB/EEAgUsBwQFCQUKBXIH8AQJBXEHCgULBXMHCwUMBXQHDAUNBXUHDQUPBXYHDwUTBXcHEwUUBXgHFAUXBXkHFwUaBXoHGgUbBXsHGwUcBXwHHAVQBcAHBAUtByQFJAV9ByUFJQV+BzMFSQWPB1gFSQVNBZYHUAVRBcEHUQVSBcIHUgVTBcMHUwVUBcQHVAVVBcUHVQVWBcYHVgVXBccHWAXIB1kFWQXJB1oFWwXLB1wFWgXKB1sFVwVcBcwH8QQDBwQHBAUsBy0HCQVyB3EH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wATMBMEEwQTGBMIEwgTJBMMEwwTKBMQEwATLBMwEwQTMBMYEwgTGBMkEwwTJBMoExATIBMUExATKBMgExQTIBMcEfwS1BYAEgwS4BYUEhgSHBLsFhwSIBLwFiASNBL0FfwSGBLoFjQSOBL4FjgSPBL8FjwSVBMAFlQSWBMEFlgSXBMIFlwScBMMFnASdBMQFnQSeBMUFngTABNIFhQS5BacEpwTGBagEqATHBakEqQTIBa0ErQTJBa4ErgTKBbAEsATLBbUEtQTMBbYEtgTNBbcEtwTOBb0EvQTPBb4EvwTRBcsEvgTQBb8EwATBBNMFwQTCBNQFwgTDBNUFwwTEBNYFxATFBNcFxQTHBNkFxwTIBNoFyQTbBcoExgTYBckEyATKBNwFywTdBcwExgTMBN4FgAS1BbYFhQS4BbkFhgS7BboFhwS8BbsFiAS9BbwFfwS6BbUFjQS+Bb0FjgS/Bb4FjwTABb8FlQTBBcAFlgTCBcEFlwTDBcIFnATEBcMFnQTFBcQFngTSBcUFpwS5BcYFqATGBccFqQTHBcgFrQTIBckFrgTJBcoFsATKBcsFtQTLBcwFtgTMBc0FtwTNBc4FvQTOBc8FvgTPBdAFywTRBd0FvwTQBdEFwATTBdIFwQTUBdMFwgTVBdQFwwTWBdUFxATXBdYFxQTZBdcFxwTaBdkFyATcBdoFygTbBdwFyQTYBdsFzATdBd4FxgTeBdgFfgSCBIAEfgSBBIMEfgSEBIIEfgSDBIQEgASCBIsEgASRBJAEgASQBJIEgASLBIoEgASKBJEEgASSBJMEfgSABLQFgQS4BYMEgAS2BbQFgQS3BbgFWBBfEFoQWRBaEGAQVRBZEGEQVhBXEF0QVxBbEFwQVxBcEF0QVhBeEFgQVhBdEF4QWBBeEF8QWhBfEGAQWRBgEGEQYxBoEGQQYhBnEGMQVRCDEGIQYhBlEGcQYhB+EGUQYhB/EH4QYxBnEGYQYxBmEGgQZBBoEGwQZBBtEGkQaRBuEGsQahBrEG8QZBBsEG0QaRBtEG4QaxBuEG8QahBvEHMQahCdEHAQahBzEHQQahB0EJ0QcBCdEHEQcRCdEHIQchCdEHgQeBCdEHkQeRCdEHoQYhCEEH8QVRBhEIMQYhCDEIQQhBCAEH8QhBCBEIAQhBCFEIEQhRCCEIEQhRCIEIIQiBCGEIIQiBCHEIYQixCJEIcQiBCLEIcQjBCKEIkQixCMEIkQjBCREIoQkhCTEIoQkRCSEIoQmxCQEIoQkxCZEIoQoRCNEJAQmRCaEIoQoRCPEI4QoRCYEI8QoRCUEJgQnxCUEKEQoRCOEI0QmhCbEIoQmxChEJAQehCdEJwQnxChEKAQWBBaEMYUVhDCFFcQVhBYEMQUWRDFFFoQVRDBFFkQVxDDFFsQWxDHFFwQXBDIFF0QXRDJFF4QXhDKFF8QXxDLFGAQYBDMFGEQVRBiEG8VYhBjEHAVYxBkEHEVZBBpEHIVaRBrEHQVahBzFWsQahBwEHUVcBBxEHYVcRByEHcVchB4EHgVeBB5EHkVeRB6EHoVehCcEIcVYRDNFIMQgxB7FYQQhBB8FYUQhRB9FYgQiBB+FYsQixB/FYwQjBCAFZEQkRCBFZIQkhCCFZMQkxCDFZkQmRCEFZoQmhCFFZsQmxCGFaEQnBCdEIgVoBChEIsVWBDGFMQUVxDCFMMUVhDEFMIUWhDFFMYUWRDBFMUUWxDDFMcUXBDHFMgUXRDIFMkUXhDJFMoUXxDKFMsUYBDLFMwUYRDMFM0UVRBvFcEUYhBwFW8VYxBxFXAVZBByFXEVaRB0FXIVahB1FXMVaxBzFXQVcBB2FXUVcRB3FXYVchB4FXcVeBB5FXgVeRB6FXkVehCHFXoVgxDNFHsVhBB7FXwVhRB8FX0ViBB9FX4VixB+FX8VjBB/FYAVkRCAFYEVkhCBFYIVkxCCFYMVmRCDFYQVmhCEFYUVmxCFFYYVoRCGFYsVnBCIFYcVoBCLFYoVnRB0EHUQnRB1EHYQnRB2EHcQnRB3EHsQnRB7EHwQnRB8EH0QnRB9EJYQnxCVEJQQnhCWEJcQnRCWEJ4QnhCVEJ8QnhCXEJUQnxCgEKIQnhCfEKIQnRCeEIgVoBCMFaIQnhCJFYgVoBCKFYwVGAAaABkAEgAkABMAIgAkACMAEwAkACIAHwAjACQAHwAkACcAJAArACcAKwAlACcAFAAlACsAFAAoACUAFAApACgAFAAqACkAFABKACoASgAsACoAOABBAEUAOABaAEAAQABnAFsAOABFAFoAWgBFAEYAWgBGAEcAWgBHAEMAQABaAGcAFAAZAEgAFABIAEkAGQAaAEgAFABJAEoASgAtACwASgBMAC0ATAAyAC0ATQBLADIATABNADIAUwBOAEsAUwBPAE4ATQBQAEsAUABTAEsAUwBRAE8AVABSAFEAUwBUAFEAVwBVAFIAVABXAFIAVwBYAFUAWQBWAFUAWQBCAFYAWQBEAEIAWQBDAEQAWABZAFUAWQBaAEMAWwBmAFwAXABlAF0AWwBnAGYAXABmAGUAXQBiAF4AXgBkAF8AXgBiAGQAXwBjAGAAYABjAGEAXwBkAGMAXQBlAGIAEgATADABGABnARoAHwB1ASMAEwAiAH8BIgAjAIABOABAAI0BQABbAL4BGgBoAUgASACyAUkASQCzAUoASgC0AUwATAC1AU0ATQC2AVAAUAC3AVMAUwC4AVQAVAC5AVcAVwC6AVgAWAC7AVkAWQC8AVoAWgC9AWcAWwBcAL8BXABdAMABXQBeAMEBXgBfAMIBXwBgAMMBYABhAMQBYQBjAMYBYgDFAWQAYwBkAMcBZgBnAMoBZQBmAMkBYgBlAMgBEgAwAS8BGgBnAWgBIwB1AYABEwB/ATABIgCAAX8BOACNAYgBQAC+AY0BSABoAbIBSQCyAbMBSgCzAbQBTAC0AbUBTQC1AbYBUAC2AbcBUwC3AbgBVAC4AbkBVwC5AboBWAC6AbsBWQC7AbwBWgC8Ab0BZwC9AcoBWwC/Ab4BXADAAb8BXQDBAcABXgDCAcEBXwDDAcIBYADEAcMBYQDGAcQBZADFAccBYwDHAcYBZgDKAckBZQDJAcgBYgDIAcUBBwAJAA8ACAAKACsACAArAAkACgAWABQAFAAWABcACQArAA8ADwArABIACgAUACsAFAAXABgAFAAYABkAEgArACQADwASACwBFwBnARgAEgAvASwBFwBmAWcBHgA1ACEAHgAfADUAHwAwADYAHwAmAC4AHwAnACYAHwAuAC8AHwAvADEAHwAxADAAHwA2ADUANgAwADcANwAwADgAOAAwADkAOAA5ADoAOAA6ADsAOAA7ADwAOAA8AD0AOAA9AD4AOAA+AD8AOAA/AEEAHgB1AR8ANwA4AIcBHgB0AXUBOACIAYcBiwClAJMAiACJAJAAjACNAI4AiQCMAI8AjACOAI8AiQCPAJAAiACjAIoAigCkAIsAiACQAKMAigCjAKQAiwCkAKUAkwCmAJQAkgCUAJkAlACYAJkAlACaAJgAlACbAJoAkwClAKYAlACmAKcAlACnAJsApwCcAJsABgqhAKIAqACdAJwApwCoAJwAqwCeAJ0ArQCpAJ4AqACrAJ0AqwCtAJ4AJQqqAKkAJgqsAKoArQAlCqkAJQomCqoAiQCmAowAiAClAokAiwCTALACigCLAKgCiACKAKcCjACpAo0AjQCqAo4AjgCrAo8AjwCsApAAkgCvApQAkwCUALECkACtAqMAowCyAqQApACzAqUApQC0AqYApgC1AqcApwC2AqgAqAC3AqsAqwC4Aq0ArQC5AiUKiQClAqYCigCoAqcCiwCwAqgCiACnAqUCjACmAqkCjQCpAqoCjgCqAqsCjwCrAqwCkACsAq0ClACvArECkwCxArACowCtArICpACyArMCpQCzArQCpgC0ArUCpwC1ArYCqAC2ArcCqwC3ArgCrQC4ArkCuQK3CiUKBgqiAAkKBgoJCgoKBgoKCgsKCAoTChQKCAosChEKEQotChIKCAoUCiwKLAoUChUKLAoVChYKLAoWChkKEQosCi0KEgouChoKGgovChsKGwohChwKEgotCi4KGgouCi8KGwovCiEKHAoiCh0KHQogCh4KHAohCiIKHgogCh8KHQoiCiAKKQojCqwAKQokCiMKJgopCqwAKQonCiQKKgooCicKKQoqCicKKwoYChcKKwoXCigKKwoZChgKKwosChkKKgorCigKCAoRCqwKEQoSCq0KEgoaCq4KGgobCq8KGwocCrAKHAodCrEKHQoeCrIKHgofCrMKHwogCrQKIAoiCrYKIQq1CiIKJQq3CiYKJgq4CikKKQq5CioKKgq6CisKKwq7CiwKLAq8Ci0KLQq9Ci4KLgq+Ci8KIQovCr8KCAqsCqsKEQqtCqwKEgquCq0KGgqvCq4KGwqwCq8KHAqxCrAKHQqyCrEKHgqzCrIKHwq0CrMKIAq2CrQKIgq1CrYKJgq3CrgKKQq4CrkKKgq5CroKKwq6CrsKLAq7CrwKLQq8Cr0KLgq9Cr4KLwq+Cr8KIQq/CrUKkQCSAAYKkgCXAJYAkgCWAJ8AkgCVAJcAkgCZAJUAkgCfAKAAkgCgAKEAkgChAAYKkQCvApIAkQCuAq8CkQAICgcKkQAGCggKBgoLCggKCAoLCgwKCAoMCg0KCAoNCg4KCAoOCg8KCAoPChAKCAoQChMKBwoICqoKCAqrCqoKvQC+AH0EvQB9BFgDvQB9BX8FvQB/Bb4AvQBYA30FvgB/BR8JWAOkCH0FvgAfCX0ETwpQCjQNTwo0DfAMTwrwDMARTwpQEFAKTwpPEFAQUBBREFIQUApQEFIQTwrAEU8QUApSEDQNNA1SEFMQNA1TEFQQTxDAEfgRNA1UEDUSVBAbEzUSfQV+BX8FfgVREH8FfQWkCH4FfgWlCFMQfwVPEB8JfgWkCKUIfwVREE8QfgVTEFEQTxBREFAQURBTEFIQUxAcE1QQHwlPEPgRpQgcE1MQVBAcExsTSgimCKMISghLCKYISghzCUsISwhzCUwITAhzCXQJSgijCHMJowh9CXMJcwl9CXQJTgh2CacIpwh2CX4JdAl9CXYJdgl9CX4JTginCE8ISwhMCBUJTAhNCBUJTQhPCBYJTQgWCRUJTwinCBYJSwg0CaYISwgVCTQJFQkWCTUJpwg1CRYJFQk1CTQJTAh0CU0ITQh1CU8ITQh0CXUJTghPCHYJTwh1CXcJTwh3CXYJdAl3CXUJdAl2CXcJeAl5CXsJeAmWCZEJeAl7CZYJeAm1CXkJeQm1CbYJtQm4CbYJeAmRCbUJtQm7CbgJkQm7CbUJewm5CZYJlgm5CcEJuAm7CcIJtgm4CbcJuQm6CcEJtwm4CeoJtwnqCboJuAnrCeoJuAnCCesJugnzCcEJugnqCfMJ6gnrCfQJwgn0CesJ6gn0CfMJeQl6CXsJegl8CXsJeQm2CXoJegm3CXwJewl8CbkJegm2CbcJfAm3CboJfAm6CbkJDxMRExQTDxMfEx0TDxMUEx8TERO2ExQTthO4E7kTFBO2E7kTExPDE7gTExMeE8MTuBPDE7kTFBO5E8QTFBPEEx8TuRPDE8QTzxHQEQ8T0BESExAT0BEQEw8TzxH2EdAR0BH3ERIT0BH2EfcRzxEdE/YRzxEPEx0T9xEeExITDxMQExETEhMeExMTEBO1ExETERO1E7YTEBO3E7UTEBMSE7cTEhMTE7cTExO4E7cTtRO4E7YTtRO3E7gTuxPbE70TvRPbE9oTuxO+E9sTuxP4E74TvhP4E/kTvhP5E/wTvRPaEwIUvRMCFPsT+RMDFPwTvhMEFNsTvhP8EwQU/BMDFAQUmROaE/cTmRP3E/oTmhP4E/cTmhP5E/gTmRObE5oTmhOcE/kTmhObE5wTmRMCFJsTmRP6EwIUnBMDFPkT+hP7EwIUuhO7E7wTuxO9E7wTuhP3E7sTuhO8E/oTvBO9E/oTuxP3E/gTuhP6E/cTvRP7E/oThAWaBaMFhAWbBZoFhAWJBYUFhQWLBYYFhQWKBYsFhAWjBYgFhAWIBYkFhQWJBYoFhgWLBYwFhgWNBYcFhgWMBY0FjgWSBY8FjwWTBc0HhwWRBY4FhwWNBZAFhwWQBZEFjgWRBZIFjwWSBZMFlAWVBZgFgAWUBZkFlQWWBZcFlQWXBZgFlAWYBZkFgAWfBYIFgQWCBaAFgAWZBZ8FggWfBaAFgQWgBaEFgQWhBYMFgwWiBYQFhAWcBZsFgwWhBaIFhAWiBZwFogWdBZwFogWeBZ0FogWkBZ4FrwWlBaQFrwWmBaUFogWvBaQFrwWnBaYFrwWwBacFsAWoBacFsAWpBagFsAWxBakFsQWqBakFsgWrBaoFsgWsBasFswWtBawF7geuBa0FsQWyBaoFsgWzBawFswXuB60FgAXfBZQFgQXgBYIFgAWCBeEFgQWDBeIFgwWEBeMFhQWGBeUFhgWHBeYFhAWFBeQFhwWOBecFjgWPBegFjwXNB/kHlAXfBWYGgQXiBeAFggXgBeEFgAXhBd8FgwXjBeIFhAXkBeMFhQXlBeQFhgXmBeUFhwXnBeYFjgXoBecFjwX5B+gFlQVnBpYFlAVmBpUFlgVoBpcFlwVpBpgFmAVqBpkFmQVrBp8FnwVsBqAFoAVtBqEFoQVuBqIFogVvBq8FrwVwBrAFsAVxBrEFsQVyBrIFsgVzBrMFswV0Bu4HlgVnBmgGlQVmBmcGlwVoBmkGmAVpBmoGmQVqBmsGnwVrBmwGoAVsBm0GoQVtBm4GogVuBm8GrwVvBnAGsAVwBnEGsQVxBnIGsgVyBnMGswVzBnQGdAZTCO4HzQeTBdAHzQfQB9EHzQfRB84HzgfRB9IHzgfSB88HzwfSB9MHzwfUB9UHzwfTB9QH1QfiB9YH1QfUB9cH1QfXB9gH1QfYB+IH1gfiB+MH1gfjB+QH7wfeB64F7wfdB94H8AffB90H8AfgB98H7wfwB90H8QfhB+AH8AfxB+AH1gfkB+UH1gflB+sH1gfsB9kH2QftB9oH1gfrB+wH2QfsB+0H6wfqB+kH6wfnB+gH6wflB+YH6wfmB+cH6wfoB+oH8QfpB+EH6wfpB/EH7gfvB64F2gf3B9sH2wf4B9wH3AfzB/IH2gftB/cH2wf3B/gH3Af4B/MH8gf2B/QH8gfzB/YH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LwwJDTIMMgwdDTQMNAwfDTcMNwwiDWQPAg3xDCcMCAz/DCMMJAz/DAANJQwADQENJgwBDQINAw3yDPEMAw30DPIMLgz0DAMNLgwDDQgNLwwIDQkNMgwJDR0NNAwdDR8NNwwfDSINAg0DDfEMogo6DTcNogo5DToNNw06DTwNNw08DTgNOA08DT0NOA09DTsNPw0+DUANPw1ADUENPw1BDUINPw1CDUMNQw1CDUQNQw1EDUUNRQ1EDUYNRQ1GDUoNRQ1KDUcNRw1KDUsNRw1MDUgNRw1LDU0NRw1NDUwNSA1MDU8NSA1PDUkNSQ1PDVENTA1NDU4NTw1QDVENSQ1RDVINSQ1SDVMNSQ1UDVUNSQ1TDVQNVQ1/D1YNVQ1UDX8PVg2AD1cNVw2DD1gNWA2CD1kNOA07DZ8Nogo3DcsNNw04DcwNPw3vDT4NPw1DDfINQw1FDfQNRQ1HDVsORw1IDVwOSA1JDV0OSQ1VDWkOVQ1WDWoOVg1XDWsOVw1YDWwOWA1ZDW0OOA2fDc8NNw3MDcsNOA3PDcwNzw2fDaANzw2gDaMN7w2jDT4NPw3yDe8NQw30DfINzw2jDe8NRQ1bDvQNRw1cDlsOSA1dDlwOSQ1pDl0OVQ1qDmkOVg1rDmoOVw1sDmsOWA1tDmwOWQ1CEG0OZA9jD2IPZA9lD2MPaA9mD2MPZQ9oD2MPbg9nD2YPaA9uD2YPcQ9tD2kPbg9rD2cPbg9qD2sPbA9qD24PbA9xD2kPbA9uD3EPcg9vD20Pcg9wD28PcQ9yD20Pfw95D3YPfA96D3APcg98D3APfQ97D3oPfQ94D3sPfA99D3oPfg93D3gPfQ9+D3gPfg+ED3cPhA+FD3cPfw9UDXMPdA9/D3MPVg1/D4APVw2AD4MPfw90D3UPfw91D3kPWA2DD4IPWQ2CD4EPZA+wD2UPZQ+xD2gPaA+0D24Pbg/eD3EPcQ/hD3IPgA9/D4kPcg/iD3wPfA89EH0PfQ8+EH4Pfg8/EIQPgA9BEIMPWQ2BD0IQgg+DD0QQgQ+CD0MQhA9FEIUPIg2wD2QPZQ+wD7EPaA+xD7QPbg+0D94PcQ/eD+EPcg/hD+IPfQ89ED4QfA/iDz0Qfg8+ED8QhA8/EEUQgA+JD0AQgA9AEEEQQBCKD4sPQBCJD4oPgQ9DEEIQgg9EEEMQgw9BEEQQRRCLD4UPQBCLD0UQbA9pD2oPmgqcCqUKmgqdCpsKmgqbCpwKmgqlCqQKpAqlCqYKpAqmCqcKTA1ODU8NTw1ODVANyQLLAlwDyQJgA8oCxwLKAmEDyALNAswCyALMAtMCxwJiA8gCyAJdA80CxgLwAlkDxgL1AvACxwLIAvICxwLyAvECyAIzA/ICyQLzAssCyQLKAvQCxwLxAsoCxgLLAvUCyQL0AvMCygLxAvQCywLzAvUCyALRAs8CzgLPAtQCzgLUAtUCzgLVAtYCzgLWAtAC0ALWAtgCzwLRAtICyALTAtECzwLSAtQC0ALZAtcC0ALYAtkC1wLZAtsC1wLbAtoC2gIKCwgL2gLbAgoLyALPAjMDzgIyA88CzgLQAjQDzwIyAzMDzgI0AzID0AI1AzQD0ALXAjUD1wLaAjYD2gIIC1IL1wI2AzUD2gJSCzYDxgJZA1oDxgJaA1sDxgJbA8sCywJbA1wDyQJcA2ADygJgA2EDyAJiA10DxwJhA2IDYgNeA10DYgNfA14DYgNmA18DWQNxA1oDWgNyA1sD8AJxA1kDWgNxA3IDWwNzA1wDXAN0A2ADWwNyA3MDXANzA3QDYAN0A3UDYAN1A2EDYQN2A2IDYgN3A2YDYQN1A3YDYgN2A3cDZgNjA18DZgNkA2MDZgNlA2QDZwNoA2UDZgNnA2UDZwNpA2gDawNqA2kDZwNrA2kDawNuA2oDbgNsA2oDbgNtA2wDbgNwA20DcANvA20DOgw4DG8DcAM6DG8DZgPtA2cDZwPuA2sDawPvA24DZgN3A+0DZwPtA+4DawPuA+8DbgPwA3ADcAPxAzoMbgPvA/ADcAPwA/ED8QNSDDoMCAsLCwkLCAsKCwsLCQsLCw0LCQsNCwwLDAsNCw4LDAsOCxILDAsSCw8LDwsSCxMLDwsTCxALEAsTCxQLEAsVCxELEAsUCxULEQsVCxYLEQsWCxcLEQsXCxoLCAsJC1MLCQsMC1QLCAtTC1ILCQtUC1MLDAtVC1QLDAsPC1ULDwsQC1YLEAsRC1cLDwtWC1ULEAtXC1YLEQuqC1cLEQsaCxgLGAsaCxsLGAsbC0gMGAtODBkLGQtPDBwLHAtMDB0LHQtLDB4LHgtRDB8LEQsYC6oLGAsZC6sLGAurC6oLGQscC6wLHAsdC60LHQseC64LGQusC6sLHAutC6wLHQuuC60LHguvC64LHgsfC68LHwunDK8LOww5DDgMOgw7DDgMOww+DDkMRQw9DDwMPgw8DDkMPgxFDDwMTQxBDEAMRQxCDD0MRgxDDEIMRgxEDEMMRQxGDEIMRww/DEQMRgxHDEQMRwxADD8MRwxNDEAMOgxSDDsMOwxTDD4MPgxUDEUMOwxSDFMMPgxTDFQMRQxVDEYMRgxWDEcMRwxXDE0MRQxUDFUMRgxVDFYMRwxWDFcMGAtIDE0MGAtNDE4MTQxIDEkMTQxJDEoMTQxKDEEMGQtODE8MHAtPDEwMHgtLDFEMHQtMDEsMHwtRDFAMTAxPDKYMSwxMDKMMSwyiDFEMSwyjDKIMTAymDKMMTQykDE4MTgylDE8MTQxXDKQMTgykDKUMTwylDKYMHwtQDKcMUAxRDKgMUAyoDKcMUQyiDKgMgwmECYUJhQmGCdwJgwmFCYkJgwmJCa8JhQmNCYYJhgmOCYcJhwmPCYgJhQmMCYkJhQmKCYwJhQmLCYoJhQncCYsJhgnaCdwJhgnbCdoJhgndCdsJhgmNCY4JhQmECY0JiAmPCZAJhwmOCY8JnQmaCZ4JmwmfCZoJmwmiCagJnQmuCZoJnQmhCZwJgwmcCaAJmwmaCa4JmwmuCaIJrgmjCaIJrgmkCaMJrgmlCaQJmgmfCZ4JmwmoCZ8JnAmhCaAJnQmeCaEJgwmgCYQJogmjCakJowmkCaoJpAmlCasJrgmmCaUJpQmmCawJpgmnCa0JpwnDCcQJogmpCagJowmqCakJpAmrCaoJpQmsCasJpgmtCawJpwnECa0JgwmxCZwJnQmcCa4JgwmwCbEJgwmvCbAJnAmxCa4JrgmnCaYJrgmyCacJpwmyCcMJwwmyCbMJwwmzCbQJwwnOCcQJwwnICcUJwwm0CccJwwnHCcgJxQn1CcYJwwnFCc4JxQnGCc8JxQnICckJxQnJCcoJxQnKCcsJxQnLCfUJxgn1CfYJxgn2CfcJxgn3CfgJxgnMCdAJzAnNCdEJxQnPCc4JxgnQCc8JzAnRCdAJiAmQCdkJ2QnjCd8JhgneCd0JhgnhCd4JhgniCeEJ3wnkCeAJ2QmQCeMJ3wnjCeQJ4AnkCeUJ4AnlCeYJ5gnoCecJ5gnlCegJ5wnoCekJhgmOE+IJiAnZCcUThwmICcYT2QnfCZAT3wngCY0ThgmHCcsT4AnmCYwT5gnnCYkT5wnpCYgTxgn4CfkJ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lxGdEZwRlBGYEZYRlBGOEZgRlRGXEZsRlRGbEZkRlhGYEZoRlxGcEZ8RlxGfEZsRnBGdEZ4RnBGeEaIRlhGaEZ0RnRGaEaARnBGkEZ8RnRGgEZ4RnhGgEaERohGeES0SohEtEqMRnBGiEaQRohGjEaURnhGhES0SohGlEaQRoxEyEqURbwnWEdgR1hFwCdcRcQnYEdkR1hHXEQYS1hEKEtgR2BELEtkR1hEGEgoSBhIHEhASBhLXEQgSBhIIEgcSBxIIEgkSBhIQEgoS2BEKEgsSChIQEhESChIREgsSBxINEhASBxIMEg0SDBIfEiASDBIgEg0SBxIJEgwSDBIJEg4SDBIOEh8SHxIOEiMSDRIkEg8SEBINEg8SEBIPEhESGxIcEiYTGxImEykSGxIqEh0SGxIdEhwSHBIeEiQTHBIdEh4SHxIhEiISHxIiEiASIRInEigSIRIoEiISHxIjEiESIRIjEiUSDRIgEiQSIBImEiQSIRIlEicSJxIlEioSIBIiEiYSGxIpEicSJxIpEigSGxInEioSIhIoEisSIhIrEiYSKBIpEiwSKBIsEisSKRIrEywSLRIvEqMRoxEvEi4SLhIvEjASLhIwEjYSLRIxEi8SLRKhETESoxEuEjISLhI2EjkSLhI5EjISLxIxEjMSLxIzEjASMBIzEjQSMBI0EkASNhJAEjcSNhIwEkASNxJBEjgSNhI3EjoSNhI6EjkSNxI7EjoSNxI4EjsSOBI8Ej4SOBI+EjsSPBI9Ej8SPBI/Ej4SNxJAEkESOBJEEjwSOBJBEkQSQBJCEkESQBI0EkISQRJCEkMSQRJDEkQSRBJDEkYSPBJFEj0SPBJEEkUSRBJGEkUSRRJGEkcSPRIXEz8SPRJFEhUTRRJHEhkTPRIVExcTRRIZExUTGRNHEhoTFhMYExUTFRMYExcTFhMVExkTFhMZEy4TGRMaEy4TLhMaEzETIBMvEyETJRMhEzATJRMwEycTFhMgEyITFhMiExgTIBMjEyITIBMhEyMTJRMqEyETIRMqEyMTHBIkEygTHBIoEyYTJBMlEycTJBMnEygTJBMpEyUTJBMeEikTJRMpEyoTJhMrEykSJhMtEysTKBMnEywTKBMsEy0TJhMoEy0TFhMuEyATIBMuEy8TIRMvEzATLhMxEy8TLxMxEzITMBMzEycTMBMvEzITMBMyEzMTJxMzEywTQAafBlIGQAZSBkIGQgZVBkMGRgZXBkkGQwZWBkYGQgZSBlUGQwZVBlYGRgZWBlcGSQZcBkoGSgZdBksGVwZcBkkGSgZcBl0GSwZdBl4GSwZeBk4GTgZgBk8GTwZhBhUITgZeBmAGTwZgBmEGFQhhBiMIgwaABp0GgAaBBp4GgQaEBqEGggaDBqAGggafBkAGgAaeBp0GgQahBp4GggagBp8GgwadBqAGhAaFBqIGhQaHBqMGhwaIBqQGiAaJBqUGhAaiBqEGhQajBqIGhwakBqMGiAalBqQGiQaMBqwGiQasBqUGjAaOBq4GjgaPBq8GjwaSBrEGjAauBqwGjgavBq4GjwaxBq8Gkga2BrEGkgaUBrYGlAaVBrcGlQaWBrgGlAa3BrYGlQa4BrcGlgaZBroGmQaaBrsGmgZgCH0Ilga6BrgGmQa7BroGmgZ9CLsGFQgjCBYIFggkCBgIGAglCBsIFggjCCQIGAgkCCUIGwgnCBwIHAgoCB0IHQgqCF4IGwglCCcIHAgnCCgIHQgoCCoIXgh7CGsIXggqCHsIXwiSCHwIYAhhCH4IYwh/CGEIYAh+CH0IYQh/CH4IYwiCCH8IZQhmCIMIYwhlCIIIaQiFCGYIaQhfCHwIZQiDCIIIZgiFCIMIaQh8CIUIawiLCGwIbAiMCG0IbQiNCHEIawh7CIsIbAiLCIwIbQiMCI0IcQiNCJAIcQiQCHIIcgiRCHQIcwh0CJMIXwhzCJIIdAiRCJMIcgiQCJEIcwiTCJIIPQaJBYgFPwaLBYoFPgaKBYkFQQaMBYsFRAaNBYwFRwaRBZAFRQaQBY0FSAaSBZEFTAaTBZIFTQbQB5MFPQY+BokFPgY/BooFPwZBBosFRAaMBUEGRAZFBo0FRwZIBpEFRQZHBpAFSAZMBpIFTAZNBpMFPQaCBj4GPgaCBkAGPgZABj8GPwZDBkEGPwZABkIGPwZCBkMGRAZBBkYGQQZDBkYGRAZJBkUGRAZGBkkGRQZJBkoGRQZKBkcGRwZLBkgGRwZKBksGSAZLBk4GSAZOBkwGTAZOBk8GTAZPBk0GTQZPBhUIdgaaBZsFdwabBZwFeAacBZ0FeQadBZ4FfwaIBaMFdQajBZoFhgaeBaQFigakBaUFiwalBaYFjQamBacFkAanBagFkQaoBakFkwapBaoFlwaqBasFmAarBawFmwasBa0FnAatBa4FdQaaBXYGdgabBXcGdwacBXgGeAadBXkGPQaIBX8GfwajBXUGeQaeBYYGhgakBYoGigalBYsGiwamBY0GjQanBZAGkAaoBZEGkQapBZMGkwaqBZcGlwarBZgGmAasBZsGmwatBZwGZAicBq4FdQZ2BnkGdgZ3BngGdgZ4BnkGPQaBBoAGPQaABoMGfwZ1BoYGPQZ/BooGPQaEBoEGPQaDBoIGdQZ5BoYGfwaGBooGPQaKBoQGhAaKBoUGhQaKBocGhwaKBosGhwaLBogGiAaLBokGiQaLBo0GiQaNBowGjAaNBpAGjAaQBo4GjgaQBo8GkAaRBo8GjwaRBpIGkgaRBpMGkgaTBpQGkwaXBpQGlAaXBpUGlQaYBpYGlwaYBpUGlgabBpkGmQacBpoGlgaYBpsGmQabBpwGmgacBmQIFAjRB9AHFwjSB9EHGQjTB9IHGgjUB9MHHgjXB9QHHwjYB9cHTQYUCNAHFAgXCNEHFwgZCNIHGQgaCNMHGggeCNQHHggfCNcHHwggCNgHTQYVCBQIFAgVCBYIFAgWCBcIFwgWCBgIFwgYCBkIGQgYCBsIGQgbCBoIGwgcCBoIGggcCB0IGggdCB4IHQheCB4IHgheCB8IZwjdB98HZAiuBd4HYgjeB90HaAjfB+AHeQjhB+kHagjgB+EHIAjiB9gHbgjjB+IHbwjkB+MHcAjlB+QHeAjqB+gHdgjnB+YHdQjmB+UHdwjoB+cHegjpB+oHYgjdB2cIZAjeB2IIZwjfB2gIagjhB3kIaAjgB2oIIAhuCOIHbghvCOMHbwhwCOQHcAh1COUHdgh3COcHdQh2COYHeAjoB3cIegh5COkHegjqB3gImgZkCGAIYAhkCGIIYAhiCGEIYQhiCGcIYwhhCGcIZQhqCGYIYwhnCGgIYwhoCGUIZQhoCGoIaQhmCGoIaQh5CF8IaQhqCHkIXghrCB8IHwhrCGwIHwhsCCAIIAhsCG0IIAhtCHEIIAh4CG4Ibgh3CG8Ibwh2CHAIIAhxCHoIcQhyCHoIIAh6CHgIXwh6CHMIcwh6CHQIcgh0CHoIbgh4CHcIbwh3CHYIcAh2CHUIXwh5CHoIUAZRBqAGUQafBqAGUQZVBlIGUQZSBp8GUAZYBlEGUQZUBlUGVAZWBlUGVAZTBlcGVAZXBlYGVwZTBlwGUQZZBlQGVAZaBlMGUQZYBlkGVAZZBloGUwZaBmIGWwZfBl4GWwZjBl8GUwZdBlwGUwZbBl0GWwZeBl0GUwZiBlsGXwYhCGEGXwZkBiEIXgZfBmAGXwZhBmAGYQYhCCMIWwZiBmMGXwZjBmQGIQhkBmUGegZ+BnsGegZ7BqcGewZ8BqgGewZ9BnwGewZ+Bn0GfAZ9BqkGUAagBp0GUAadBp4GegZQBqsGUAaeBqEGegamBlAGegarBn4GUAahBqsGoQaiBqsGogajBqsGowakBqsGpAalBqsGfQZ+BqoGeganBqYGewaoBqcGUAamBlgGfAapBqgGfQaqBqkGfgazBqoGpQatBqsGpQasBq0GrAauBq0GfgarBrMGqwatBrQGrQauBrAGrgavBrAGsAavBrEGsAaxBrYGsAa2BrIGrQawBrUGsAayBr0Gqwa0BrMGrQa1BrQGsAa9BrUGsga2BrcGtwa4BrkGsga3BrkGuQa4BrwGsga5Br4GuwZ9CIAIuAa6BrwGuga7BrwGvAa7BoAIuQa8Br8GvAaACMAGsga+Br0GuQa/Br4GvAbABr8GIQgiCCMIIwgiCCQIIggmCCQIJAgmCCUIIQhlBiIIIggrCCYIJQgmCCcIJwgmCCgIJggpCCgIKAgpCCoIKggpCHsIJggsCCkIKQgtCC8IIghlBisIJggrCCwIKQgsCC0ILwgtCC4IKQgvCHsILwguCI4IfQh+CIEIfwiBCH4IfwiECIEIfQiBCIAIgAiBCIcIfwiCCIQIggiDCIQIhQiGCIMIhQh8CIYIfAiSCIYIgwiGCIQIgQiECIkIhAiGCIgIgAiHCMAGgQiJCIcIhAiICIkIhgiKCIgIewgvCIsILwiMCIsILwiNCIwILwiQCI0ILwiOCJYIjgiPCJUIjgiXCI8IjwiYCJQILwicCJAILwiWCJwIkgiTCJwIkAicCJEIkQicCJMIjgiVCJYIjwiUCJUIlgibCJwIlQiUCJkIlQiaCJYIjgguCJcIjwiXCJgIlAiYCJkIlgiaCJsIlQiZCJoIkgicCIYIhgicCIoInAibCIoI9hICE/kS+RIEE/oS+hIFE/wS9hJxEwIT+RICEwQT+hIEEwUT/BIIE/4S/hIJE/8S/BIFEwgT/hIIEwkT/xIJEwoTRxNjE0UTUhNFE2ETRxNGE2ITRhNME2cTRRNjE2ETRhNnE2ITRxNiE2MTTBNNE2gTTRNOE2kTThNPE2oTTBNoE2cTTRNpE2gTThNqE2kTTxNyE2oTUhNxE/YSUhNhE3ETTxNTE3ITUxNUE3MTVBNWE3UTVhNXE3YTUxNzE3ITVBN1E3MTVhN2E3UTVxN4E3YTVxNaE3gTWhNcE3kTXBNdE3oTWhN5E3gTXBN6E3kTbhT/EgoTbhSAFG8UbxSBFHIUbhQKE4AUbxSAFIEUchSBFIMUchSDFHMUcxSEFHQUdBSFFHYUcxSDFIQUdBSEFIUUdhSLFHkUeRSNFHoUehSOFHwUhRSLFHYUeRSLFI0UehSNFI4UfBSOFJAUfBSQFCwVXRMjFUEVIxUkFUIVJBUnFUQVXRNBFXoTIxVCFUEVJBVEFUIVJxUoFUUVKBUpFUYVJxVFFUQVKBVGFUUVKRVaFUYVLBVMFS0VLRVNFS8VLxVOFTAVMBVPFTMVLBWQFEwVLRVMFU0VLxVNFU4VMBVOFU8VMxVPFVIVMhUxFVAVMxVSFTQVNRU0FVMVNRVUFTEVMRVUFVAVMhVQFVEVNBVSFVMVNRVTFVQVKRU3FVoVNxU6FVsVOhU7FVwVPRVfFTsVNxVbFVoVOhVcFVsVOxVfFVwVPRUyFVEVPRVRFV8V8xJQEU8R9RJVEVQR9BJUEVAR9xJWEVUR+xIWFFcR+BJYEVYR/RJXEVgR8xL0ElAR9RL3ElUR9RJUEfQS9xL4ElYR+BL9ElgR/RL7ElcR8xJSE/QS9RL0EvYS9BJSE/YS9RL2EvkS9RL6EvcS9xL6EvwS9xL8EvgS9RL5EvoS+BL8Ev4S+BL+Ev0S/RL+Ev8S/RL/EvsS+xL/Em4UQxNgEWERSBNiEWMRRBNhEWIRQhNPEWARSRNjEWQRShNkEWURSxNlEWYRUBNmEWkRURNpEWoRVRNqEWwRWBNsEW0RWRNtEW4RWxNuEW8RXhNvEXARQxNCE2ARSBNEE2IRQxNhEUQT8xJPEUITSBNjEUkTSRNkEUoTShNlEUsTSxNmEVATUBNpEVETURNqEVUTVRNsEVgTWBNtEVkTWRNuEVsTWxNvEV4TXhNwESUVQxNEE0oTQxNLE0IT8xJGE0cT8xJFE1IT8xJHE0UT8xJME0YT8xJCE1ATSBNJE0QTRBNJE0oTQxNKE0sT8xJQE0wTQhNLE1ATTBNQE00TTRNQE04TThNQE1ETThNRE08TTxNRE1MTUxNVE1QTUxNRE1UTVBNVE1gTVBNYE1YTVhNYE1cTWBNZE1cTVxNZE1oTWRNbE1oTWhNbE1wTWxNeE1wTXBNeE10TXRNeEyUVbBQXFBYUbRQYFBcUcBQZFBgUcRQdFBkUdRQeFB0UdxQfFB4UeBQgFB8UexQhFCAUfRQiFCEU+xJsFBYUbBRtFBcUbRRwFBgUcBRxFBkUcRR1FB0UdRR3FB4UdxR4FB8UeBR7FCAUexR9FCEUfRR+FCIU+xJuFGwUbBRuFG8UbBRvFG0UbRRvFHIUbRRyFHAUcBRyFHMUcBRzFHEUcRRzFHQUcRR0FHUUdRR2FHcUdRR0FHYUdxR2FHkUdxR5FHgUeRR6FHgUeBR8FHsUeBR6FHwUexR8FCwVexQsFX0UJRVwESgUJhUoFCkUKhUpFCoUKxUqFCsUOBUrFC4UfhQsFCIULhU5FCwUaRUtFD0UNhUzFC0UORUuFC8UPBUvFDAUPhUyFDEUPxUwFDIUQBUxFDMUZRU6FDkUZhU7FDoUZxU8FDsUaBU9FDwUJRUoFCYVJhUpFCoVKhUqFCsVKxUrFDgVfhQuFSwULhVlFTkUaRU2FS0UOBUuFDkVORUvFDwVPBUwFD8VPxUyFD4VQBU+FTEUQBUzFDYVZRVmFToUZhVnFTsUZxVoFTwUaRU9FGgVXRMlFSMVIxUmFSQVJBUqFScVIxUlFSYVJBUmFSoVJxUrFSgVKBUrFTgVKBU4FSkVJxUqFSsVLBUtFX0UfRQtFS8VfRQvFX4UfhQvFTAVfhQwFTMVfhQ2FS4VLhVpFWUVMhVAFTEVfhQzFUAVMxU0FUAVLhU2FWkVfhRAFTYVNRVAFTQVNRUxFUAVKRU5FTcVKRU4FTkVNxU8FToVNxU5FTwVOhU/FTsVPRU7FT8VOhU8FT8VPRU/FT4VPRU+FTIVMhU+FUAVZRVoFWYVZRVpFWgVZhVoFWcVABMBE2ETABMLEwETAxMEEwETARNxE2ETARMCE3ETARMEEwITAxMIEwUTAxMFEwQTAxMBEw0TAxMMEwYTAxMGEwgTBhMJEwgTBhMKEwkTBhMHEwoTBhMOEwcTARMLEw0TAxMNEwwTBhMMEw4TBxMOE4YUXxNmE2ATABNjE2ITABNhE2MTABNiE2cTXxMAE3ATXxNgE2wTZBNtE2ATXxNrEwATZBNgE2UTYBNmE2UTXxNwE2YTABNnE3ATZxNoE3ATaBNpE3ATaRNqE3ATahNyE3ATZBNlE24TZRNmE28TYBNtE2wTXxNsE2sTABNrEwsTZBNuE20TZRNvE24TZhN9E28TchN0E3ATZhNwE30TchNzE3QTcxN1E3QTdBN1E3cTdRN2E3cTdxN2E3gTcBN0E34TdBN3E38TdxN4E3kTdxN5E3sTexN5E3oTdxN7E4ATexN6E3wTexN8E0gVcBN+E30TdBN/E34TdxOAE38TexNIFYATBxN/FIAUBxOGFH8UfxSHFIIUBxOAFAoTgBR/FIEUfxSDFIEUfxSCFIMUgxSCFIQUghSKFIQUihSFFIQUghSIFIoUfxSGFIcUghSHFIgUihSIFIkUihSMFIUUhRSMFIsUjBSNFIsUjBSPFI4UjBSOFI0UihSJFIwUjBSSFI8UjhSPFJAUjxRMFZAUjxSRFEwVjxSTFJEUkRSUFGoVjBSJFJIUjxSSFJMUkRSTFJQUehNBFXwTQRVDFXwTQRVCFUMVQhVEFUMVfBNDFUkVRBVFFUcVRRVGFV4VRBVHFUMVRRVeFUcVQxVHFUoVXhVLFUcVfBNJFUgVQxVKFUkVRxVLFUoVTBWRFE0VkRROFU0VkRRPFU4VkRRSFU8VkRRqFW4VahVVFWsVkRRhFVIVkRRuFWEVUhVhFVMVVBVTFWEVVBVhFVAVYRVuFVkVahWUFFUVaxVVFVYVbBVWFVgVbRVYFVcVbhVXFVkVRhVaFV4VWhVbFV0VXhVaFV0VWxVcFV0VXBVgFV0VXhVdFWIVXRVgFWMVXxVRFWAVXxVgFVwVURVQFWAVUBVhFWAVYBVhFWQVXhViFUsVXRVjFWIVYBVkFWMVYRVZFWQVahVrFW0VaxVWFWwVahVtFW4VaxVsFW0VbBVYFW0VbhVtFVcVCwycCpsKCwybCp4KCgylCpwKDAyeCp8KEAw5DaMKEQymCqUKEgynCqYKEgyoCqcKEwypCqgKFAyjCqkKCwwKDJwKCgwRDKUKCwyeCgwMDAyfCgQNEAzNDTkNEgymChEMEgwTDKgKEwwUDKkKFAwQDKMKCwwHDQoMCgwPDREMEwwWDBQMEgwRDBANEwwMDRUMEwwVDBYMEgweDRMMEwwLDQoNEwwKDQwNFAwZDBAMEAzTDc0NEAzVDdQNEAzUDdMNEAwbDNUNFAwWDBcMFAwXDBgMFAwYDBkMEAwZDBoMEAwaDBsM1Q0bDNwN3A0bDN0N3g0bDBYN3g0WDRcN8wwrDCwM9gwwDDEMBA2fCigMBQ0oDCkMBg0pDCoMBw0qDCsMHg0xDDMMIA0zDDUMIQ01DDYMrg82DGIP8wwHDSsMBA0oDAUNBQ0pDAYNBg0qDAcN9gwxDBANEA0xDB4N8wz1DA8N9Qz2DA8NHg0zDCANIA01DCENIQ02DK4P8wwPDQcN9gwQDQ8NCwwMDAYNDAwEDQUNDAwFDQYNCwwGDQcNCgwHDQ8NEQwPDRANEgwQDR4NEwweDQsNCw0eDQ0NDQ0eDQ4NDg0eDRENEQ0eDSANGA0bDY4PGQ2ODxsNGQ2ND44PEQ0gDRINEg0gDRMNEw0gDRQNIA0cDRQNIA0hDRwNHA0hDRUNGg0hDRkNGg0VDSENGQ2PD40PGQ2uD48PGQ0hDa4PoQ09DTwNpA1BDUANzQ06DTkNzg08DToN8A1CDUEN8Q1EDUIN8w1GDUQN9Q1KDUYNXg5LDUoNXw5NDUsNZA5ODU0NZA5QDU4NZA5RDVANZQ5SDVENZg5TDVINZw5UDVMNaA5zD1QNoQ08DdANzQ3ODToNzg3QDTwNoQ3RDaINog3RDaQNpA3wDUEN8A3xDUIN8Q3zDUQN8w31DUYNoQ3QDdENpA3RDfAN9Q1eDkoNXg5fDksNXw5kDk0NZA5lDlENZQ5mDlINZg5nDlMNZw5oDlQNzQ3TDdINzQ3SDdYNzQ3YDc4NzQ3WDdcNzQ3XDdgNzg3YDdkNzg3ZDdAN2Q3aDdAN2g3bDdAN3Q0bDN4N3g0XDRgN3g2MD98N3w2RD+AN4A2RD+EN4w3kDaAP4Q2XD+IN4g2YD+QN5A2fD6AP5A2hD58P5A2iD6EP2w3lDdAN0A3lDeYN0A3mDecN0A3nDaAP0A3tDdEN0Q3uDfAN0A2gD+oN0A3qDesN5w3oDaAP4w2gD+kN6Q2gD+gN0A3rDewN0A3sDe0N0Q3tDe4N8A35DfYN8A33DfkN8A32DfoN8A34DfcN8A0BDvgN8A37DfEN8A36DfsN8Q38DfMN+w38DfEN8A3uDQAO8A0ADgEO+A0BDv0N/Q0BDv4N/g0BDv8N/w0BDrUP/w21D7YP/w3DDwIOAg7DDwMOAw7EDwQOBA7FDwwO/A0FDvMNBQ4GDvMNBg4HDvMN8w0HDggO8w0IDgkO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2A0YDhkO2Q0ZDhoO2g0aDhsO2w0bDhwO5Q0cDiYO1Q0dDhYO3A0eDh0O3Q0fDh4O3g0gDh8O3w0hDiAO4A0iDiEO4Q0jDiIO4g0lDiMO4w0qDiQO5A0kDiUO5g0mDicO5w0nDigO6Q0pDioO6A0oDikO9w0xDvkN9w34DTIO9g35DTMO9g0wDvoN+g00DvsN+w01DvwN/A02DgUO+A39DTcO/Q3+DTgO/g3/DTkO/w0CDjwOAg4DDj0OAw4EDj4OBA4MDkYOBQ4/DgYOBg5ADgcOBw5BDggOCA5CDgkOCQ5DDgoODQ4LDkUODA4NDkcODw5JDg4OCw4ODkgOCg5EDg8O+Q0xDjMO9w0yDjEO9g0zDjAO+g0wDjQO+w00DjUO/A01DjYOBQ42Dj8O+A03DjIO/Q04DjcO/g05DjgO/w08DjkOAg49DjwOAw4+Dj0OBA5GDj4OBg4/DkAOBw5ADkEOCA5BDkIOCQ5CDkMOCg5DDkQODA5HDkYODQ5FDkcODg5JDkgOCw5IDkUODw5EDkkOCAPMAs0CPQPSAtECPgPUAtICPwPRAtMCBwPTAswCQAPVAtQCQQPWAtUCQgPYAtYCRQPZAtgCRgPbAtkCSAMKC9sCBwPMAggDCAPNAoIDPgNAA9QCPgPSAj0DBwM/A9MCPwM9A9ECQANBA9UCQQNCA9YCQgNFA9gCRgPZAkUDRgNIA9sCSANaCwoLggPNAl0DgwNdA14DhANeA18D8gNfA2MD8wNjA2QD9ANkA2UD9wNlA2gD+ANoA2kD+QNpA2oD/gNqA2wD/wNsA20DAARtA28DWAxvAzgMggNdA4MDgwNeA4QDhANfA/ID8gNjA/MD8wNkA/QD9ANlA/cD9wNoA/gD+ANpA/kD+QNqA/4D/gNsA/8D/wNtAwAEAARvA1gMWgsLCwoLWwsNCwsLXgsOCw0LXwsSCw4LagsTCxILawsUCxMLbAsVCxQLbQsWCxULbgsXCxYLbwsaCxcLuAsbCxoLuQtIDBsLWgtbCwsLWwteCw0LXgtfCw4LXwtqCxILagtrCxMLawtsCxQLbAttCxULbQtuCxYLbgtvCxcLbwu4CxoLuAu5CxsLWQw4DDkMWgw5DDwMWww8DD0MXww9DEIMqwxBDEoMXAxEDD8MXQw/DEAMXgxADEEMYAxCDEMMYQxDDEQMqQxJDEgMqgxKDEkMWAw4DFkMWgxZDDkMWgw8DFsMWww9DF8MYQxEDFwMXAw/DF0MXgxdDEAMXgxBDKsMXwxCDGAMYAxDDGEMuQupDEgMqQyqDEkMqgyrDEoM+QL4AnsD9gJ8A/gC9gL4AvwC9gL8AvoC+QL9AvgC+QL3AvsC9wJ9A/sC+AL9AvwC+QL7Av0C/gICA/8C/wICAwMD/wIDAwADAAMEAwEDAAMDAwQDAQMEAwUD9gIGA4UDBgP+AoYD/gL/AocDAAMBA4IDAQMHAwgD/wIAA4gDAAOCA4MDAQMIA4IDBgMJA/4C9gL6AgYDBgP6AgkD/gIJAwIDAQM3Az8DNwM4Az4DOANAAz4DOQNDA0IDOAM5A0EDOANBA0ADOQNCA0EDNwM6AzgDNwMFAzoDOAM6AzsDAQMFAzcDOAM7AzkDOQM8A0MDOQM7AzwDQwM8A0kDNwM+Az0DNwM9Az8DAQM/AwcDQwNEA0UDQwNFA0IDRANGA0UDRANHA0YDRwNYC1oLRwNIA0YDRwNaC0gDQwNJA0QDRANKA0cDRANJA0oDRwNLA1gLRwNKA0sDWAtLA2AL9wJ5A3gD+QJ6A/cC9wJ6A3kD+QJ7A3oD+AJ8A3sD9wJ4A30DeAN5A34DeQN6A38DeAN+A30DeQN/A34DegN7A4ADewN8A4EDegOAA38DewOBA4AD9gKFA3wDBgOGA4UD/gKHA4YDAAODA4kD/wKIA4cDAAOJA4gDgwOEA4kDfAOFA4oDfAOKA4EDhQOGA4sDhgOHA4wDhQOLA4oDhgOMA4sDhwOIA40DhwONA4wDiAOJA44DiAOOA40DhAPyA4kD8gPzA4kD8wP0A/UD8wP1A4kD9QP0A/cD9QP3A/YD9wP4A/YD+AP5A/oD+QP+A/oD+AP6A/YDiQP1A/sD9QP2A/wDiQP7A44D9QP8A/sD9gP6A/0D+gNdBGME9gP9A/wD+gNjBP0D/gNdBPoD/gP/A10E/wNeBF0E/wMABF4EXgQABF8EAARYDF8EXwRYDGgMXQReBGUEXQRlBGMEXgR3BGUEXgRfBHcEXwRoDG0MXwRtDHcEWAtZC1oLWQtcC1sLWQtbC1oLXAteC1sLXAtdC14LXwtdC2QLXgtdC18LWAtgC1kLWQthC1wLWQtgC2ELXAtiC10LXAthC2ILXQtiC2MLXwtkC2oLZAtrC2oLZAtlC2sLZQtsC2sLZQtmC2wLbAtmC20LZguwC24LXQtjC2QLZAtnC2ULZAtjC2cLZQtnC2gLZQtoC2YLZgtpC7ALZgtoC2kLsAtpC7QLbQtmC24LsAtvC24LsAu4C28LsAu0C7ELsQu1C7ILsQu0C7ULsgu1C7YLsgu2C7MLswu2C7cLsAu5C7gLsAuxC60MsQuyC68MsguzC64Mswu6C7AMugu8C7oMswu3C7oLugu7C7wLugu3C7sLvAu7C8ALvAu9C7kMvQu+C7YMvgu/C7gMvAvAC70LvQvAC8ELvQvBC74LvgvCC78LvwvDC7cMvgvBC8ILvwvCC8MLWAxZDGkMWAxpDGgMWgxpDFkMWgxqDGkMWwxfDGsMWgxbDGoMWwxrDGoMXgyrDKwMXwxgDGIMYAxhDGMMXwxiDGsMYAxjDGIMYQxcDGMMXgxkDF0MXAxdDGQMXgysDGQMXAxkDGMMawxiDGUMYgxjDGYMawxlDHwMYgxmDGUMYwxkDGcMZAysDLEMYwxnDGYMZAyxDGcMaAxpDG8MaAxvDG0MaQx5DG8MaQxqDHkMagxrDHwMagx8DHkMsAutDLkLqQysDKoMuQutDKkMqgysDKsMsQuvDK0MsguuDK8MswuwDK4Mugu6DLAMsAy6DL8MsAy/DLUMqQytDKwMrQyvDLQMrQy0DLIMrAytDLIMrAyyDLEMrgyzDK8MrgywDLUMrwyzDLQMrgy1DLMMvQu2DLkMvgu4DLYMvAu5DLoMvwu3DLgMuAy9DLYMtwy8DLgMtgy9DLsMtwzDC7wMuAy8DL0MuQy+DLoMuQy2DLsMuQy7DL4Mugy+DL8MywHRAc0BywHSAdEBzQHRAdMBywHMAdIBzAHPAdUBzAHVAdIBzQHTAc4BzgHUAdcBzgHTAdQBzwHQAdYBzwHWAdUB0AHkAdYB1wHjAdwB2AHZAeUB1wHUAeMB2AHlAeQB3AHjAegB0AHYAeQB2gHmAdsB2wHmAecB3AHoAe8B2QHdAekB2QHpAeUB7wHoAfUB2wHnAeAB3QHeAeoB3gHfAesB3wHwAfYB4AHsAeEB4QHtAeIB8AHiAe4B3QHqAekB4AHnAewB3gHrAeoB3wH2AesB8AHuAfYB4QHsAe0B4gHtAe4B7wH1AfEB8QH1AfcB8QH3AfIB8gH3AfgB8gH4AfMB8wH5AfQB8wH4AfkB9AH5AfoB+wH8Af0B+wE8AvwB/QH8Af4B/QH+AT0C/wE+AgEC/wEBAgACAAICAm0CAAIBAgICBAIKAgMCBAILAgoCAwIKAgkCBQILAgQCBQIGAgwCBgIPAhECBQIMAgsCBgIRAgwCAwIJAgcCBwINAtoBBwIJAg0CCAIOAhcCCAIgAg4CDwIQAhICDwISAhECEwIUAh4CFQIfAhQC2gENAuYBEwIeAh0CFAIfAh4CFgITAh0CCAIWAiACFwIhAhgCGAIiAhkCGQIjAhsCFgIdAiACFwIOAiECGAIhAiICGQIiAiMCGwIjAiUCFQIaAiQCFQIkAh8CGgIwAiQCGwIlAhwCHAImAiwCHAIlAiYCLAImAjECEAInAikCEAIpAhICJwIoAioCKAI1AjgCJwIqAikCKAI4AioCGgIrAjACKwIuAjMCKwIzAjACLAIxAi0CLQIyAi8CLQIxAjICLgL0AfoBLgL6ATMCLwI0AjcCLwIyAjQCNwI0AjoCNQI2AjkCNQI5AjgCNgI6AjkCNgI3AjoC+wE7AjwCOwJAAjwCPQL+AT4CPQI+Av8BPwJCAkACOwI/AkACPwJBAkICQQJwAkICQQJvAnACQwJuAkQCQwJEAkUCRQJEAkcCRQJHAnECRgJIAkkCSQJIAkwCRgJ0AkgCSQJMAkoCSgJMAk0CSgJNAlICSwJQAk4CSwJPAlACUgJNAlQCUQJSAlQCUQJUAlMCUQJTAlUCVQJTAlcCdwJVAlcCVgJYAlkCVgJ6AlgCWQJdAloCWQJYAl0CWgJdAl4CWgJeAlsCWwJfAlwCXAJgAmECWwJeAl8CXAJfAmACYQJgAmcCYwJpAmQCYgJoAmMCYQJnAmICYwJoAmkCYgJnAmgCZAJqAp4CZAJpAmoCZgJsAmUCZQJsAmsCQwJtAm4CbQICAm4CbwJxAnICbwJyAnACcQJHAnICRgJzAnQCSwJOAnUCdQJOAnYCTwJ1AnYCTwJ2AlACcwJ4AnQCcwJ3AngCdwJXAngCVgJ5AnoCewJ/AnwCfAJ/AoACewJ9AoECfQKFAo8CewKBAn8CfQKPAoECfAKAAn4CfgKCAokCfgKAAoICiQKCApMCeQKDAoQCeQKEAnoChQKGApAChgKHApEChwKKApQChQKQAo8ChgKRApAChwKUApECiAKSAosCiQKTAogCigKLApUCiAKTApICigKVApQCiwKSApUCjAKNApcCjAKWAo4CjQJlAmsCjgKYAtwCjAKXApYCjgKWApgCjQJrApcC3AKYAuECmgLkApwCgwKZApsCgwKbAoQCmQKaApwCmQKcApsCnQKeAqACngJqAqACZgKdAp8CZgKfAmwCnQKgAp8CoQKiAqMCoQLpAqICowKiAqQCowKkAuoCugK9ArsCugIOA70CuwK+ArwCuwK9Ar4CvAK+Ar8CvAK/AsACwAK/AsICwALCAsECwQLCAsMCwQLDAiYDJgPDAisDxAIwA8UCxALFAsAKwArFAsYK3ALhAt0C3QLiAt4C3QLhAuIC3wLeAuMC3wLkApoC3gLiAuMC3wLjAuQC4ALlAugC4ALnAuUC4ALmAucC6ALlAukCoQLoAukC5gLvAucC6gKkAusC6gLrAuwC5gLuAu8C7ALrAu0C7ALtAu4C7gLtAu8CDgMPA70CCgMMAwsDCwMMAw0DDgMkAw8DDgMiAyQDCgMQAxkDEAMSAxsDCgMZAwwDEAMbAxkDCwMNAxEDEQMaAxYDEQMNAxoDFgMaAx8DEgMTAxwDEwMUAx0DFAMXAyADEgMcAxsDEwMdAxwDFAMgAx0DGAMVAx4DFgMfAxUDFwMYAyEDFQMfAx4DFwMhAyADGAMeAyEDIgMjAyUDIgMlAyQDJgMrAygDJwMvAywDKAMtAykDKAMrAy0DKQMtAy4DKgMpAy4DKgMvAycDKgMuAy8DIwMnAywDIwMsAyUDMAMxA8UCMAMxCzEDwArGCsEKwQrHCsIKwgrICsMKwQrGCscKwgrHCsgKwwrJCsQKzQrFCssKxArKCsUKwwrICskKxArJCsoKzQrLCtIKxQrKCssKzQrSCswKzArSCtEKzArRCtYKzgrPCtQKzwrQCtUKzgrUCtMKzwrVCtQK0ArWCtgK1grRCtgK0ArYCtUK1wpKC9kK1wrZCtwK2grbCkwLTAvbCk8L3ArZCuAK2grhCtsK2grdCuEK3ArgCt0K3QrgCuEK3griCuQK3grjCuIK3grfCuMK3wrsCuMK5ArrCucK5AriCusK5wrrCu4K3wrlCuwK5QrmCu0K5QrtCuwK5wruCugK6ArvCvIK6QrzCv4K6AruCu8K6Qr+CvAK5grpCvAK6grxCvQK5grwCu0K8wr1CgAL8gr9CvgK8grvCv0K8woAC/4K9wr0Cv8K9Qr2CgEL9woCC/sK9ArxCv8K9QoBCwAL9wr/CgIL+woCCwYL+AoDC8QL+Ar9CgMLxAsDC8gL9gr5CgQL+Qr6CgUL+woGC/wK/AoHC/oK9goECwEL+QoFCwQL+goHCwUL/AoGCwcLIAsoCyELIAsiCyoLIAsqCygLIQspCyULIQsoCykLJQspCy0LIgsjCysLIwskCywLJAsyCzwLIgsrCyoLIwssCysLJAs8CywLJQstCycLNgsmCy4LJwsvCyYLJwstCy8LJgsvCy4LNgsuC0ALMAMwCzELMAtICzELMgs1Cz8LMws9CzcLMws0Cz4LMgs/CzwLMws+Cz0LNAvTCj4LNws9C0ELNQs2C0ALNQtACz8LNAvOCtMKNwtBCzgLOAtCCzkLOQtDCzoLOAtBC0ILOQtCC0MLRws7C0ULOgtECzsLRwtFC0kLOgtDC0QLOwtEC0ULMAtGC0gLRgtHC0kLRgtJC0gLSgtLC9kKTQtQC04LTgtQC1ELSgt9C0sLTAtPC3ALTQt3C1ALTgtRC3ILTQtxC3cLcAtPC3YLcgtRC3gLSgt8C30LcAt2C3ELcQt2C3cLcgt4C3wLcwt5C34Lcwt6C3kLcwt0C3oLdAt1C3sLdAt7C3oLdQuSC3sLfAt4C30LfguHC38Lfgt5C4cLfwuHC4gLdQuQC5ILfwuIC+oKgAuBC4oLlAubC4EL6gqIC/EKgAuKC4kLgQubC4oLgguLC4QLgwuAC4kLgguDC4wLhAuNC4ULhQuOC4YLgguMC4sLgwuJC4wLhAuLC40LhQuNC44LhguOC48LkAuRC5MLkAuTC5ILkQuiC6YLkQumC5MLlAuVC5wLlAucC5sLhguPC5YLlgudC5cLlguPC50LlwudC54LlQuYC58LlQufC5wLlwueC5kLmQugC5oLmQueC6ALmgugC6ELogujC6cLogunC6YLowuoC6cLowukC6gLpAulC6kLpAupC6gLxAvIC8ULxQvIC8kLxQvJC8YLxgvKC8cLxgvJC8oLxwvKC8sLzAvnC80LzAvNC9ALzgvPC+gL6AvPC+sL0AvNC9ILzgvTC88LzgvRC9ML0AvSC9EL0QvSC9ML1Av3C9UL1AvVC9YL1gvVC9cL1gvXC/gL2Av5C9oL2AvaC9wL3AvaC94L3AveCwMMmAvgC+IL4AvHC8sLmAviC58L4AvLC+ILmguhC+EL4QvjC+QL4QuhC+ML5AvjC+ULpQvkC+ULpQvlC6kLzAvmC+cL5gv1C+cL6QvsC+oL6gvsC+0L6AvrC+4L6QvvC/IL6QvyC+wL7gvrC/EL6gvtC/AL5gv0C/UL7gvxC+8L7wvxC/IL8AvtC/ML8AvzC/QL9AvzC/UL1Av2C/cL9gv6C/sL9gv7C/cL+AvXC/kL+Av5C9gL+gvbC/sL+gvZC9sL2Qv9C9sL2Qv8C/0L/AsCDAMM/AsDDP0L3AsDDAIM3Qv+CwAM/gv/CwEM3QsADN8L/gsBDAAMdg16DXUNdQ15DXcNdQ16DXkN3QvfC3YNdg3fC3oNdw17DX0Ndw15DXsNfg2EDXgNeA18DacNeA2EDXwNfQ2DDYANfQ17DYMNfg1/DYUNfg2FDYQNgA2GDYENgg2KDZENgA2DDYYNgQ2GDYcNgg2RDYgNfw2CDYgNfw2IDYUNgQ2HDYkNiQ2QDYsNiQ2HDZANiw2QDZINig2MDZMNjA2NDZQNig2TDZENjA2UDZMNiw2SDY4Njg2VDY8Njg2SDZUNjQ2PDZYNjQ2WDZQNjw2VDZYNlw3KDZgNlw2YDZsNmQ2aDU0OTQ6aDVAOmQ2eDZoNmw2YDZ0NmQ2cDZ4Nmw2dDZwNnA2dDZ4N/wulDakNpQ2mDaoN/wupDQEMpQ2qDakNpg2uDaoNpw2rDagNpw18DasNqA2rDawNqA2sDa8Nrw2sDbINpg2tDa4NrQ24Da4Nrw2yDbANsA2yDbMNsA2zDbENsQ20DbsNsQ2zDbQNuw20Db8NrQ21DbgNtQ25DbgNtQ22DbkNtg23DboNtg26DbkNuw2/Db0NvQ3BDbwNvQ2/DcENvA3BDcANvA3ADb4Nvg3CDcUNvg3ADcINxQ3CDcgNtw3DDcYNww3EDccNtw3GDboNww3HDcYNxA3FDcgNxA3IDccNlw3JDcoNTg5RDk8OTw5RDlIOTQ5QDlMOTg5XDlEOTw5SDlUOyQ1aDsoNyQ1ZDloOTg5UDlcOUw5QDlYOVQ5SDlgOUw5WDlQOVA5WDlcOVQ5YDlkOWQ5YDloOTANUA04DTANOA48DTQNPA1EDUQNPA1UDjwNOA5IDTQOTA08DTANQA1QDUgNWA1MDUQNVA5UDUwNXA5cDUwNWA1cDUgObA1YDUAOYA50DUAOdA1QDTQOQA5MDjwOSA5ADkAOSA5MDkQOUA58DkQOeA5QDUgOWA5sDlQOaA5YDlQNVA5oDlwNXA5wDlgOaA5sDlwOcA5gDmAOcA50DkQOZA54DmQOpA54DnwOiA6UDnwOUA6IDoAOjA6sDoAOoA6MDpQOoA6ADpQOiA6gDpgOkA6kDmQOmA6kDoQOkA6YDoQOnA6oDoQOqA6QDpwOxA6oDqwOtA68DqwOjA60DrAOuA7MDrAOyA64DrwOtA7EDpwOvA7EDrAOwA7IDsAPfA7IDswO5A78DwwPaA7QDtgO0A7oDswOuA7kDvwO5A9YDtAPaA7oDtgO6A7wDtgO8A7UDtQO7A7cDtwO9AwEEuAMCBAkEtwO7A70DtQO8A7sDuAMJBL4DvwPWA8IDwAPXA8EDwQPYA8YDwgPZA8MDwAPEA9sDxAPFA9wDxgPdA8cDxwPeA80DwgPWA9kDwAPbA9cDwQPXA9gDwwPZA9oDxAPcA9sDxQPgA9wDxgPYA90DxwPdA94DsAPIA98DyAPrA98DxQPJA+ADyQPLA+IDywPMA+MDzAPOA+UDzQPkA84DygPPA+YDygPhA9EDzwPQA+cD0AO4A74D0QPoA9ID0gPpAw8EyQPiA+ADygPmA+EDywPjA+IDzAPlA+MDzQPeA+QDzgPkA+UDzwPnA+YD0QPhA+gD0AO+A+cD0gPoA+kDDwTpAxsEyAPUA+sD1APVA+wD1QPTA+oD1APsA+sD1QPqA+wDAgQBBAgEBAQRBB0EAQS9AwgEAgQIBAkEAwQKBAUEBAQLBAMEJwQFBAwEBgQHBA4EBQQKBAwEAwQLBAoEBAQdBAsEJwQMBDEEBgQOBA0EDwQbBBAEEAQcBNMDEQQSBB4EEgQTBB8EEAQbBBwE0wMcBOoDEQQeBB0EEgQfBB4EEwQgBB8EEwQUBCAEBgQNBBUEFQQhBBYEFgQiBBcEFAQkBCAEFQQNBCEEFgQhBCIEFwQiBCMEFAQYBCQEGAQZBCUEGQQ+BE8EGgQmBD8EGAQlBCQEGQRPBCUEGgRRBCYEPwQmBFAEJwQxBCkEBwQoBDIEKAQrBDUEKQQzBCoEKwQsBDYEKQQxBDMEBwQyBA4EKAQ1BDIEKgQzBDQEKwQ2BDUEKgQ0BC8ELAQtBDcELQQuBDgELwQ5BDAEMAQ6BGAELwQ0BDkELAQ3BDYELQQ4BDcEMAQ5BDoEFwQjBDsEOwRMBDwEPARNBD0EOwQjBEwEPARMBE0EPQRNBE4EPgRBBFIEPwRQBEMEGgRABFEEQQRCBFMEQwRUBEQEQARFBFYEPgRSBE8EQwRQBFQEQARWBFEEQQRTBFIERARUBFUELgRGBFcERgRIBFkEPQROBEcERwRYBEgELgRXBDgERgRZBFcERwROBFgESARYBFkEQgRKBFsERARVBEkERQRJBFoESwRcBEoEQgRbBFMERQRaBFYESQRVBFoESgRcBFsESwRwBFwEYARkBGgEYAQ6BGQEaARkBG4EYQRsBGYEYQRmBHQEaARuBGkEaQRvBGsEagRrBHEESwRqBHAEaQRuBG8EawRvBHEEagRxBHAEYgRnBG0EbARyBGYEbQRnBHMEbARtBHMEbARzBHIEYgR1BHkEYgR5BGcEdARmBHgEdAR4BHUEdQR4BHkEdgR8BHoEdgR7BHwEdgR6BHYMbAxuDHAMcAxuDHMMbAx3DHsMbAx7DG4Mdgx6BHoMcQx0DHIMcgx0DHUMewSGDHwEcAxzDH4Mcgx1DIAMcQx/DIQMcQyEDHQMfgxzDIMMgAx1DIUMewSBDIYMdgx6DHcMdwx6DHsMeAx9DIgMeAyHDH0MiAx9DIsMfgyDDH8MfwyDDIQMgAyFDIEMgQyFDIYMeAyCDIcMggyPDJMMggyTDIcMiAyLDI4MiQyMDIoMigyMDI0MjgySDIkMkAyUDI8MjgyLDJIMiQySDIwMjwyUDJMMigyNDJwMkAyRDJUMkAyVDJQMnAyNDJ8MlgyZDJcMlwyaDJ0MlgyfDJkMlwyZDJoMmAyhDJsMlgycDJ8MnQyaDKAMkQydDKAMkQygDJUMmAyeDKEMmAybDMgMwAzBDMIMwgzBDMUMwAzJDM0MyAybDMwMwAzNDMEMwwzGDMQMxAzGDMcMngzZDKEMwgzFDNAMxAzHDNIMwwzRDNcMwwzXDMYM0AzFDNYM0gzHDNgMngzTDNkMyAzMDMkMyQzMDM0MygzODMsMywzPDNQMygzbDM4MywzODM8M0AzWDNEM0QzWDNcM0gzYDNMM0wzYDNkMygzVDNsM1AzPDNoM1QzgDOIM1QziDNsM3AzaDN4M3AzeDOQM5AzeDOYM1AzaDNwM3QzfDOAM4AzfDOIM3QzhDOMM3QzjDN8M4QzpDO0M4QztDOMM5AzmDOkM5QznDPcM5QzvDOcM6AzsDOsM6QzmDO0M6AzqDO4M6AzuDOwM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gQqDCoIKggqDCoQKgwqFCoQKhAqFCoYKhQqHCoYKhgqHCogKhwqJCogKiQqKCogKiQqLCooKigqLCowKjAqLCo0KjgqMCo0KjgqNCo8KjgqPCpAKkAqPCpEKkAqRCpIKkgqRCpMKkgqTCjUNNQ2TCjYNNQ02DXMNcw02DXQNWg1cDV0NWg1dDVsNXA1gDWENYQ1dDVwNYA1eDV8NZA1fDV4NXw1hDWANZA1eDWUNYg1lDV4NcQ1lDWMNYg1jDWUNaA1wDWYNZg1nDWkNaA1yDXANaA1mDWkNcw10DWoNag10DWsNag1rDW0NbA1tDW8NZw1sDW4Nbg1sDW8Nbg1pDWcNbQ1rDW8NYw1wDXINcQ1jDXINXQUQBQ4FXgURBRAFEQVeBRIFXwUVBRIFYAUWBRUFYQUYBRYFYgUZBRgFYwU/BRkFZAUrBR0FZQUdBR4FZgUeBR8FZwUfBSAFaAUgBSEFaQUhBSMFaQUjBScFaQUnBSYFagUmBSgFawUOBSsFbAUoBSwFbQUsBS4FbgUuBS8FbwUvBTAFcAUwBTsFcQU7BTwFcgU8BT0FcwU9BT4FdAVABT8FdQVBBUAFdgVDBUEFeQVIBUIFdwVEBUMFeAVFBUQFeQVCBUUFegU+BUYFewVGBUcFfAVHBUgFawVdBQ4FXQVeBRAFXgVfBRIFXwVgBRUFYAVhBRYFYQViBRgFYgVjBRkFZQVkBR0FZgVlBR4FZgUfBWcFZwUgBWgFaAUhBWkFaQUmBWoFagUoBWwFawUrBWQFbAUsBW0FbQUuBW4FbgUvBW8FbwUwBXAFcAU7BXEFcQU8BXIFcgU9BXMFcwU+BXoFYwV0BT8FdAV1BUAFdQV2BUEFfAVIBXkFdgV3BUMFdwV4BUQFeAV5BUUFegVGBXsFfAV7BUcFZgVnBWgFZgVpBWUFZQVqBWQFZgVoBWkFZQVpBWoFZAVqBWwFawVtBV0FXQVuBV4FawVkBWwFawVsBW0FXQVtBW4FXgVvBV8FXgVuBW8FXwVvBXAFXwVwBWAFYAVxBWEFYAVwBXEFYQVxBXIFYQVyBWIFYgVzBWMFYgVyBXMFYwVzBXoFYwV6BXQFdAV7BXUFdAV6BXsFdQV8BXYFdgV8BXkFdQV7BXwFdgV5BXcFdwV5BXgFKRHVENQQKhHYENUQKxHZENgQLBHbENkQLRHcENsQ3BAtEd0Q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eAA+AD0AeQA/AD4AegBBAD8AQQB6AEUAewBWAEIAfABEAEMAfQBCAEQAfgBGAEUAfwBHAEYAgABDAEcAgQAyAEsAggBLAE4AgwBOAE8AhABPAFEAhQBRAFIAhgBSAFUAhwBVAFYAaABpACYAagAoAGsAawApAGwAaAAlAGoAbAAqAG0AbQAsAG4AbgAtAHMAbwAuAGkAbwBwAC8AcAByADEAcgBxADAAcwAyAIEAcQB0ADkAdAB1ADoAdQB2ADsAdgB3ADwAdwB4AD0AeAB5AD4AeQB6AD8AewBCAH0AgAB8AEMAfAB9AEQAegB+AEUAfgB/AEYAfwCAAEcAgQBLAIIAggBOAIMAgwBPAIQAhABRAIUAhQBSAIYAhgBVAIcAewCHAFYAagBrAGwAaABuAGkAaABqAG0AagBsAG0AaABtAG4AaQBuAHMAbwBpAHMAbwCBAHAAcACCAHIAbwBzAIEAcACBAIIAcgCDAHEAcgCCAIMAcQCDAIQAcQCEAHQAdACFAHUAdACEAIUAdQCFAIYAdQCGAHYAdgCHAHcAdgCGAIcAdwCHAHsAdwB7AHgAeAB7AH0AeAB9AHkAeQB8AHoAeQB9AHwAegB8AIAAegCAAH4AfgCAAH8ArgCXAJUAsACWAJcAsQCZAJgAsQCVAJkAsgCYAJoAswCaAJsAtACbAJwAtQCcAJ0AtgCdAJ4ArwCfAJYAtwCgAJ8AoQC4AKIAuQAJCqIAuAChAKAAugCeAKkAuwCpAKoAvACqAKwASwqsACMKrgCwAJcAsACvAJYAsQCYALIArgCVALEAsgCaALMAswCbALQAtACcALUAtQCdALYArwC3AJ8AuACgALcAuAC5AKIAuQA+CgkKtgCeALoAugCpALsAuwCqALwAvACsAEsKsQCyALMAsQCzALQArgCxALQArgC0ALUArgC1ALAAsAC2AK8AsAC1ALYArwC6ALcAuAC3ALsArwC2ALoAtwC6ALsAuAC8ALkAuQBLCj4KuAC7ALwAuQC8AEsKPgoKCgkKPwoLCgoKPwoMCgsKQAoNCgwKQQoOCg0KSAooChcKQgoPCg4KQwoQCg8KRAoTChAKEwpEChQKRQoVChQKRgoWChUKSQoXChgKSgoYChkKRwoZChYKTAojCiQKTQokCicKTgonCigKPgo/CgoKPwpACgwKQApBCg0KQQpCCg4KQgpDCg8KQwpEChAKRApFChQKRQpGChUKRgpHChYKSAoXCkkKSQoYCkoKRwpKChkKSwojCkwKTAokCk0KTQonCk4KTgooCkgKPgpMCj8KPwpNCkAKPgpLCkwKPwpMCk0KQApOCkEKQQpICkIKQApNCk4KQQpOCkgKQgpJCkMKQgpICkkKQwpJCkoKQwpKCkQKRApHCkUKRApKCkcKRQpHCkYK"],textes:["4AXRBqgM4AU7B6gMDwbCBqgMPQa3BqgMDgYmB6gMOgYWB6gMbAaxBqgMZQYNB6gMjgYJB6gMaAaCB6gMmQZ4B6gMmgavBqgMsgYNB6gMzQYXB6gM3QYoB6gMvgZtB6gM1AZhB6gM3wZSB6gM8Aa4BqgM4wY+B6gMLAfWBqgMUAcHB6gMXAdNB6gMUweEB6gMyge4BqgMQQi4BqgMsQgVB6gMAAkVB6gM/gW0B6gM5AXcB6gM3AUQCKgM6AVRCKgMKQaXB6gMTgYZCKgMCwaACKgMRAadCKgMXAb7B6gMcQbxB6gMkQboB6gMUQYICKgMUwYwCKgMYwZACKgMfwZJCKgMxgbdB6gMpgZMCKgMyQZKCKgMkganCKgMugamCKgMDAfJB6gM7gZDCKgMFAc4CKgMOQesB6gMPAcoCKgM5AahCKgMDweZCKgMPAePCKgMygeeCKgMQQgcCKgMaQieCKgM2AiaB6gMcAm4BqgM5wm4BqgMKAq4BqgMpgq4BqgMxQoRB6gM5AprB6gMaQtrB6gMpwu4BqgMiQsRB6gMJQy4BqgMZgy4BqgM4wy4BqgM4wxwB6gMBw1wB6gMIg1tB6gMOA1jB6gMSg1PB6gMXA0xB6gMlw24BqgMrw2BB6gMxA1nB6gMcAkcCKgMRwmeCKgM5wmeCKgM3AqeCKgMJwssCKgMcQueCKgMZgyeCKgM4wzHB6gM4wxDCKgMGA3HB6gMGA1DCKgMJQ2eCKgMOg3KB6gMUA3VB6gMXQ3pB6gMUA01CKgMOg1ACKgMYg0GCKgMXQ0iCKgMgQ2bB6gMmg2SB6gMqg2uB6gMeQ2WCKgMsg1+CKgM2Q1CB6gMHQ64BqgMsQ64BqgMLg+4BqgMERC4BqgMjhC4BqgMjhBhB6gM4RBhB6gMMxFrB6gM+RG4BqgMyA3JB6gM2Q3sB6gM3w0YCKgM1A1UCKgMDw4/CKgMDw6eCKgMsQ4/CKgMLg8/CKgM0A8/CKgM0A+eCKgMjhC8B6gMjhBDCKgMERCeCKgM0xC8B6gM0xBDCKgM9BDAB6gMDBHNB6gMGxHjB6gMDBEyCKgM9BA/CKgMIBEACKgMGxEcCKgM4RCeCKgMMxGUCKgMbxGKB6gMbxF1CKgMlBG8B6gMoREACKgMlBFDCKgM+RGeCKgMSA1gE6gMiQ2RE6gMSA1bFKgMiQ3KE6gMiQ37E6gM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bRujIqgMdxu3IqgMCBvqIqgMHBvoIqgMEBseI6gMKRvhIqgMMBvWIqgMQBsZI6gMYRsLI6gMdBvzIqgMexvRIqgMnhsGIqgMyRsGIqgMEhw9IqgMEhx9IqgMEhyzIqgMyRseI6gMEhznIqgMkBwGIqgMkBw9IqgMhRx9IqgMhRyzIqgMjBznIqgMjBweI6gM1xxCIqgM7hweIqgM0Bx2IqgMEx0IIqgMIx1FIqgMMh05IqgMGx1YIqgMGB12IqgM0BweI6gMGB0eI6gMSB0BIqgMSB02IqgMXx05IqgMfh0IIqgMbh1FIqgMdh1YIqgMeR12IqgMox0eIqgMuh1CIqgMwR12IqgMeR0eI6gMwR0eI6gMCB4GIqgMUB4GIqgMUB5wIqgMZB5wIqgMUB6iIqgMCB4eI6gMUB7qIqgMlR5MIqgMdB5uIqgMgB5oIqgMix5dIqgMbh6iIqgMgh6kIqgMqx6JIqgMjx6qIqgMlh61IqgMmR7GIqgMuB4GIqgMuR6DIqgM0R5rIqgMxR56IqgMwx6UIqgM0x6jIqgM3R5WIqgM3R63IqgMbh7qIqgMgh7oIqgMdh4eI6gMjx7hIqgMlh7WIqgMph4ZI6gMxx4LI6gM4R7RIqgM2h7zIqgMBB8GIqgM","AAACAAQAAAAEAAEAAgAFAAQAAgADAAUAAwAHAAUAAwAGAAcABgALAAgABgAIAAcACwAMAAgACwASAAwADAASAA0ADQAUAA4ADQASABQADgAUABUADgAVABMAEAARADMAEwAWABEAEQAXADMAEwAVABYAEQAWABcAGAAZADkAGgAbADsAHgAdACcAHgAhAB8AHQAcACcAHAAgACQAHAAkACcAHgAnACEAHwAoACIAHwAhACgAKQAjACIAKAApACIAIAAJACUAIAAlACQACQAKACYACQAmACUAKQAqACMAKgAsAC4ACgArACYACgAPACsADwAQADAADwAwACsALAAtAC8ALQAxADUAKgAuACMALgAsAC8ALQA1AC8AEAAzADAAMQAyADYAMgA3ADYAMgA0ADcAMQA2ADUAGAA5ADgAOQA6ADgAOQAaADsAOQA7ADoAGwBRADsAPAA9AFEAPgA/AEAAPgBAAFQAQABEAEEAQQBEAEIAQgBEAEUAQwBFAEQARgBHAEgARgBIAFgASwBMAGQATABNAGUATABlAGQATQBOAGkATQBPAGUATQBQAE8ATQBpAFAAOwBRAFIAUQA9AFMAUQBTAFIAQABBAFQAQQBVAFQAQgBWAFUAVQBWAFQAQgBFAFYARgBYAFcAVwBYAFkASABJAFgAWABJAFoASQBKAFoASgBLAF0ASgBdAFoAWQBbAFwAWwBhAFwAVwBZAFwASwBkAF0AXQBkAF4AXgBkAF8AYQBgAGcAYABjAGgAXwBkAGYAXwBzAGIAXwBmAHMAYgBzAHQAYgB1AGMAYABoAGcAYwB1AHYAYgB0AHUAYwB2AGgAYQBnAFwATgBqAGkAawBsAHkAbQBuAG8AbwBwAIAAcABxAIIAcgA0ATUBcgA1AVgBdwB5AHgAeAB5AHwAeQBsAHoAeQB6AHwAegB7AHwAbQBvAH8AfwBvAH0AfwB9AH4AfwB+AIkAbwCAAH0AcACCAIAAfgCBAIkAgQCGAIkAcQCDAIIAgwCLAIQAhgCFAIoAiACMAIUAhgCKAIkAcQCLAIMAhACNAIcAhACLAI0AhwCNAI4AhwCPAIgAhQCMAIoAhwCOAI8AiACPAIwAcgBYAZAAkABYAVkBOAE5AWIBOwFjATkBOQFjAWIBOwE6AT4BOwE8AWMBOwE9ATwBOgE/AT4BOwE+AT0BQAFBAW4BQAFuAW8BQAFCAUEBQQFCAUMBRAFHAUUBRAFGAUcBRgFIAUcBRgFJAUgBSQFLAUgBSQFKAUsBSgFNAU4BSgFOAUsBTQFQAU4BTQFTAVABUAFTAVEBUQGOAVQBUQFTAY4BVAGPAVUBVgFXAZwBVwFVAZABNQE2AVgBNgFaAVgBWQFdAWABNgE3AVoBNwE4AVsBNwFbAVoBOAFiAVsBWwFiAVwBXQFfAWABXwFeAWsBkABZAWABXwFrAWABXAFiAWEBYQFiAWYBYQFnAWQBYQFmAWcBZQFsAV4BXgFsAWsBZAFpAWUBZQFqAWwBZAFnAWgBZAFoAWkBZQFpAWoBQAFvAW0BbQFvAXABbQFwAXcBbgFyAW8BbgFxAXIBcAFzAXcBdAF9AXUBdAF4AX0BeAF5AXoBeAF6AX0BdQF8AXYBdgF+AYEBdQF9AXwBdgF8AX4BfwGCAYEBeQFMAXsBeQF7AXoBTAFPAYMBTAGDAXsBfgF/AYEBfwGAAYIBggGAAYoBTwGEAYMBUgGEAU8BgAGFAYoBhQGGAYsBUgFWAYcBUgGHAYQBVgGcAYcBhgGIAYwBiAGJAY0BhQGLAYoBhgGMAYsBiAGNAYwBVAGOAY8BVQGPAZABVwGRAZwBVwGQAZEBkgGTAaABkgGgAaEBkgGUAZMBkwGUAZUBlgGXAagBqAGYAZkBmAGaAZkBiQGeAY0BiQGdAZ4BkgGhAZ8BoQGiAZ8BoAGkAaEBoAGjAaQBogGmAZ8BogGlAaYBlgGoAacBqAGpAacBqAGZAakBmQGaAa0BmQGtAaoB5AHjAeYBmwHkAeYB4wHlAegBmwHmAfoB4wHoAeYB5QHnAekB5QHpAegB5wHsAekB5wHqAewB6gHrAewB7AHrAe4B6wHtAe4B7QHwAe4B7QHvAfAB8AHvAfEB7wHyAfEB8gHzAfEB9AH1AQsC9AELAgwC9AH2AfUB9QH2AfcBmwH6AasBqwH6AawBrAH7AfgB+AH7AfkBrAH6AfsB/QH8AfkB+wH9AfkB/QH+AfwB/gH/AQAC/wEDAgIC/AH+AQAC/wEBAgAC/wECAgECAwIFAgcCBQIEAggCBAIJAggCBAIGAgkCAwIHAgICBQIIAgcC9AEMAgoCDAINAgoCCwIPAgwCDQIRAgoCCwIOAg8CDQIQAhECkQCSAJQAkQCUAJUAkQCXAJIAkQCVAJMAkwCVAJYAlACbAJUAkwCWAJ0AkgCXAJgAlACaAJsAlgCcAJ0AmQCiAJ4AmQCfAKIAogCgAKEAoAClAKEAogChAKMAogCjAJ4AoQCnAKQAoQClAKcApgCwAKgApgCpAK8ApgCvALAArACrAL8AqwDAAL8AqwCtAMcAqwCuAMAAqwDHAK4ArwCyALAAqACwALEAsgCzALQAsgC0ALAAswCqALUAswC1ALQAqACxALgAsQC2ALgAtgC3ALgArAC6AKoAqgC6ALUAtQC6ALkAuQC6ALsArAC/ALoAuwC6AMEAuwDCALwAvADOAL4AvQC+AMUAuwDBAMIAvADCAM0AvgDOAMMAvgDDAMUAvADNAM4AtwC9AMQAtwDEALgAvQDFAMQArQDGAMcAyQDLAM8AyQDIAMwA2QDaAMoAyADKAMwAyQDMAMsAygDaAMwAzwDTANAA0ADTANEAzwDLANMA0QDTANQA0QDUANIA0gDVANYA0gDUANUA1QDjANcA1gDVANcA4wDmANcA2ADnAOgA2QDdANoA2QDbAN0A2wDcAN0A3ADeAN0A3ADhAN4A3gDhAN8A3wDhAOIA3wDiAPQA3wD0AOAA4AD0APcA4wDkAOYA5ADpAOYA5wDrAOgA5ADqAOkA5ADlAOoA6ADrAO0A6wDsAO0A5QDvAPIA4AD3AO4A7gD6APAA7wDwAPkA7wD5APMA8AD6APkA5QDyAOoA7QDsAPEA7wDzAPIA7gD3APgA7gD4APoA9QD2APsA9gD8APsA9QD9APYA9gD9AP4A/wCuAa8B/wCvAbAB/wCyAa4BrgGyAbMB/wCwAQABAAGwAbEBrwG2AbABrwG1AbYBAAGxAbgBsQG3AbgBtAG6Ab0BtAG9AbkBuQG9Ab4BuwG8Ab8BvQG/Ab4BvQG7Ab8BvwG8AcQBvwHEAcABwQHCAcQBxAHCAcUBxAHFAcABwwHHAcgBwwHIAckBwwHLAccBxwHLAcwBwwHJAcYBxgHJAcoBxgHKAdIByAHQAckByAHPAdABygHRAdIBzQHOAdMBzQHTAdQB0wHXAdQB0wHVAdYB1QHZAdYB0wHWAdcB1gHZAdwB1gHcAdgB2gHfAd4B2wHeAd0B3QHeAeIB3gHfAeAB3gHgAeIB4AHhAeIBAgEDAQoBAQECAQoBBAEOAQUBBQEOAQYBBAEBAQ0BAQEKAQ0BBAENAQ4BBgEPAQcBBgEOAQ8BBwEPARcBBwEXAQgBCAEXAQkBCwEMAQMBAwEMAQoBCwERAQwBCwEQAREBEAETAREBEwESAREBEwEfARIBEgEfARQBCQEXARgBCQEYARkBGAEaARkBGgEcARkBGgEbAR4BGgEeARwBGwEdAScBGwEnAR4BFAEfASABFAEgASEBFAEhARUBFQEkASIBIgEmARYBFQEhASQBIgEkASUBIgElASYBFgEmASkBHQEWASkBHQEoAScBHQEpASgBIwErASwBIwEsAS0BIwEtASoBLAEuAS0BLAEwAS4BLQEvASoBLQEuATIBMAExAS4BLgEzATIBEgIUAhUCEgIVAhYCEgIWAhMCEwIWAhsCEgIXAhQCFQIaAhYCFAIXAhgCFQIZAhoCEwIbAh0CGwIcAh0CHgIfAiACHgIgAiECHgIhAiICIAIlAiECIgIhAiMCIgIjAjkCJQInAigCJwImAikCJQIoAiECJwIpAigCKgIvAiYCJgIvAikCKgIkAjACKgIwAi8CKQIvAisCKwIvAiwCLgI0AiQCLgJAAjQCJAIzAjECJAIxAjACJAI0AjMCLAIvAjICLAIyAjUCLAI1Ai0CLQI1AjYCLQI2Aj8CIwI3AjkCNwI4AjkCOAI6AjwCOgI7Aj0COAI8AjkCLQI/AjsCOgI9AjwCOwI/Aj4COwI+Aj0CQQJCAkMCQQJDAkQCQQJEAkUCQwJIAkQCRQJEAkYCRQJGAlwCSAJKAksCSgJJAkwCRAJIAksCSgJMAksCSQJNAlICSQJSAkwCTQJHAlMCTQJTAlICTAJSAk4CTgJSAk8CUQJXAkcCUQJjAlcCRwJUAlMCRwJXAlYCRwJWAlQCTwJSAlUCTwJYAlACTwJVAlgCUAJYAlkCUAJZAmICRgJaAlwCWgJbAlwCWwJdAl8CXQJeAmACWwJfAlwCUAJiAl4CXQJgAl8CXgJiAmECXgJhAmACZAJlAmYCZAJnAmgCZAJmAmcCZwJpAmgCZAJqAmUCZQJqAmsCZgJtAmcCZgJsAm0CaQJvAmgCaQJuAm8CcAJxAnQCcAJ2AnICcgJ3AngCcAJ0AnYCcwJ0AnECcwJ1AnQCcwJ6AnUCegJ7AnUCcgJ2AncCdwJ5AngCegJ8AnsCegJ9AnwCfQJ+AnwCfQKBAn4CfgKCAn8CfgKBAoICfwKDAoACfwKCAoMCgAKDAoQChAKDAoUChgKHAogChgKIAooChgKKAosCiAKJAooCigKJApECiwKKAowCjAKfAqECiwKMAqECiQKOApECjgKPApICjgKSApECkAKNApgCjwKQApMCjwKTApICkAKYApMCjQKaApgCkgKTApQClAKTApUClQKTApsClQKcApYClwKdAo0ClwKoAp0CjQKZApoCjQKdApkClQKbApwClgKcAp4ClgKeAqYCnwKgAqECoAKkAqECoAKiAqQClgKmAqMCogKjAqUCogKlAqQCowKnAqUCowKmAqcC"],fond:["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sxQfNgAAsxQfNjIAsxRTNgAAsxRTNjIAyxRLNgAAyxRLNjIAzRQZNgAAzRQZNjIA1BT4NgAA1BT4NjIA2RSjNgAA2RSjNjIA3BS2NgAA3BS2NjIA4hRGNgAA4hRGNjIA5RTENgAA5RTENjIA5hQVNgAA5hQVNjIA8xTONgAA8xTONjIA+RRENgAA+RRENjIAABUUNgAAABUUNjIABBXRNgAABBXRNjIABBUANwAABBUANzIAEhVHNgAAEhVHNjIAFxXONgAAFxXONjIAJRVRNgAAJRVRNjIAJhXFNgAAJhXFNjIAMRVgNgAAMRVgNjIAMRW3NgAAMRW3NjIANhUcNgAANhUcNjIANhWjNgAANhWjNjIANxV3NgAANxV3NjIAOBX5NgAAOBX5NjIAXxUzNgAAXxUzNjIAXxXhNgAAXxXhNjIAeBVZNgAAeBVZNjIAeBW7NgAAeBW7NjIAfBWQGiwBfBWQGv4BfBWEHCwBfBWEHP4BgRWKNgAAgRWKNjIAphVcNgAAphVcNjIAqxV6NgAAqxV6NjIArBU9NgAArBU9NjIAtRW9NgAAtRW9NjIAtRX0NgAAtRX0NjIAuRWPNgAAuRWPNjIAwBUmNgAAwBUmNjIAzBXGNgAAzBXGNjIAzhX6NgAAzhX6NjIA1RWdNgAA1RWdNjIA4RUZNgAA4RUZNjIA4RXMNgAA4RXMNjIA5BX9NgAA5BX9NjIA6hWwBCwB6hWwBLoE6hVsBywB6hVsB7oE6hWSEywB6hWSE7oE6hVOFiwB6hVOFroE6hVbNgAA6hVbNjIA7BVkNgAA7BVkNjIA7RVRNgAA7RVRNjIA8RVpNgAA8RVpNjIA9RVKNgAA9RVKNjIA9hXPNgAA9hXPNjIA+hUANwAA+hUANzIA/BVuNgAA/BVuNjIAAhZFNgAAAhZFNjIAAxamNgAAAxamNjIAChbRNgAAChbRNjIADhYANwAADhYANzIADxYUNgAADxYUNjIADxZxNgAADxZxNjIAEBaoNgAAEBaoNjIAFBZENgAAFBZENjIAGxZyNgAAGxZyNjIAHBbPNgAAHBbPNjIAIBaqNgAAIBaqNjIAJhYVNgAAJhYVNjIAKBbMNgAAKBbMNjIAKxauNgAAKxauNjIALBZFNgAALBZFNjIAMBbFNgAAMBbFNjIAMRa0NgAAMRa0NjIAMha8NgAAMha8NjIAOhb8NgAAOhb8NjIAPhYYNgAAPhYYNjIAQhZJNgAAQhZJNjIARBZ7NgAARBZ7NjIAVhYcNgAAVhYcNjIAWRZQNgAAWRZQNjIAWRbvNgAAWRbvNjIAXxaJNgAAXxaJNjIAbBbZNgAAbBbZNjIAbRadNgAAbRadNjIAbxYiNgAAbxYiNjIAbxZZNgAAbxZZNjIAcha6NgAAcha6NjIAihawBCwBihawBGoEihawBJcEihawBLoEihZsBywBihZsB2oEihZsB5cEihZsB7oEihaSEywBihaSE2oEihaSE5cEihaSE7oEihZOFiwBihZOFmoEihZOFpcEihZOFroEmxZ3NgAAmxZ3NjIAmxaLNgAAmxaLNjIAoxa7NgAAoxa7NjIAphYoNgAAphYoNjIAphZfNgAAphZfNjIAtRawBJcEtRawBLoEtRZsB5cEtRZsB7oEtRaSE5cEtRaSE7oEtRZOFpcEtRZOFroEuxbgNgAAuxbgNjIAvxYfNgAAvxYfNjIAvxZTNgAAvxZTNjIA0BawBGoE0BawBJcE0BZsB2oE0BZsB5cE0BaSE2oE0BaSE5cE0BZOFmoE0BZOFpcE1xZLNgAA1xZLNjIA2RYZNgAA2RYZNjIA4Bb4NgAA4Bb4NjIA5RajNgAA5RajNjIA6Ba2NgAA6Ba2NjIA7hZGNgAA7hZGNjIA8RbENgAA8RbENjIA8hYVNgAA8hYVNjIA/xbONgAA/xbONjIABRdENgAABRdENjIADBfEGCwBDBfEGJIEDBdkGSwBDBdkGZIEDBcUNgAADBcUNjIAEBfRNgAAEBfRNjIAEBcANwAAEBcANzIAHhdHNgAAHhdHNjIAIxfONgAAIxfONjIAMRdRNgAAMRdRNjIAMhfFNgAAMhfFNjIAPRdgNgAAPRdgNjIAPRe3NgAAPRe3NjIAQhccNgAAQhccNjIAQhejNgAAQhejNjIAQxd3NgAAQxd3NjIARBf5NgAARBf5NjIAaxczNgAAaxczNjIAaxfhNgAAaxfhNjIAhBdZNgAAhBdZNjIAhBe7NgAAhBe7NjIAjReKNgAAjReKNjIAnxe+NgAAnxe+NjIAoBf/NgAAoBf/NjIApxcANwAApxcANzIAqRfCNgAAqRfCNjIArBcANwAArBcANzIAsBcANwAAsBcANzIAshfENgAAshfENjIAtBcANwAAtBcANzIAvBfGNgAAvBfGNjIAxRfGNgAAxRfGNjIAyxf+NgAAyxf+NjIA3hfCNgAA3hfCNjIA3xf2NgAA3xf2NjIA8Be1NgAA8Be1NjIA8BfpNgAA8BfpNjIA+xefNgAA+xefNjIA/xcaNgAA/xcaNjIA/xeCNgAA/xeCNjIA/xfWNgAA/xfWNjIA/xf7NgAA/xf7NjIARxgaNgAARxgaNjIARxj7NgAARxj7NjIAehjkNgAAehjkNjIAghi6NgAAghi6NjIAghgONwAAghgONzIAmRibNgAAmRibNjIAmRgtNwAAmRgtNzIAnBhABiwBnBhABrYDnBg0CCwBnBg0CLYDnBjKEiwBnBjKErYDnBi+FCwBnBi+FLYDnBjEGCwBnBjEGJIEnBhkGSwBnBhkGZIEvhiINgAAvhiINjIAvhhANwAAvhhANzIAyhjkNgAAyhjkNjIAzRjSNgAAzRjSNjIAzRj2NgAAzRj2NjIA1hjFNgAA1hjFNjIA1hgDNwAA1hgDNzIA5Ri9NgAA5Ri9NjIA5RgLNwAA5RgLNzIA8RiCNgAA8RiCNjIA8RhGNwAA8RhGNzIA+Ri6NgAA+Ri6NjIA+RgONwAA+RgONzIAJBkaNgAAJBkaNjIAJBmCNgAAJBmCNjIAJBm6NgAAJBm6NjIAJBkONwAAJBkONzIAcRkaNgAAcRkaNjIAcRlGNwAAcRlGNzIAoBnINgAAoBnINjIAoBn7NgAAoBn7NjIAphkaNgAAphkaNjIAphlNNgAAphlNNjIAyxlNNgAAyxlNNjIA2xlPNgAA2xlPNjIA5BkaNgAA5BkaNjIA5BlTNgAA5BlTNjIA6RlbNgAA6RlbNjIA6hloNgAA6hloNjIA6hnINgAA6hnINjIA6hn7NgAA6hn7NjIA6hk7NwAA6hk7NzIACRoeNgAACRoeNjIAIRosNgAAIRosNjIALhpENgAALhpENjIAMhpoNgAAMhpoNjIAMhrINgAAMhrINjIAMhr7NgAAMhr7NjIAMho7NwAAMho7NzIAVhrINgAAVhrINjIAVhr7NgAAVhr7NjIAXRq+NgAAXRq+NjIAXRr/NgAAXRr/NjIAZBoANwAAZBoANzIAZhrCNgAAZhrCNjIAaRoANwAAaRoANzIAbRoANwAAbRoANzIAbxrENgAAbxrENjIAcRoANwAAcRoANzIAeRrGNgAAeRrGNjIAghrGNgAAghrGNjIAiBr+NgAAiBr+NjIAkBpABiwBkBpABrYDkBo0CCwBkBo0CLYDkBrKEiwBkBrKErYDkBq+FCwBkBq+FLYDkRpXOlgCmxrCNgAAmxrCNjIAnBr2NgAAnBr2NjIArRq1NgAArRq1NjIArRrpNgAArRrpNjIAuBqfNgAAuBqfNjIAvBoaNgAAvBoaNjIAvBqCNgAAvBqCNjIAvBrWNgAAvBrWNjIAvBr7NgAAvBr7NjIABBsaNgAABBsaNjIABBv7NgAABBv7NjIARxsaNgAARxsaNjIARxuaNgAARxuaNjIAThvJNgAAThvJNjIAYhvoNgAAYhvoNjIAhRv6NgAAhRv6NjIAihuaAVgCihuaAZIEihvRASwBihvRAVgCihs6AiwBihs6ApIEjxsaNgAAjxsaNjIAjxs7NgAAjxs7NjIAjxt3NgAAjxt3NjIAjxt/NgAAjxt/NjIAjxuqNgAAjxuqNjIAjxuwNgAAjxuwNjIAkxtjNgAAkxtjNjIAkxu+NgAAkxu+NjIAnRtTNgAAnRtTNjIAnRvJNgAAnRvJNjIAnxsqNgAAnxsqNjIArRtINgAArRtINjIArhvPNgAArhvPNjIAsBsdNgAAsBsdNjIAtRt/NgAAtRt/NjIAuhuqNgAAuhuqNjIAuhsANwAAuhsANzIAvxtENgAAvxtENjIAxBsWNgAAxBsWNjIAxxvRNgAAxxvRNjIAyBt9NgAAyBt9NjIAzhtGNgAAzhtGNjIA0RsANwAA0RsANzIA1xt4NgAA1xt4NjIA2RtMNgAA2RtMNjIA3BsUNgAA3BsUNjIA3RvQNgAA3RvQNjIA3xtuNgAA3xtuNjIA4BtVNgAA4BtVNjIA4hthNgAA4hthNjIA6Bv+NgAA6Bv+NjIA7BulNgAA7BulNjIA8hvMNgAA8hvMNjIA/BsZNgAA/BsZNjIAABz6NgAAABz6NjIABRzGNgAABRzGNjIADxyYNgAADxyYNjIAFRwpNgAAFRwpNjIAFxy+NgAAFxy+NjIAFxz1NgAAFxz1NjIAJByANgAAJByANjIAJRxANgAAJRxANjIAKhxeNgAAKhxeNjIAXRwaNgAAXRwaNjIAXRyjNgAAXRyjNjIAYhzLNgAAYhzLNjIAcRzpNgAAcRzpNjIAihz6NgAAihz6NjIApRwaNgAApRwaNjIApRyPNgAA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nCarMiwBqCZbCQAAqCZbCSwBqCaFDAAAqCaFDCwBqCajLwAAqCajLywBqCbNMgAAqCbNMiwBuCY6CQAAuCY6CSwBuCamDAAAuCamDCwBuCaCLwAAuCaCLywBuCbuMgAAuCbuMiwBzCYdCQAAzCYdCSwBzCbDDAAAzCbDDCwBzCZlLwAAzCZlLywBzCYLMwAAzCYLMywB5CYCCQAA5CYCCSwB5CbeDAAA5CbeDCwB5CZKLwAA5CZKLywB5CYmMwAA5CYmMywB/ybqCAAA/ybqCCwB/yb2DAAA/yb2DCwB/yYyLwAA/yYyLywB/yY+MwAA/yY+MywBHCfWCAAAHCfWCCwBHCcKDQAAHCcKDSwBHCceLwAAHCceLywBHCdSMwAAHCdSMywBPSfGCAAAPSfGCCwBPScaDQAAPScaDSwBPScOLwAAPScOLywBPSdiMwAAPSdiMywBXye6CAAAXye6CCwBXycmDQAAXycmDSwBXycCLwAAXycCLywBXyduMwAAXyduMywBdCekBgAAdCekBiwBdCc8DwAAdCc8DywBdCfsLAAAdCfsLCwBdCeENQAAdCeENSwBgiezCAAAgiezCCwBgictDQAAgictDSwBgif7LgAAgif7LiwBgid1MwAAgid1MywBpiexCAAApiexCCwBpicvDQAApicvDSwBpif5LgAApif5LiwBpid3MwAApid3MywBwieoBgAAwieoBiwBwic4DwAAwic4DywBwifwLAAAwifwLCwBwieANQAAwieANSwByiezCAAAyiezCCwByictDQAAyictDSwByif7LgAAyif7LiwByid1MwAAyid1MywB7Se6CAAA7Se6CCwB7ScmDQAA7ScmDSwB7ScCLwAA7ScCLywB7SduMwAA7SduMywBDyjGCAAADyjGCCwBDygaDQAADygaDSwBDygOLwAADygOLywBDyhiMwAADyhiMywBECi2BgAAECi2BiwBECgqDwAAECgqDywBECj+LAAAECj+LCwBEChyNQAAEChyNSwBMCjWCAAAMCjWCCwBMCgKDQAAMCgKDSwBMCgeLwAAMCgeLywBMChSMwAAMChSMywBTSjqCAAATSjqCCwBTSj2DAAATSj2DCwBTSgyLwAATSgyLywBTSg+MwAATSg+MywBWyjLBgAAWyjLBiwBWygVDwAAWygVDywBWygTLQAAWygTLSwBWyhdNQAAWyhdNSwBaCgCCQAAaCgCCSwBaCjeDAAAaCjeDCwBaChKLwAAaChKLywBaCgmMwAAaCgmMywBgCgdCQAAgCgdCSwBgCjDDAAAgCjDDCwBgChlLwAAgChlLywBgCgLMwAAgCgLMywBlCg6CQAAlCg6CSwBlCimDAAAlCimDCwBlCiCLwAAlCiCLywBlCjuMgAAlCjuMiwBpCjpBgAApCjpBiwBpChbCQAApChbCSwBpCiFDAAApCiFDCwBpCj3DgAApCj3DiwBpCgxLQAApCgxLSwBpCijLwAApCijLywBpCjNMgAApCjNMiwBpCg/NQAApCg/NSwBsCh9CQAAsCh9CSwBsChjDAAAsChjDCwBsCjFLwAAsCjFLywBsCirMgAAsCirMiwBtyigCQAAtyigCSwBtyhADAAAtyhADCwBtyjoLwAAtyjoLywBtyiIMgAAtyiIMiwBuSjECQAAuSjECSwBuSgcDAAAuSgcDCwBuSgMMAAAuSgMMCwBuShkMgAAuShkMiwB6CgPBwAA6CgPBywB6CjRDgAA6CjRDiwB6ChXLQAA6ChXLSwB6CgZNQAA6CgZNSwBKCk9BwAAKCk9BywBKCmjDgAAKCmjDiwBKCmFLQAAKCmFLSwBKCnrNAAAKCnrNCwBYylxBwAAYylxBywBYylvDgAAYylvDiwBYym5LQAAYym5LSwBYym3NAAAYym3NCwBlymsBwAAlymsBywBlyk0DgAAlyk0DiwBlyn0LQAAlyn0LSwBlyl8NAAAlyl8NCwBxSnsBwAAxSnsBywBxSn0DQAAxSn0DSwBxSk0LgAAxSk0LiwBxSk8NAAAxSk8NCwB6ykwCAAA6ykwCCwB6ymwDQAA6ymwDSwB6yl4LgAA6yl4LiwB6yn4MwAA6yn4MywBCSp5CAAACSp5CCwBCSpnDQAACSpnDSwBCSrBLgAACSrBLiwBCSqvMwAACSqvMywBHirECAAAHirECCwBHiocDQAAHiocDSwBHioMLwAAHioMLywBHipkMwAAHipkMywBLCoSCQAALCoSCSwBLCrODAAALCrODCwBLCpaLwAALCpaLywBLCoWMwAALCoWMywBMCpgCQAAMCpgCSwBMCqADAAAMCqADCwBMCqoLwAAMCqoLywBMCrIMgAAMCrIMiwB","nAGgAYQBnAGWAZABnAF4AZYBlgF4AZABngGEAaABngGjAZgBngGYAYQBnAGEAX4BnAF+AXgBmAGjAZkBmAGZAYQBfgF/AXgBeAF5AWABhAF/AX4BeAFgAZABkAFgAWIBkAGJAZEBkAFxAYkBkAFiAXEBYAFjAWIBhAGZAYUBhAGFAX8BeAF/AXkBmQGkAYUBhQGkAXkBhQF5AX8BeQGkAWEBYAF5AWEBYAFhAWMBYQGkAaIBYQGiAWMBYwGiAWQBswGxAcEBswGtAbEBswHBAa0BxwHZAcMBwQGxAQICwQHZAccBwQECAtkBwQHHAcMBsQGtAaMBwQG1Aa0B2QHRAcMBwQHDAbUBnAGxAasBnAGrAaABngGrAbEBngGgAasBnAGQAbEBsQH8AQQCsQEEAhYCsQHuAfwBsQHnAe4BsQHvAecBsQH9Ae8BsQEFAv0BngGxAaMB2QECAtEBAgIgAhwCsQHaAgICsQFSAtoCAgJpAiACAgLaAmkCIAJpAhwCaQKaApUC2gJSAncCAgLqAdEBAgIcAuoBaQJYAhwCaQKVAlgCsQEWAiICsQEiAlICowGtAaQBrQG1Aa4BwwHRAcQB0QHqAdIBtQHDAcQB6gEcAh0CHAJYAh0CWAKVApYCaQLaApoCmgLaApUC2gJ3ApwC2gKcAsYC2gLGAuoC2gLqAhoD2gLYApUClQLYApYCrQGuAaQBtQG2Aa4B0QHSAcQBtQHEAbYBmQGjAaQB6gHrAdIB6gEdAusBWAJZAh0CWAKWAlkCpAGuAcQBrgG2AcQBpAHEAdIBpAHJAbkBpAHbAdUBpAH0AdsBpAHVAX4C0gHrAR0CpAHSAdkC0gEdApYCpAHZAvQBHQJZApYC0gGWAtkC9AHZAg4CDgIoAxACCgIQAkADpAF+AmwCpAFHAjsCpAE7Ai8CpAEvAikCpAEpAjECpAFdAkcCpAFsAl0C1QHfAYoC3wHjAZ4CpAExAj0CpAE9AkkCpAFJAl8CpAFfAm4C3wGeAooC4wGvAp4C1QGKAn4CpAFuAioDpAG5AaUBpAGlAaIBpAEqAzAD2ALZApYCDgLZAiYDDgImAygDEAIoA0ADCgJAA0oDgQP9AvECgQMJA/0CgQMVAwkD4wH4AV0ECgJdBPgBKgNuAoACKgOAAowCKgOMAqACKgOgArECKgOxAr0CKgO9As8CKgPPAuECgQMLAxUDgQP/AgsDgQPhAvMCgQPzAv8CKgPhAoEDnwGmAZ8BuQG7AaUBpAEaBMkBpAEwAxoEyQGOAzMDkAGRAZcBiwF1AZIBkQGSAZcBiwFzAXUBcwFmAWgBZgFnAWkBZQGDAWcBnwGmAYMBZQGfAYMBkAGXAbEBsQEkAlQCsQFUAnkCsQF5AqICsQGiAsgCsQHIAuwCsQHsAhwDpQG7AaYByQE5A8sByQEzAzkDsQEGAhgCsQH+AQYCsQHwAf4BsQHoAfABsQEYAiQCsQEcAyIDsQEiA0YDOQPNAcsBOQOYA80BmANLAj8CmANhAksCmAM/AjMCmANwAmECmAOCAnACmAOOAoICmAOkAo4CmAOzAqQCmAO/ArMCmAPRAr8CmAPjAtECmAP1AuMC2gIaA94EIAO4BBoDRAOsBCADTgOWBEQDVAOOBE4DWgOMBFQDVQOLBFoDRQOPBE8DTwONBFUD4wFdBK8CDQTfAs0CDQTxAt8CCgJKA10EXQS7Aq8CXQTNArsC2QKaBCYDgQPxAg0EgQMNBIwDSgOUBF0EDQTNAl0EjAMNBBgEyQEaBI4DMAOMAzQH2gLeBPwE2gL8BBAF2gIQBTIF2gJNCdgCRAOWBKwETgOOBJYEVAOMBI4EWgOLBIwEVQONBIsETwOPBI0E3gQaA7gEIAOsBLgE2AJNCdkCRQOXBI8E2QKEBZoEXQSUBJgEXQSYBJwEXQScBOMEXQTFBMEEXQTjBNUEXQTVBM0EXQTNBMUEmgSGBZwEnATtBOMEnAQHBf8EnAT/BO0EnASGBQcFXQTBBMcEXQTHBM8EXQTPBNcEXQTXBOUEXQTlBO8EXQTvBAEFXQQBBQkFXQQJBRQFXQQUBRkFXQQZBTEFXQQ2BmMEFwIHCSMCIwIHCVMCUwIHCXgCeAIHCaECoQIHCccCGwMJCSEDxwIHCesC6wIHCRsDIQNfCUUDRQNfCZcEjAMYBDQHGARjBDIHjgMaBJgDMANmBBoEmAMaBCQEsQFGA+kImAN9BPUCmAMkBHsEmAN7BH0EsQGLCgUCiwoXAgUCMAM6BmYEMAOUBjoGMAM0B5QGZgQWBmsEJARrBJAEJASQBHsEawSUBZAEkgGNAZMBkgF1AY0BcwFoAXUBZgFpAWgBZwGDAWkBpgGCAYMBpgGnAYIBkgGTAZcBsQGXAegBpgG7AacBuwHLAb0BywHNAb0BzQEzAisCzQErAjUCzQE1AkECzQFBAk0CzQFNAmMCzQFjAnICzQFyAoQCzQGEApACzQGQAqYCzQGmArUCmAMzAs0B8QFzA/8BlwHxAegB/wFzAwcCBwJzAxkCIwObA0cDGQJzAyUCJQJzA1UCVQJzA3oCegJzA6cCpwJzA8kCyQKbA+0C7QKbAx0DHQObAyMDuwG9AacBkwGUAZcBaQGDAWoBjwGVAZQBjwF3AW4BdwFsAW4BlAGVAZcBjwFuAZUBlQFuAXoBbAFvAW4BbgFvAXoBlwGdAawBlQF6AZcBlwF6AZ0BnQGGAaEBhgGsAaEBnQF6AYABnQGAAYYBhgGaAawBegF7AYABgAGHAYYBhgGHAZoBbAFtAW8BfQFtAWsBfAGoAX0BfQFvAW0BfQGoAW8BbwGoAaoBegFvAXsBgAF7AYEBgAGBAYcBmgGHAZsBmgGbAaoBbwGHAXsBewGHAYEBbwGqAYcBhwGqAZsBlwFzA/EByQJzA5sDRwObA6cDvQG/AacBpwG/AagBlwEIAhoClwEaAiYClwEmAnMDnQGhAawBlwGsAbQBlwG0AfMBrAGyAbQBrAGpAbIBlwHpAfIBlwHzAekBlwEAAggClwHyAQACtAEBAvMBtAEJAgECmgGpAawBsgGvAbQBtAGvAcIBtAHCAdoBwgHIAdoBtAHaASECwgHFAcgByAHFAdoBsgGpAa8BwgGvAbcBwgG3AcUB2gHFAdMBtAEbAgkCtAEnAhsCtAFXAicCtAF8AlcCtAGtAnwC2gEDAiEC2gHTAQMCAwIeAiECIQJoAmoCIQJqApsCIQKbAtsCagJoApsCaAKZApsCAwLTAewBAwLsAR4CIQIeAmgCaAKXApkCaAIeAloCaAJaApcCmgGqAakBqQGqAa8BrwGwAbcBtwG4AcUBxQHGAdMB0wHUAewB7AEfAh4CHgIfAloCWgKYApcCcwNWAnsCcwMmAlYCcwN7AqgCcwOoAsoCcwPKAu4CdQPuAh4DeQMeAyQDcwPuAnUDdwN1Ax4DdwMeA3kDeQMkA0gDeQNIA1IDeQNSA1gDXAN5A1gDfQOfA3sDXAN/A3kDXAOjA38DXAOlA6MDmwKZAtsC2wKZApcC2wKXAtwClwKYAtwCqAG/AaoBzwF0AmUCzwGGAnQCzwGSAoYCzwGqApICrwGqAbABtwGwAbgBxQG4AcYB0wHGAdQB7AHUAe0B7AHtAR8CWgIfAlsCWgJbApgCvwHPAaoBzwHXAaoBqgHXAd0BzwHhAdcBqgHdAfYBqgG4AbABqgHUAbgBqgH2ARQCuAHUAcYBzwFFAvoBzwFDAjcCzwE3Ai0CzwEtAjkCzwE5AkUCzwFPAkMCzwFlAk8CzwHlAeEBzwH6AeUB+gFFAlEC+gFRAmcC+gFnAnYC+gF2AogC+gGIApQC+gGUAqwC+gGsArkC+gG5AsUCqgEUAt0CqgHdAtQB1AEfAu0B+gFMAwwCDAI8AxICEgI8AxQC1AHdAh8CHwKYAlsCHwLdApgC3AKYAt0CFAI+A90CDAJCAzwDDAJMA0IDFAI8Az4DfQQBA/UCfQQNAwEDzQG1AqIEogTlAvcCogQXAw0DogQPAxcDogQDAw8DogT3AgMDogS1AsECogTBAtMCogTTAuUCfQSiBA0DRwN/BFEDUQN/BFcDWwP0BFYDVwP0BFsDzQGkBM8BzQGiBKQEfQSSBKIEkgSABaIEUAPpCEYDVgPRCFADRwOnA6sDRwOrA7EDRwOxA7UDRwO1A78DRwPDA90DRwPdA+UDRwO/A8MDRwPlA+0DRwPtA/EDRwPxA/kDRwP5AycERwMnBCsERwMrBDMERwMzBE0ERwNNBFEERwNRBFUERwNVBH8EVwN/BIMEnQOnA5sDnQOfA6cDewOfA50DoQOnA58DfwOjA6EDoQOjA6cDXAOtA6UDXAOvA60DqQOlA60DXAPFA68DrwOxA6sDrwOzA7EDXAPXA8UDXAPnA9cDswOvA7kDswO5A7cDtwO7A7UDuQOvA70DvQOvA8EDwQOvA8UDXAPrA+cDXAP3A+sD1QPdA8MD3QPVA98DvwO1A7sDuwO3A7kD0QPHA8sD0QPJA8cDXAP/A/cDyQPRA80D0QPLA88D0QPPA9MD0QPTA9sD0QPbA9kD4QPZA+MD4wPZA9sD5QPnA+kD6QPnA+sD5QPvA+0D8wP5A/ED8wP7A/kDBwT7AwEE5QPpA+8D8wMBBPsD8wMDBAEE8wP1AwME9QP9AwMECwQDBP0D9wP9A/UD/QP3A/8DtAEhAlQJVwODBIcEVwOHBKgEVwOoBLAEVwOwBLYEVwO2BMoEVwPKBNgEVgP0BAIFVgMCBRoFVwPYBPQEVgMaBSYFVgMmBTQFVgM0BT4FVgM+BUgFVgNIBWYFVgNmBYwFVgOMBaEFVgOhBcQFVgPEBcwFVgPMBdwFVgPcBeIFVgPiBe4FVgPuBfQFVgP0BQYGVgMGBjAGVgMwBlYGVgNWBmQGVgNkBnQGVgN0BnoGVgN6BoYGVgOGBrAGVgOwBr4GVgO+BsoGVgPKBtQGVgPUBuYGVgPmBhgHVgMYByAHVgMgB1QHzwGkBIIFzwGCBUoJBwQFBPsDJwQpBCsETwRNBDMECwQJBAMEKwQpBC0ELwQxBEMEUwRVBFEEdQRXBG8EdQRzBFcEUwRXBFUEUwRvBFcEUwRxBG8EUwRZBHEEWQRTBFsEeQRxBFkEeQR3BHEEtAFUCa0CIQLbAlQJVAnLAq0CVAkfA+8CVAklAx8DVAnvAssC2wLcAlQJIAlcA1kDVAlZA1MDVAlTA0kDVAlJAyUD3ALdAlUJgQSDBH8EgQSFBIMEhQSBBIkEiQSgBIcEgQS6BIkEqASHBKoEhwSeBKoEngSHBKAE9gSqBJ4EqgT2BLIEsgT2BLQE9gTCBLQE9gTSBMIE9gTgBNIE9gToBOAE9gTwBOgECgUaBQIFoASJBKYEpgSJBK4ErgSJBLoEugSBBNwEyAS8BL4E0AS8BMgE2gS8BNAEvATaBOYEvATmBOoEvATqBPIEvATyBPgE+gQgBQQFBAUeBQwFXAMQCf8DzwE0CqoCNAq3AqoC+gHFAjQK+gERCUwD3QI+AxsJNArDArcCNArVAsMCNArnAtUCNAr5AucCNAoFA/kCNAoRAwUDNArXAukCNArpAvsCNAr7AgcDNAoHAxMDNArFAtcCNAoZAxEDNAoTAxkD2gIyBYoK2gJPCU0J2gKKCk8J2QKKCYQFmgSEBYYFhgUSBQcFiAUXBRIFkgUvBRcFhgWIBRIFkgVBBS8FkgVNBUEFkgVXBU0FiAWSBRcFXQQxBc0HYwQ2BjgG2QJNCU4JkgXNB1cFzQdjBVcFzQdtBWMFzQdxBW0FzQdlBW8FzQdvBXEFzQdDBU8FzQcxBUMFzQdPBVkFzQdZBWUF2QJOCYoJNgbNB4wGXQTNBzYGjAYuB5AGkAYuBzAHlwRfCa0ErQRfCbkEuQRfCd8E3wRfCf0E/QRfCRUFFQVfCTMFMwVfCVUFVQVfCXMFcwVfCX8FfwV7CYsFYwQ4BjIHOAaQBjIHkAYwBzIHigoyBVQFigpUBXIFigpyBX4Figp+BYoFigqKBZoFigqaBZ4FigqfBZsFigqbBYsFigqeBaAFigqgBZ8FjAbNB88HjAbPBy4HLgfPB6IHhAWKCVAJogfPB0kIRwhSCUkIogdJCIcIogeHCKQHSQj7CIcIigqLBakJMAekBzIHpAeJCDIHhwiJCKQHiQj9CDIHGAQyBzQHZgQ6BjwGZgQ8BtAGlAY0B5gGFwIKCQcJFwIOCQoJFwIUCQ4JIQMJCQ0JGwMHCQkJIQMTCR0JIQMdCSEJIQMhCUEJIQNBCV8JIQMNCRMJZgTQBhYGawQWBpQFkASUBZYFPAaYBtAG0AbSBhYGmAY2B9AG0gY4BxYGmAY0B6gHMgdiCqYHpgeLCKgHqAeLCI0ImAaoB9wJqAeNCNwJfwVfCXsJiwV7CakJmAbcCTYHFgY4BwUJNgcDCTgHFgZ5CRgGFgYFCXkJNgfcCQMJOAcDCQUJGAZ5CW4JTwm/CYcJTwmHCYkJTwmJCU0JTQmJCYoJTwksCr8JvwksCgoKhwm/CcEJvwkKCsEJCgosCgwKLApQCloKTwmKCiwKhwnBCYkJCgoMCsEJiQnBCcoJwQkMCsoJLAo+CgwKLApaCj4KUAprCm8KLAp1ClAKUAp1CmsKLAqKCnUKawp1Cm8KdQqKCocKdQqHCokKhwqKCokKUApvCloKdQqDCm8KdQqMCoMKdQqJCowKiQqKCpQKiQqUCowKigqiCpIKkgqiCp0KigqSCpQKigqrCqIKkgqkCpQKiQnKCYoJygkMCg0KDAo+Cg0KPgpaClsKWgpvCnAKbwqDCnAKgwqMCo0KjAqUCo0KigqoCqsKTQmKCU4JSQhSCWsJSQhrCY0Jigl1CVAJSQiNCa0JSQitCeQJSQjkCQIKSQgCChAKSQgQCh4KSQgeCjIKSQgyCkQKSQhECk4KSQhOClQKSQhUClYKSQhWClwKSQhcCmAKSQhgCiQKSQjQCfsISQgkCtAJ+wjUCf0I+wjQCdQJygnLCYoJygkNCssJPgo/Cg0KPgpbCj8KWgpwClsKgwqECnAKgwqNCoQKlAqVCo0KlAqlCpUKigmXCXUJignMCZcJignLCQ0KigkNClsKDQo/ClsKigmVCswJzAmVCggKiglbCpUKWwpwCoQKCAqVChYKFgqVCjYKWwqECpUKhAqNCpUKNgqVCkoKSgqVClgKlQppClgKlQptCmkKlQpzCm0KlQp3CnMKlQp5CncKlQqWCnkKeQqWCnsKigqhCqgK1AkmCv0IMgf9CGIKJApgCmIKJgpiCv0IJApiCiYKewqWCpcKkgqdCr0KnQqiCr0KogqrCqkKogqpCs0KqQqrCs0Kkgq9CqQKogrDCr0KogrNCsMKlAqkCqUKpAq9CqUKvQrDCr4KwwrNCs4KzQrcCs4KzQqrCtwKqwreCtwKqwqoCqwKqwqsCrYKqwq2CtMKrAqoCq0KqwrTCt4K3AreCt0KvQq+CqUKwwrECr4KwwrOCsQKlQqlCr4KlQq+Cs4KlQrOCt0KvgrECs4K3ArdCs4K3grfCt0KlQrdCpYKlgrdCswK3QrfCtoK3QraCswKlgrMCssKzAraCtsKigqpCeAJigrgCQQKigqRCqEKpgdiCosIiwhiCv8IjQgBCdwJ/wjYCQEJAQnYCdwJ/whiCtgJewqXCn0KYgooCtgJigoEChIKigoSCiAKigogCi4KigouCjoKigo6CkIKoQqRCq4K3Al3CQMJ3AkqCncJKgp5CXcJYgpjCigKKApjCioKKgpjCnkJlwp/Cn0Krgq6CrgKuAq6CtUK1QrXCuEK4QrjCuIKlwrCCpgKwgrBCpgKwQrRCsoK0QrgCsoK4grKCuAKsQHpCPUIiwoUCRcCsQH1CB8JkARnCpIEkASWBWcKsQEfCSMJsQEjCUMJsQFDCWEJsQFhCYEJsQGBCasJsQGrCeIJsQHiCQYKsQEGChQKsQEUCiIKsQEiCosKkgSbCoAFGAY6CTIJGAZGCToJGAZYCUYJGAZkCVgJGAZuCWQJGAYyCSoJGAYqCSYJGAYmCSwJGAYsCTQJGAY0CTwJGAY8CUgJGAZICVoJGAZaCWYJlgUYBmcKGAZmCWcKVgNUB1wHVgNcB2QHVgNkB2wHVgNsB3oHVgN6B7UHVgO1B70HVgO9B8EHVgPBB9EHVgPRB/UHVgP1BwMIVgMDCBMIVgMTCCcIVgMnCDEIVgMxCFkIVgNZCGUIVgNlCH8IVgN/CI8IVgOPCKcIVgOnCMMIUAPRCOMIVgPDCNEIUAPjCOkICgUcBRoFDgUcBQoFDgVaBRwFIgVaBSoFHAVaBSIFKgVaBTgFDgVeBVoFOAVaBUQFRAVaBVAFDgVqBV4FdAWMBWYFeAWMBXQFfAWMBXgFjAV8BY4FDAUeBQ4FDgUeBSQFDgUkBSwFDgUsBToFBAUgBR4F+gQoBSAF+gQ2BSgFDgU6BUYFDgVGBVIFDgVSBVwFDgVcBWAFDgVgBWoF/wMQCSkEdgWQBXoFaAWYBXYFegWOBXwFjgV6BZAFkAV2BZgFmAVoBZwFKQQQCS0ELQQQCTEEMQQQCUMEpAXEBaEFxAWkBcYF3AXMBdYF1gXMBdgFzgXQBcwFzAXQBdgF2AUKBt4FCgbYBdAF3gUKBuAFCgbqBeAFCgbyBeoFCgb6BfIFCgb+BfoFCgYCBv4FpgXGBaQFqAXGBaYFsgXGBbAFsAXGBawFrAXGBaoFqgXGBagFuAXGBbQFtAXGBbIFvAXGBbgFvAXCBcYFvAXABcIFtgXKBboFugXKBb4FyAW+BcoFzgXSBdAF0gXOBdQF1AXOBdoFQwQQCVMEUwQQCVsE2gXOBeQF7AXmBegF8AXmBewF9gXmBfAF5gX8BQAG5gUEBggG5gUABgQG/AXmBfYFWwQQCYEEDgYoBgYGEgYgBg4GMAYGBigGKAYOBiAGIAYSBhwGGgYcBhIGHAYaBh4GPgZABkIGQAZEBkIGQgZEBkwGQgZMBkYGRgZYBk4GRgZMBlgGTgZYBlwGXgZcBlgGXAZ4BmoGXAZeBngGagZ4BnYGdgZ4BnwGgAZ8BngGfAaABogGiAaiBoYGsAaGBqIGgAaiBogGgAacBqQGnAaABp4GogaABqQGDAYkBhAGFAYeBhoGEAYuBhQGFAYmBh4GJgYUBi4GIgYuBhAGIgYQBiQGJAYMBiwGKgYuBiIGMgYuBioGSAYuBjIGLgZSBlAGLgZIBlIGUAZSBloGYAZaBlIGgQQQCdwEWgZmBmIGYgZsBmgGbAZiBmYGbgZsBnAGaAZsBm4GWgZgBmYGhAaeBoAGigaeBoQGngaKBqAGggagBooGfgauBoIGcgbABn4GoAaCBq4GrgZ+BsAG3AQQCfoEpAbqBrIG6gakBpwGsgbqBrwGvAbqBsYG6gbOBsYG6gbaBs4G6gbeBtoG6gbiBt4G7gYYB+YG8gYYB+4G9gYYB/IG9gYaBxgHyAbCBsQGzAbCBsgG1gbCBswGwgbcBuAGwgbkBugGwgbgBuQGwgbWBtwG9Ab4BvYG7Ab6BvAG8Ab4BvQG+AbwBvoG2Ab6BuwG+gQQCTYFNgUQCTwFPAUQCUoFSgUQCWgFaAUQCZwF/gb2BvgGBAf2Bv4GCAf2BgQHCgf2BggHDgf2BgoH9gYWBxoH9gYSBxYHEgf2Bg4HDAceBxAHEAceBxQHHAcUBx4HBgcsBwwHAgc8BwYHDAcsBx4HHgcoByIHnAUQCa4FrgUQCbYFtgUQCcoFygUQCc4FXAMWCRAJXAMgCRYJVAkgCVkD3AJVCVQJ3QJWCVUJzwE+CTYJzwE2CS4JzwFKCT4JzwEuCSgJzwEoCTAJzwEwCTgJzwE4CUAJzwFACUwJzwFMCV4JzwFeCWoJzwFqCXQJzwF0CYUJzwGFCUgKzwFGCjQKzwFICkYK+gE0ChEJ3QIbCYwJ3QKMCVYJgAWbCoIFkgRnCpsKggVcCUoJggVoCVwJggVyCWgJggWDCXIJggWUCYMJggWmCZQJggW8CaYJggWbCrwJIAcmByoHIAcqBzoHTAcgBzoHVAcgB0wHVAdMB1YHZAdcB2YHZgdgB2gHaAdgB2oHagdgB24HIAciByYHJgciByQHJAciBygHHgcsBygHBgc8BywHSAc+B0IHSAdABz4HQAdIB0QHSAdCB0YHSAdSB1AHSAdKB1IHSAdGB0oHWgdQB1IHzgUQCeQF5AUQCfgF+AUQCQwGDAYQCSwGWAdQB1oHXgdmB1wHXgdgB2YHYAdeB2IHdgdiB14HdgdeB3gHLAYQCTQGNAYQCUoGSgYQCVQGVAYQCXIGcgYQCcAGcAdgB3IHbgdgB3AHfAe1B3oHfge1B3wHgAe1B34HtweAB7MHtQeAB7cHvwfBB70HdAdyB2AHggeMB4AHkgeAB4wHmAeAB5IHiAeMB4IHigeMB4gHjAeKB44HnAeAB5gHngeAB5wHqweAB54HrweAB6sHsweAB68HhAeGB4oHhgeOB4oHjgeGB5AHkAeGB5QHlAeGB5YHlgeGB5oHmgeGB6AHhge7B6AHwAYQCdgG2AYQCfoG+gYQCfwG/AYQCQAHAAcQCQIHoAe7B60HrQe7B7EHuQexB7sHuweGB78HhgfJB78HvwfDB8EHwwe/B8UHxQe/B8cHyQeGB/EHAgcQCTwHPAcQCU4H6wfRB+UH0wflB9EH1QftB90H1wftB9UH3QftB+EH9QfRB+sH4Qf5B+cH5wf5B/MH4QftB/kH8wf/B/sH+wf/BwEIAQj/BwkI/wfzB/kHCQj/BwsI/wcHCAsIGwgnCBMIIwgnCBsIJQgnCCMIIQgnCCUIJwghCCkIMwhZCDEIxwe/B8kH3wfZB9sH4wfZB98H2QfpB+8H2QfjB+kH9wfvB+kH7wf3BwUI7wcFCBEI7wcRCA8IFwgPCBEIHQgPCBcITgcQCV4HXgcQCXgHeAcQCYYHDwgpCBkIDwgdCCkIGQgpCCEIHwgpCB0IFQgvCB8IHwgrCCkIKwgfCC0ILQgfCC8IOQhbCDcINwhbCDUINQhbCDMIPQhbCDsIOwhbCDkIPwhXCD0IPwhDCEsIPwhLCE8IhgcQCfEHWQgzCFsIZwh/CGUIfwhnCIEIkQiXCI8InwiPCJcIpwiPCJ8IPQhXCFsIPwhPCFMIPwhTCFcIUQhfCFUITQhhCFEIXQhVCF8IXwhRCGEIYQhNCGMIaQiBCGcIbQh9CGkIbQhvCHMIbQhzCHcIaQh9CIEIbQh3CHsIbQh7CH0IdQiFCHkIcQiFCHUIgwh5CIUI8QcQCf0H/QcQCQ0IDQgQCRUIFQgQCS8IawibCHEIcQibCIUIhQibCJEIkQiTCJcIkwiRCJUIlQiRCJ0InQiRCKUIpQiRCJkIpQiZCKEIpQihCKkImQiRCJsIQQgMCU0ILwgQCUEITQgMCWMIYwgMCWsIigpCCosKigqQCpEKigqLCpAKeQl9CW4JeQmQCX0JeQmiCZAJeQm4CaIJeQnDCbgJeQnnCcMJeQnvCecJeQn3Ce8JeQn/CfcJeQllCv8JeQljCmUKlwqYCn8KYwp9CmUKZQrpCfEJZQr5Cf8JZQrxCfkJfQp/CmUKiwoeCRQJiwoiCR4JiwpCCSIJiwpgCUIJiwqACWAJiwqqCYAJiwrhCaoJiwoTCgUKiwoFCuEJiwpCCjsKiwovCiEKiwohChMKiwo7Ci8KZwpmCXAJZwpwCX8JZwp/CZIJZwqSCaQJZwqkCboJZwq6CcUJZwrFCekJZQpnCukJfwqYCpkKrgqvCroKrgqRCq8K1Qq6CtcK4QrXCuMK4grjCuQKwQrJCp8KwQqfCpgK4grkCsoKwQrKCskKmAqfCqAKfwqZCoEKrwizCLsIsQitCMUIsQjFCLUIrwjFCK0ItQjFCL8IvwjFCMsIywjFCNMIywjTCNUI1QjTCOcI1QjnCOUI5QjnCOsI6wjvCPcIrwi7CMUIpQipCLcIpQi3CLkIwQi5CLcIuQjNCMcIuQjBCM0IxwjXCM8IxwjNCNcI1wjZCM8I6wjnCO8I1wjfCN0I1wjdCNkI8wj3CO8I1wjbCN8IawgMCZsIowgICasIqwgICb0IvQgICckImwgMCaMI9wgfCfUI8wgfCfcI+QgfCfMI8QgfCfkI4QgPCe0IyQgLCeEI7QgfCfEI7QgVCR8JyQgICQsJ4QgLCQ8J7QgPCRUJQQgQCQwJowgMCQgJVAkkCSAJVAlECSQJVAliCUQJVAmGCWIJVAmsCYYJVAmICcAJVAmLCYgJVAlVCYsJVQlWCYsJkAqLCrQKiwoVCgcKVAkHCuMJVAnjCawJVAnACS0KwAkLCi0KiAmLCcAJwAkOCgsKVAmLCgcKVAktCosKCwoOCi0KLQpeClEKiwnOCcAJwAnOCQ4KLQoOCkAKLQpACl4KiwoiCjAKiwowCjwKiwo8CkMKiwpDCj0Kiwo9CjEKiwojChUKiwoxCiMKiwqjCrQKngqjCpMKiwqTCqMKiwqaCpMKkwqaCqYKLQpRCnYKUQpsCnYKLQp2CosKbApxCnYKUQpxCmwKiwp2CogKdgqOCogKiwqICo4KdgpxCoUKUQpeCnEKdgqFCo4KiwqOCpoKiwmMCc4JzgkPCg4KDgoPCkAKmgqbCqYKcQpyCoUKQApfCl4KXgpyCnEKhQqPCo4KjgqbCpoKiwlWCYwJEQk0ChcJFwkYChkJGQkaChsJGwkaCowJmQqcCpsKmQqbCoEKzgmMCc8JzgnPCQ8KQAoPCkEKQApBCl8KhQpyCoYKXgpfCnIKhQqGCo8KjgqPCpsKSAqWCagJSAqoCb4JSAq+CckJSAqFCZYJmwrHCbwJmwrrCccJmwrzCesJmwr7CfMJSAr9CQEKSAr1Cf0JSArJCe0JSArtCfUJSAoBClIKmwoBCvsJFwk0ChwKFwkcChgKGQkYChoKjAkaCjgKjAkPCs8JjAk4CpsKjAmbCg8KDwpfCkEKUgoBCpsKTAqbCjgKTApSCpsKZwqBCpsKDwqbCnIKDwpyCl8KcgqPCoYKcgqbCo8KkQqwCq8KkQqxCrAKygrkCuUKkAqzCrIKkAq0CrMKswq0CrwKvAq0CtkK2QrpCucK2Qq0CukKtArPCukK5wrpCugK6QrPCuoKtAqjCqoKtAqqCs8KqgqjCs8Kngq/CqMKngqTCr8KowrFCs8Kowq/CsUKkwqmCr8KxQq/CsYKzwrFCsYKvwqmCsAK6QrqCugKnArHCsgKyArmCugKnArICsYKyAroCuoKnArGCpsKyArqCsYKzwrQCuoKzwrGCtAKvwrACsYKpgqnCsAKmwqnCqYK6grQCsYKmwrGCsAKmwrACqcKOAAwAJEBOACRAUAASACIAWgAaABwAZAAQACRAUgAOABAADkAQABIAEEASABoAEkAaACQAGkAkACoAJEAqADIAKkAyADgAMkAkABYAagAqABQAcgAyABIAeAA4ABIAUAByABQAUgBqABYAVABkABwAVgBaACIAXABSACRAYgBiAGRAYkBcAGIAXEBiAGJAXEBcAFxAWIB4ABAAeEAQAFIAUEBSAFQAUkBUAFYAVEBWAFwAVkBcAFiAVkBOAA5ADEAQABBADkAaABpAEkASABJAEEAkACRAGkAqACpAJEAyADJAKkA4ADhAMkAQQBJAGQBaQCRAGQBSQBpAGQBQAFBAeEASAFJAUEBUAFRAUkBWAFZAVEBYgFjAVkBkQCpAFkBqQDJAFEByQDhAEkB4QBBAUkByQBJAVEBqQBRAVkBkQBZAWQBQQBkAaIBWQFjAWQBAAB4AIAAAABqAHgAAACAAIgAAACYAKAAAACIAJgAAACgALAAAACwALgAAAACAFAAAABgAGoAAABYAGAAAABQAFgAkQEoACAAkQEgABgAkQEYABAAkQEQAAgAkQEIAAAAkQEwACgAkQEAALgAIAAoACEAIAAZABgAKAAwACkAOAAxADAAGAARABAAEAAJAAgACAABAAAAAgAKAFAACgASAFAAEgAaAFAAGgAiAFIAGgBSAFAAIgBaAFIAIgBiAFoAKgBsAGIAKgB6AGwAIgAqAGIAKgAyAHoAMgA6AIoAMgCCAHoAMgCKAIIAOgCaAIoAOgBCAKIAOgCiAJoAQgCyAKIAQgC6ALIAQgDCALoAQgBKAIoBSgBuAHIBAAADAAIAAgALAAoACgATABIAEgAbABoAGgAjACIAIgArACoAKgAzADIAMgA7ADoAOgBDAEIAQgBLAEoASgBvAG4AkQG4AMAAkQHAANAAkQHQANgAkQHYAOgAkQHoAPAAkQHwAPgAkQH4AAABkQEAAQgBkQEIARABkQEQARgBkQEYASABkQEgASgBkQEoATABkQEwATgBkQE4AToBkgEyASoBkgE6ATIBkgHSAMIAkgHaANIAQgCSAcIAkgECAfoAkgEKAQIBkgHqANoAkgHyAOoAkgH6APIAkgEiARoBkgESAQoBkgEaARIBkgEqASIBbgBaAXIBQgCKAZIBSgByAYoBkQE6AZIBcgGLAYoBigGLAZIBcgFaAXMBcgFzAYsBcwFaAWYBKAApACEAIAAhABkAMAAxACkAGAAZABEAEAARAAkACAAJAAEAAAABAAMAIQBZABkAKQAxAIEAOQCZADEAOQBBAKEAIQApAGsAIQBrAGEAIQBhAFkAGQBZAFEAKQB5AGsAKQCBAHkAMQCJAIEAMQCZAIkAGQBTABEAEQBTAAkACQBTAAEAGQBRAFMAOQChAJkAQQCxAKEAQQC5ALEAQQDBALkAAgADAAsACgALABMAEgATABsAGgAbACMAIgAjACsAKgArADMAMgAzADsAOgA7AEMAQgBDAEsASgBLAG8AbgBvAJMAAQBTAAMAAwBTAFsAAwBbAGMAAwBjAG0AAwBtAHsAAwB7AIMAAwCDAIsAAwCLAJsAAwCbAKMAAwCjALMAAwCzALsAAwCmAQsACwCmARMAEwCmARsAGwCmASMAIwCmASsAAwC7AKYBKwCmATMAMwCmATsAOwCfAUMAQwBlAUsASwBnAW8AQQCiAcEAogHRAMEAogHZANEAogHpANkAogHxAOkAogH5APEAogEBAfkAogEJAQEBogERAQkBogEZAREBogEhARkBogEpASEBogExASkBpgE5ATEBogGmATEBZgFbAWcBpgE7ATkBpgErATMBpgEzATsBpgEjASsBpgG7AMMApgHDANMApgHTANsApgHbAOsApgHrAPMApgHzAPsApgELARMBpgH7AAMBpgEDAQsBpgEbASMBpgETARsBSwBlAWcBbwBnAVsBOwCmAZ8BQwCfAWUBQwCfAZ8BogGlAaYBbgCSAFoBkgCqAFIBbgCTAJIAkgCrAKoAqgDLAMoAygDjAOIAqgDKAEoBygDiAEIBygBCAUoBqgBKAVIBkgBSAVoB4gBDAUIBQgFLAUoBSgFTAVIBUgFbAVoBZgFaAVsBkgCTAKsAqgCrAMsAygDLAOMAbwBbAZMAkwBTAasA4gDjAEMBQgFDAUsBSgFLAVMBUgFTAVsBqwBLAcsAywBDAeMAywBLAUMBqwBTAUsBkwBbAVMBYABYAFkAWABQAFEAeABqAGsAgAB4AHkAiACAAIEAmACIAIkAoACYAJkAsACgAKEAuACwALEAwAC4ALkA0ADAAMEA2ADQANEA6ADYANkA8ADoAOkAagBgAGEAUABSAFMAUgBaAFsAWgBiAGMAYgBsAG0AbAB6AHsAegCCAIMAggCKAIsAigCaAJsAmgCiAKMAogCyALMAsgC6ALsA2gDqAOsA6gDyAPMAugDCAMMAwgDSANMA0gDaANsA+ADwAPEAAAH4APkACAEAAQEBEAEIAQkBGAEQAREBIAEYARkBKAEgASEBMAEoASkBOAEwATEBOgE4ATkBMgE6ATsB8gD6APsA+gACAQMBAgEKAQsBEgEaARsBGgEiASMBKgEyATMBIgEqASsBCgESARMBWABRAFkAUwBRAFAAgAB5AIEAagBhAGsAawB5AHgAgQCJAIgAmACJAJkAoACZAKEAoQCxALAAuACxALkAwAC5AMEA0ADBANEA2ADRANkA6ADZAOkA8ADpAPEAWQBhAGAAUgBbAFMAWgBjAFsAYgBtAGMAbAB7AG0AegCDAHsAggCLAIMAigCbAIsAmgCjAJsAogCzAKMAsgC7ALMAugDDALsA6gDzAOsAwgDTAMMA0gDbANMA2gDrANsA+ADxAPkAAAH5AAEBCAEBAQkBEAEJAREBGAERARkBIAEZASEBKAEhASkBMAEpATEBOAExATkBOQE7AToBOwEzATIB8gD7APMA+gADAfsACgETAQsBAgELAQMBGgEjARsBMwErASoBIgErASMBEgEbARMBtQrSCrYKrAq1CrYKtgrSCtMK0grrCtMK6wreCtMKtQr7C9IKrAqtCgMMrAoDDLUK6wqzC/MK0grTC+sK8wqbC/sK+wp7CwMLAwt7C2ML+wqbC3sL6wrzCuwK8wr7CvQK+woDC/wK6wrsCt4KAwtjCwQL8wqzC5sL6wrTC7ML0gr7C9MLtQoDDPsLYwt7C2QLewubC3wLmwuzC5wLswvTC7QL0wv7C9QL+wsDDPwLAwwLDAQMCwwTDAwM3grsCt8K8wr0CuwK+wr8CvQKAwsEC/wKYwtkCwQL3wrUC9oK2wraCtQLlgrLCgwM7Ar0CrQL3wrsCtQLzArbCvwL9Ar8CpwL/AoEC3wLzAoEDMsKBAtkC3wL/Ap8C5wLewt8C2QLmwucC3wLswu0C5wL0wvUC7QL+wv8C9QLAwwEDPwLCwwMDAQM9AqcC7QL7Aq0C9QL2wrUC/wLzAr8CwQMywoEDAwMlgoMDBQMqAqhCq0KrQqhCgsLrQozCzsLrQpDC0sLrQo7C0MLrQpLC1MLrQpbC2sLrQpTC1sLrQobCyMLrQoTCxsLrQoLCxMLrQorCzMLrQojCysLrQprC3MLrQpzC4MLrQqDCwMMrgq4CrcKtwq4CtUKtwrVCtQK1ArVCuEKoQoNCwsLoQoVCw0LoQodCxULoQolCx0LoQotCyULoQo1Cy0LoQo9CzULoQpFCz0LoQpNC0ULoQpVC00LoQpdC1ULoQptC10LoQquCv0Lrgq3Cv0LtwrUCtkLoQp1C20LoQqFC3ULoQqNC4UL1ArhCu4KAwyDC4sLAwyLC5MLAwyTC6MLCwyjC6sLAwyjCwsMCwyrC7sLCwy7CxMMEwzDCxsMEwy7C8MLGwzDC8sLGwzLC9ULGwzVCyMMIwzVC+MLIwzjC+sLKwzrC/MLIwzrCysMKwzzC/ULKwz1CzMMMwz1CzsMOwz1C0MMEwwbDBQMGwwjDBwMIwwrDCQMKwwzDCwMMww7DDQMOwxDDDwMQwxFDEQMoQpFDI0L1Aq1C9kLtwrZC/0LoQr9CwUMoQoNDBUMoQoVDB0MoQoFDA0MoQo9DEUMoQo1DD0MoQodDCUMoQolDC0MoQotDDUMRQyVC40LRQylC5ULRQy9C60LRQytC6ULRQzFC70LRQz1C+0LRQztC+ULRQzXC80LRQzNC8ULRQzlC9cLQwz1C0UM2Qu1C9oLRQw9DEYMPQw1DD4M2Qv+C/0LDQwFDA4M/QsGDAUMHQwVDB4MLQwlDC4MNQwtDDYMHQwmDCUMDQwWDBUMlgpECzwLlgpMC0QLlgpUC0wLlgpcC1QLlgpsC1wLlgp0C2wLlgo0CywLlgosCyQLlgokCxwLlgocCxQLlgoUCwwLlgo8CzQLlgqEC3QLlgqMC4QLlgqUC4wLlgoMCw4L4QriCu4KlgoOC5cKwgrRCsEK4grgCu4KlwoOCxYLlwoWCx4LlwoeCyYLlwomCy4LlwouCzYLlwo2Cz4Llwo+C0YLlwpGC04LlwpOC1YLlwpWC14LlwpeC24LlwpuC3YLlwoGDMIKwgraC9EK0QraC+AKlwp2C4YLlwqGCwYMDAwTDBQMGwwcDBQMIwwkDBwMKwwsDCQMMww0DCwMOww8DDQMQwxEDDwMlgoUDBwMlgocDCQMlgpEDJQLlgokDCwMlgosDDQMlgo0DDwMlgo8DEQMRAykC5QLRAysC6QLRAy8C6wLRAzEC7wLRAzMC8QLRAzWC8wLRAzkC9YLRAzsC+QLRAz0C+wLRAxGDPQLRQxGDEQMPQw+DEYMNQw2DD4M2QvaC/4L/Qv+CwYMBQwGDA4MJQwmDC4MLQwuDDYMHQweDCYMDQwODBYMFQwWDB4M4AraC7YLwgr+C9oLwgoGDP4LBgyGC44LBgyOC5YLBgyWC6YLDgymC64LLgz2C/QLHgzGC84LHgzOC9gLLgzuC/YLJgzmC+4LJgzYC+YLRgw+DPQLNgwuDPQLPgw2DPQLLgwmDO4LFgyuC74LFgy+C8YLDgwGDKYLHgzYCyYMDgyuCxYMHgwWDMYL1ArtCrUL7Qr1Cp0L9Qr9Cn0L/QoFC2UL/QplC30L9Qp9C50L7QqdC7UL1AruCu0K7Qr2CvUK9Qr+Cv0K/QoGCwULBQtmC2ULZQt+C30LfQueC50LnQu2C7UL7QruCvYK9Qr2Cv4K/Qr+CgYLBQsGC2YL4Aq2C+4K7gqeC/YK9gp+C/4K/gpmCwYL/gp+C2YL9gqeC34L7gq2C54LZQtmC34LfQt+C54LnQueC7YL2gu1C7YLOwszCzQLKwsjCyQLMwsrCywLSwtDC0QLUwtLC0wLQws7CzwLIwsbCxwLGwsTCxQLEwsLCwwLCwsNCw4LDQsVCxYLFQsdCx4LHQslCyYLJQstCy4LLQs1CzYLNQs9Cz4LPQtFC0YLRQtNC04LTQtVC1YLWwtTC1QLawtbC1wLcwtrC2wLgwtzC3QLiwuDC4QLkwuLC4wLowuTC5QLqwujC6QLuwurC6wLwwu7C7wLywvDC8QL1QvLC8wL4wvVC9YL6wvjC+QL8wvrC+wL9QvzC/QLVQtdC14LhQuNC44LjQuVC5YLlQulC6YLpQutC64L1wvlC+YLxQvNC84LzQvXC9gLrQu9C74LvQvFC8YLXQttC24LbQt1C3YLdQuFC4YL7Qv1C/YL5QvtC+4LHAskCyMLMwssCzQLKwskCywLSwtEC0wLUwtMC1QLOws0CzwLQws8C0QLFAscCxsLDAsUCxMLDgsMCwsLDQsWCw4LFQseCxYLHQsmCx4LJQsuCyYLLQs2Cy4LNQs+CzYLPQtGCz4LRQtOC0YLTQtWC04LWwtUC1wLawtcC2wLcwtsC3QLgwt0C4QLiwuEC4wLkwuMC5QLowuUC6QLqwukC6wLuwusC7wLwwu8C8QLywvEC8wL1QvMC9YL4wvWC+QL6wvkC+wL8wvsC/QLVQteC1YLXQtuC14LjQuWC44LpguWC5ULpQuuC6YL7gvmC+UL2AvOC80L1wvmC9gLxgu+C70LrQu+C64LxQvOC8YLbQt2C24LdQuGC3YLhQuOC4YL9Av2C/UL7Qv2C+4LlACsAJUArADMAK0AzADkAM0AlABcAawArABUAcwAzABMAeQA5ABMAUQBzABUAUwBrABcAVQBlAB0AVwB5ABEAeUARAFMAUUBTAFUAU0BVAFcAVUBXAF0AV0BlACVAHEArACtAJUAzADNAK0A5ADlAM0ARAFFAeUATAFNAUUBVAFVAU0BXAFdAVUBlQCtAF0BrQDNAFUBzQDlAE0B5QBFAU0BzQBNAVUBrQBVAV0BlQBdAWoBBAAGAFQABABkAHIABAB8AIQABAByAHwABABcAGQABABUAFwABACEAIwABACcAKQABACMAJwABACkALQABAC0ALwAJACTASwAHAAUAJMBJAAcAJMBFAAMAJMBDAAEAJMBRAA8AJMBNACTATwANAAsAJMBRACTAUwATACMAXAAlABwAHQBBAC8AJMBNAA8ADUAJAAsACUAHAAVABQAJAAdABwANAAtACwARABMAEUARAA9ADwATABwAE0AFAANAAwADAAFAAQAlABxAHAABgAOAFQADgAWAFQAFgAeAFQAHgBWAFQAHgAmAFYAJgAuAGYAJgBeAFYAJgBmAF4ALgB0AGYALgB+AHQANgCGAH4ANgCOAIYALgA2AH4ANgA+AI4APgCeAI4APgBGAKYAPgCmAJ4ARgC2AKYARgC+ALYARgDGAL4ABAAHAAYABgAPAA4ADgAXABYAFgAfAB4AHgAnACYAJgAvAC4ALgA3ADYAkwG8AMQAkwHEANQAkwHUANwAcACMAXQBTACTAYwBkwHcAOwAkwHsAPQAkwH0APwAkwH8AAQBkwEEAQwBkwEMARQBkwEUARwBkwEcASQBkwEkASwBkwEsATQBkwE0ATwBkwE8AT4BjAGTAY0BdAGMAXUBjAGNAXUBdAF1AWgBXQF0AWgBRgCUAcYAlAHWAMYAlAHeANYAlAEeARYBlAEmAR4BlAE+ATYBlAE2AS4BlAEuASYBlAHuAN4AlAH2AO4AlAH+APYAlAEGAf4AlAEOAQYBlAEWAQ4BkwE+AZQBNAA1AC0APAA9ADUALAAtACUAHAAdABUAJAAlAB0ARABFAD0ATABNAEUAcABxAE0AFAAVAA0ADAANAAUABAAFAAcANQCFAC0ANQA9AJ0AJQAtAHMARQClAD0ANQCNAIUANQCdAI0AJQBdAB0AFQBXAA0AHQBXABUADQBXAAUAJQBzAGUAJQBlAF0AHQBdAFUALQB9AHMALQCFAH0AHQBVAFcAPQClAJ0ARQC1AKUARQC9ALUARQDFAL0ARQBNAIIBTQBxAIIBlQBqAXEABgAHAA8ADgAPABcAFgAXAB8AHgAfACcAJgAnAC8ALgAvADcANgA3AD8ABQBXAAcABwBXAF8ABwBfAGcABwBnAHUABwB1AH8ABwB/AIcABwCHAI8ABwCPAJ8ABwCfAKcABwCnALcABwC3AL8ABwCoAQ8ADwCoARcAFwCoAR8AHwCoAScABwC/AKgBJwCoAS8ALwCoATcAXQFoAWkBRQCnAcUApwHVAMUAcQBqAYMBcQCDAYIBRQCCAacBpwHdANUApwHtAN0ApwH1AO0ApwH9APUApwEFAf0ApwENAQUBpwEVAQ0BpwEdARUBpwElAR0BpwEtASUBpwE1AS0BpwE9ATUBXQFpAWoBpwGoAT0BqAE/AT0BqAG/AMcAqAHHANcAqAE3AT8BqAEPARcBqAEvATcBqAEnAS8BqAEXAR8BqAEfAScBqAHXAN8AqAHfAO8AqAHvAPcAqAH3AP8AqAH/AAcBqAEHAQ8BRgBOAI4BTgB2AHYBdgCWAF4BlgCuAFYBNgA/AD4APgBHAEYARgBPAE4ATgB3AHYAdgCXAJYAlgCvAK4ArgDPAM4AzgDnAOYArgDOAE4BzgDmAEYBzgBGAU4BrgBOAVYBdgBeAXYBlgBWAV4BRgCOAZQBTgB2AY4BjgGPAZQBdgGPAY4BXgF3AXYBdgF3AY8BXgFsAXcB5gBHAUYBRgFPAU4BTgFXAVYBVgFfAV4BXgFfAWwBPgA/AEcARgBHAE8ATgBPAHcAdgB3AJcAlgCXAK8ArgCvAM8AzgDPAOcANwCoAT8APwB8AUcARwB9AU8ATwBrAXcAdwBfAZcAlwBXAa8A5gDnAEcBRgFHAU8BTgFPAVcBVgFXAV8BbAFfAW0BrwBPAc8AzwBHAecARwB8AX0BzwBPAUcBrwBXAU8BTwB9AWsBdwBtAV8BlwBfAVcBPwCoAXwBdwBrAW0BZABcAF0AXABUAFUA1ADEAMUA3ADUANUA7ADcAN0AjACEAIUAnACMAI0AfAByAHMAhAB8AH0AcgBkAGUApACcAJ0AtACkAKUAvAC0ALUAxAC8AL0A9ADsAO0AVABWAFcAVgBeAF8AXgBmAGcAZgB0AHUAdAB+AH8AfgCGAIcAhgCOAI8AjgCeAJ8AngCmAKcApgC2ALcAtgC+AL8AvgDGAMcAxgDWANcA1gDeAN8A3gDuAO8A7gD2APcA/AD0APUABAH8AP0ADAEEAQUBFAEMAQ0BHAEUARUBJAEcAR0BLAEkASUBNAEsAS0BPAE0ATUBPgE8AT0BNgE+AT8BLgE2ATcBJgEuAS8BBgEOAQ8B9gD+AP8A/gAGAQcBFgEeAR8BHgEmAScBDgEWARcBXABVAF0AVwBVAFQAxAC9AMUA1ADFANUA3ADVAN0AhAB9AIUAnACNAJ0AhQCNAIwAcgBlAHMAcwB9AHwAXQBlAGQApACdAKUApQC1ALQAvAC1AL0A7ADdAO0A9ADtAPUAVgBfAFcAXgBnAF8AZgB1AGcAdAB/AHUAfgCHAH8AhgCPAIcAjgCfAI8AngCnAJ8ApgC3AKcAtgC/ALcAvgDHAL8AxgDXAMcA1gDfANcA3gDvAN8A7gD3AO8A/AD1AP0ABAH9AAUBDAEFAQ0BFAENARUBHAEVAR0BJAEdASUBLAElAS0BNAEtATUBPAE1AT0BPQE/AT4BPwE3ATYBNwEvAS4BBgEPAQcBDgEXAQ8B9gD/APcA/gAHAf8AHgEnAR8BFgEfARcBJgEvAScB7wq3C/cK9wqfC/8K/wp/CwcLBwt/C2cL/wqfC38L7wr3CvAK9wr/CvgK/woHCwAL7wrwCuMKBwtnCwgL9wq3C58L7wrbC7cLZwt/C2gLfwufC4ALnwu3C6ALtwvbC7gL9wr4CvAK/woAC/gKBwsICwALZwtoCwgL8Ar4CrgL+AoAC6ALAAsIC4ALCAtoC4ALAAuAC6ALfwuAC2gLnwugC4ALtwu4C6AL+AqgC7gL8Aq4C9wLmAqcCpkKrwq5CroKuQrWCroKugrWCtcK7wrXCtYK7wrjCtcKkQqQCg8LkQoPCxcLuQr/C9YKrwqwCgcMsAqxCgcMrwoHDLkKkQoPDLEK7wrWCtsLkQonCy8LkQovCzcLkQo3Cz8LkQo/C0cLkQpHC08LkQpPC1cLkQpXC18LkQpfC28LkQpvC3cLkQp3C4cLkQqHC48LkQqPCw8MkQofCycLkQoXCx8LkAoRCw8LkAoZCxELkAohCxkLkAopCyELkAoxCykLkAo5CzELkApBCzkLkApJC0ELkApRC0kLkApZC1ELkAphC1kLkApxC2ELkAp5C3ELkAqJC3kL1gr/C9sLuQoHDP8LsQoPDAcMDwyPC5cLDwyXC6cLDwynC68LFwyvC78LFwy/C8cLDwyvCxcMFwzHCx8MHwzPCycMHwzHC88LJwzPC90LJwzdC+cLLwznC+8LLwzvC/cLNwz3C/kLJwznCy8MLwz3CzcMNwz5Cz8MPwz5C0cM2wv/C9wL/wsHDAAMBwwPDAgMDwwXDBAMFwwfDBgMHwwnDCAMJwwvDCgMLww3DDAMNww/DDgMPwxHDEAMRwxJDEgMkApBDIkLkAoRDBkMkAoZDCEMkAohDCkMkAo5DEEMQQyRC4kLkAoxDDkMkAopDDEMSQz5C/ELSQzxC+kLSQzpC98LRwz5C0kMSQypC5kLSQzBC7ELSQyxC6kLSQzJC8ELQQyZC5ELSQzfC9ELSQzRC8kLSQyZC0EMSQxBDEoMQQw5DEIMOQwxDDoMGQwRDBoMGQwiDCEMMQwpDDIMIQwqDCkM8ArkCuMKnwoIDKAK5QrkCtwLygrlCgAMygoADMkKnwrJCggMmAqgChAM8ArcC+QKmAooCyALmAo4CzALmAowCygLmApACzgLmApQC0gLmApIC0ALmApwC2ALmAp4C3ALmApYC1ALmApgC1gLmAqIC3gLmAqQC4gLmAqYC5ALmAogCxgLmAoYCxALmAoQCxILmAoSC5wKnAoSCxoLnAoaCyILnAoiCyoLnAoqCzILnAoyCzoLnAo6C0ILnApCC0oLnApKC1ILnApSC1oLnApaC2ILnApiC3ILnApyC3oLnAp6C4oLnAqKCwoMuAvbC9wL/wsADNwLBwwIDAAMDwwQDAgMFwwYDBAMHwwgDBgMJwwoDCAMLwwwDCgMNww4DDAMPwxADDgMRwxIDEAM5QrcCwAMyQoADAgMoAoIDBAMmAoQDBgMmAoYDCAMmApIDJgLmAogDCgMmAooDDAMmAowDDgMmAo4DEAMmApADEgMSAyoC5gLSAywC6gLSAzAC7ALSAzIC8ALSAzQC8gLSAzeC9ALSAzoC94LSAzwC+gLSAz4C/ALSAxKDPgLSQxKDEgMQQxCDEoMOQw6DEIMMQwyDDoMGQwaDCIMKQwqDDIMIQwiDCoMCgyKC5ILCgySC5oLCgyaC6oLEgyqC7ILMgz6C/gLSgxCDPgLQgw6DPgLOgwyDPgLGgyyC8ILGgzCC8oLIgzKC9ILIgzSC+ALMgzyC/oLKgzqC/ILKgzgC+oLIgzgCyoMCgyqCxIMGgwSDLILGgzKCyIMMgwqDPILswq8CrsKuwq8CtkKuwrZCtgK2ArZCucKkAqyChEMsgqzCgkMswq7CgEMuwrYCuEL2ArxCrkL8Qr5CqEL+QoBC4ELAQsJC2kLAQtpC4EL+QqBC6EL8QqhC7kL2AryCvEK8Qr6CvkK+QoCCwEL2ArnCvIKAQsKCwkLCQtqC2kLswoBDAkM2Aq5C+ELuwrhCwEMsgoJDBEMaQuCC4ELgQuiC6ELoQu6C7kLuQviC+EL4QsCDAEMAQwKDAkMCQwSDBEM5wroCvIK8QryCvoK+Qr6CgILAQsCCwoLCQsKC2oL6ArmCvIKnAoKDMcKxwriC8gKyAriC+YK5gq6C/IK8gqiC/oK+gqCCwILAgtqCwoLAguCC2oL+gqiC4IL8gq6C6ILaQtqC4ILgQuCC6ILoQuiC7oLuQu6C+ILAQwCDAoM4QviCwIMCQwKDBIMGgwRDBIMxwoCDOILxwoKDAIM5griC7oLPws3CzgLJwsfCyALHwsXCxgLLwsnCygLNwsvCzALRws/C0ALTwtHC0gLVwtPC1ALFwsPCxALDwsRCxILEQsZCxoLGQshCyILIQspCyoLKQsxCzILMQs5CzoLOQtBC0ILQQtJC0oLSQtRC1ILUQtZC1oLdwtvC3ALhwt3C3gLjwuHC4gLXwtXC1gLbwtfC2ALlwuPC5ALpwuXC5gLrwunC6gLvwuvC7ALxwu/C8ALzwvHC8gL3QvPC9AL5wvdC94L7wvnC+gL9wvvC/AL+Qv3C/gL3wvpC+oLWQthC2ILYQtxC3ILcQt5C3oLeQuJC4oLiQuRC5ILkQuZC5oLmQupC6oLqQuxC7ILsQvBC8ILwQvJC8oLyQvRC9IL0QvfC+AL8Qv5C/oL6QvxC/ILNwswCzgLIAsoCycLGAsgCx8LLwsoCzALRwtAC0gLPws4C0ALTwtIC1ALVwtQC1gLEAsYCxcLEgsQCw8LEQsaCxILGQsiCxoLIQsqCyILKQsyCyoLMQs6CzILOQtCCzoLQQtKC0ILSQtSC0oLUQtaC1ILbwtgC3ALdwtwC3gLhwt4C4gLXwtYC2ALjwuIC5ALlwuQC5gLpwuYC6gLrwuoC7ALvwuwC8ALxwvAC8gLzwvIC9AL3QvQC94L5wveC+gL7wvoC/AL9wvwC/gL8gvqC+kLWQtiC1oLYQtyC2ILcQt6C3ILeQuKC3oLiQuSC4oLkQuaC5ILqguaC5kLqQuyC6oLsQvCC7ILygvCC8EL4AvSC9EL3wvqC+ALyQvSC8oL+Av6C/kL8Qv6C/IL9AEOAg8C1QHbAdwB9AH1AdsB9AEPAvUB1QHcAdYB2wH1AdwB9QELAvkB9QEPAgsCCwIPAhEC1gHcAeAB9QHkAdwB3AHkAeAB9QH5AeQBuQG6AbsBugHKAcwBugG8AbsBugHMAbwBJgObBCcDJwOVBCkDKQOVBEEDQQOVBEsDJgOaBJsEJwOZBJUEJwObBJ0EJwOdBJkEvQG+Ab8BvgHOAdABvgHAAb8BvgHQAcAB1wHYAd0B3QHeAfYB9gH3ARQC3QHYAd4B9gHeAfcBFAL3ARUC2AHiAd4B3gHiAeYB3gHmAfsB3gH7AfcB+wENAvcB9wENAhMC9wETAhUCPQNDA6oHQwNNA6oHPgM/AxsJPQMcCT8DhAVRCYUFhQXLB4cFhwXLB4kFiQXLB5MFhAVQCVEJkwXLB84HhQVFCMsHhQUXCkUIhQVRCXYJhQV2CZgJhQWYCc0JhQXNCQkKhQUJChcKRQhTCUgIUAl1CXYJdQmXCZgJlwnMCc0JzAkICgkKCAoWChcKFgo2CjcKNgpKCksKSgpYClkKWAppCmoKaQptCm4KbQpzCnQKcwp3CngKdwp5CnoKeQp7CnwKUAl2CVEJdQmYCXYJRQgXClMJlwnNCZgJzAkJCs0JCAoXCgkKFgo3ChcKNgpLCjcKSgpZCksKWApqClkKaQpuCmoKbQp0Cm4Kcwp4CnQKdwp6CngKeQp8CnoKUwkXCmwJbAk3Co4JbAkXCjcKjgk3Cq4JNwrlCa4J5QlLCgMKNwpLCuUJAwpZChEKEQpZCh8KAwpLClkKHwpqCjMKHwpZCmoKMwpuCkUKMwpqCm4KRQpuCk8KTwp0ClUKTwpuCnQKVQp4ClcKVwp6Cl0KVQp0CngKVwp4CnoKXQp6CnwKXQp8CmEKewp+CnwKYQp8Cn4Kewp9Cn4KYQp+CmQKPQOqBxwJPwMcCRsJqgcSCRgJfwqCCoAKZgqACoIKfwqBCoIKZgqCCmgKTAo4CjkKTApNClIKGgobCjgKqgcYCRoJqgcaCRwJTAo5Ck0KUgpNClMKOAobCjkKNQpHCjkKRwpJCk0KRwpNCjkKSQpTCk0KGwoZCh0KGwodCjkKNQo5Ch0KyQHMAcoByQHLAcwBSgNLA5QESwOVBJQEzQHQAc4BzQHPAdABTAOqB00DkgWTBc0HzQeTBc4HRwhICFMJRwhTCVIJUglTCWsJawlsCY0JjQmOCa0JrQmuCeQJ5AnlCQIKAgoDChAKEAoRCh4KHgofCjIKMgozCkQKRApFCk4KTgpPClQKVApVClYKVgpXClwKXApdCmAKawlTCWwJjQlsCY4JrQmOCa4J5AmuCeUJAgrlCQMKEAoDChEKHgoRCh8KMgofCjMKRAozCkUKTgpFCk8KVApPClUKVgpVClcKXApXCl0KYApdCmEKYAphCmIKYQpjCmIKYQpkCmMKTAMRCRIJTAMSCaoHZQpmCmcKZgpoCmcK4QHlAeYB5QH6AfsB+gEMAg0CDAISAhMCPANCA0MDQgNMA00D4QHmAeIB5QH7AeYB+gENAvsBDAITAg0CPANDAz0DQgNNA0MDvwHAAc8B1wHhAeIBzwHAAdAB1wHiAdgBEgIUAhUCPAM9Az4DEgIVAhMCPgM9Az8DEQkXCRgJFwkZCRoJNApGCkcKRgpICkkKGAocCh0KNAo1ChwKEQkYCRIJFwkaCRgJNApHCjUKRgpJCkcKGAodChkKHAo1Ch0KZwpoCoEKSApSClMKgQpoCoIKSApTCkkKGQkbCRwJGgoYChkKGQkcCRoJGgoZChsKuwG8AcsBvQHNAc4BywG8AcwBvQHOAb4BYwpkCn0KZQp/CoAKfQpkCn4KZQqACmYKCgL4AfkBCgILAhAC3wHgAeMB4wHkAfgBKAMpA0ADQANBA0oDCgL5AQsCEAILAhEC4wHgAeQB+AHkAfkBQAMpA0EDSgNBA0sD1QHWAd8BuQHJAcoB3wHWAeABuQHKAboBDgIQAhECJgMnAygDDgIRAg8CKAMnAykDlASVBJgEmASZBJwEmASVBJkEnASZBJ0EhgWHBYgFiAWJBZIFiAWHBYkFkgWJBZMFmgScBJ0EmgSdBJsEhAWFBYYFhgWFBYcFLgeiBy8HogekB6MHLgcxBzAHMAelB6QHLgcvBzEHogejBy8HLwejBzEHMAcxB6UHpAelB6MHowelBzEHMgemBzMHMgc1BzQHpgeoB6cHNAepB6gHpgenBzMHMgczBzUHNAc1B6kHqAepB6cHMwenBzUHpwepBzUHhwiKCIkIhwj7CIgI+wj9CPwIiQj+CP0IhwiICIoI+wj8CIgIiAj8CIoIiQiKCP4I/Qj+CPwIigj8CP4IiwiOCI0Iiwj/CIwI/wgBCQAJjQgCCQEJiwiMCI4I/wgACYwIAQkCCQAJjQiOCAIJjAgACY4IjggACQIJjAaQBo0GNgaMBjcGOAaRBpAGNgY5BjgGjAaNBjcGkAaRBo0GOAaSBpEGNgY3BjkGOAaTBpIGOAY5BpMGjQaOBjcGjgaPBjcGNwaPBjkGjwaTBjkGjQa0Bo4GtAamBo4GtAa1BqYGjQaRBrQGtAa2BrUGpga1BqgGtAaRBrYGtQa2BrcGkQa3BrYGkQaSBqgGkQaoBrcGtQa3BqgGjgamBo8GpganBo8GpgaoBqcGqAapBqcGkgapBqgGkgaTBqkGjwanBpMGpwapBpMGlAaYBpUGOgaUBjsGPAaZBpgGOgY9BjwGlAaVBjsGmAaZBpUGPAaaBpkGOgY7Bj0GPAabBpoGPAY9BpsGlQaWBjsGlgaXBjsGOwaXBj0GlwabBj0GlQa4BpYGuAaqBpYGuAa5BqoGlQaZBrgGuAa6BrkGqga5BqwGuAaZBroGuQa6BrsGmQa7BroGmQaaBqwGmQasBrsGuQa7BqwGlgaqBpcGqgarBpcGqgasBqsGrAatBqsGmgatBqwGmgabBq0GlwarBpsGqwatBpsG0AkkCtEJJAomCiUK0AnVCdQJ1AknCiYKJArSCdEJ0AnRCdUJ1AnVCScKJArTCdIJJAolCtMJJgonCiUK1QnWCScK1gnXCScK0wklCtcJJQonCtcJmQnRCZoJ0QmvCZoJ0QnSCa8JmQmbCdEJmQmaCZwJmgmvCZwJ0QmbCdUJmQmcCZsJmwnWCdUJmwmcCbEJmwmxCdYJrwmxCZwJrwnSCbAJ0gnTCbAJrwmwCbIJrwmyCbEJsQmyCdcJsQnXCdYJsAnTCbIJ0wnXCbIJ2AkoCtkJKAoqCikK2AndCdwJ3AkrCioKKAraCdkJ2AnZCd0J3AndCSsKKArbCdoJKAopCtsJKgorCikK3QneCSsK3gnfCSsK2wkpCt8JKQorCt8JnQnZCZ4J2QmzCZ4J2QnaCbMJnQmfCdkJnQmeCaAJngmzCaAJ2QmfCd0JnQmgCZ8JnwneCd0JnwmgCbUJnwm1Cd4Jswm1CaAJswnaCbQJ2gnbCbQJswm0CbYJswm2CbUJtQm2Cd8JtQnfCd4JtAnbCbYJ2wnfCbYJzQfOB88HRwhJCEgIzwdKCEkIzwfOB9AHSQhGCEgIywfMB84HywdFCMwHRQhICEYIzwfQB0oISQhKCEYIRQhGCMwHzgfMB9AHzAdGCNAHRghKCNAH0AbTBtIG0AY2B9EG0gY5BzgHNgc4BzcH0AbRBtMG0gbTBjkHNgc3B9EGOAc5BzcH0QY3B9MG0wY3BzkHAwkGCQUJAwl3CQQJdwl5CXgJBQl6CXkJAwkECQYJBQkGCXoJdwl4CQQJeQl6CXgJBAl4CQYJBgl4CXoJKgMxAzADKgOBAysDMAONA4wDgQOMA4IDKgMrAy0DKgMtAzEDMAMxA18DgQOCAysDMANfA40DXQOEA18DXwOEA40DjAOEA4IDjAONA4QDKwMuAy0DKwOCAywDXQNlA4QDKwMvAy4DKwMsAy8DLAOCA4MDXQNeA2UDZQOFA4QDLgMvA14DLAODAy8DLwODA2cDZwODA4cDXgNmA2UDXgNnA2YDXgMvA2cDggOEA4MDhAOFA4MDhQOGA4MDgwOGA4cDLQMuAzEDMQNgA18DXQNfA2ADMQMuAzIDMQMyA2ADLgNeAzIDMgNeA2ADXQNgA14DZQNqA4UDagOKA4UDZQNrA2oDZQNmA2gDZQNoA2sDagNrA4sDaAOIA2sDagOLA4oDawOIA4sDhQOKA4YDigOIA4YDigOLA4gDZgNpA2gDZgNnA2kDaANpA4kDZwOHA2kDaAOJA4gDaQOHA4kDhgOIA4cDiAOJA4cDMwM6AzkDMwOOAzQDOQOZA5gDjgOYA48DMwM0AzYDMwM2AzoDjgNhAzQDjgOPA2EDOQM6A5kDYQOPA2MDYwOPA5QDmAOUA48DmAOZA5QDNgM7AzoDYwOUA2QDOgOaA5kDNgM3AzsDZAOUA3ADcAOUA5UDOgM7A5oDNwNkAzgDNwM4AzsDOANyAzsDZANwA3EDZANxAzgDOANxA3IDOwNyA5cDOwOXA5oDlAOZA5UDmQOWA5UDmQOXA5YDmQOaA5cDNANhAzUDNAM1AzYDYQNjA2QDYQNiAzUDNgM1AzcDNQNiAzcDNwNiA2QDYQNkA2IDbANwA5ADcAOVA5ADbANtA24DbANuA3EDbAOQA20DbQORA24DbQOQA5EDbgORA5IDbANxA3ADkAOVA5EDlQOSA5EDlQOWA5IDbgOSA28DbwOSA5MDbgNyA3EDbgNvA3IDbwOTA3IDcgOTA5cDkgOWA5MDkwOWA5cDDQRdBA4EDQQZBBgEXQRjBF4EGARkBGMEDQQOBBAEDQQQBBkEGAQZBEcEGARHBGQEXQReBA4EYwRkBF4EEARFBBkEGQRFBEcEDgQRBBAEDgReBA8EEARGBEUEDgQSBBEEDgQTBBIEDgQPBBMEEAQRBDUEEAQ1BEYEXgRfBA8EDwRgBBMEEwRgBDcEXwRhBGIEXwRgBA8EXwRiBGAENwRgBGIENQQ2BEYERgQ2BGIERgRiBGEENgQ3BGIERQRGBEcEXgRkBF8ERwRlBGQEZARhBF8ERwRGBEgERwRIBGUEZARlBGEERgRhBEgEYQRlBEgEEQQWBDUEFgQ6BDUEEQQXBBYEEQQSBBQEEQQUBBcEFgQXBDsEFAQ4BBcEFgQ7BDoENQQ6BDYEOgQ4BDYEOgQ7BDgEFwQ4BDsEEgQVBBQEEgQTBBUEFAQVBDkEEwQ3BBUEFAQ5BDgENgQ4BDcEFQQ3BDkEOAQ5BDcEGgRmBBsEGgQlBCQEZgRrBGcEJARsBGsEGgQbBCAEGgQgBCUEZgRJBBsEJAQlBGwEZgRnBEkEawRsBGcEGwRJBCAEIARJBEsEIARLBEAEIAQmBCUEJQRtBGwEIARABCEEIAQhBCYEJQQmBG4ESwRMBEAEJQRuBG0EIQQiBCYEIgQjBCYEIwRCBCYEJgRCBGoEQARMBEEETARCBEEETARpBGoEaQRtBG4ETARqBEIEaQRuBGoEJgRqBG4ESQRnBEoESQRKBEsEZwRsBGgEZwRoBEoESwRKBEwEbARpBGgESgRoBEwEaARpBEwEbARtBGkEHAQhBDwEPAQhBEAEHAQdBB4EHAQeBCIEHAQ8BB0EHQQ9BB4EPAQ9BB0EPARABD0EQAQ+BD0EHgQ9BD4EHAQiBCEEQARBBD4EHgQ+BB8EPgQ/BB8EHgQjBCIEHgQfBCMEHwQ/BCMEPgRBBD8EPwRCBCMEPwRBBEIEewR+BH0EewR8BH4EewSQBHwEfQSTBJIEkASSBJEEkASRBHwEfQR+BJMEkgSTBJEEfASRBH4EfgSRBJMElAWXBZYFlAUWBpUFlgUZBhgGlAWVBZcFFgYXBpUFlgWXBRkGFgYYBhcGGAYZBhcGlQUXBpcFlwUXBhkGogSABaMEogSlBKQEogSjBKUEpASlBIMFowSBBaUEgAWCBYEFpASDBYIFowSABYEFggWDBYEFpQSBBYMFTgIaAggCZAImAhoCcwJWAiYChQJ7AlYCkQKoAnsCZAJzAiYCcwKFAlYChQKRAnsCNgIAAvIBQgIIAgACLALyAekBOALpAfMBRALzAQECUAIBAgkCZgIJAhsCdQIbAicChwInAlcCkwJXAnwCqwJ8Aq0CQgIAAjYCNgLyASwCLALpATgCOALzAUQCRAIBAlACTgIIAkICTgJkAhoCUAIJAmYCZgIbAnUCdQInAocChwJXApMCkwJ8AqsCqQLKAqgCtgLuAsoCwgIeA+4C1AIkAx4D5gJIAyQDkQKpAqgCqQK2AsoCtgLCAu4CwgLUAh4D1ALmAiQDuAKtAssCxALLAu8C1gLvAh8D+AJSA0gDBANYA1IDEgNTA1kDEANcA1gDGANZA1wD+gIlA0kDBgNJA1MD6AIfAyUDqwKtArgCuALLAsQC1gIfA+gC+gLoAiUDxALvAtYC5gL4AkgD+AIEA1IDBAMQA1gDEAMYA1wDGAMSA1kDEgMGA1MD+gJJAwYDkQKSAqkCkQKGApICQgI2AjcCTgJPAmQCZAJlAnMCTgJCAkMCNgIsAi0CLAI4AjkCOAJEAkUCcwJ0AoUChQKGApECRAJQAlECUAJmAmcCZgJ1AnYCdQKHAogChwKTApQCQgI3AkMCZAJPAmUCTgJDAk8CNgItAjcCLAI5Ai0COAJFAjkCRAJRAkUCcwJlAnQChQJ0AoYCUAJnAlECZgJ2AmcCdQKIAnYChwKUAogCkwKsApQCqQKqArYCtgK3AsICqQKSAqoCtgKqArcCwgLDAtQC1ALVAuYC5gLnAvgC+AL5AgQDBAMFAxADEAMRAxgDGAMZAxID+gIGAwcDEgMTAwYDkwKrAqwCqwK4ArkCuALEAsUC1gLoAukCxALWAtcC+gL7AugCwgK3AsMC1ALDAtUC5gLVAucC+ALnAvkCBAP5AgUDEAMFAxEDGAMRAxkDEgMZAxMDBgMTAwcDqwK5AqwCuALFArkCxALXAsUC1gLpAtcC6AL7AukC+gIHA/sCPQkfCRUJSQkjCR8JWwlDCSMJZwlhCUMJcQmBCWEJSQlbCSMJWwlnCUMJZwlxCWEJggmBCXEJJwkLCQgJLwkICQwJNQkVCQ8JLQkPCQsJNwkMCRAJPwkQCRYJSwkWCSAJXQkgCSQJaQkkCUQJcwlECWIJhAliCYYJNQk9CRUJNQkPCS0JLQkLCScJJwkICS8JLwkMCTcJNwkQCT8JPwkWCUsJSQkfCT0JSwkgCV0JXQkkCWkJaQlECXMJcwliCYQJhAmGCZUJggmrCYEJkwniCasJpQkGCuIJuwkUCgYKxgkiChQKggmTCasJkwmlCeIJpQm7CQYKuwnGCRQKlQmGCawJpwmsCeMJvQnjCQcKyAkHChUK6gkwCiIK8gk8CjAK+glDCjwK/AkxCj0KAAo9CkMK9AkjCjEK7AkVCiMKxgnqCSIKlQmsCacJpwnjCb0JvQkHCsgJ9AnsCSMKyAkVCuwJ6gnyCTAK8gn6CTwK+gkACkMKAAr8CT0K/An0CTEKgglxCXIJggmDCZMJcQloCXIJgglyCYMJSQk9CT4JNQktCS4JNQk2CT0JSQlKCVsJWwlcCWcJLQknCSgJJwkvCTAJLwk3CTgJZwloCXEJNwk/CUAJPwlLCUwJSwldCV4JXQlpCWoJaQlzCXQJcwmECYUJNQkuCTYJPQk2CT4JSQk+CUoJWwlKCVwJLQkoCS4JJwkwCSgJLwk4CTAJNwlACTgJZwlcCWgJPwlMCUAJSwleCUwJXQlqCV4JaQl0CWoJcwmFCXQJhAmWCYUJkwmUCaUJkwmDCZQJpQmmCbsJuwm8CcYJxgnHCeoJ6gnrCfIJ8gnzCfoJ9An1CewJ+gn7CQAKAAoBCvwJ/An9CfQJhAmVCZYJlQmnCagJpwm9Cb4JvQnICckJyAnsCe0JpQmUCaYJuwmmCbwJxgm8CccJ6gnHCesJ8gnrCfMJ+gnzCfsJAAr7CQEK/AkBCv0J9An9CfUJlQmoCZYJvQnJCb4Jpwm+CagJyAntCckJ7An1Ce0JSgIYAgYCMgL+AfABPgIGAv4BjQKiAnkCYAIkAhgCbwJUAiQCgQJ5AlQCPgL+ATICYAJvAiQCSgIGAj4CYAIYAkoCbwKBAlQCgQKNAnkCKgLwAegBNALoAfEBQALxAf8BTAL/AQcCYgIHAhkCcQIZAiUCgwIlAlUCjwJVAnoCpQJ6AqcCMgLwASoCKgLoATQCNALxAUACQAL/AUwCTAIHAmICYgIZAnECcQIlAoMCgwJVAo8CjwJ6AqUCowLIAqICsgLsAsgCvgIcA+wC0AIiAxwD4gJGAyID9AJQA0YDAANWA1ADjQKjAqICowKyAsgCsgK+AuwCvgLQAhwD0ALiAiID4gL0AkYD9AIAA1ADAAMMA1YDtAKnAskCwALJAu0C0gLtAh0DDgNRA1cD9gIjA0cDAgNHA1EDDANbA1YDFgNXA1sD5AIdAyMD5ALSAh0D5AIjA/YCpQKnArQCtALJAsACwALtAtICDAMWA1sDFgMOA1cDDgMCA1EDAgP2AkcDPgIyAjMCYAJKAksCYAJhAm8CSgI+Aj8CgQKCAo0CjQKOAqMCbwJwAoECPgIzAj8CYAJLAmECSgI/AksCjQKCAo4CbwJhAnACgQJwAoICMgIqAisCKgI0AjUCNAJAAkECQAJMAk0CTAJiAmMCYgJxAnICcQKDAoQCgwKPApACMgIrAjMCKgI1AisCNAJBAjUCQAJNAkECTAJjAk0CYgJyAmMCcQKEAnICgwKQAoQCjwKmApACowKkArICsgKzAr4CvgK/AtAC0ALRAuIC4gLjAvQC9AL1AgADAAMBAwwDowKOAqQCsgKkArMCvgKzAr8C0AK/AtEC4gLRAuMC9ALjAvUCAAP1AgEDDAMBAw0DjwKlAqYCpQK0ArUCtALAAsECDAMNAxYDFgMXAw4DAgMDA/YCDgMPAwID5ALlAtICwALSAtMC5AL2AvcCpQK1AqYCtALBArUCwALTAsECFgMNAxcDDgMXAw8DAgMPAwMD0gLlAtMC5AL3AuUC9gIDA/cCOQkdCRMJRQkhCR0JMQkTCQ0JKQkNCQkJbQl7CV8JVwlBCSEJYwlfCUEJMQk5CRMJMQkNCSkJRQlXCSEJVwljCUEJRQkdCTkJYwltCV8JbQl8CXsJJQkJCQcJKwkHCQoJMwkKCQ4JOwkOCRQJRwkUCR4JWQkeCSIJZQkiCUIJbwlCCWAJfglgCYAJKQkJCSUJJQkHCSsJKwkKCTMJMwkOCTsJOwkUCUcJRwkeCVkJWQkiCWUJZQlCCW8JbwlgCX4JfgmACZEJfAmpCXsJjwngCakJoQkECuAJtwkSCgQKwgkgChIK5gkuCiAK7gk6Ci4KfAmPCakJjwmhCeAJoQm3CQQKtwnCCRIKwgnmCSAK5gnuCS4K7gn2CToKkQmACaoJowmqCeEJuQnhCQUKxAkFChMK9glCCjoK/gk7CkIK+AkvCjsK8AkhCi8K6AkTCiEKxAm5CQUK8AnoCSEKxAkTCugJkQmqCaMJownhCbkJ9gn+CUIK/gn4CTsK8AkvCvgJRQk5CToJMQkpCSoJMQkyCTkJRQlGCVcJVwlYCWMJYwlkCW0JbQluCXwJfAl9CY8JMQkqCTIJOQkyCToJRQk6CUYJVwlGCVgJbQlkCW4JfAluCX0JYwlYCWQJKQklCSYJJQkrCSwJKwkzCTQJMwk7CTwJOwlHCUgJRwlZCVoJWQllCWYJZQlvCXAJbwl+CX8JKQkmCSoJJQksCSYJKwk0CSwJMwk8CTQJOwlICTwJRwlaCUgJWQlmCVoJZQlwCWYJbwl/CXAJfgmSCX8JjwmQCaEJoQmiCbcJtwm4CcIJwgnDCeYJ5gnnCe4J7gnvCfYJjwl9CZAJoQmQCaIJtwmiCbgJwgm4CcMJ5gnDCecJ7gnnCe8J9gnvCfcJfgmRCZIJkQmjCaQJowm5CboJ8AnxCegJ9gn3Cf4J/gn/CfgJ8An4CfkJxAnFCbkJxAnoCekJkQmkCZIJuQnFCboJowm6CaQJ/gn3Cf8J+An/CfkJ8An5CfEJxAnpCcUJ6AnxCekJRgIWAgQCOgIEAvwBKALuAecBLgL8Ae4BMALnAe8BPALvAf0BSAL9AQUCXAIiAhYCawJSAiICfQJ3AlICiQKcAncCOgL8AS4CLgLuASgCKALnATACMALvATwCPAL9AUgCRgJcAhYCRgIEAjoCXAJrAiICawJ9AlICfQKJAncCSAIFAl4CXgIFAhcCbQIXAiMCfwIjAlMCiwJTAngCnwJ4AqECXgIXAm0CbQIjAn8CfwJTAosCiwJ4Ap8CnQLGApwCrgLqAsYCugIaA+oCzAIgAxoD3gJEAyAD8AJOA0QD/AJUA04DCgNPA1UD/gJFA08DCANaA1QDFANVA1oDiQKdApwCnQKuAsYCrgK6AuoCugLMAhoDzALeAiAD8gLgAiED3gLwAkQD8AL8Ak4D/AIIA1QDCAMUA1oDFAMKA1UDCgP+Ak8D8gJFA/4CsAKhAscCvALHAusCzgLrAhsD4AIbAyED8gIhA0UDsAKfAqECsALHArwCvALrAs4CzgIbA+ACRgJHAlwCXAJdAmsCawJsAn0CfQJ+AokCiQKKAp0COgIuAi8CLgIoAikCKAIwAjECRgI6AjsCMAI8Aj0CPAJIAkkCSAJeAl8CXgJtAm4CbQJ/AoACRgI7AkcCXAJHAl0CfQJsAn4CawJdAmwCiQJ+AooCOgIvAjsCLgIpAi8CKAIxAikCMAI9AjECPAJJAj0CSAJfAkkCXgJuAl8CbQKAAm4CfwKMAoACfwKLAowCiwKgAowCnQKeAq4CrgKvAroCugK7AswCzALNAt4C3gLfAvAC8ALxAvwCsAK8Ar0C/AL9AggDCAMJAxQDFAMVAwoDvALOAs8CzgLgAuEC8gL+Av8CCgMLA/4C8gLzAuACnQKKAp4CrgKeAq8CugKvArsCzAK7As0C3gLNAt8C8ALfAvECvALPAr0C/ALxAv0CCAP9AgkDFAMJAxUDCgMVAwsDzgLhAs8C4ALzAuEC8gL/AvMC/gILA/8CiwKfAqACsAKxAp8CnwKxAqACsAK9ArECzASWBI4E1ASsBJYExASOBIwEwASMBIsExgSLBI0EzgSNBI8E1gSPBJcE4gS4BKwE7ATeBLgE/gT8BN4EBgUQBfwEzATUBJYExASMBMAEzASOBMQEwASLBMYExgSNBM4EzgSPBNYE7AT+BN4E4gSsBNQE4gTsBLgE/gQGBfwEBgURBRAF1gSXBOQE5ASXBK0E7gStBLkEAAW5BN8ECAXfBP0EEwX9BBUF5AStBO4E7gS5BAAFAAXfBAgFCAX9BBMFEQUyBRAFFgVUBTIFLgVyBVQFQAV+BXIFTAWKBX4FVgWaBYoFYgWeBZoFbAWgBZ4FcAWfBaAFbgWbBZ8FZAWLBZsFEQUWBTIFFgUuBVQFLgVABXIFQAVMBX4FTAVWBYoFWAVOBX8FVgViBZoFYgVsBZ4FbAVwBaAFcAVuBZ8FbgVkBZsFWAWLBWQFGAUVBTMFMAUzBVUFQgVVBXMFTgVzBX8FWAV/BYsFGAUTBRUFGAUzBTAFMAVVBUIFQgVzBU4F4gTUBNUE4gTjBOwE7ATtBP4E/gT/BAYFBgUHBREFzATNBNQEzATEBMUExATABMEEwATGBMcExgTOBM8EzgTWBNcE1gTkBOUE5ATuBO8E7gQABQEF1ATNBNUE4gTVBOME7ATjBO0E/gTtBP8EBgX/BAcFEQUHBRIFxATBBMUEzATFBM0EwATHBMEExgTPBMcEzgTXBM8E1gTlBNcE5ATvBOUE7gQBBe8EAAUJBQEFAAUIBQkFCAUTBRQFCAUUBQkFEQUSBRYFFgUXBS4FLgUvBUAFQAVBBUwFTAVNBVYFVgVXBWIFGAUwBTEFMAVCBUMFYgVjBWwFbAVtBXAFcAVxBW4FQgVOBU8FWAVZBU4FbgVvBWQFWAVkBWUFFgUSBRcFLgUXBS8FQAUvBUEFTAVBBU0FVgVNBVcFMAVDBTEFYgVXBWMFbAVjBW0FcAVtBXEFbgVxBW8FQgVPBUMFTgVZBU8FZAVvBWUFWAVlBVkFGAUZBRMFEwUZBRQFGAUxBRkFdgNzA3UDdAObA3MDeAN1A3cDdANzA3YDdgN1A3gDdAOcA5sDfAN7A54DdAN2A3gDdAN4A5wDeAN8A5wDegN3A3kDfAN9A3sDgAN5A38DfgOfA30DeAN3A3oDfAN+A30DegN5A4ADgAN/A6IDeAN+A3wDeAN6A34DegOAA34DfgOAA6IDnAOdA5sDngN7A50DnAOeA50DpAOoA6cDqAOrA6cDrAOvA6sDqAOsA6sDfAOeA5wDqAOqA6wDoAOhA58DogN/A6EDpAOnA6MDpgOjA6UDfgOgA58DoAOiA6EDpgOlA6oDpAOjA6YDqgOlA6kDrgOpA60DsAOtA68DqgOpA64DrAOwA68DrgOtA7ADfgOiA6ADpAOqA6gDpAOmA6oDqgOwA6wDqgOuA7ADsgO1A7EDsgO2A7UDtAOxA7MDtgO3A7UDuAOzA7cDsgOxA7QDtAOzA7gDtgO4A7cDsgO0A7YDtAO4A7YD1gPfA9UD4APdA98D3gPlA90DxAPWA9UD3gPdA+AD1gPgA98D3gPmA+UD5gPoA+UD3gPgA+YDvAO/A7sDugO7A7kDwAPDA78DxAPVA8MDzgPJA80DygPHA8kDyAPLA8cDzAPPA8sDvgO5A70DwgO9A8EDxgPBA8UDvAPAA78DvAO7A7oDugO5A74DwAPEA8MDygPJA84DygPIA8cDyAPMA8sDvgO9A8IDwgPBA8YDzAPQA88DxgPFA9gD0gPNA9ED2gPRA9kD4gPZA+ED5APhA+MD0APTA88D1APbA9MD2APFA9cD3APjA9sD6APnA+UD6APXA+cD0gPRA9oDzgPNA9ID2gPZA+ID4gPhA+QD0APUA9MD1APcA9sD3APkA+MD2APXA+gDvAPKA8ADvAO6A8gDugO+A8gDwAPOA8QDwAPKA84DxAPOA9IDvAPIA8oDvgPMA8gDvgPCA8wDwgPGA9ADwgPQA8wDxgPUA9ADxAPSA9YD1gPaA+AD1gPSA9oD2gPiA+ADxgPYA9QD1APYA9wD3APYA+QD2APoA+QD4APoA+YD4APiA+gD4gPkA+gD7gPxA+0D8gPzA/ED7gPtA/AD7gPyA/ED/AP5A/sD+gP5A/wD/AP7AwYE7gPwA/ID+gP8AwYE7APpA+sD6gPvA+kD8APtA+8D+APrA/cD6gPpA+wD6gPwA+8D8gP0A/MD7APrA/gD9AP1A/MD9gP3A/UDBAQBBAMEAgQHBAEEAAT9A/8D/gMLBP0D9AP2A/UD9gP4A/cDAgQBBAQEBAQDBAoE/gP9AwAE6gPsA/AD8gPwA/QD7AP0A/AD7AP4A/QD9AP4A/YDAgQEBAoE/gMABAwE+gMnBPkDBgT7AwUECAQFBAcEKAQpBCcE+gMoBCcEBgQFBAgELAQzBCsENARPBDMELAQrBC4ELAQ0BDME+gMGBCgEBgQIBCgECAQKBCgELAQwBDQENAQwBFAECgQDBAkEDAQJBAsEKgT/AykEAgQIBAcECgQJBAwE/gMMBAsEAAT/AyoEKAQqBCkELgQrBC0EMgQtBDEEMAQxBC8ERAQvBEMELgQtBDIEMAQvBEQENARQBE8EMAQyBDEEAgQKBAgEAAQqBAwECgQMBCoECgQqBCgELAQuBDAEMAQuBDIEMAREBFAETgRRBE0EUgRTBFEEWARVBFcETgRNBFAETgRSBFEEVgRVBFgEVgR/BFUEdARXBHMEdgRzBHUEWARXBHQEVgSABH8EdARzBHYETgRQBFIEVgRYBHQEVgR0BIAEdAR2BIAEdgR4BIAEUARNBE8EVARDBFMEcgRvBHEEXARZBFsERARDBFQEUgRUBFMEcARvBHIEWgRZBFwEcAR1BG8EeARxBHcEWgR5BFkEegR3BHkEggRbBIEEcgRxBHgEcAR2BHUEWgR6BHkEXARbBIIEeAR3BHoEUgRQBFQEUAREBFQEcARyBHgEcAR4BHYEWgRcBHoEgAR4BIIEXASCBHoEeAR6BIIEgASBBH8EhASHBIMEhASIBIcEgASCBIEEhgSDBIUEigSFBIkEiASJBIcEhASDBIYEhgSFBIoEiASKBIkEhASGBIgEhgSKBIgEqwSoBKoEqQSwBKgEsQS2BLAEswSqBLIEtQSyBLQEnwT2BJ4EqQSoBKsEnwSeBKEEqQSxBLAEsQS3BLYEqwSqBLMEswSyBLUEtwTKBLYEwwS0BMIEywTYBMoE0wTCBNIE2QT0BNgE4QTSBOAE6QTgBOgE9QQCBfQE8QToBPAE9wTwBPYEAwUKBQIFCwUOBQoFtwTLBMoEywTZBNgEwwTCBNMEtQS0BMME0wTSBOEE2QT1BPQEnwT3BPYE4QTgBOkE6QToBPEE9QQDBQIF8QTwBPcEAwULBQoFCwUPBQ4FqQSzBLEEsQSzBLUEsQS1BLcEqQSrBLMEtwTDBMsEtwS1BMMEywTTBNkEywTDBNME2QTTBOEE2QThBPUE4QTpBPUE6QQDBfUE6QTxBAMF8QT3BAsF8QQLBQMFCwX3BA8FoQSeBKAEpwSgBKYErwSmBK4EuwSuBLoEoQSgBKcEpwSmBK8ErwSuBLsEvQS+BLwEvwTIBL4EyQTQBMgE0QTaBNAE+QS8BPgE6wTyBOoE2wTmBNoE5wTqBOYE+wTcBPoE3QS6BNwE8wT4BPIEBQX6BAQFDwUMBQ4FDQUEBQwFvQS/BL4EvwTJBMgEvQS8BPkEuwS6BN0EyQTRBNAE0QTbBNoE2wTnBOYE5wTrBOoE3QTcBPsE8wT5BPgE8wTyBOsE+wT6BAUFDwUNBQwFDQUFBQQFnwShBL0EoQSnBL0EpwS/BL0EpwSvBL8EnwS9BPcEvwSvBMkEyQS7BNEEyQSvBLsE0QS7BN0EvQT5BPcE0QTdBNsE2wTdBOcE5wT7BOsE5wTdBPsE9wT5BA8F8wQNBfkE8wTrBAUF6wT7BAUF8wQFBQ0F+QQNBQ8FGwUmBRoFHQUaBRwFIwUcBSIFJwU0BSYFNQU+BTQFPwVIBT4FRQU4BUQFKwUiBSoFOQUqBTgFSQVmBUgFUQVEBVAFWwVQBVoFZwV0BWYFXwVaBV4FawVeBWoFGwUnBSYFGwUaBR0FHQUcBSMFJwU1BTQFNQU/BT4FIwUiBSsFKwUqBTkFOQU4BUUFPwVJBUgFSQVnBWYFRQVEBVEFUQVQBVsFZwV1BXQFWwVaBV8FXwVeBWsFdQV4BXQFeQV8BXgFjwWMBY4FjQWhBYwFogWkBaEFdQV5BXgFeQV9BXwFjQWMBY8FjQWiBaEFogWjBaQFowWlBaQFGwUdBSMFJwU5BTUFGwUrBScFGwUjBSsFJwUrBTkFNQU5BT8FPwVFBUkFPwU5BUUFSQVFBVEFSQVRBWcFUQVbBWcFZwVbBXUFWwVfBXUFXwVrBXkFXwV5BXUFawV9BXkFjQWjBaIFjQWlBaMFjQWPBaUFHwUkBR4FIQUeBSAFKQUgBSgFJQUsBSQFLQU6BSwFNwUoBTYFOwVGBToFPQU2BTwFRwVSBUYFUwVcBVIFaQVKBWgFYQVqBWAFXQVgBVwFdwVoBXYFSwU8BUoFHwUlBSQFHwUeBSEFIQUgBSkFJQUtBSwFKQUoBTcFLQU7BToFOwVHBUYFNwU2BT0FPQU8BUsFUwVdBVwFRwVTBVIFawVqBWEFYQVgBV0FaQVoBXcFSwVKBWkFfQV6BXwFewV2BXoFkQWOBZAFmQWQBZgFnQWYBZwFpQWmBaQFpwWoBaYFqQWqBagFqwWsBaoFrQWwBawFsQWyBbAFswW0BbIFrwWcBa4FtwWuBbYFfQV7BXoFewV3BXYFjwWOBZEFkQWQBZkFmQWYBZ0FpQWnBaYFpwWpBagFqQWrBaoFqwWtBawFrQWxBbAFnQWcBa8FsQWzBbIFswW1BbQFrwWuBbcFHwUhBSUFJQUhBS0FLQUpBTsFLQUhBSkFOwUpBTcFOwU9BUcFOwU3BT0FRwU9BUsFRwVLBVMFUwVpBV0FUwVLBWkFawVhBXsFYQVdBXcFXQVpBXcFawV7BX0FYQV3BXsFjwWRBakFjwWnBaUFjwWpBacFkQWZBa0FsQWZBZ0FkQWrBakFkQWtBasFrQWZBbEFsQWdBbMFswWdBa8FswWvBbUFtQWvBbcFxQXMBcQFxwXEBcYFzQXOBcwFxQXEBccFxQXNBcwF0QXQBdMF1wXcBdYF3QXiBdwF2QXWBdgF3wXYBd4F4QXeBeAF0QUKBtAF4wXuBeIF6wXgBeoF7wX0Be4F8wXqBfIF+wXyBfoF9QUGBvQF/wX6Bf4FBwYOBgYGAwb+BQIGCwYCBgoG1wXdBdwF1wXWBdkF3QXjBeIF2QXYBd8F3wXeBeEF4wXvBe4F6wXqBfMF4QXgBesF7wX1BfQF8wXyBfsF9QUHBgYG0QULBgoG+wX6Bf8FBwYPBg4G/wX+BQMGAwYCBgsGxQXHBc0F1wXfBd0F3QXfBeEF3QXhBeMF1wXZBd8F4wXrBe8F4wXhBesF7wXzBfUF7wXrBfMF8wX7BfUF9QX7BQcG+wX/BQcG/wUPBgcG/wUDBg8GAwYLBhMGwQXCBcAFtQW4BbQFuQW8BbgFuwW2BboFvQXABbwFvwW6Bb4FwwXGBcIFyQW+BcgFywXIBcoFzwXKBc4F0wXQBdIF1QXSBdQFvQXBBcAFtQW5BbgFuQW9BbwFtwW2BbsFuwW6Bb8FvwW+BckFxwXGBcMFwQXDBcIFyQXIBcsFywXKBc8FzQXPBc4F0wXSBdUF2wXUBdoF5wXoBeYF6QXsBegF5QXaBeQF7QXwBewF+QXkBfgFCQbmBQgG8QX2BfAF9wX8BfYF/QUABvwFDQb4BQwGBQYIBgQGAQYEBgAGEQYMBhAG1QXUBdsF2wXaBeUF5wXpBegF6QXtBewF7QXxBfAF5QXkBfkF5wXmBQkG8QX3BfYF9wX9BfwF/QUBBgAGAQYFBgQGBQYJBggGDQYMBhEG+QX4BQ0GtQW3BbkFuQW3BbsFuQW7Bb8FuQW/Bb0FvQXJBcEFvQW/BckFwQXJBcMFxwXDBc8FwwXJBc8FyQXLBc8FxwXPBc0F0QXTBecF0wXVBecF1QXpBecF1QXbBekF0QXnBQsG6QXbBe0F7QXbBeUF7QXlBfEF8QXlBfkF5wUJBgsG8QX5BfcF9wX5Bf0F/QX5BQ0GCwYJBhsGBQYVBgkG/QUNBgEGAQYRBgUGAQYNBhEGDwYSBg4GEwYaBhIGIQYoBiAGHQYgBhwGHwYcBh4GKQYwBigGMQZWBjAGTwZGBk4GXQZOBlwGQwY+BkIGPwZABj4GQQZEBkAGRwZCBkYGRQZMBkQGTQZYBkwGWQZeBlgGDwYTBhIGEwYbBhoGIQYgBh0GHQYcBh8GHwYeBicGIQYpBigGKQYxBjAGMQZXBlYGTwZOBl0GQwZCBkcGQwY/Bj4GPwZBBkAGTwZHBkYGQQZFBkQGRQZNBkwGTQZZBlgGVwZkBlYGawZcBmoGZQZ0BmQGdwZqBnYGXwZ4Bl4GdQZ6BnQGewaGBnoGhwaIBoYGfQZ2BnwGeQaABngGiQZ8BogGowawBqIGsQa+BrAGpQaiBqQGswakBrIGvQayBrwGnQbqBpwGVwZlBmQGXQZcBmsGZQZ1BnQGawZqBncGWQZfBl4GXwZ5BngGdQZ7BnoGewaHBoYGhwaJBogGdwZ2Bn0GeQaBBoAGfQZ8BokGnQacBp8GowaxBrAGowaiBqUGsQa/Br4GpQakBrMGswayBr0GAwYTBg8GEwYLBhsGIQZDBikGKQZHBjEGKQZDBkcGIQYdBj8GHQYfBj8GHwYnBkEGIQY/BkMGHwZBBj8GJwZFBkEGMQZPBlcGMQZHBk8GTwZdBlcGLwZNBkUGTQZRBlkGWQZbBl8GVwZdBmUGZQZdBmsGZQZrBnUGawZ3BnUGdQZ3BnsGewZ3Bn0GewZ9BocGfQaJBocGowazBrEGsQazBr0GsQa9Br8GowalBrMGGwYUBhoGFQYQBhQGJwYeBiYGJQYiBiQGLwYmBi4GIwYqBiIGLQYkBiwGKwYyBioGNQYsBjQGUQYuBlAGWwZQBloGMwZIBjIGSQZSBkgGUwZgBlIGSwY0BkoGVQZKBlQGGwYVBhQGFQYRBhAGIwYiBiUGJwYmBi8GLwYuBlEGIwYrBioGJQYkBi0GKwYzBjIGLQYsBjUGUQZQBlsGMwZJBkgGSQZTBlIGNQY0BksGSwZKBlUGYwZaBmIGaQZiBmgGbwZoBm4GcQZuBnAGYQZmBmAGZwZsBmYGbQZwBmwGgQaEBoAGhQaKBoQGfwZyBn4GiwaCBooGgwZ+BoIGcwZUBnIGnwacBp4GoQaeBqAGrwagBq4GwQauBsAGWwZaBmMGYwZiBmkGaQZoBm8GbwZuBnEGcQZwBm0GUwZhBmAGYQZnBmYGZwZtBmwGcwZyBn8GgQaFBoQGhQaLBooGiwaDBoIGfwZ+BoMGVQZUBnMGnwaeBqEGoQagBq8GrwauBsEGCQYVBhsGBQYRBhUGJwYvBkUGIwYlBisGKwYlBi0GKwYtBjMGMwYtBjUGLwZRBk0GUQZbBlkGMwY1BkkGSQY1BksGSQZLBlMGUwZLBlUGUwZVBmEGXwZbBmMGXwZjBnkGYwZpBnkGaQaBBnkGaQZvBoEGYQZzBmcGYQZVBnMGcQZtBoMGZwZ/Bm0GZwZzBn8GbwaFBoEGbwZxBoUGcQaLBoUGcQaDBosGbQZ/BoMGnQafBsMGnwahBsMGoQbFBsMGoQavBsUGvwbKBr4Gxwa8BsYGywbUBsoGzwbGBs4G2wbOBtoG1QbmBtQG3wbaBt4G5wbuBuYG4wbeBuIG6wbiBuoG7wbyBu4G8wb2BvIGvwbLBsoGywbVBtQGxwbGBs8GvQa8BscGzwbOBtsG1QbnBuYGnQbrBuoG2wbaBt8G5wbvBu4G3wbeBuMG4wbiBusG7wbzBvIG8wb3BvYGGQcgBxgHGwcYBxoHGQcYBxsHGQchByAHIQcjByAHvwbHBssGvwa9BscGywbPBtUGywbHBs8G1QbPBtsG1QbbBucG2wbfBucG3wbvBucG3wbjBu8G4wbrBvMG4wbzBu8G8wbrBvcGGQcbByEHIQcbBxcHwwbEBsIGxQbIBsQGyQbMBsgG6QbCBugGzQbWBswG1wbcBtYG3QbgBtwG7QbYBuwG2QbABtgG5QboBuQG4QbkBuAG8QbsBvAG9wb0BvYG9QbwBvQGwwbFBsQGxQbJBsgGyQbNBswGwQbABtkGwwbCBukGzQbXBtYG1wbdBtwG3QbhBuAG2QbYBu0G5QbkBuEG5QbpBugG7QbsBvEG9wb1BvQG9QbxBvAG+Qb+BvgG+wb4BvoG/wYEB/4GBQcIBwQHCQcKBwgHDwcSBw4HCwcOBwoHEQcMBxAHFQcQBxQH/Qb6BvwGAQf8BgAHAwcABwIHBwcCBwYHDQcGBwwHFwcaBxYHEwcWBxIHHQcUBxwHHwccBx4HIwciByAHIwceByIH+Qb/Bv4G+Qb4BvsG/wYFBwQHBQcJBwgHCQcLBwoHEwcSBw8HCwcPBw4HDQcMBxEHFQcRBxAH+wb6Bv0G/Qb8BgEHAQcABwMHAwcCBwcHBwcGBw0HGwcaBxcHEwcXBxYHFQcUBx0HHQccBx8HHwceByMHnQbDBusGxQavBskGyQavBsEGyQbBBs0GzQbBBtkGwwbpBusGzQbZBtcG1wbZBt0G3QbZBu0G6wbpBvcG5Qb1BukG3QbtBuEG5QbhBvEG4QbtBvEG6Qb1BvcG5QbxBvUG+Qb7Bv8G/wb7BgUHBQf7Bv0GBQcHBwkHCQcHBwsHBQf9BgEHBQcBBwMHBQcDBwcHCwcHBw0HCwcRBw8HCwcNBxEHEwcPBx0HDwcVBx0HDwcRBxUHEwcdBxcHFwcdByMHHQcfByMHIQcXByMHTQdWB0wHOwdNB0wHVQdcB1QHVwdUB1YHXQdeB1wHZwdkB2YHZQdsB2QHaQdmB2gHVQdUB1cHTQdXB1YHVQddB1wHZQdkB2cHZwdmB2kHVQdXB10HZQdnB2kHZQdpB20HJQcmByQHJwcqByYHKwc6ByoHKQckBygHLQcoBywHOwdMBzoHRQdAB0QHQQc+B0AHPwdCBz4HQwdGB0IHSQdEB0gHUQdIB1AHRwdKB0YHPQcsBzwHTwc8B04HSwdSB0oHUwdaB1IHJwcmByUHJQckBykHJwcrByoHKQcoBy0HLQcsBz0HKwc7BzoHQQdAB0UHQQc/Bz4HRQdEB0kHPwdDB0IHSQdIB1EHUQdQB1kHQwdHB0YHPQc8B08HRwdLB0oHSwdTB1IHWQdQB1gHWwdYB1oHXwdOB14HYwdgB2IHYQd0B2AHWQdYB1sHUwdbB1oHTwdOB18HXQdfB14HYQdgB2MHYwdiB3cHJwdBBysHJwclBz8HJQcpBz8HKQctB0MHKwdFBzsHKwdBB0UHOwdJB00HOwdFB0kHJwc/B0EHKQdDBz8HTQdJB1EHTQdRB1cHLQdHB0MHLQc9B0cHPQdLB0cHPQdPB0sHSwdPB1MHUwdPB1sHUQdZB1cHVwdZB18HVwdfB10HWQdbB18HTwdfB1sHYQdjB3cHbQd6B2wHawdoB2oHbwdqB24HcQduB3AHcwdwB3IHewd8B3oHfQd+B3wHfweAB34HZQdtB2wHbQd7B3oHaQdoB2sHawdqB28HbwduB3EHcQdwB3MHewd9B3wHfQd/B34HfweBB4AHuAe1B7cHtge9B7UHvge/B70HxAfBB8MHtge1B7gHtge+B70HwgfBB8QHaQdrB20Hawd7B20HawdvB3sHbwdxB30HewdvB30HcQd/B30HcQdzB4EHcQeBB38Htge4B74HuAe0B74HdQdyB3QHdwdiB3YHeQd2B3gHhwd4B4YHgQeCB4AHgweIB4IHiQeKB4gHiweEB4oHjweMB44HjQeSB4wHkweYB5IHmQecB5gHnQeeB5wHnwerB54HhQeGB4QHkQeOB5AHlQeQB5QHlweUB5YHmweWB5oHoQeaB6AHcwdyB3UHYQd1B3QHdwd2B3kHeQd4B4cHgQeDB4IHhQeEB4sHgweJB4gHjQeMB48HiQeLB4oHjQeTB5IHkweZB5gHmQedB5wHnQefB54HhQeHB4YHjweOB5EHkQeQB5UHlQeUB5cHlweWB5sHmweaB6EHrAevB6sHtAe3B7MHsAezB68HrgegB60HugexB7kHsgetB7EHvAe5B7sHwAe7B78HxgfDB8UHuAe3B7QHrAewB68HsAe0B7MHnwesB6sHoQegB64HrgetB7IHsgexB7oHuge5B7wHvAe7B8AHvgfAB78HxAfDB8YHYQd3B3UHcwd1B4EHdQeDB4EHdQd3B4MHgwd3B4UHdwd5B4UHeQeHB4UHgweFB4sHgweLB4kHjQePB5MHkwePB5kHmQebB50HmQePB5EHmQeRB5UHmQeVB5cHmQeXB5sHnQebB58HnwebB6EHsAe6B7QHnweuB6wHnwehB64HrAeuB7IHrAe6B7AHrAeyB7oHtAfAB74HtAe6B8AHuge8B8AHwgfRB8EH0gfTB9EH5gfrB+UH1AflB9MH3gfVB90H1gfXB9UH4gfdB+EH6AfhB+cH2AftB9cH7Af1B+sH9AfnB/MH9gcDCPUH/AfzB/sH7gf5B+0HAgj7BwEI+gf/B/kHAAgHCP8HBAgTCAMIFAgbCBMICggBCAkIDAgJCAsICAgLCAcIwgfSB9EH0gfUB9MH7AfrB+YH1AfmB+UH3gfWB9UH1gfYB9cH4gfeB90H4gfhB+gH2AfuB+0H7Af2B/UH6AfnB/QH9gcECAMI9AfzB/wH/Af7BwII7gf6B/kH+gcACP8HBAgUCBMIAggBCAoICggJCAwIDAgLCAgICAgHCAAIHAgjCBsIJAglCCMIJgghCCUIKggnCCkIKAgxCCcIMggzCDEIFAgcCBsIHAgkCCMIJAgmCCUIIgghCCYIKAgnCCoIKAgyCDEIMgg0CDMIwgfUB9IHwgfeB9QHwgfEB94HxAfWB94H1AfoB+YH1AfiB+gH7AfmB+gH1AfeB+IH7Af0B/YH7AfoB/QH9gf8BwQI9gf0B/wHBAj8BwIIBAgCCBQIAggKCBwIAggcCBQICggkCBwICAgACBoICggMCCQIDAgICCIICAgaCCIIDAgmCCQIDAgiCCYIKAg0CDIIKAgqCDQIyAfFB8cHygfHB8kH2gfbB9kH3AffB9sH4AfjB98H5AfpB+MH8gfJB/EH8AfZB+8H6gf3B+kH+AcFCPcHEAjvBw8IGggPCBkIBggRCAUIEggXCBEIFggNCBUI/gfxB/0HDgj9Bw0IxgfFB8gHyAfHB8oH2gfcB9sH3AfgB98H2gfZB/AH4AfkB+MH5AfqB+kHygfJB/IH8AfvBxAI6gf4B/cH+AcGCAUIEAgPCBoIBggSCBEIDggNCBYIEggYCBcIFggVCCAI8gfxB/4H/gf9Bw4IIggZCCEIGAgdCBcIHggfCB0IIAgVCB8ILAgpCCsILggrCC0IMAgtCC8INAg1CDMINgg3CDUIOAg5CDcIOgg7CDkIPAg9CDsIPgg/CD0IQAhDCD8IRAhLCEMITAhPCEsIQggvCEEITghBCE0IGggZCCIIGAgeCB0IHgggCB8IKggpCCwILAgrCC4ILggtCDAIMAgvCEIINAg2CDUINgg4CDcIOAg6CDkIOgg8CDsIPAg+CD0IPghACD8IQAhECEMIRAhMCEsITghNCFIIQghBCE4IxAfGB9wHxAfYB9YHxAfaB9gHxAfcB9oHxgfgB9wHxgfIB+AH2AfaB+4H2gfwB+4H4AfIB+QH5AfIB8oH5AfKB+oH6gfKB/IH7gfwB/oH+gcQCAAI+gfwBxAI6gfyB/gH+AfyB/4H+Af+BwYIAAgQCBoIBggOCBIIBgj+Bw4IEggWCBgIEggOCBYIGAgWCCAIGAggCB4IKggsCD4IKgg2CDQIKgg4CDYIKgg6CDgIKgg8CDoIKgg+CDwILAhACD4ILAguCEAIQAguCDAIQAgwCEQIRAgwCEIIRAhOCEwIRAhCCE4ITAhOCFIIXAhZCFsIWghlCFkIZghnCGUIggh/CIEIWghZCFwIWghmCGUIZghoCGcIgAh/CIIIgAiPCH8IkAiRCI8ImAifCJcIlAiXCJMIoAinCJ8IgAiQCI8ImAiXCJQIlAiTCJYImAigCJ8IoAioCKcIWghcCGYIXAhoCGYIgAiCCJAImAiyCKAIoAi2CKgImAiUCK4IlAiWCLAImAiuCLIIlAiwCK4IWAhbCFcIVAhXCFMIUAhTCE8IUghNCFEIXghVCF0IVghRCFUIYAhdCF8IYghfCGEIZAhhCGMIaAhpCGcIaghtCGkIbghvCG0IcAhzCG8IfgiBCH0IfAh9CHsIdAh3CHMIeAh7CHcIdghxCHUIegh1CHkIhAh5CIMIhgiDCIUIbAhjCGsIcghrCHEIUAhUCFMIXAhbCFgIWAhXCFQITAhQCE8IUghRCFYIVghVCF4IXghdCGAIYAhfCGIIYghhCGQIaAhqCGkIaghuCG0IbghwCG8IcAh0CHMIcghxCHYIeAh8CHsIggiBCH4IfAh+CH0IdAh4CHcIegh2CHUIegh5CIQIhAiDCIYIZAhjCGwIbAhrCHIIkgiFCJEIlgiTCJUIngiVCJ0IpgidCKUImgihCJkInAiZCJsIogipCKEIpAibCKMIhgiFCJIIkAiSCJEIlgiVCJ4IngidCKYImgiZCJwImgiiCKEIogiqCKkInAibCKQIpAijCKwITAhSCFAIUAhSCFYIUAheCFQIUAhWCF4IXAhYCGgIWAhUCGoIVAheCGoIWAhqCGgIbgheCGAIagheCG4IbghgCGIIbghiCGQIbghkCHAIcAhkCGwIcAhyCHQIcAhsCHIIdAhyCHYIdAh6CHgIdAh2CHoIeAiECHwIeAh6CIQIggh+CJIIggiSCJAIfAiSCH4IfAiECJIIhAiGCJIIlgieCLAIngi0CLAIngimCLQImgicCKIIogicCKQIogikCKoIpAisCKoIqAjDCKcItgixCLUIsgitCLEIrgivCK0IsAizCK8IwAi1CL8IxAjRCMMI0gjjCNEIzAi/CMsI1gjLCNUI5AjpCOMI5gjVCOUI7AjlCOsI6gj1COkI9gj3CPUI+AjrCPcIqAjECMMIsgixCLYIsgiuCK0IrgiwCK8IsAi0CLMItgi1CMAIxAjSCNEIwAi/CMwIzAjLCNYI0gjkCOMI5AjqCOkI1gjVCOYI5gjlCOwI6gj2CPUI7AjrCPgI9gj4CPcIqAi2CMAIqAjACMQIoAiyCLYIxAjMCNIIxAjACMwIzAjWCNII0gjWCOQI5AjWCOYI5AjmCOoI5gjsCOoI6gjsCPYI7Aj4CPYItAi7CLMIvAjFCLsIugilCLkIxgjTCMUIyAi5CMcI0AjHCM8I2gjPCNkIqgi3CKkIuAjBCLcIrAijCKsIvgirCL0IwgjNCMEIzgjXCM0I2AjbCNcIygi9CMkI4gjJCOEI1AjnCNMI6AjvCOcI3gjZCN0I4AjdCN8I8AjzCO8I9Aj5CPMI+gjxCPkI3AjfCNsI7gjhCO0I8gjtCPEItAi8CLsIpgilCLoIugi5CMgIvAjGCMUIxgjUCNMIyAjHCNAI0AjPCNoIqgi4CLcIuAjCCMEIrAirCL4Ivgi9CMoIwgjOCM0IzgjYCNcIygjJCOII1AjoCOcI2gjZCN4I3gjdCOAI3AjgCN8I6AjwCO8I8Aj0CPMI9Aj6CPkI3AjbCNgI7gjiCOEI7gjtCPII8gjxCPoIpgi8CLQIpgi6CLwIvAi6CMYIugjICMYIxgjICNQI1AjICNAIqgisCLgIuAisCL4IuAi+CMIIwgi+CMoIwgjKCM4IzgjKCOIIzgjiCNgI1AjQCOgI6AjaCPAI6AjQCNoI8AjaCN4I8AjeCPQI3gjgCPoI9AjeCPoI3AjYCO4I2AjiCO4I3AjyCOAI3AjuCPII4AjyCPoI"],esp:["qBZYArYDqBZYAlYEqBamGLYDqBamGFYEmCFYArYDmCFYAlYEmCGmGLYDmCGmGFYE","AQAAAAQAAgAEAAAAAQADAAAAAwABAAUAAwACAAAAAwAHAAIABQAEAAYABQABAAQABgAEAAIABwAGAAIABwADAAUABwAFAAYA"],esp_ant:["nBgwEVYEnBgwEZYFnBgmG1YEnBgmG5YFpB8wEVYEpB8wEZYFpB8mG1YEpB8mG5YF","AQAAAAQAAgAEAAAAAQADAAAAAwABAAUAAwACAAAAAwAHAAIABQAEAAYABQABAAQABgAEAAIABwAGAAIABwADAAUABwAFAAYA"],esp_usb:["VRdOAlYEVRdOApwFVRcABVYEVRcABZwF0xpOAlYE0xpOApwF0xoABVYE0xoABZwFbR1OAlYEbR1OApwFbR0ABVYEbR0ABZwF6yBOAlYE6yBOApwF6yAABVYE6yAABZwF","AQAAAAQAAgAEAAAABQAEAAYABQABAAQAAQADAAAAAwABAAUABgAEAAIAAwACAAAABwAGAAIABwADAAUAAwAHAAIABwAFAAYACQAIAAwACgAMAAgADQAMAA4ACQALAAgADQAJAAwACwAJAA0ACwAKAAgADgAMAAoADwAOAAoADwANAA4ADwALAA0ACwAPAAoA"],rtc:["RgXcBegDRgXcBYgERgW0FOgDRgW0FIgE3g3cBegD3g3cBYgE3g20FOgD3g20FIgE","AQAAAAQAAgAEAAAAAQADAAAAAwABAAUAAwACAAAAAwAHAAIABQAEAAYABQABAAQABgAEAAIABwAGAAIABwADAAUABwAFAAYA"],pile:["qgV0DhwCqgV0DugDswXxDRwCswXxDegDswX3DhwCswX3DugDzAVxDRwCzAVxDegDzAV3DxwCzAV3D+gD9gX1DBwC9gX1DOgD9gXzDxwC9gXzD+gDMAaADBwCMAaADOgDMAZoEBwCMAZoEOgDeQYTDBwCeQYTDOgDeQbVEBwCeQbVEOgDzwaxCxwCzwaxC+gDzwY3ERwCzwY3EegDMQdbCxwCMQdbC+gDMQeNERwCMQeNEegDngcSCxwCngcSC+gDngfWERwCngfWEegDEwjYChwCEwjYCugDEwgQEhwCEwgQEugDjwiuChwCjwiuCugDjwg6EhwCjwg6EugDDwmVChwCDwmVCugDDwlTEhwCDwlTEugDkgmMChwCkgmMCugDkglcEhwCkglcEugDFQqVChwCFQqVCugDFQpTEhwCFQpTEugDlQquChwClQquCugDlQo6EhwClQo6EugDEQvYChwCEQvYCugDEQsQEhwCEQsQEugDhgsSCxwChgsSC+gDhgvWERwChgvWEegD8wtbCxwC8wtbC+gD8wuNERwC8wuNEegDVQyxCxwCVQyxC+gDVQw3ERwCVQw3EegDqwwTDBwCqwwTDOgDqwzVEBwCqwzVEOgD9AyADBwC9AyADOgD9AxoEBwC9AxoEOgDLg31DBwCLg31DOgDLg3zDxwCLg3zD+gDWA1xDRwCWA1xDegDWA13DxwCWA13D+gDcQ3xDRwCcQ3xDegDcQ33DhwCcQ33DugDeg10DhwCeg10DugD","EwASABYADwAOABIAGwAaAB4AFwAWABoAEAAOAAoADAAKAAYACAAGAAIAFAASAA4AIAAeABoAGAAWABIAHAAaABYACwAKAA4ABwAGAAoAAwACAAYAAQAAAAIAHwAeACIAIwAiACYAJwAmACoAKwAqAC4AJAAiAB4AKAAmACIALAAqACYAMAAuACoAEwAPABIAGwAXABoAHwAbAB4AFwATABYADwALAA4ACwAHAAoABwADAAYAAwABAAIAEQALAA8ADQAHAAsACQADAAcAFQAPABMAIQAbAB8AGQATABcAHQAXABsAIwAfACIAJwAjACYAKwAnACoALwArAC4AJQAfACMAKQAjACcALQAnACsAMQArAC8ABAACAAAACAACAAQADAAGAAgAEAAKAAwAFAAOABAAGAASABQAHAAWABgAIAAaABwABQAEAAAACQAIAAQADQAMAAgAEQAQAAwAFQAUABAAGQAYABQAHQAcABgAIQAgABwAJAAeACAAKAAiACQALAAmACgAMAAqACwAJQAkACAAKQAoACQALQAsACgAMQAwACwAAQAFAAAABQAJAAQACQANAAgADQARAAwABQABAAMACQAFAAMADQAJAAcAEQANAAsAFQARAA8AGQAVABMAHQAZABcAIQAdABsAEQAVABAAFQAZABQAGQAdABgAHQAhABwAJQAhAB8AKQAlACMALQApACcAMQAtACsAIQAlACAAJQApACQAKQAtACgALQAxACwALwAuADIAMwAyADYANwA2ADoAOwA6AD4ANAAyAC4AOAA2ADIAPAA6ADYAQAA+ADoAPwA+AEIAQwBCAEYARwBGAEoASwBKAE4ARABCAD4ASABGAEIATABKAEYAUABOAEoAVABSAE4AWABWAFIAXABaAFYATwBOAFIAUwBSAFYAVwBWAFoAWwBaAF4AMwAvADIANwAzADYAOwA3ADoAPwA7AD4ANQAvADMAOQAzADcAPQA3ADsAQQA7AD8AQwA/AEIARwBDAEYASwBHAEoATwBLAE4AUwBPAFIAVwBTAFYAWwBXAFoAXwBbAF4ARQA/AEMASQBDAEcATQBHAEsAUQBLAE8AVQBPAFMAWQBTAFcAXQBXAFsANAAuADAAOAAyADQAPAA2ADgAQAA6ADwANQA0ADAAOQA4ADQAPQA8ADgAQQBAADwASABCAEQATABGAEgARAA+AEAAUABKAEwAXgBaAFwAXABWAFgAWABSAFQAVABOAFAAXwBeAFwAXQBcAFgAWQBYAFQAVQBUAFAASQBIAEQARQBEAEAAUQBQAEwATQBMAEgANQAxAC8AOQA1ADMAPQA5ADcAQQA9ADsAMQA1ADAANQA5ADQAOQA9ADgAPQBBADwAXQBfAFwAWQBdAFgAVQBZAFQAUQBVAFAASQBFAEMATQBJAEcARQBBAD8AUQBNAEsAXwBdAFsAXQBZAFcAWQBVAFMAVQBRAE8ASQBNAEgAQQBFAEAARQBJAEQATQBRAEwA"],rtc_puce:["cgZsB4gEcgZsB3gFcgasDYgEcgasDXgFsgxsB4gEsgxsB3gFsgysDYgEsgysDXgF","AQAAAAQAAgAEAAAAAQADAAAAAwABAAUAAwACAAAAAwAHAAIABQAEAAYABQABAAQABgAEAAIABwAGAAIABwADAAUABwAFAAYA"],capteur:["Qg5qGFgCQg5qGLgLQg5iKlgCQg5iKrgLdhZqGFgCdhZqGLgLdhZiKlgCdhZiKrgL","AQAAAAQAAgAEAAAAAQADAAAAAwABAAUAAwACAAAAAwAHAAIABQAEAAYABQABAAQABgAEAAIABwAGAAIABwADAAUABwAFAAYA"],oled:["JQ0MMCwLJQ0MMLgLJQ14NywLJQ14N7gLkxcMMCwLkxcMMLgLkxd4NywLkxd4N7gL","AQAAAAQAAgAEAAAAAQADAAAAAwABAAUAAwACAAAAAwAHAAIABQAEAAYABQABAAQABgAEAAIABwAGAAIABwADAAUABwAFAAYA"],oled_pcb:["Bw3dLIwKBw3dLCwLBw2HN4wKBw2HNywLsRfdLIwKsRfdLCwLsReHN4wKsReHNywL","AQAAAAQAAgAEAAAAAQADAAAAAwABAAUAAwACAAAAAwAHAAIABQAEAAYABQABAAQABgAEAAIABwAGAAIABwADAAUABwAFAAYA"],led_v:["2gcWJvII2gcWJlYJ3AfwJfII3AfwJVYJ3Ac8JvII3Ac8JlYJ5AfLJfII5AfLJVYJ5AdhJvII5AdhJlYJ8AenJfII8AenJVYJ8AeFJvII8AeFJlYJAQiFJfIIAQiFJVYJAQinJvIIAQinJlYJAggWJlYJAggWJk4MBAj1JVYJBAj1JU4MBAg3JlYJBAg3Jk4MCwjVJVYJCwjVJU4MCwhXJlYJCwhXJk4MFQi2JVYJFQi2JU4MFQh2JlYJFQh2Jk4MFghlJfIIFghlJVYJFgjHJvIIFgjHJlYJIwiZJVYJIwiZJU4MIwiTJlYJIwiTJk4MLwhJJfIILwhJJVYJLwjjJvIILwjjJlYJNgh+JVYJNgh+JU4MNgiuJlYJNgiuJk4MSwgwJfIISwgwJVYJSwhlJVYJSwhlJU4MSwjHJlYJSwjHJk4MSwj8JvIISwj8JlYJZAhQJVYJZAhQJU4MZAjcJlYJZAjcJk4MawgbJfIIawgbJVYJawgRJ/IIawgRJ1YJfwg9JVYJfwg9JU4MfwjvJlYJfwjvJk4MjQgKJfIIjQgKJVYJjQgiJ/IIjQgiJ1YJnAgvJVYJnAgvJU4MnAj9JlYJnAj9Jk4MsQj+JPIIsQj+JFYJsQguJ/IIsQguJ1YJuwglJVYJuwglJU4MuwgHJ1YJuwgHJ04M1gj2JPII1gj2JFYJ1gg2J/II1gg2J1YJ2wgeJVYJ2wgeJU4M2wgOJ1YJ2wgOJ04M/Aj0JPII/Aj0JFYJ/AgcJVYJ/AgcJU4M/AgQJ1YJ/AgQJ04M/Ag4J/II/Ag4J1YJHQkeJVYJHQkeJU4MHQkOJ1YJHQkOJ04MIgn2JPIIIgn2JFYJIgk2J/IIIgk2J1YJPQklJVYJPQklJU4MPQkHJ1YJPQkHJ04MRwn+JPIIRwn+JFYJRwkuJ/IIRwkuJ1YJXAkvJVYJXAkvJU4MXAn9JlYJXAn9Jk4MawkKJfIIawkKJVYJawkiJ/IIawkiJ1YJeQk9JVYJeQk9JU4MeQnvJlYJeQnvJk4MjQkbJfIIjQkbJVYJjQkRJ/IIjQkRJ1YJlAlQJVYJlAlQJU4MlAncJlYJlAncJk4MrQkwJfIIrQkwJVYJrQllJVYJrQllJU4MrQnHJlYJrQnHJk4MrQn8JvIIrQn8JlYJwgl+JVYJwgl+JU4MwgmuJlYJwgmuJk4MyQlJJfIIyQlJJVYJyQnjJvIIyQnjJlYJ1QmZJVYJ1QmZJU4M1QmTJlYJ1QmTJk4M4gllJfII4gllJVYJ4gnHJvII4gnHJlYJ4wm2JVYJ4wm2JU4M4wl2JlYJ4wl2Jk4M7QnVJVYJ7QnVJU4M7QlXJlYJ7QlXJk4M9An1JVYJ9An1JU4M9Ak3JlYJ9Ak3Jk4M9gkWJlYJ9gkWJk4M9wmFJfII9wmFJVYJ9wmnJvII9wmnJlYJCAqnJfIICAqnJVYJCAqFJvIICAqFJlYJFArLJfIIFArLJVYJFAphJvIIFAphJlYJHArwJfIIHArwJVYJHAo8JvIIHAo8JlYJHgoWJvIIHgoWJlYJ","LQAsADIAMwAyADgAGQAYABwAHQAcACQAFQAUABgAEwASABQAJQAkACwAQQBAAEgASQBIAFAAOQA4AEAAUQBQAFgAWQBYAF4ALQAyADMAOQAzADgAHQAkACUAHQAZABwAGQAVABgAFQATABQALQAlACwAGQAbABUAHQAfABkAHQAlACcALQAvACUALQAzADUAOQA7ADMASQBBAEgASQBQAFEAOQBAAEEAUQBYAFkAWQBeAF8ASQBRAFMAOQBBAEMASQBLAEEAUQBZAFsAWQBfAGEAFwAWABIAGwAaABYAHwAeABoAJwAmAB4ALwAuACYANQA0AC4AOwA6ADQAQwBCADoASwBKAEIAUwBSAEoAWwBaAFIAYQBgAFoAEwAXABIAFwAbABYAGwAfABoAHwAnAB4AJwAvACYAFQAXABMAFQAbABcAGQAfABsAHQAnAB8AJQAvACcALQA1AC8AMwA7ADUALwA1AC4ANQA7ADQAOQBDADsAQQBLAEMASQBTAEsAUQBbAFMAWQBhAFsAOwBDADoAQwBLAEIASwBTAEoAUwBbAFIAWwBhAFoAXwBeAGQAZQBkAGwAbQBsAHQAdQB0AHwAfQB8AIQAhQCEAIoAiwCKAJAAkQCQAJgAmQCYAKAAoQCgAKQApQCkAKgAqQCoAKwAXwBkAGUAZQBsAG0AbQB0AHUAdQB8AH0AfQCEAIUAXwBlAGcAZQBtAG8AbQB1AHcAdQB9AH8AfQCFAIcAhQCKAIsAiwCQAJEAkQCYAJkAmQCgAKEAoQCkAKUApQCoAKkAqQCsAK0AhQCLAI0AiwCRAJMAkQCZAJsAmQChAKMAoQClAKcApQCpAKsAZwBmAGAAbwBuAGYAhwCGAH4AdwB2AG4AfwB+AHYAmwCaAJIArQCsAKoAqwCqAKYAowCiAJoApwCmAKIAjQCMAIYAkwCSAIwAXwBnAGEAZQBvAGcAdQB/AHcAfQCHAH8AbQB3AG8AYQBnAGAAZwBvAGYAfwCHAH4AbwB3AG4AdwB/AHYAkwCbAJIArQCqAKsAqwCmAKcApwCiAKMAowCaAJsAhQCNAIcAiwCTAI0AkQCbAJMAmQCjAJsAoQCnAKMApQCrAKcAqQCtAKsAjQCGAIcAjQCTAIwAIAAoACEAIAAPAA4AIAAhAA8AIQAkAA8AMAAxACkAMAA8ADEAPAA9ADEAMQA9AEAAMAApACgAKAApACEAIQApACwAIQAsACQAKQAyACwAMQA4ACkAKQA4ADIAMQBAADgACgAOAAsADgAPAAsACgAHAAYACgALAAcADwAkABwADwAcABgADwAYABQABgADAAIACgAQAA4ABgAHAAMACwAPABEACgAGAAwABgACAAgAAgABAAAAAgADAAEACwANAAcABwAJAAMAIAAOACIADwAUABIAMAA+ADwAIAAqACgAMAAoADYARAA9ADwARABFAD0ARQBIAD0APQBIAEAARABMAEUATABNAEUARQBNAFAARQBQAEgATABUAE0ATQBYAFAAVABVAE0ATQBVAFgAVABcAFUAVQBeAFgAVQBcAF0AVQBdAF4ARAA8AEYARABOAEwATABWAFQAVABiAFwAAgAAAAQAAgAEAAgAAAAFAAQAAAABAAUAAwAFAAEAAwAJAAUABgAIAAwABAAJAAgACgAMABAABAAFAAkABwANAAkACwARAA0ADwASABEADgAQACIAIAAiACoAEQASABYACAANAAwACAAJAA0ADAARABAADAANABEAEQAWABoAEQAaACMAIwAaAB4AIwAeACYAKAAqADYAMAA2AD4AEAAjACIAEAARACMAIgAjACsAKwAmAC4AIwAmACsAIgArACoAKwAuADcANwAuADQAKgArADcANwA0ADoAKgA3ADYANgA/AD4ANgA3AD8ANwA6AD8APAA+AEYARABGAE4ATABOAFYAVABWAGIAPwA6AEIAPwBCAEcARwBCAEoAPgBHAEYAPgA/AEcATwBKAFIARgBPAE4ARwBKAE8ARgBHAE8ATgBXAFYATwBSAFcATgBPAFcAVwBSAFoAVgBjAGIAVgBXAGMAVwBaAGMAYwBaAGAAXABoAF0AXQBkAF4AaABpAF0AXQBpAGQAaABwAGkAaQBsAGQAcABxAGkAaQBxAGwAcAB4AHEAeAB5AHEAcQB5AHQAcQB0AGwAeACAAHkAgACBAHkAeQB8AHQAeQCBAHwAgQCEAHwAXABqAGgAaAByAHAAcAB6AHgAeACCAIAAgACIAIEAgQCJAIQAiACJAIEAiACUAIkAiQCKAIQAlACcAJUAlACVAIkAiQCQAIoAiQCVAJAAlQCdAJgAlQCYAJAAnACdAJUAnACuAJ0ArgCvAJ0AgACOAIgAiACWAJQAnQCgAJgAnQCkAKAAnQCvAKQArwCoAKQArgCyAK8AsgCzAK8AsgC2ALMAtgC3ALMAlACeAJwAnACwAK4ArwCsAKgArgC0ALIAtgC6ALcAsgC4ALYArwCzALUAugC7ALcAswC3ALkAtgC8ALoAugC+ALsAtwC7AL0AuwC+AL8AXABiAGoAaABqAHIAcAByAHoAeAB6AIIAYgBrAGoAYgBjAGsAYwBgAGsAawBgAGYAagBzAHIAawBmAHMAagBrAHMAcwBmAG4AewBuAHYAcgB7AHoAcwBuAHsAcgBzAHsAgwB2AH4AewB2AIMAegCDAIIAegB7AIMAiACOAJYAlACWAJ4AgACCAI4ArwCxAKwAnACeALAAsQCqAKwAugC8AL4AtgC4ALwAvgC8AL8AsgC0ALgAuwC/AL0AtwC9ALkAvAC9AL8AswC5ALUArgCwALQAvAC4AL0ArwC1ALEAuAC5AL0AsQCmAKoAsQCiAKYAsQCaAKIAuAC0ALkAtAC1ALkAtACwALUAsACxALUAjwB+AIYAlwCGAIwAlwCPAIYAlwCMAJIAnwCSAJoAlwCSAJ8AlgCOAJcAlgCXAJ8AggCPAI4AgwB+AI8AggCDAI8AjgCPAJcAngCxALAAnwCaALEAngCfALEAlgCfAJ4A"],led_r:["mhoWJvIImhoWJlYJnBrwJfIInBrwJVYJnBo8JvIInBo8JlYJpBrLJfIIpBrLJVYJpBphJvIIpBphJlYJsBqnJfIIsBqnJVYJsBqFJvIIsBqFJlYJwRqFJfIIwRqFJVYJwRqnJvIIwRqnJlYJwhoWJlYJwhoWJk4MxBr1JVYJxBr1JU4MxBo3JlYJxBo3Jk4MyxrVJVYJyxrVJU4MyxpXJlYJyxpXJk4M1Rq2JVYJ1Rq2JU4M1Rp2JlYJ1Rp2Jk4M1hplJfII1hplJVYJ1hrHJvII1hrHJlYJ4xqZJVYJ4xqZJU4M4xqTJlYJ4xqTJk4M7xpJJfII7xpJJVYJ7xrjJvII7xrjJlYJ9hp+JVYJ9hp+JU4M9hquJlYJ9hquJk4MCxswJfIICxswJVYJCxtlJVYJCxtlJU4MCxvHJlYJCxvHJk4MCxv8JvIICxv8JlYJJBtQJVYJJBtQJU4MJBvcJlYJJBvcJk4MKxsbJfIIKxsbJVYJKxsRJ/IIKxsRJ1YJPxs9JVYJPxs9JU4MPxvvJlYJPxvvJk4MTRsKJfIITRsKJVYJTRsiJ/IITRsiJ1YJXBsvJVYJXBsvJU4MXBv9JlYJXBv9Jk4McRv+JPIIcRv+JFYJcRsuJ/IIcRsuJ1YJexslJVYJexslJU4MexsHJ1YJexsHJ04Mlhv2JPIIlhv2JFYJlhs2J/IIlhs2J1YJmxseJVYJmxseJU4MmxsOJ1YJmxsOJ04MvBv0JPIIvBv0JFYJvBscJVYJvBscJU4MvBsQJ1YJvBsQJ04MvBs4J/IIvBs4J1YJ3RseJVYJ3RseJU4M3RsOJ1YJ3RsOJ04M4hv2JPII4hv2JFYJ4hs2J/II4hs2J1YJ/RslJVYJ/RslJU4M/RsHJ1YJ/RsHJ04MBxz+JPIIBxz+JFYJBxwuJ/IIBxwuJ1YJHBwvJVYJHBwvJU4MHBz9JlYJHBz9Jk4MKxwKJfIIKxwKJVYJKxwiJ/IIKxwiJ1YJORw9JVYJORw9JU4MORzvJlYJORzvJk4MTRwbJfIITRwbJVYJTRwRJ/IITRwRJ1YJVBxQJVYJVBxQJU4MVBzcJlYJVBzcJk4MbRwwJfIIbRwwJVYJbRxlJVYJbRxlJU4MbRzHJlYJbRzHJk4MbRz8JvIIbRz8JlYJghx+JVYJghx+JU4MghyuJlYJghyuJk4MiRxJJfIIiRxJJVYJiRzjJvIIiRzjJlYJlRyZJVYJlRyZJU4MlRyTJlYJlRyTJk4MohxlJfIIohxlJVYJohzHJvIIohzHJlYJoxy2JVYJoxy2JU4Moxx2JlYJoxx2Jk4MrRzVJVYJrRzVJU4MrRxXJlYJrRxXJk4MtBz1JVYJtBz1JU4MtBw3JlYJtBw3Jk4MthwWJlYJthwWJk4MtxyFJfIItxyFJVYJtxynJvIItxynJlYJyBynJfIIyBynJVYJyByFJvIIyByFJlYJ1BzLJfII1BzLJVYJ1BxhJvII1BxhJlYJ3BzwJfII3BzwJVYJ3Bw8JvII3Bw8JlYJ3hwWJvII3hwWJlYJ","LQAsADIAMwAyADgAGQAYABwAHQAcACQAFQAUABgAEwASABQAJQAkACwAQQBAAEgASQBIAFAAOQA4AEAAUQBQAFgAWQBYAF4ALQAyADMAOQAzADgAHQAkACUAHQAZABwAGQAVABgAFQATABQALQAlACwAGQAbABUAHQAfABkAHQAlACcALQAvACUALQAzADUAOQA7ADMASQBBAEgASQBQAFEAOQBAAEEAUQBYAFkAWQBeAF8ASQBRAFMAOQBBAEMASQBLAEEAUQBZAFsAWQBfAGEAFwAWABIAGwAaABYAHwAeABoAJwAmAB4ALwAuACYANQA0AC4AOwA6ADQAQwBCADoASwBKAEIAUwBSAEoAWwBaAFIAYQBgAFoAEwAXABIAFwAbABYAGwAfABoAHwAnAB4AJwAvACYAFQAXABMAFQAbABcAGQAfABsAHQAnAB8AJQAvACcALQA1AC8AMwA7ADUALwA1AC4ANQA7ADQAOQBDADsAQQBLAEMASQBTAEsAUQBbAFMAWQBhAFsAOwBDADoAQwBLAEIASwBTAEoAUwBbAFIAWwBhAFoAXwBeAGQAZQBkAGwAbQBsAHQAdQB0AHwAfQB8AIQAhQCEAIoAiwCKAJAAkQCQAJgAmQCYAKAAoQCgAKQApQCkAKgAqQCoAKwAXwBkAGUAZQBsAG0AbQB0AHUAdQB8AH0AfQCEAIUAXwBlAGcAZQBtAG8AbQB1AHcAdQB9AH8AfQCFAIcAhQCKAIsAiwCQAJEAkQCYAJkAmQCgAKEAoQCkAKUApQCoAKkAqQCsAK0AhQCLAI0AiwCRAJMAkQCZAJsAmQChAKMAoQClAKcApQCpAKsAZwBmAGAAbwBuAGYAhwCGAH4AdwB2AG4AfwB+AHYAmwCaAJIArQCsAKoAqwCqAKYAowCiAJoApwCmAKIAjQCMAIYAkwCSAIwAXwBnAGEAZQBvAGcAdQB/AHcAfQCHAH8AbQB3AG8AYQBnAGAAZwBvAGYAfwCHAH4AbwB3AG4AdwB/AHYAkwCbAJIArQCqAKsAqwCmAKcApwCiAKMAowCaAJsAhQCNAIcAiwCTAI0AkQCbAJMAmQCjAJsAoQCnAKMApQCrAKcAqQCtAKsAjQCGAIcAjQCTAIwAIAAoACEAIAAPAA4AIAAhAA8AIQAkAA8AMAAxACkAMAA8ADEAPAA9ADEAMQA9AEAAMAApACgAKAApACEAIQApACwAIQAsACQAKQAyACwAMQA4ACkAKQA4ADIAMQBAADgACgAOAAsADgAPAAsACgAHAAYACgALAAcADwAkABwADwAcABgADwAYABQABgADAAIACgAQAA4ABgAHAAMACwAPABEACgAGAAwABgACAAgAAgABAAAAAgADAAEACwANAAcABwAJAAMAIAAOACIADwAUABIAMAA+ADwAIAAqACgAMAAoADYARAA9ADwARABFAD0ARQBIAD0APQBIAEAARABMAEUATABNAEUARQBNAFAARQBQAEgATABUAE0ATQBYAFAAVABVAE0ATQBVAFgAVABcAFUAVQBeAFgAVQBcAF0AVQBdAF4ARAA8AEYARABOAEwATABWAFQAVABiAFwAAgAAAAQAAgAEAAgAAAAFAAQAAAABAAUAAwAFAAEAAwAJAAUABgAIAAwABAAJAAgACgAMABAABAAFAAkABwANAAkACwARAA0ADwASABEADgAQACIAIAAiACoAEQASABYACAANAAwACAAJAA0ADAARABAADAANABEAEQAWABoAEQAaACMAIwAaAB4AIwAeACYAKAAqADYAMAA2AD4AEAAjACIAEAARACMAIgAjACsAKwAmAC4AIwAmACsAIgArACoAKwAuADcANwAuADQAKgArADcANwA0ADoAKgA3ADYANgA/AD4ANgA3AD8ANwA6AD8APAA+AEYARABGAE4ATABOAFYAVABWAGIAPwA6AEIAPwBCAEcARwBCAEoAPgBHAEYAPgA/AEcATwBKAFIARgBPAE4ARwBKAE8ARgBHAE8ATgBXAFYATwBSAFcATgBPAFcAVwBSAFoAVgBjAGIAVgBXAGMAVwBaAGMAYwBaAGAAXABoAF0AXQBkAF4AaABpAF0AXQBpAGQAaABwAGkAaQBsAGQAcABxAGkAaQBxAGwAcAB4AHEAeAB5AHEAcQB5AHQAcQB0AGwAeACAAHkAgACBAHkAeQB8AHQAeQCBAHwAgQCEAHwAXABqAGgAaAByAHAAcAB6AHgAeACCAIAAgACIAIEAgQCJAIQAiACJAIEAiACUAIkAiQCKAIQAlACcAJUAlACVAIkAiQCQAIoAiQCVAJAAlQCdAJgAlQCYAJAAnACdAJUAnACuAJ0ArgCvAJ0AgACOAIgAiACWAJQAnQCgAJgAnQCkAKAAnQCvAKQArwCoAKQArgCyAK8AsgCzAK8AsgC2ALMAtgC3ALMAlACeAJwAnACwAK4ArwCsAKgArgC0ALIAtgC6ALcAsgC4ALYArwCzALUAugC7ALcAswC3ALkAtgC8ALoAugC+ALsAtwC7AL0AuwC+AL8AXABiAGoAaABqAHIAcAByAHoAeAB6AIIAYgBrAGoAYgBjAGsAYwBgAGsAawBgAGYAagBzAHIAawBmAHMAagBrAHMAcwBmAG4AewBuAHYAcgB7AHoAcwBuAHsAcgBzAHsAgwB2AH4AewB2AIMAegCDAIIAegB7AIMAiACOAJYAlACWAJ4AgACCAI4ArwCxAKwAnACeALAAsQCqAKwAugC8AL4AtgC4ALwAvgC8AL8AsgC0ALgAuwC/AL0AtwC9ALkAvAC9AL8AswC5ALUArgCwALQAvAC4AL0ArwC1ALEAuAC5AL0AsQCmAKoAsQCiAKYAsQCaAKIAuAC0ALkAtAC1ALkAtACwALUAsACxALUAjwB+AIYAlwCGAIwAlwCPAIYAlwCMAJIAnwCSAJoAlwCSAJ8AlgCOAJcAlgCXAJ8AggCPAI4AgwB+AI8AggCDAI8AjgCPAJcAngCxALAAnwCaALEAngCfALEAlgCfAJ4A"],buzzer:["LBo8D2YILBo8D7gLMRruDmYIMRruDrgLMRqKD2YIMRqKD7gLQBqhDmYIQBqhDrgLQBrXD2YIQBrXD7gLWhpWDmYIWhpWDrgLWhoiEGYIWhoiELgLfBoQDmYIfBoQDrgLfBpoEGYIfBpoELgLqBrPDWYIqBrPDbgLqBqpEGYIqBqpELgL3BqUDWYI3BqUDbgL3BrkEGYI3BrkELgLFxtgDWYIFxtgDbgLFxsYEWYIFxsYEbgLWBs0DWYIWBs0DbgLWBtEEWYIWBtEEbgLnhsSDWYInhsSDbgLnhtmEWYInhtmEbgL6Rv4DGYI6Rv4DLgL6RuAEWYI6RuAEbgLNhzpDGYINhzpDLgLNhyPEWYINhyPEbgLhBzkDGYIhBzkDLgLhByUEWYIhByUEbgL0hzpDGYI0hzpDLgL0hyPEWYI0hyPEbgLHx34DGYIHx34DLgLHx2AEWYIHx2AEbgLah0SDWYIah0SDbgLah1mEWYIah1mEbgLsB00DWYIsB00DbgLsB1EEWYIsB1EEbgL8R1gDWYI8R1gDbgL8R0YEWYI8R0YEbgLLB6UDWYILB6UDbgLLB7kEGYILB7kELgLYB7PDWYIYB7PDbgLYB6pEGYIYB6pELgLjB4QDmYIjB4QDrgLjB5oEGYIjB5oELgLrh5WDmYIrh5WDrgLrh4iEGYIrh4iELgLyB6hDmYIyB6hDrgLyB7XD2YIyB7XD7gL1x7uDmYI1x7uDrgL1x6KD2YI1x6KD7gL3B48D2YI3B48D7gL","EwASABYADwAOABIAGwAaAB4AFwAWABoAEAAOAAoADAAKAAYACAAGAAIAFAASAA4AIAAeABoAGAAWABIAHAAaABYACwAKAA4ABwAGAAoAAwACAAYAAQAAAAIAHwAeACIAIwAiACYAJwAmACoAKwAqAC4AJAAiAB4AKAAmACIALAAqACYAMAAuACoAEwAPABIAGwAXABoAHwAbAB4AFwATABYADwALAA4ACwAHAAoABwADAAYAAwABAAIAEQALAA8ADQAHAAsACQADAAcAFQAPABMAIQAbAB8AGQATABcAHQAXABsAIwAfACIAJwAjACYAKwAnACoALwArAC4AJQAfACMAKQAjACcALQAnACsAMQArAC8ABAACAAAACAACAAQADAAGAAgAEAAKAAwAFAAOABAAGAASABQAHAAWABgAIAAaABwABQAEAAAACQAIAAQADQAMAAgAEQAQAAwAFQAUABAAGQAYABQAHQAcABgAIQAgABwAJAAeACAAKAAiACQALAAmACgAMAAqACwAJQAkACAAKQAoACQALQAsACgAMQAwACwAAQAFAAAABQAJAAQACQANAAgADQARAAwABQABAAMACQAFAAMADQAJAAcAEQANAAsAFQARAA8AGQAVABMAHQAZABcAIQAdABsAEQAVABAAFQAZABQAGQAdABgAHQAhABwAJQAhAB8AKQAlACMALQApACcAMQAtACsAIQAlACAAJQApACQAKQAtACgALQAxACwALwAuADIAMwAyADYANwA2ADoAOwA6AD4ANAAyAC4AOAA2ADIAPAA6ADYAQAA+ADoAPwA+AEIAQwBCAEYARwBGAEoASwBKAE4ARABCAD4ASABGAEIATABKAEYAUABOAEoAVABSAE4AWABWAFIAXABaAFYATwBOAFIAUwBSAFYAVwBWAFoAWwBaAF4AMwAvADIANwAzADYAOwA3ADoAPwA7AD4ANQAvADMAOQAzADcAPQA3ADsAQQA7AD8AQwA/AEIARwBDAEYASwBHAEoATwBLAE4AUwBPAFIAVwBTAFYAWwBXAFoAXwBbAF4ARQA/AEMASQBDAEcATQBHAEsAUQBLAE8AVQBPAFMAWQBTAFcAXQBXAFsANAAuADAAOAAyADQAPAA2ADgAQAA6ADwANQA0ADAAOQA4ADQAPQA8ADgAQQBAADwASABCAEQATABGAEgARAA+AEAAUABKAEwAXgBaAFwAXABWAFgAWABSAFQAVABOAFAAXwBeAFwAXQBcAFgAWQBYAFQAVQBUAFAASQBIAEQARQBEAEAAUQBQAEwATQBMAEgANQAxAC8AOQA1ADMAPQA5ADcAQQA9ADsAMQA1ADAANQA5ADQAOQA9ADgAPQBBADwAXQBfAFwAWQBdAFgAVQBZAFQAUQBVAFAASQBFAEMATQBJAEcARQBBAD8AUQBNAEsAXwBdAFsAXQBZAFcAWQBVAFMAVQBRAE8ASQBNAEgAQQBFAEAARQBJAEQATQBRAEwA"],bouton:["oA88Dy4JoA88D1oKpg/hDi4Jpg/hDloKpg+XDy4Jpg+XD1oKuA+HDi4JuA+HDloKuA/xDy4JuA/xD1oK1Q8wDi4J1Q8wDloK1Q9IEC4J1Q9IEFoK/g/eDS4J/g/eDVoK/g+aEC4J/g+aEFoKBBA8D0wEBBA8Dy4JBBA8D1oKBBA8D4AMCRDuDkwECRDuDi4JCRDuDloKCRDuDoAMCRCKD0wECRCKDy4JCRCKD1oKCRCKD4AMGBChDkwEGBChDi4JGBChDloKGBChDoAMGBDXD0wEGBDXDy4JGBDXD1oKGBDXD4AMMRCSDS4JMRCSDVoKMRDmEC4JMRDmEFoKMhBWDkwEMhBWDi4JMhBWDloKMhBWDoAMMhAiEEwEMhAiEC4JMhAiEFoKMhAiEIAMVBAQDkwEVBAQDi4JVBAQDloKVBAQDoAMVBBoEEwEVBBoEC4JVBBoEFoKVBBoEIAMbRBNDS4JbRBNDVoKbRArES4JbRArEVoKgBDPDUwEgBDPDS4JgBDPDVoKgBDPDYAMgBCpEEwEgBCpEC4JgBCpEFoKgBCpEIAMshARDS4JshARDVoKshBnES4JshBnEVoKtBCUDUwEtBCUDS4JtBCUDVoKtBCUDYAMtBDkEEwEtBDkEC4JtBDkEFoKtBDkEIAM7xBgDUwE7xBgDS4J7xBgDVoK7xBgDYAM7xAYEUwE7xAYES4J7xAYEVoK7xAYEYAM/hDeDC4J/hDeDFoK/hCaES4J/hCaEVoKMBE0DUwEMBE0DS4JMBE0DVoKMBE0DYAMMBFEEUwEMBFEES4JMBFEEVoKMBFEEYAMUBG1DC4JUBG1DFoKUBHDES4JUBHDEVoKdhESDUwEdhESDS4JdhESDVoKdhESDYAMdhFmEUwEdhFmES4JdhFmEVoKdhFmEYAMpxGYDC4JpxGYDFoKpxHgES4JpxHgEVoKwRH4DEwEwRH4DC4JwRH4DFoKwRH4DIAMwRGAEUwEwRGAES4JwRGAEVoKwRGAEYAMARKGDC4JARKGDFoKARLyES4JARLyEVoKDhLpDEwEDhLpDC4JDhLpDFoKDhLpDIAMDhKPEUwEDhKPES4JDhKPEVoKDhKPEYAMXBKADC4JXBKADFoKXBLkDEwEXBLkDC4JXBLkDFoKXBLkDIAMXBKUEUwEXBKUES4JXBKUEVoKXBKUEYAMXBL4ES4JXBL4EVoKqhLpDEwEqhLpDC4JqhLpDFoKqhLpDIAMqhKPEUwEqhKPES4JqhKPEVoKqhKPEYAMtxKGDC4JtxKGDFoKtxLyES4JtxLyEVoK9xL4DEwE9xL4DC4J9xL4DFoK9xL4DIAM9xKAEUwE9xKAES4J9xKAEVoK9xKAEYAMEROYDC4JEROYDFoKERPgES4JERPgEVoKQhMSDUwEQhMSDS4JQhMSDVoKQhMSDYAMQhNmEUwEQhNmES4JQhNmEVoKQhNmEYAMaBO1DC4JaBO1DFoKaBPDES4JaBPDEVoKiBM0DUwEiBM0DS4JiBM0DVoKiBM0DYAMiBNEEUwEiBNEES4JiBNEEVoKiBNEEYAMuhPeDC4JuhPeDFoKuhOaES4JuhOaEVoKyRNgDUwEyRNgDS4JyRNgDVoKyRNgDYAMyRMYEUwEyRMYES4JyRMYEVoKyRMYEYAMBBSUDUwEBBSUDS4JBBSUDVoKBBSUDYAMBBTkEEwEBBTkEC4JBBTkEFoKBBTkEIAMBhQRDS4JBhQRDVoKBhRnES4JBhRnEVoKOBTPDUwEOBTPDS4JOBTPDVoKOBTPDYAMOBSpEEwEOBSpEC4JOBSpEFoKOBSpEIAMSxRNDS4JSxRNDVoKSxQrES4JSxQrEVoKZBQQDkwEZBQQDi4JZBQQDloKZBQQDoAMZBRoEEwEZBRoEC4JZBRoEFoKZBRoEIAMhhRWDkwEhhRWDi4JhhRWDloKhhRWDoAMhhQiEEwEhhQiEC4JhhQiEFoKhhQiEIAMhxSSDS4JhxSSDVoKhxTmEC4JhxTmEFoKoBShDkwEoBShDi4JoBShDloKoBShDoAMoBTXD0wEoBTXDy4JoBTXD1oKoBTXD4AMrxTuDkwErxTuDi4JrxTuDloKrxTuDoAMrxSKD0wErxSKDy4JrxSKD1oKrxSKD4AMtBQ8D0wEtBQ8Dy4JtBQ8D1oKtBQ8D4AMuhTeDS4JuhTeDVoKuhSaEC4JuhSaEFoK4xQwDi4J4xQwDloK4xRIEC4J4xRIEFoKABWHDi4JABWHDloKABXxDy4JABXxD1oKEhXhDi4JEhXhDloKEhWXDy4JEhWXD1oKGBU8Dy4JGBU8D1oK","PgBKAD8AUgBLAEoASgBLAD8AUgBTAEsAKgAfAB4AKgAyACsAHgAWACIAKgAeAC4AKgA2ADIAHgAXABYAFgATABIAPgAzADIAPgAyAEIAPgBOAEoAUgBKAFYAMgAzACsAKgArAB8AHgAfABcAFgAXABMAPgA/ADMAagBfAF4AagB2AGsAUgBeAFMAdgCCAHcAggCMAIMAagBrAF8AdgB3AGsAXgBfAFMAggCDAHcAjACNAIMAagB6AHYAUgBiAF4AagBeAG4AdgCGAIIAggCQAIwAQQBAAEwATQBMAFQAQQBMAE0AVQBNAFQAIQAgACwALQAsADQALQA0ADUALQAhACwAGQAYACAAFQAUABgAIQAZACAAGQAVABgAIQAlABkALQAxACEALQA1ADkANQA0AEAAQQA1AEAAQQBFADUAQQBNAFEAVQBZAE0AYQBgAGwAbQBsAHgAbQBhAGwAbQB4AHkAVQBUAGAAVQBgAGEAeQB4AIQAhQCEAI4AeQCEAIUAhQCOAI8AbQB5AH0AVQBhAGUAbQBxAGEAeQCFAIkAhQCPAJMAFgASABoAFgAaACIAHgAiAC4AKgAuADYAEgAbABoAGgAjACIAIgAvAC4ALgA3ADYAMgA2AEIAPgBCAE4ASgBOAFYANgBDAEIAEgATABsAGgAbACMAIgAjAC8ALgAvADcANgA3AEMAQgBPAE4ATgBXAFYAQgBDAE8ATgBPAFcAUgBWAGIAXgBiAG4AagBuAHoAdgB6AIYAggCGAJAAVgBjAGIAYgBvAG4AbgB7AHoAegCHAIYAhgCRAJAAVgBXAGMAYgBjAG8AbgBvAHsAegB7AIcAhgCHAJEAHQAcABQAJQAkABwAFQAdABQAGQAdABUAGQAlAB0AIQAxACUAHQAlABwALQA5ADEAMQAwACQAOQA4ADAAJQAxACQAMQA5ADAANQBFADkAQQBRAEUATQBZAFEARQBEADgAOQBFADgAUQBQAEQAWQBYAFAARQBRAEQAUQBZAFAAVQBlAFkAYQBxAGUAbQB9AHEAeQCJAH0AhQCTAIkAZQBkAFgAWQBlAFgAcQBwAGQAfQB8AHAAZQBxAGQAcQB9AHAAiQCIAHwAkwCSAIgAfQCJAHwAiQCTAIgAjACWAI0AlgCiAJcAogCuAKMArgC6AK8AugDGALsAlgCXAI0AogCjAJcArgCvAKMAugC7AK8AxgDHALsAjACaAJYAlgCmAKIAogCyAK4ArgC+ALoAugDKAMYAxgDOAMcAzgDaAM8AzgDPAMcA2gDbAM8A2gDmANsAxgDSAM4AzgDeANoA2gDqAOYA5gDuAOcA7gD6AO8A5gDyAO4A7gD+APoA+gAGAQIB+gACAfsAAgEKAQMB5gDnANsA7gDvAOcA+gD7AO8AAgEDAfsACgELAQMBjwCOAJgAmQCYAKQAjwCYAJkAmQCkAKUApQCkALAAsQCwALwApQCwALEAsQC8AL0AvQC8AMgAvQDIAMkAjwCZAJ0AmQClAKkApQCxALUAsQC9AMEAvQDJAM0AyQDIANAA0QDQANwAyQDQANEA0QDcAN0A3QDcAOgA3QDoAOkAyQDRANUA0QDdAOEA3QDpAO0A6QDoAPAA8QDwAPwA6QDwAPEA8QD8AP0A/QD8AAQBBQEEAQwB/QAEAQUB6QDxAPUABQEMAQ0B8QD9AAEB/QAFAQkBjACQAJoAlgCaAKYArgCyAL4AugC+AMoAogCmALIAkACbAJoAmgCnAKYAvgDLAMoApgCzALIAsgC/AL4AkACRAJsAmgCbAKcAvgC/AMsApgCnALMAsgCzAL8AxgDKANIAzgDSAN4A2gDeAOoA3gDrAOoA5gDqAPIA7gDyAP4A+gD+AAYBAgEGAQoBCgEGAQsBBgH+AAcB8gDqAPMA/gDyAP8A3gDfAOsABgEHAQsB/gD/AAcB8gDzAP8A6gDrAPMA0gDKANMA0gDfAN4AygDLANMA0gDTAN8AjwCdAJMAmQCpAJ0AsQDBALUAvQDNAMEApQC1AKkAnQCcAJIAqQCoAJwAkwCdAJIAnQCpAJwAzQDMAMAAwQDNAMAAtQC0AKgAwQDAALQAqQC1AKgAtQDBALQAyQDVAM0A0QDhANUA3QDtAOEA7QDsAOAA4QDtAOAADQEMAQgBCQEIAQABDQEIAQkB6QD1AO0A8QABAfUA/QAJAQEBBQENAQkBCQEAAQEB9QD0AOwAAQEAAfQAAQH0APUA9QDsAO0A1QDUAMwA4QDgANQA1QDMAM0A1QDhANQAJgA6ACcAJgAPAA4AJgAnAA8ARgBTAFoARgBHADsARgBaAEcAWgBbAEcARwBbAGAARgA6AD8ARgA/AEsAJgAzADoAOgAzAD8ARgBLAFMARgA7ADoAOgA7ACcARwBMADsAJwA7AEAAJwBAADQAOwBMAEAARwBUAEwARwBgAFQAJgAOAB8AJgArADMAJgAfACsADgAXAB8ACgAOAAsADgAPAAsACgAHAAYACgALAAcAJwAsAA8AJwA0ACwADwAsACAADwAgABgACgAQAA4ACgAGAAwABgACAAgADgATABcABgADAAIABgAHAAMACwAPABEAAgABAAAAAgADAAEACwANAAcABwAJAAMADwAYABQAWgBTAF8AZgBaAF8AZgBfAGsAZgBrAHIAcgBrAHcAZgBbAFoAZgBnAFsAZwBsAFsAWwBsAGAAZgByAGcAcgBzAGcAZwBzAHgAZwB4AGwAcgB3AH4AfgB3AIMAfgCDAIoAigCDAI0AcgB+AHMAcwCEAHgAfgB/AHMAcwB/AIQAfgCKAH8AfwCOAIQAfwCKAIsAfwCLAI4AAgAAAAQAAgAEAAgABgAIAAwACgAMABAADgAQABMAEAAbABMAAAAFAAQAAAABAAUAAwAFAAEAAwAJAAUABAAJAAgABAAFAAkABwANAAkACwARAA0ADwAUABEAEQAUABwAEAAjABsAEAAvACMAEAAoAC8AKAA3AC8ACAANAAwACAAJAA0ADAARABAADAANABEAEQAcACQAEQAkACkAKQAkADAAKQAwADgAEAApACgAEAARACkAKAApAD0AKABDADcAKAA8AEMAPABPAEMAPABIAE8ASABXAE8ASABjAFcAPQA4AEQAKQA4AD0AKAA9ADwAPQBEAEkASQBEAFAAPAA9AEkASQBQAFgASABcAGMAPABJAEgASABdAFwASABJAF0ASQBYAF0AXABvAGMAXABoAG8AaAB7AG8AaAB0AHsAXQBYAGQAXQBkAGkAaQBkAHAAXABpAGgAXABdAGkAdQBwAHwAaAB1AHQAaQBwAHUAaABpAHUAdACHAHsAdACAAIcAgACRAIcAgACUAJEAdACBAIAAdQB8AIEAdAB1AIEAgQB8AIgAgACVAJQAgACBAJUAgQCIAJUAlQCIAJIAigCNAJ4AngCNAJcAngCXAKoAqgCXAKMAigCeAIsAiwCYAI4AngCfAIsAiwCfAJgAngCqAJ8AnwCkAJgAqgCrAJ8AnwCrAKQAqgCjALYAtgCjAK8AtgCvAMIAwgCvALsAqgC2AKsAtgC3AKsAqwC3ALAAqwCwAKQAtgDCALcAwgDDALcAtwC8ALAAtwDDALwAwwDIALwAwgC7ANYAwgDWAMMAwwDXAMgA1gDXAMMA1gDiANcA1gC7AMcA1gDHAM8A1gDPAOIA4gDPANsA4gDbAPYA9gDbAOcA1wDQAMgA4gD2AOMA4gDjANcA1wDcANAA1wDjANwA4wD3AOgA4wDoANwA9gD3AOMA9gAOAfcADgEPAfcA9gDnAO8A9gDvAA4BDgHvAPsADgH7AAMB9wDwAOgA9wD8APAA9wAPAfwADwEEAfwADgESAQ8BEgETAQ8BEgEWARMBFgEXARMBDgEDAQsBDgEUARIBEgEYARYBFgEcARoBDwEMAQQBFgEaARcBDwETARUBGgEbARcBEwEXARkBGgEeARsBFwEbAR0BGwEeAR8BlACbAJEAlACgAJsAoACnAJsAoACsAKcAlAChAKAAlACVAKEAlQCSAKEAoQCSAJwAoACtAKwAoQCcAK0AoAChAK0ArQCcAKgArACzAKcArAC4ALMAuAC/ALMAuADEAL8AxADLAL8AuQCoALQArAC5ALgArQCoALkArACtALkAxQC0AMAAuQC0AMUAuADFAMQAuAC5AMUADgELARABEAELAQcBGgEcAR4BFgEYARwBEgEUARgBDgEQARQBDwERAQwBEQEIAQwBHgEcAR8BGwEfAR0BFwEdARkBHAEdAR8BEwEZARUBHAEYAR0BDwEVAREBGAEZAR0BEAEHAf8A+AD/APMA+ADzAOsA+AAQAf8AEQEAAQgBEQH0AAAB+QDsAPQA+QD0ABEBGAEUARkBFAEVARkBFAEQARUBEAERARUB2ADTAMsA5ADrAN8A5AD4AOsA2ADfANMA5ADfANgA2QDAAMwA2QDMANQA5QDUAOAA+QDgAOwA5QDgAPkA5ADYAOUA5QDZANQA5ADlAPkAxADYAMsAxADZANgAxQDAANkAxADFANkA2ADZAOUA+AARARAB+AD5ABEB5AD5APgA"]};var Sa=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)).buffer,ko=matchMedia("(prefers-reduced-motion: reduce)").matches,Ko={},_d=i=>{if(Ko[i])return Ko[i];let[t,e]=Da[i],n=new Ke;return n.setAttribute("position",new le(Float32Array.from(new Int16Array(Sa(t)),s=>s/100),3)),n.setIndex(new le(new Uint16Array(Sa(e)),1)),Ko[i]=Ia(n,.6)},ya=(i,t)=>Object.assign(document.createElement("canvas"),{width:i,height:t}),Ra=i=>{let t=new Ds(i);return t.colorSpace=Ce,t.anisotropy=8,t},Ud=["M5.200 6.600A9 9 0 0 1 12 3.500c2.700 0 5 1.100 6.700 3","M3.600 12.500c.3-3.600 3.700-6.300 8.400-6.300 4.900 0 8.300 3.100 8.300 7.300 0 1.500-.1 2.500-.4 3.700","M5 17.200c.9-1.600 1-3 1.100-4.200.2-2.500 2.600-4.200 5.900-4.200 3.500 0 5.700 2.100 5.700 5 0 2.200-.3 4-.9 5.700","M7.300 19.600c1.300-2.300 1.500-4.400 1.500-6 0-1.400 1.300-2.300 3.200-2.300s3.100 1 3.100 2.700c0 2.700-.6 5-1.600 7","M12 14c0 2.700-.7 5-2 7"];function Nd(i,{ouvrable:t=!1}={}){let e=new Is({canvas:i,antialias:!0,alpha:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),e.toneMapping=To,e.toneMappingExposure=.95;let n=new fi,s=new di(e);n.environment=s.fromScene(new Us,.03).texture,n.environmentIntensity=.6;let r=new de(26,1,10,2e3),o=new pi("#ffffff",1.7);o.position.set(-120,180,260);let A=new pi("#5f9bff",3.2);A.position.set(220,60,-60);let a=new pi("#3d6bff",.8);a.position.set(-160,-160,80),n.add(o,A,a);let c=(b,q={})=>new Ss({color:b,roughness:.5,...q}),h=new Re,u=new Re;u.position.set(-47,-77,-16.5),h.add(u),n.add(h);let g=new Re,f=new Re,w=new Re;u.add(g,f,w);let p=(b,q,nt)=>{let et=new qt(_d(b),nt);return q.add(et),et};p("coque",g,c("#1a4be0",{roughness:.34,clearcoat:1,clearcoatRoughness:.28})),p("textes",g,new be({color:"#cfdcff"})),p("fond",f,c("#b9c1d1",{roughness:.55})),p("esp",w,c("#10151f")),p("esp_ant",w,c("#c3c8d0",{metalness:.9,roughness:.3})),p("esp_usb",w,c("#d8dce2",{metalness:.9,roughness:.25})),p("rtc",w,c("#1d56b8")),p("pile",w,c("#dfe3ea",{metalness:.9,roughness:.25})),p("rtc_puce",w,c("#15171c")),p("capteur",g,c("#1b1e27",{roughness:.4})),p("oled",g,c("#05070f",{roughness:.2})),p("oled_pcb",g,c("#17694f"));let d=p("led_v",g,c("#1d9a63",{emissive:"#23ff9d",emissiveIntensity:.15}));p("led_r",g,c("#b8323c",{emissive:"#ff3040",emissiveIntensity:.12})),p("buzzer",g,c("#15161a")),p("bouton",g,c("#e8ecf3",{metalness:.75,roughness:.22}));let l=(b,q,nt,et,Ct,xt)=>{let St=new qt(new ui(b,q),xt);return St.position.set(nt,et,Ct),g.add(St),St},I=ya(1056,608),x=I.getContext("2d"),Q=Ra(I);l(33,19,47,130,31.75,new be({map:Q,toneMapped:!1}));let N=["SmartPresence","08:05","Posez votre doigt",!1],D=(b,q,nt,et=!1)=>{N=[b,q,nt,et],x.fillStyle="#04060d",x.fillRect(0,0,1056,608),x.textAlign="center",x.fillStyle=et?"#5dffb9":"#a9c6ff",x.font='600 78px "IBM Plex Mono", monospace',x.fillText(b,528,170),x.fillStyle="#fff",x.font=`600 ${q.length>6?98:190}px "IBM Plex Mono", monospace`,x.fillText(q,528,q.length>6?325:365),x.fillStyle="#a9c6ff",x.font='600 66px "IBM Plex Mono", monospace',x.fillText(nt,528,480),Q.needsUpdate=!0};D(...N),document.fonts?.ready.then(()=>D(...N));let S=ya(340,420),T=S.getContext("2d"),E=T.createLinearGradient(0,0,0,420);E.addColorStop(0,"#0d2a78"),E.addColorStop(1,"#040a20"),T.fillStyle=E,T.fillRect(0,0,340,420),T.translate(26,64),T.scale(12,12),T.strokeStyle="#7fb0ff",T.lineWidth=1.15,T.lineCap="round",Ud.forEach(b=>T.stroke(new Path2D(b)));let C=new be({map:Ra(S),toneMapped:!1});l(17,21,47,97.5,30.15,C);let y=new be({color:"#8dffcf",transparent:!0,opacity:0,toneMapped:!1}),V=l(17,1,47,97.5,30.4,y),J=0,K=0,X=0,k=0,j=-9,G=t?-.75:0,it=!1,ct=0,wt=()=>{let{clientWidth:b,clientHeight:q}=i;if(!b||!q)return;e.setSize(b,q,!1),r.aspect=b/q;let nt=t?215:186,et=t?235:142;r.position.z=Math.max(nt,et/r.aspect)/2/Math.tan(13*Math.PI/180)+16,r.updateProjectionMatrix()},Ft=b=>{ct=0;let q=b/1e3,nt=ko?0:Math.sin(q*.7),et=t?{x:.2+J,y:G}:{x:.1+K*.22+nt*.02,y:-.42+J*.5+nt*.06};h.rotation.x+=(et.x-h.rotation.x)*.08,h.rotation.y+=(et.y-h.rotation.y)*.08,!t&&!ko&&(h.position.y=Math.sin(q*.9)*1.6),X+=(k-X)*.09,g.position.z=42*X,f.position.z=-62*X,w.position.z=-18*X;let Ct=q-j,xt=Ct<1.8;d.material.emissiveIntensity=xt?3.2:.15,y.opacity=Ct<.7?.9:0,V.position.y=107.5-Math.min(1,Ct/.7)*20,C.color.set(xt?"#7dffc8":"#ffffff"),e.render(n,r),it&&(ct=requestAnimationFrame(Ft))},Vt=()=>{it&&!ct&&(ct=requestAnimationFrame(Ft))};if(new ResizeObserver(wt).observe(i),new IntersectionObserver(([b])=>{it=b.isIntersecting,Vt()},{rootMargin:"80px"}).observe(i),wt(),t){let b=null;i.addEventListener("pointerdown",nt=>{b=nt.clientX,i.setPointerCapture(nt.pointerId)}),i.addEventListener("pointermove",nt=>{b!==null&&(G+=(nt.clientX-b)*.01,b=nt.clientX)});let q=()=>{b=null};i.addEventListener("pointerup",q),i.addEventListener("pointercancel",q),i.addEventListener("keydown",nt=>{nt.key==="ArrowLeft"&&(G-=.2),nt.key==="ArrowRight"&&(G+=.2)})}else ko||addEventListener("pointermove",b=>{b.pointerType!=="touch"&&(J=b.clientX/innerWidth*2-1,K=b.clientY/innerHeight*2-1)},{passive:!0});return{afficher:D,toucher:()=>{j=performance.now()/1e3},ouvrir:b=>{k=b}}}return Oa(bd);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

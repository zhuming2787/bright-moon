const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BaZxQmJy.js",".pnpm-9G4aR1Xc.js","../assets/.pnpm-BfPNzXAQ.css","./element-plus-D9PfGYff.js","./@vue-BlqYgvrU.js","./@vueuse-FKTN2S3o.js","./@element-plus-BlRFcxXN.js","./lodash-es-CtPZe36y.js","./async-validator-Cp9QasH9.js","./@popperjs-DB1lLFnh.js","./@ctrl-BuyEbX8F.js","../assets/element-plus-MfJB83b4.css","./index-BJjQY_A1.js","../assets/index-C1TmWsLW.css","./index-CVP_4qkK.js","../assets/index-DfeoyPyM.css","./index-CnepIAxE.js","../assets/index-8k5YH7hy.css","./recommend-CXolHHkx.js","../assets/recommend-BDiQjJCd.css","./follow-DjSkNlvS.js","./index-jxXcLnYJ.js","../assets/index-WQ3p-_N9.css","./index-Npeok-2J.js","../assets/index-BnoqI746.css","./self-EOSUybMr.js","./notes-Do_92Oll.js","../assets/notes-DY0YYUFD.css","./draw-32l0PyU4.js","../assets/draw-D9yb8kpX.css","./pixel-5arxmBm5.js","../assets/pixel-Cg5_Rlix.css"])))=>i.map(i=>d[i]);
import{r as I,i as N,x as g0,w as s0,C as z,o as d,D as h,K as V,a as i,I as Z,L as tf,T as v0,c as m,A as M,F as H,a9 as y0,H as x,G as X,ah as r0,ai as w0,a8 as af,M as p,u as L,aj as of,j as B,$ as P0,ak as nf,al as cf,E as x0,am as $,an as f0,ao as sf,ap as rf,aq as lf,ar as uf,l as k0,as as I0,X as T,at as df,au as pf,q as Q,af as mf,av as _f,aw as bf,ax as hf,d as A0,ay as E0,Z as j,aa as q,az as gf,U as vf,aA as yf,J as wf,aB as Pf,ae as xf,aC as kf,aD as If}from"./.pnpm-9G4aR1Xc.js";import{E as Af,a as Ef,b as Cf,c as Vf,d as zf,e as Sf,f as E,g as Df,h as Lf,i as Rf,j as $f,k as Tf,l as l0,m as C0,n as jf,o as R,p as Of,q as Uf,r as V0,s as Mf,t as Jf}from"./element-plus-D9PfGYff.js";import"./@vue-BlqYgvrU.js";import"./@vueuse-FKTN2S3o.js";import"./@element-plus-BlRFcxXN.js";import"./lodash-es-CtPZe36y.js";import"./async-validator-Cp9QasH9.js";import"./@popperjs-DB1lLFnh.js";import"./@ctrl-BuyEbX8F.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const s of n.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function t(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(o){if(o.ep)return;o.ep=!0;const n=t(o);fetch(o.href,n)}})();const Bf="modulepreload",Ff=function(f,e){return new URL(f,e).href},p0={},C=function(e,t,a){let o=Promise.resolve();if(t&&t.length>0){let l=function(_){return Promise.all(_.map(w=>Promise.resolve(w).then(b=>({status:"fulfilled",value:b}),b=>({status:"rejected",reason:b}))))};const s=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),r=c?.nonce||c?.getAttribute("nonce");o=l(t.map(_=>{if(_=Ff(_,a),_ in p0)return;p0[_]=!0;const w=_.endsWith(".css"),b=w?'[rel="stylesheet"]':"";if(a)for(let S=s.length-1;S>=0;S--){const P=s[S];if(P.href===_&&(!w||P.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${_}"]${b}`))return;const k=document.createElement("link");if(k.rel=w?"stylesheet":Bf,w||(k.as="script"),k.crossOrigin="",k.href=_,r&&k.setAttribute("nonce",r),document.head.appendChild(k),w)return new Promise((S,P)=>{k.addEventListener("load",S),k.addEventListener("error",()=>P(new Error(`Unable to preload CSS for ${_}`)))})}))}function n(s){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=s,window.dispatchEvent(c),!c.defaultPrevented)throw s}return o.then(s=>{for(const c of s||[])c.status==="rejected"&&n(c.reason);return e().catch(n)})},m0={ENCRYPTION:!0},o0={encode:function(f){return window.btoa(window.encodeURIComponent(f))},decode:function(f){return window.decodeURIComponent(window.atob(f))}},_0=function(f,e){try{if(f){if(e==0){e=JSON.stringify(e),localStorage.setItem(m0.ENCRYPTION?o0.encode(f):f,e);return}if(e==null||e==="")return"";let t=JSON.stringify(e);m0.ENCRYPTION&&localStorage.setItem(o0.encode(f),o0.encode(t))}}catch(t){console.error(t)}},z0=(f,e=100)=>{let t=null;return(...a)=>{t||(t=setTimeout(()=>{f.apply(void 0,a),t=null},e))}},y=(f,e)=>{const t=f.__vccOpts||f;for(const[a,o]of e)t[a]=o;return t},Nf={__name:"index",props:{target:{type:String,default:"window"},right:{type:Number,default:100},bottom:{type:Number,default:100},visibilityHeight:{type:Number,default:50},zIndex:{type:Number,default:1e3},duration:{type:Number,default:300}},setup(f){const e=f,t=I(!1);let a=null;const o=()=>e.target==="window"?window:document.querySelector(e.target),n=()=>{if(!a)return;let r=0;a===window?r=window.scrollY||document.documentElement.scrollTop:r=a.scrollTop,t.value=r>e.visibilityHeight},s=z0(n,500),c=()=>{a&&(a===window?window.scrollTo({top:0,left:0,behavior:"smooth"}):a.scrollTo({top:0,left:0,behavior:"smooth"}))};return N(()=>{a=o(),a&&(a.addEventListener("scroll",s,{passive:!0}),n())}),g0(()=>{a&&a.removeEventListener("scroll",s)}),s0(()=>e.target,()=>{a&&a.removeEventListener("scroll",s),a=o(),a&&(a.addEventListener("scroll",s,{passive:!0}),n())}),(r,l)=>(d(),z(v0,{name:"back-top-fade"},{default:h(()=>[V(i("button",{class:"button",onClick:c,style:Z({right:`${f.right}px`,bottom:`${f.bottom}px`,zIndex:f.zIndex})},[...l[0]||(l[0]=[i("svg",{class:"svgIcon",viewBox:"0 0 384 512"},[i("path",{d:"M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"})],-1)])],4),[[tf,t.value]])]),_:1}))}},S0=y(Nf,[["__scopeId","data-v-be081745"]]),Gf=["onClick"],qf={__name:"contextmenu",props:{menuItems:{type:Array,default:()=>[]},targetSelector:{type:String,required:!0}},setup(f){const e=f,t=I(!1),a=I(0),o=I(0),n=r=>{r.preventDefault();const l=150,_=e.menuItems.length*36;a.value=Math.min(r.clientX,window.innerWidth-l),o.value=Math.min(r.clientY,window.innerHeight-_),t.value=!0},s=()=>{t.value=!1},c=r=>{r?.callback?.(),t.value=!1};return N(()=>{const r=document.querySelector(e.targetSelector);r&&r.addEventListener("contextmenu",n),document.addEventListener("click",s)}),g0(()=>{const r=document.querySelector(e.targetSelector);r&&r.removeEventListener("contextmenu",n),document.removeEventListener("click",s)}),(r,l)=>t.value?(d(),m("div",{key:0,class:"context-menu",style:Z({top:`${o.value}px`,left:`${a.value}px`}),onContextmenu:l[0]||(l[0]=X(()=>{},["prevent"]))},[i("ul",null,[(d(!0),m(H,null,y0(f.menuItems,(_,w)=>(d(),m("li",{key:w,onClick:b=>c(_)},x(_.label),9,Gf))),128))])],36)):M("",!0)}},D0=y(qf,[["__scopeId","data-v-3a75c89a"]]),Yf={class:"leftbar"},Hf={__name:"leftbar",setup(f){const e=r0(),{t,locale:a}=w0(),o=[{label:"打开音乐",callback:()=>console.log("打开音乐？")},{label:"进入聊天室",callback:()=>console.log("进入聊天室?")}],n=async()=>{e.push("/content/article/1")};return(s,c)=>{const r=Af,l=af("intersection-animate");return d(),m("nav",Yf,[p(D0,{targetSelector:"#leftbarTitleIcon",menuItems:o}),c[13]||(c[13]=i("svg",{id:"leftbarTitleIcon",t:"1765942498195",class:"icon-title",viewBox:"0 0 1024 1024",version:"1.1",xmlns:"http://www.w3.org/2000/svg","p-id":"15949",width:"200",height:"200"},[i("path",{d:"M328.2 508.2H92.9c-17.1 0-31-14-31-31 0-17.1 14-31 31-31h235.3c17.1 0 31 14 31 31s-14 31-31 31z",fill:"#E2DDC5","p-id":"15950"}),i("path",{d:"M575.7 521.8m-366.9 0a366.9 366.9 0 1 0 733.8 0 366.9 366.9 0 1 0-733.8 0Z",fill:"#FFFC99","p-id":"15951"}),i("path",{d:"M498 900c-52.2 0-102.9-10.2-150.6-30.4-46.1-19.5-87.4-47.4-123-82.9s-63.4-76.9-82.9-123c-20.2-47.7-30.4-98.4-30.4-150.6 0-52.2 10.2-102.9 30.4-150.6 19.5-46.1 47.4-87.4 82.9-123s76.9-63.4 123-82.9c47.7-20.2 98.4-30.4 150.6-30.4s102.9 10.2 150.6 30.4c46.1 19.5 87.4 47.4 123 82.9s63.4 76.9 82.9 123c20.2 47.7 30.4 98.4 30.4 150.6 0 52.2-10.2 102.9-30.4 150.6-19.5 46.1-47.4 87.4-82.9 123-35.5 35.5-76.9 63.4-123 82.9C600.9 889.7 550.2 900 498 900z m0-733.8c-92.7 0-179.8 36.1-245.3 101.6S151.1 420.4 151.1 513.1s36.1 179.8 101.6 245.3S405.3 860 498 860c92.7 0 179.8-36.1 245.3-101.6s101.6-152.6 101.6-245.3-36.1-179.8-101.6-245.3C677.7 202.2 590.6 166.2 498 166.2z",fill:"#FFE000","p-id":"15952"}),i("path",{d:"M486.6 809.3H188.2c-19.9 0-36.1-16.3-36.1-36.1 0-19.9 16.3-36.1 36.1-36.1h298.4c19.9 0 36.1 16.3 36.1 36.1 0.1 19.8-16.2 36.1-36.1 36.1zM925 578.5H688.5c-19.9 0-36.1-16.3-36.1-36.1 0-19.9 16.3-36.1 36.1-36.1H925c19.9 0 36.1 16.3 36.1 36.1 0 19.9-16.2 36.1-36.1 36.1z",fill:"#E2DDC5","p-id":"15953"})],-1)),c[14]||(c[14]=i("div",{class:"title"}," Bright Moon ",-1)),p(r,{direction:"horizontal","border-style":"solid",class:"divider"}),V((d(),m("button",{id:"homeBtn",onClick:c[0]||(c[0]=_=>s.$router.push("/home"))},[c[6]||(c[6]=i("svg",{t:"1765952892621",class:"icon",viewBox:"0 0 1024 1024",version:"1.1",xmlns:"http://www.w3.org/2000/svg","p-id":"11652",width:"200",height:"200"},[i("path",{d:"M596.45 462.32c52.43 0 103.59-0.28 154.74 0.22 11.18 0.11 22.81 1.53 33.4 4.94 35.5 11.45 59.12 52.39 51.18 89.82-18.86 88.93-39.02 177.58-57.73 266.54-5.21 24.77-12.05 47.63-33.65 63.25-11.88 8.59-24.21 15.37-39.6 15.36-136-0.12-272.01-0.05-408.01-0.05-1.92 0-3.84-0.26-7.18-0.51-0.25-4.18-0.72-8.27-0.72-12.36 0.14-130.53 0.4-261.06 0.34-391.59 0-8.61 2.13-11.74 11.25-13.22 75.59-12.23 138.48-81.59 144.34-158.02 1.61-20.93 1.75-41.89 10.68-61.89 23.22-51.98 86.22-54.45 119.89-23.09 15.76 14.68 24.43 32.93 28.16 53.99 9.54 53.85 8.32 107.21-6.38 160.08-0.41 1.45-0.35 3.03-0.71 6.53z m-347.61 61.44c-0.07-22.16-11.89-34.99-33.48-35.43-28.5-0.58-57.04-0.63-85.54 0.04-20.49 0.49-32.6 13.15-32.64 33.69-0.2 115.63-0.21 231.26 0.01 346.89 0.04 21.15 12.76 33.26 33.87 33.42 26.56 0.2 53.13 0.1 79.69 0.05 26.8-0.05 38.13-11.56 38.15-38.81 0.04-56.25 0.01-112.5 0.01-168.76-0.01-57.02 0.1-114.06-0.07-171.09z m464.22-128.85c21.53-8.8 42.95-17.89 64.68-26.14 4.53-1.72 10.82-1.83 15.31-0.12 21.72 8.28 43.11 17.45 64.62 26.29 16.84 6.92 23.63 1.93 22.15-16.07-1.89-22.85-4.07-45.69-5.12-68.58-0.25-5.48 2.18-12.19 5.64-16.53 14.5-18.21 29.9-35.69 44.87-53.52 10.04-11.97 7.56-20.28-7.4-24.02-22.91-5.73-46-10.72-68.79-16.88-5.01-1.35-10.46-5.34-13.31-9.68-13.17-20.02-25.41-40.64-38.14-60.94-7.88-12.57-16.62-12.66-24.35-0.2-12.46 20.07-24.95 40.13-36.85 60.52-3.67 6.29-8.31 9.39-15.17 10.95-23.03 5.21-45.99 10.71-68.91 16.4-14.78 3.67-17.17 11.54-7.33 23.15 15.06 17.76 29.86 35.76 45.5 52.99 5.82 6.41 6.91 12.76 6.11 20.77-2.2 22.12-3.83 44.3-5.68 66.45-0.78 17.59 5.57 21.94 22.17 15.16z",fill:"#2c2c2c","p-id":"11653"})],-1)),i("span",null,x(L(t)("Layout.home")),1)])),[[l,void 0,"slide-right"]]),V((d(),m("button",{id:"recommentBtn",onClick:n},[c[7]||(c[7]=i("svg",{t:"1765941604756",class:"icon",viewBox:"0 0 1024 1024",version:"1.1",xmlns:"http://www.w3.org/2000/svg","p-id":"6894",width:"200",height:"200"},[i("path",{d:"M246.784 548.864l272.896-115.712 57.856-301.056 120.32 276.48 296.448 54.272-265.216 106.496-65.024 310.272-134.144-287.232-283.136-43.52zM29.696 662.016l66.048-32.256 10.752-75.264 33.28 67.072 74.24 9.728-64.512 29.696-12.288 77.824-36.864-69.632-70.656-7.168zM248.832 825.344l44.032-3.584 22.016-39.936 4.096 44.544 39.424 21.504-42.496 2.56-23.552 40.96L286.72 844.8l-37.888-19.456z","p-id":"6895"})],-1)),i("span",null,x(L(t)("Layout.recomment")),1)])),[[l,void 0,"slide-left"]]),V((d(),m("button",{id:"componentsBtn",onClick:c[1]||(c[1]=_=>s.$router.push("/components"))},[c[8]||(c[8]=i("svg",{t:"1767771322317",class:"icon",viewBox:"0 0 1024 1024",version:"1.1",xmlns:"http://www.w3.org/2000/svg","p-id":"3532",width:"32",height:"32"},[i("path",{d:"M793.6 640c-12.8 0-25.6 2.56-38.4 5.12l-99.84-176.64c66.56-46.08 112.64-122.88 112.64-212.48 0-140.8-115.2-256-256-256S256 115.2 256 256c0 97.28 56.32 184.32 138.24 227.84L281.6 629.76c-23.04-10.24-51.2-15.36-76.8-15.36-112.64 0-204.8 92.16-204.8 204.8s92.16 204.8 204.8 204.8 204.8-92.16 204.8-204.8c0-58.88-23.04-110.08-61.44-145.92l122.88-163.84c12.8 2.56 28.16 2.56 40.96 2.56 25.6 0 51.2-5.12 74.24-10.24l99.84 181.76c-28.16 25.6-46.08 66.56-46.08 110.08 0 84.48 69.12 153.6 153.6 153.6s153.6-69.12 153.6-153.6-69.12-153.6-153.6-153.6zM204.8 947.2c-71.68 0-128-56.32-128-128s56.32-128 128-128 128 56.32 128 128-56.32 128-128 128z m128-691.2c0-99.84 79.36-179.2 179.2-179.2s179.2 79.36 179.2 179.2-79.36 179.2-179.2 179.2-179.2-79.36-179.2-179.2z m460.8 614.4c-43.52 0-76.8-33.28-76.8-76.8s33.28-76.8 76.8-76.8 76.8 33.28 76.8 76.8-33.28 76.8-76.8 76.8z","p-id":"3533",fill:"#2c2c2c"})],-1)),i("span",null,x(L(t)("Layout.components")),1)])),[[l,void 0,"slide-right"]]),p(r,{direction:"horizontal","border-style":"solid",class:"divider"}),V((d(),m("button",{id:"selfBtn",onClick:c[2]||(c[2]=_=>s.$router.push("/self"))},[c[9]||(c[9]=i("svg",{t:"1765941675199",class:"icon",viewBox:"0 0 1024 1024",version:"1.1",xmlns:"http://www.w3.org/2000/svg","p-id":"11871",width:"200",height:"200"},[i("path",{d:"M899.640668 897.714805c-7.238868-108.132766-60.680011-208.738092-146.610102-276.03173l-5.16565-3.568269-0.047072 0.069585c-4.88731-2.988054-10.458189-4.586458-16.192797-4.586458-19.701714 0-31.458479 9.498328-31.458479 25.411763 0 9.266038 4.285606 17.975397 11.477402 23.882943l-0.080841 0.13917 4.562922 3.266393c72.065316 51.518351 112.638383 129.652895 120.584356 232.273111l0.084934 1.119497c-0.071631 0.862647-0.116657 1.731434-0.116657 2.612501 0 17.340947 14.058181 31.400151 31.400151 31.400151 16.759709 0 30.449499-13.131065 31.350009-29.665647l0.624217 0L899.640668 897.714805zM798.515502 371.795794c0-156.107407-128.529305-283.119149-286.524712-283.119149s-286.525736 127.011742-286.525736 283.119149c0 84.110653 37.19104 162.570609 102.377692 216.660528-117.01711 62.452377-194.688097 181.588755-203.479321 313.118394l-0.36225 5.482875c-0.007163 0.113587-0.016373 0.226151-0.022513 0.340761l-0.032746 0.499373 0.019443 0c-0.008186 0.267083-0.019443 0.533143-0.019443 0.802272 0 14.702863 11.918447 26.622334 26.622334 26.622334 14.702863 0 26.622334-11.918447 26.622334-26.622334 0-0.26913-0.01228-0.535189-0.019443-0.802272l0.553609 0 0.417509-5.467525c9.647731-124.997875 88.871073-234.450706 202.112184-279.552927 33.809013 15.705704 85.420485 32.060183 131.714857 32.060183 42.889833 0 84.540442-9.451256 124.198673-28.307719l29.048593-16.863063 23.720238-15.566534C758.567675 539.996634 798.515502 458.919061 798.515502 371.795794zM511.989767 597.931115c-126.247332 0-228.949412-101.461833-228.949412-226.157833 0-124.673487 102.701057-226.111784 228.949412-226.111784 126.259612 0 228.972948 101.438297 228.972948 226.111784C740.961692 496.469282 638.249379 597.931115 511.989767 597.931115z",fill:"#2c2c2c","p-id":"11872"})],-1)),i("span",null,x(L(t)("Layout.self")),1)])),[[l,void 0,"slide-left"]]),p(r,{direction:"horizontal","border-style":"solid",class:"divider"}),V((d(),m("button",{id:"notesBtn",onClick:c[3]||(c[3]=_=>s.$router.push("/notes"))},[c[10]||(c[10]=i("svg",{t:"1765941808204",class:"icon",viewBox:"0 0 1024 1024",version:"1.1",xmlns:"http://www.w3.org/2000/svg","p-id":"13935",width:"200",height:"200"},[i("path",{d:"M746.666667 64a170.666667 170.666667 0 0 1 170.666666 170.666667v554.666666a170.666667 170.666667 0 0 1-170.666666 170.666667H298.666667a170.666667 170.666667 0 0 1-170.666667-170.666667V234.666667a170.666667 170.666667 0 0 1 170.666667-170.666667h448z m0 74.666667H298.666667a96 96 0 0 0-95.893334 91.477333L202.666667 234.666667v554.666666a96 96 0 0 0 91.477333 95.893334L298.666667 885.333333h448a96 96 0 0 0 95.893333-91.477333L842.666667 789.333333V234.666667a96 96 0 0 0-91.477334-95.893334L746.666667 138.666667z",fill:"#2c2c2c","p-id":"13936"}),i("path",{d:"M224 325.333333a37.333333 37.333333 0 0 1 3.072 74.538667l-3.072 0.128H106.666667a37.333333 37.333333 0 0 1-3.072-74.538667L106.666667 325.333333h117.333333zM224 624a37.333333 37.333333 0 0 1 3.072 74.538667l-3.072 0.128H106.666667a37.333333 37.333333 0 0 1-3.072-74.538667L106.666667 624h117.333333zM693.333333 346.666667a37.333333 37.333333 0 0 1 37.205334 34.261333l0.128 3.072v256a37.333333 37.333333 0 0 1-74.538667 3.072L656 640V384c0-20.608 16.725333-37.333333 37.333333-37.333333z",fill:"#2c2c2c","p-id":"13937"})],-1)),i("span",null,x(L(t)("Layout.notes")),1)])),[[l,void 0,"slide-right"]]),V((d(),m("button",{id:"drawBtn",onClick:c[4]||(c[4]=_=>s.$router.push("/draw"))},[c[11]||(c[11]=i("svg",{t:"1765941735154",class:"icon",viewBox:"0 0 1024 1024",version:"1.1",xmlns:"http://www.w3.org/2000/svg","p-id":"8320",width:"200",height:"200"},[i("path",{d:"M956.6 362.8c-16.2-48.3-40-93.3-70.9-133.9l55.5-96.2c6.9-12 8.8-26 5.2-39.5-3.6-13.4-12.2-24.6-24.2-31.6-7.9-4.6-16.9-7-26-7-18.5 0-35.8 10-45.1 26L799 171.1c-0.1 0.2-0.2 0.4-0.4 0.6l-32.9 57-0.3 0.6-182.7 316.4c-6.9 12-8.8 26-5.2 39.5 3.6 13.4 12.2 24.6 24.2 31.6 7.9 4.6 16.9 7 26 7 18.5 0 35.8-10 45.1-26l155.1-268.6c35 60.1 51.8 128.4 48.7 199.4-1.9 43.8-12.6 87.1-31.8 128.6-16.9 36.7-39.8 70.4-67.9 100.5H666.6c-3.1-21.5-13.7-40.9-30.3-55.3-16.5-14.3-37.6-22.2-59.3-22.2-2.2 0-4.4 0.1-6.5 0.2-24.2 1.7-46.2 12.7-62.1 31-15.9 18.3-23.7 41.7-22 65.9 1.9 27.1 24.7 48.3 51.8 48.3 1.2 0 2.5 0 3.7-0.1 3.2-0.2 6.4-0.8 9.5-1.6 1.3 2.9 2.9 5.7 4.7 8.4 9.7 14 25.7 22.4 42.8 22.4 10.6 0 20.8-3.2 29.6-9.3 22.6-15.7 36.8-40.9 38.8-67.9h89.4c-29.8 27.7-63.2 50.2-99.4 67-41.5 19.2-84.7 29.9-128.5 31.9-5.6 0.2-11.2 0.4-16.8 0.4-42.3 0-83.7-7.2-123.1-21.3-0.7-0.3-3-1.1-4.1-4.1-1.2-3.3 0.1-5.5 0.5-6.3l56.5-97.9c38.2-66.2 15.4-151.1-50.7-189.3-21-12.2-45-18.6-69.2-18.6-49.4 0-95.4 26.5-120 69.3l-26.1 45.2c-16.6-39.1-26-80.6-28.2-123.4-2.5-50.9 5.3-100.5 23.3-147.6 17.3-45.4 43.2-86.4 77-121.9 33.9-35.6 73.7-63.7 118.4-83.3C412.4 157.3 461.4 147 512 147c7.4 0 14.9 0.2 22.3 0.7 48.1 2.9 94.4 15 137.5 36.1 2.9 1.4 5.8 2.9 8.7 4.4 7.5 3.9 15.8 6 24.2 6 18.5 0 35.7-9.9 45-25.9l0.1-0.1c7.1-12.4 8.9-26.7 4.9-40.4-3.9-13.6-13.4-25.1-25.9-31.6C670.1 65.5 606.8 48 540.6 44c-9.5-0.6-19.1-0.9-28.5-0.9-65.1 0-128.2 13.3-187.6 39.4-57.3 25.2-108.4 61.2-151.9 106.8-43.3 45.5-76.6 98.2-98.8 156.4-23.2 60.6-33.3 124.5-30 189.9 3 60.2 17.3 118.4 42.5 172.9 16.1 34.9 50.1 56.6 88.7 56.6 35.5 0 67.2-18.3 85-49.1l32-55.4c6.2-10.7 17.6-17.3 30-17.3 5.8 0 11.6 1.5 16.8 4.4 7.9 4.4 13.6 11.8 16.1 20.8 2.6 9.3 1.4 19.1-3.4 27.4l-56.1 97.2c-16.6 28.7-19.5 63-8.1 94.1 11.4 31 35.7 55.1 66.7 66.2 50.7 18.2 103.9 27.4 158.2 27.4 7.1 0 14.3-0.2 21.4-0.5 57.4-2.6 113.8-16.5 167.6-41.4 51.8-24 98.9-57 140-98.2s74.1-88.3 98.1-140.1c24.9-53.8 38.8-110.2 41.3-167.6 2.3-58.3-5.7-115.6-24-170.2z",fill:"#2c2c2c","p-id":"8321"}),i("path",{d:"M580.7 776.4c-14.5 10.1-18.2 30-8.1 44.5 6.2 9 16.2 13.8 26.3 13.8 6.3 0 12.6-1.8 18.2-5.7 20.5-14.2 32.1-38.4 30.3-63.2-1.3-18.8-9.9-36-24.2-48.4-14.3-12.4-32.5-18.5-51.4-17.1-18.8 1.3-36 9.9-48.4 24.2-12.4 14.3-18.5 32.5-17.1 51.4 1.2 16.9 15.2 29.7 31.9 29.7 0.8 0 1.5 0 2.3-0.1 17.6-1.2 30.9-16.6 29.7-34.2-0.2-2.3 0.8-3.9 1.6-4.9 0.8-1 2.3-2.1 4.6-2.3 2.3-0.1 3.9 0.8 4.9 1.6 1 0.8 2.1 2.3 2.3 4.6 0.3 3.6-2.1 5.6-2.9 6.1z",fill:"#2c2c2c","p-id":"8322"}),i("path",{d:"M861.6 230.5l62.3-107.9c8.8-15.3 3.6-34.9-11.7-43.7-15.3-8.8-34.9-3.6-43.7 11.7l-52.6 91.1-32.9 57-183 317c-8.8 15.3-3.6 34.9 11.7 43.7 15.3 8.8 34.9 3.6 43.7-11.7l171.5-297c48.9 69.3 73.3 152.4 69.6 238.7-2 46.4-13.3 92.2-33.6 136.1-19.8 42.8-47.1 81.8-81.2 116s-73.1 61.5-115.9 81.3c-43.8 20.3-89.6 31.7-136.1 33.7-5.9 0.3-11.8 0.4-17.7 0.4-44.6 0-88.3-7.5-129.8-22.4-10.3-3.7-14.5-11.7-16.2-16.1-1.6-4.5-3.6-13.5 2-23.1l56.5-97.9c32.7-56.6 13.2-129.3-43.4-161.9-18-10.4-38.5-15.9-59.2-15.9-42.2 0-81.6 22.7-102.7 59.3l-32 55.4c-2.7 4.7-6.8 7.1-12.2 7.1-4 0-9.5-1.4-12.5-7.8-20.7-44.7-32.4-92.4-34.9-141.8-2.7-53.7 5.6-106.1 24.6-155.7 18.3-47.8 45.6-91.1 81.2-128.5 35.7-37.6 77.7-67.1 124.9-87.9 48.7-21.4 100.4-32.3 153.8-32.3 7.8 0 15.7 0.2 23.5 0.7 50.8 3.1 99.6 15.9 145.1 38.1 3.1 1.5 6.2 3.1 9.2 4.6 15.2 8 34 2.7 42.6-12.2l0.1-0.1c9.1-15.8 3.2-35.9-13-44.3-54.4-28.4-115.4-46-180.1-49.9-9.2-0.6-18.3-0.8-27.3-0.8C258.1 63.5 51 277.7 63.9 535.1c2.9 58.9 17.2 114.7 40.7 165.5 13.8 29.8 42.1 45 70.6 45 26.2 0 52.5-12.9 67.6-39.1l32-55.4c10.1-17.5 28.4-27.3 47.3-27.3 9 0 18.1 2.2 26.5 6.9 26.6 14.8 35.5 49.3 20.2 75.6l-56.1 97.2c-28.4 49.2-5.5 112.3 48 131.5 47.3 17 98.3 26.2 151.4 26.2 6.8 0 13.7-0.2 20.5-0.5 224.3-10 418-203.9 427.9-428.2 4.9-114.7-32.9-220.1-98.9-302z",fill:"#2c2c2c","p-id":"8323"})],-1)),i("span",null,x(L(t)("Layout.draw")),1)])),[[l,void 0,"slide-left"]]),V((d(),m("button",{id:"pixelBtn",onClick:c[5]||(c[5]=_=>s.$router.push("/pixel"))},[c[12]||(c[12]=i("svg",{t:"1765941786731",class:"icon",viewBox:"0 0 1024 1024",version:"1.1",xmlns:"http://www.w3.org/2000/svg","p-id":"27714",width:"200",height:"200"},[i("path",{d:"M672 592V352H432V112H112v800h800V592H672zM352 832H192V672h160v160z m0-240H192V432h160v160z m0-240H192V192h160v160z m240 480H432V672h160v160z m0-240H432V432h160v160z m240 240H672V672h160v160z",fill:"#2c2c2c","p-id":"27715"})],-1)),i("span",null,x(L(t)("Layout.pixel")),1)])),[[l,void 0,"slide-right"]])])}}},L0=y(Hf,[["__scopeId","data-v-81bb6f57"]]),Xf={__name:"rightmain",setup(f){const e=of(),t=B(()=>e.meta.animation||"fade"),a=["Home","List"];return(o,n)=>{const s=P0("router-view");return d(),z(v0,{name:t.value,mode:"out-in"},{default:h(()=>[(d(),z(nf,null,{fallback:h(()=>[...n[0]||(n[0]=[i("div",{class:"loading-container"},"加载中...",-1)])]),default:h(()=>[p(s,null,{default:h(({Component:c})=>[(d(),z(cf,{include:a},[(d(),z(x0(c),{key:o.$route.fullPath}))],1024))]),_:1})]),_:1}))]),_:1},8,["name"])}}},R0=y(Xf,[["__scopeId","data-v-691556e6"]]),$0=$.enc.Utf8.parse("1234567812345678"),T0=$.enc.Utf8.parse("1234567812345678");function Y(f){if(typeof f=="object")try{f=JSON.stringify(f)}catch(a){console.log("encrypt error:",a)}const e=$.enc.Utf8.parse(f);return $.AES.encrypt(e,$0,{iv:T0,mode:$.mode.CBC,padding:$.pad.Pkcs7}).ciphertext.toString()}function i0(f){const e=$.enc.Hex.parse(f),t=$.enc.Base64.stringify(e);return $.AES.decrypt(t,$0,{iv:T0,mode:$.mode.CBC,padding:$.pad.Pkcs7}).toString($.enc.Utf8).toString()}const W=f0("loading",{state:()=>({loadingCount:0}),actions:{startLoading(){this.loadingCount++},endLoading(){this.loadingCount>0&&this.loadingCount--},forceClose(){this.loadingCount=0}},getters:{isLoading:f=>f.loadingCount>0}}),G=f0("user",{persist:{enabled:!0,strategies:[{key:"userState",storage:localStorage}]},state:()=>({blogAvatar:"",userInfo:{},token:"",refreshToken:"",infoFlag:!1,tokenFlag:!1,showLogin:!1,refreshTokenFlag:!1}),getters:{getBlogAvatar(){return this.blogAvatar},getUserInfo(){try{return this.infoFlag?JSON.parse(i0(this.userInfo)):""}catch(f){console.error(f),this.clearUserInfo()}},getToken(){try{return this.tokenFlag?i0(this.token):""}catch(f){console.error(f),this.clearUserInfo()}},getRefreshToken(){try{return this.refreshTokenFlag?i0(this.refreshToken):""}catch(f){return console.error("RefreshToken解密失败:",f),this.clearUserInfo(),""}},getShowLogin(){return this.showLogin}},actions:{setBlogAvatar(f){this.blogAvatar=f},setUserInfo(f){this.infoFlag=!0,this.userInfo=Y(f)},setToken(f){this.tokenFlag=!0,this.token=Y(f)},setRefreshToken(f){this.refreshTokenFlag=!0,this.refreshToken=Y(f)},setTokens({accessToken:f,refreshToken:e}){this.setToken(f),this.setRefreshToken(e)},updateAccessToken(f){this.setToken(f)},clearUserInfo(){this.userInfo={},this.token="",this.refreshToken="",this.refreshTokenFlag=!1,this.tokenFlag=!1,this.infoFlag=!1,this.showLogin=!1},setShowLogin(f){this.showLogin=f}}}),j0=f0("theme",()=>{const f=rf(),e=sf("app-theme-dark",f.value),t=lf(e),a=()=>{const o=document.documentElement;e.value?o.classList.add("dark"):o.classList.remove("dark")};return a(),s0(e,a),{isDark:e,toggleTheme:t,syncHtmlTheme:a}}),Qf={__name:"index",setup(f){const e=j0(),{isDark:t}=uf(e);return(a,o)=>{const n=Ef;return d(),z(n,{modelValue:L(t),"onUpdate:modelValue":o[0]||(o[0]=s=>k0(t)?t.value=s:null),size:"large"},null,8,["modelValue"])}}},O0=y(Qf,[["__scopeId","data-v-a86e044f"]]),Wf={class:"right-header"},Kf={class:"el-dropdown-link",type:"primary"},Zf={class:"hover-underline-animation"},fe={key:0},ee={__name:"rightheader",setup(f){const e=G(),t=r0(),a=B(()=>e.getUserInfo||{}),o=async()=>{Df.confirm("你确定要退出吗?","温馨提示",{confirmButtonText:"是",cancelButtonText:"Cancel",type:"warning"}).then(()=>{e.clearUserInfo(),t.push("/home"),E({type:"success",message:"退出成功!"})}).catch(()=>{E({type:"info",message:"已取消退出"})})},{t:n,locale:s}=w0(),c=B(()=>!!e.getToken),r=B(()=>c.value?n("Layout.mine"):n("Layout.login")),l=()=>{c.value?t.push("/self"):e.setShowLogin(!0)},_=w=>{console.log(s),s.value=w,localStorage.setItem("app-lang",w),E.success(n("tips.switchSuccess"))};return B(()=>s.value==="zh-CN"?"中文":"English"),(w,b)=>{const k=Vf,S=Cf,P=zf,D=Sf;return d(),m("header",Wf,[p(O0,{class:"theme"}),i("div",{class:"search",onClick:b[0]||(b[0]=X((...A)=>w.toggleTheme&&w.toggleTheme(...A),["prevent"]))},[...b[4]||(b[4]=[I0('<div class="placeholder" data-v-08dccf9c></div><input type="text" class="search__input" placeholder="Search..." data-v-08dccf9c><button class="search__button" data-v-08dccf9c><svg class="search__icon" aria-hidden="true" viewBox="0 0 24 24" data-v-08dccf9c><g data-v-08dccf9c><path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z" data-v-08dccf9c></path></g></svg></button>',3)])]),p(P,{type:"primary",placement:"top-start",class:"lang"},{dropdown:h(()=>[p(S,null,{default:h(()=>[p(k,{onClick:b[1]||(b[1]=A=>_("zh-CN"))},{default:h(()=>[...b[5]||(b[5]=[T("简体中文",-1)])]),_:1}),p(k,{onClick:b[2]||(b[2]=A=>_("en-US"))},{default:h(()=>[...b[6]||(b[6]=[T("English",-1)])]),_:1})]),_:1})]),default:h(()=>[i("span",Kf,x(L(n)("common.lang")),1)]),_:1}),i("button",{class:"cta",onClick:l},[i("span",Zf,[p(L(df),{value:r.value,duration:800,easing:"easeInOut","char-width":1,"character-lists":["0123456789.,"]},null,8,["value"])]),b[7]||(b[7]=i("svg",{id:"arrow-horizontal",xmlns:"http://www.w3.org/2000/svg",width:"30",height:"10",viewBox:"0 0 46 16"},[i("path",{id:"Path_10","data-name":"Path 10",d:"M8,0,6.545,1.455l5.506,5.506H-30V9.039H12.052L6.545,14.545,8,16l8-8Z",transform:"translate(30)"})],-1))]),c.value?(d(),m("div",fe,[p(P,{trigger:"click",placement:"bottom"},{dropdown:h(()=>[p(S,{class:"dropdown-menu"},{default:h(()=>[p(k,{command:"my",onClick:b[3]||(b[3]=A=>w.$router.push("/self"))},{default:h(()=>[...b[8]||(b[8]=[T("个人中心",-1)])]),_:1}),p(k,{divided:"",command:"logout",onClick:o},{default:h(()=>[...b[9]||(b[9]=[T("退出登录",-1)])]),_:1})]),_:1})]),default:h(()=>[p(D,{class:"mr-3 avatar",size:32,src:a.value.avatar,style:{cursor:"pointer"}},null,8,["src"])]),_:1})])):M("",!0)])}}},U0=y(ee,[["__scopeId","data-v-08dccf9c"]]),te={__name:"index",setup(f){return(e,t)=>{const a=Lf,o=$f,n=S0,s=Tf,c=Rf;return d(),z(c,{class:"layout-container"},{default:h(()=>[p(a,{width:"12%",class:"left-aside"},{default:h(()=>[p(L0)]),_:1}),p(c,{class:"right-container"},{default:h(()=>[p(o,{class:"right-header"},{default:h(()=>[p(U0)]),_:1}),p(s,{class:"main-content",id:"layout-main"},{default:h(()=>[p(R0),p(n,{target:"#layout-main",right:50,bottom:50,"visibility-height":50,"z-index":1e3})]),_:1})]),_:1})]),_:1})}}},M0=y(te,[["__scopeId","data-v-ed5690cb"]]),ae={class:"error-boundary"},oe={key:0,class:"error-content"},ie={class:"error-detail"},ne={__name:"index",setup(f,{expose:e}){const t=I(!1),a=I(null),o=I(null),n=I(0);pf((c,r,l)=>(t.value=!0,a.value=c,o.value={componentOptions:r?.vnode?.componentOptions,info:l},!0));const s=()=>{t.value=!1,a.value=null,o.value=null,n.value+=1,E.info("正在重试加载组件...")};return e({hasError:t,error:a,handleRetry:s}),(c,r)=>{const l=l0;return d(),m("main",ae,[t.value?(d(),m("div",oe,[r[4]||(r[4]=i("h3",{class:"error-title"},"阿鸥~ 组件加载出错了!",-1)),i("div",ie,[i("p",null,[r[0]||(r[0]=i("strong",null,"错误信息：",-1)),T(x(a.value.message),1)]),i("p",null,[r[1]||(r[1]=i("strong",null,"错误栈：",-1)),T(x(a.value.stack?.slice(0,200))+"...",1)]),i("p",null,[r[2]||(r[2]=i("strong",null,"出错组件：",-1)),T(x(o.value.componentOptions?.tag),1)])]),p(l,{type:"primary",size:"small",onClick:s,class:"retry-btn"},{default:h(()=>[...r[3]||(r[3]=[T("重新加载",-1)])]),_:1}),Q(c.$slots,"error",{error:a.value,retry:s},void 0,!0)])):Q(c.$slots,"default",{key:1},void 0,!0)])}}},J0=y(ne,[["__scopeId","data-v-f89ff7b7"]]),ce={class:"card"},se={class:"media skeleton-media"},re={class:"badge skeleton-badge"},le={class:"info skeleton-info"},ue={class:"media"},de={class:"badge"},pe={class:"info"},me={class:"title"},_e={key:0,class:"meta"},be={__name:"index",props:{loading:{type:Boolean,default:!1},type:{type:String,default:"image"},title:{type:String,required:!0},meta:{type:String,default:""}},emits:["click"],setup(f){return(e,t)=>{const a=C0;return d(),m("div",{class:"stack",onClick:t[0]||(t[0]=o=>e.$emit("click"))},[i("div",ce,[f.loading?(d(),m(H,{key:0},[i("div",se,[p(a,{animated:"",variant:"rect",style:{width:"100%",height:"100%"}}),i("span",re,[p(a,{animated:"",variant:"text",style:{width:"40px",height:"16px"}})])]),i("div",le,[p(a,{rows:1,variant:"text",animated:"",style:{width:"60%",height:"16px"}}),f.meta?(d(),z(a,{key:0,rows:0,variant:"text",animated:"",style:{width:"40%",height:"12px","margin-top":"4px"}})):M("",!0)])],64)):(d(),m(H,{key:1},[i("div",ue,[Q(e.$slots,"media",{},void 0,!0),i("span",de,x(f.type),1)]),i("div",pe,[i("h3",me,x(f.title),1),f.meta?(d(),m("p",_e,x(f.meta),1)):M("",!0)])],64))])])}}},B0=y(be,[["__scopeId","data-v-9fd04146"]]),b0=[{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}},{id:1,type:"article",title:"Vue3 + Pinia 企业级博客系统从0到1搭建",author_name:"前端老周",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",summary:"本文详细讲解Vue3+Pinia搭建企业级博客系统的全流程。",meta:{category_name:"前端开发",view_count:5892,like_count:326},payload:{content:`### 一、项目初始化
使用 Vite 快速初始化 Vue3 项目：
\`\`\`bash
npm create vite@latest blog-system -- --template vue
cd blog-system
npm install
\`\`\`
### 二、Pinia 状态管理配置
安装Pinia并创建根存储，实现全局状态共享...`}},{id:2,type:"pixel",title:"小猫",author_name:"宫崎骏",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{category_name:"像素艺术",view_count:589,like_count:326},payload:{width:8,height:8,pixels:["#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff","#ffffff","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#000000","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffccaa","#ffccaa","#000000","#ffccaa","#000000","#ffffff","#000000","#ffccaa","#000000","#000000","#ffccaa","#000000","#ffffff","#ffffff","#ffffff","#000000","#000000","#000000","#000000","#ffffff","#ffffff"]}},{id:3,type:"image",title:"Moon",author_name:"Pigming",created_at:"2025-12-01 10:30:00",updated_at:"2025-12-05 15:20:00",meta:{},payload:{url:"https://th.bing.com/th/id/R.987f582c510be58755c4933cda68d525?rik=C0D21hJDYvXosw&riu=http%3a%2f%2fimg.pconline.com.cn%2fimages%2fupload%2fupc%2ftx%2fwallpaper%2f1305%2f16%2fc4%2f20990657_1368686545122.jpg&ehk=netN2qzcCVS4ALUQfDOwxAwFcy41oxC%2b0xTFvOYy5ds%3d&risl=&pid=ImgRaw&r=0",size:"2560 * 1600"}},{id:4,type:"article",title:"Element Plus 按需引入与主题定制实战",author_name:"UI小枫",created_at:"2025-12-03 09:15:00",updated_at:"2025-12-06 11:40:00",summary:"详解Element Plus的按需引入配置方法，以及通过SCSS变量实现主题色自定义的技巧。",meta:{category_name:"UI组件",view_count:3258,like_count:189},payload:{content:`### 一、按需引入配置
使用unplugin-vue-components和unplugin-auto-import实现自动按需引入：
\`\`\`javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver()] })
  ]
})
\`\`\`
### 二、主题定制
创建styles/element/index.scss覆盖默认变量：
\`\`\`scss
@forward 'element-plus/theme-chalk/src/common/var.scss' with (
  $colors: (
    primary: #409eff,
    success: #67c23a
  )
);
\`\`\``}},{id:5,type:"article",title:"Vite 性能优化：从打包体积到热更新速度",author_name:"性能调优师",created_at:"2025-12-05 14:20:00",updated_at:"2025-12-07 09:35:00",summary:"分享Vite项目的核心优化手段，包括依赖预构建、代码分割、图片压缩等实用技巧。",meta:{category_name:"工程化",view_count:4120,like_count:256},payload:{content:`### 一、依赖预构建优化
Vite默认会预构建第三方依赖，通过optimizeDeps配置自定义预构建范围：
\`\`\`javascript
// vite.config.js
export default defineConfig({
  optimizeDeps: {
    include: ['axios', 'lodash-es'],
    exclude: ['vue']
  }
})
\`\`\`
### 二、打包体积优化
1. 使用rollup-plugin-visualizer分析包体积：
\`\`\`bash
npm i rollup-plugin-visualizer -D
\`\`\`
2. 开启图片压缩：安装vite-plugin-imagemin插件自动压缩图片。`}},{id:6,type:"article",title:"Vue3 组合式API与选项式API的对比与迁移指南",author_name:"Vue爱好者",created_at:"2025-12-07 16:00:00",updated_at:"2025-12-08 13:10:00",summary:"对比组合式API和选项式API的优劣，以及如何将老项目从选项式API迁移到组合式API。",meta:{category_name:"Vue进阶",view_count:6789,like_count:412},payload:{content:`### 一、API 设计理念差异
- 选项式API：采用面向对象的组织方式，按data、methods、computed等选项划分逻辑。
- 组合式API：采用函数式的逻辑复用方式，按业务逻辑聚合代码。

### 二、迁移步骤
1. 抽离data为ref/reactive响应式数据；
2. 抽离methods为普通函数，配合setup语法糖使用；
3. 抽离生命周期钩子，如created替换为setup内直接执行代码。

### 三、迁移示例
\`\`\`vue
<!-- 选项式API -->
<script>
export default {
  data() { return { count: 0 } },
  methods: { add() { this.count++ } }
}
<\/script>

<!-- 组合式API -->
<script setup>
import { ref } from 'vue'
const count = ref(0)
const add = () => count.value++
<\/script>
\`\`\``}},{id:7,type:"pixel",title:"小狗",author_name:"像素小子",created_at:"2025-12-02 11:25:00",updated_at:"2025-12-04 17:10:00",meta:{category_name:"像素艺术",view_count:456,like_count:218},payload:{width:8,height:8,pixels:["#ffffff","#e0e0e0","#e0e0e0","#ffffff","#ffffff","#e0e0e0","#e0e0e0","#ffffff","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#e0e0e0","#e0e0e0","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#e0e0e0","#ffffff","#8b4513","#000000","#8b4513","#8b4513","#000000","#8b4513","#ffffff","#ffffff","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#8b4513","#ffffff","#e0e0e0","#ffffff","#8b4513","#ffffff","#ffffff","#8b4513","#ffffff","#e0e0e0","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:8,type:"pixel",title:"爱心",author_name:"浪漫像素",created_at:"2025-12-04 15:30:00",updated_at:"2025-12-06 18:25:00",meta:{category_name:"像素艺术",view_count:789,like_count:520},payload:{width:8,height:8,pixels:["#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff8787","#ff8787","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ff6b6b","#ff6b6b","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff"]}},{id:9,type:"pixel",title:"星星",author_name:"星空画师",created_at:"2025-12-06 10:00:00",updated_at:"2025-12-08 12:15:00",meta:{category_name:"像素艺术",view_count:623,like_count:289},payload:{width:8,height:8,pixels:["#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#000000","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#ffff00","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#ffff00","#000000","#000000","#000000","#000000","#000000","#ffff00","#000000","#000000","#ffff00","#000000","#000000"]}},{id:10,type:"image",title:"极光",author_name:"摄影师大鹏",created_at:"2025-12-02 14:40:00",updated_at:"2025-12-05 16:25:00",meta:{category_name:"自然风光",view_count:2890,like_count:456},payload:{url:"https://img1.baidu.com/it/u=1279821252,3873242399&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3840 * 2160"}},{id:11,type:"image",title:"樱花",author_name:"日系摄影师",created_at:"2025-12-04 09:50:00",updated_at:"2025-12-07 11:30:00",meta:{category_name:"花卉摄影",view_count:3560,like_count:621},payload:{url:"https://img2.baidu.com/it/u=2222967939,4210231275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"2400 * 1600"}},{id:12,type:"image",title:"城市夜景",author_name:"城市探索者",created_at:"2025-12-08 18:10:00",updated_at:"2025-12-09 10:20:00",meta:{category_name:"城市风光",view_count:1980,like_count:312},payload:{url:"https://img0.baidu.com/it/u=3090436529,1829102275&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500",size:"3000 * 2000"}}],he=["src"],ge={__name:"ImagePreview",props:{content:Object},setup(f){return(e,t)=>(d(),m("img",{src:f.content.payload.url},null,8,he))}},ve=y(ge,[["__scopeId","data-v-75b50d76"]]),ye={class:"pixel-preview"},we={__name:"PixelPreview",props:{content:Object},setup(f){return(e,t)=>(d(),m("div",ye,[(d(!0),m(H,null,y0(f.content.payload.pixels.slice(0,64),(a,o)=>(d(),m("div",{key:o,class:"pixel",style:Z({backgroundColor:a})},null,4))),128))]))}},Pe=y(we,[["__scopeId","data-v-00d816f2"]]),xe={class:"text-preview"},ke={__name:"ArticlePreview",props:{content:Object},setup(f){return(e,t)=>(d(),m("div",xe,x(f.content.summary),1))}},Ie=y(ke,[["__scopeId","data-v-f768d74b"]]),Ae={__name:"home",setup(f){const e=r0(),t=l=>{switch(l.type){case"article":return e.push(`content/article/${l.id}`);case"pixel":return e.push(`content/pixel/${l.id}`);case"image":return e.push(`content/image/${l.id}`)}e.push(`/content/${l.id}`)},a=mf(b0.slice(0,6)),o=I(6),n=()=>{a.push(...b0.slice(o.value,o.value+6)),o.value+=6},s=l=>{switch(l.type){case"article":return l.meta?.category_name;case"pixel":return`${l.payload.width} x ${l.payload.height}`;case"image":return l.payload.size;default:return""}},c={image:ve,pixel:Pe,article:Ie},r=I(!0);return N(async()=>{await new Promise(l=>setTimeout(l,500)),r.value=!1}),(l,_)=>{const w=B0,b=J0,k=jf;return d(),z(b,null,{default:h(({retryKey:S})=>[V((d(),z(L(_f),{modelValue:L(a),"onUpdate:modelValue":_[0]||(_[0]=P=>k0(a)?a.value=P:null),"item-key":"id",tag:"ul",class:"container",animation:200,key:S},{item:h(({element:P})=>[i("li",null,[p(w,{loading:r.value,type:P.type,title:P.title||"无标题",meta:s(P),onClick:D=>t(P)},{media:h(()=>[(d(),z(x0(c[P.type]||c.default),{content:P},null,8,["content"]))]),_:2},1032,["loading","type","title","meta","onClick"])])]),_:1},8,["modelValue"])),[[k,n]])]),_:1})}}},Ee=y(Ae,[["__scopeId","data-v-7422394e"]]),Ce=[{path:"/",component:M0,name:"Layout",redirect:"/home",children:[{path:"/home",name:"Home",meta:{title:"首页"},component:Ee},{path:"/content",name:"Content",component:()=>C(()=>import("./index-BaZxQmJy.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11]),import.meta.url),children:[{path:"/content/article/:id",name:"ArticleDetail",component:()=>C(()=>import("./index-BJjQY_A1.js"),__vite__mapDeps([12,3,4,1,2,5,6,7,8,9,10,11,13]),import.meta.url)},{path:"/content/pixel/:id",name:"PixelDetail",component:()=>C(()=>import("./index-CVP_4qkK.js"),__vite__mapDeps([14,3,4,1,2,5,6,7,8,9,10,11,15]),import.meta.url)},{path:"image/:id",name:"DrawDetail",component:()=>C(()=>import("./index-CnepIAxE.js"),__vite__mapDeps([16,3,4,1,2,5,6,7,8,9,10,11,17]),import.meta.url)}]},{path:"/recommend",name:"Recommend",component:()=>C(()=>import("./recommend-CXolHHkx.js"),__vite__mapDeps([18,3,4,1,2,5,6,7,8,9,10,11,19]),import.meta.url)},{path:"/follow",name:"Follow",component:()=>C(()=>import("./follow-DjSkNlvS.js"),__vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11]),import.meta.url)},{path:"/components",name:"Components",component:()=>C(()=>import("./index-jxXcLnYJ.js"),__vite__mapDeps([21,3,4,1,2,5,6,7,8,9,10,11,22]),import.meta.url)}]},{path:"/:pathMatch(.*)*",name:"404",component:()=>C(()=>import("./index-Npeok-2J.js"),__vite__mapDeps([23,1,2,3,4,5,6,7,8,9,10,11,24]),import.meta.url)}],F0=[{path:"/self",name:"Self",meta:{title:"我的",requiresAuth:!0,roles:["user","admin"]},component:()=>C(()=>import("./self-EOSUybMr.js"),__vite__mapDeps([25,3,4,1,2,5,6,7,8,9,10,11]),import.meta.url)},{path:"/notes",name:"Notes",meta:{title:"文章管理",requiresAuth:!0,BanOverFlowY:!0,roles:["admin","user"]},component:()=>C(()=>import("./notes-Do_92Oll.js"),__vite__mapDeps([26,1,2,3,4,5,6,7,8,9,10,11,27]),import.meta.url)},{path:"/draw",name:"Draw",meta:{title:"绘图管理",requiresAuth:!0,BanOverFlowY:!0,roles:["admin","user"]},component:()=>C(()=>import("./draw-32l0PyU4.js"),__vite__mapDeps([28,1,2,3,4,5,6,7,8,9,10,11,29]),import.meta.url)},{path:"/pixel",name:"Pixel",meta:{requiresAuth:!0,BanOverFlowY:!0},component:()=>C(()=>import("./pixel-5arxmBm5.js"),__vite__mapDeps([30,1,2,3,4,5,6,7,8,9,10,11,31]),import.meta.url)}];function Ve(f,e){return f.meta?.roles?e.some(t=>f.meta.roles.includes(t)):!0}function N0(f,e){const t=[];return f.forEach(a=>{const o={...a};Ve(o,e)&&(o.children&&(o.children=N0(o.children,e)),t.push(o))}),t}let K=!1;const G0={};F0.forEach(f=>{f.path&&(G0[f.path]=f.meta||{})});const ze=(f,e)=>{if(K)return;N0(F0,e).forEach(a=>{a.name&&!f.hasRoute(a.name)&&f.addRoute("Layout",a)}),K=!0};function Se(f){f.beforeEach((e,t,a)=>{const o=G(),n=o.getToken,s=o.getUserInfo?.username==="admin"?["admin","user"]:["user"];if(((G0[e.path]||e.meta||{}).requiresAuth||!1)&&!n)return E.error("请登录后重试"),o.setShowLogin(!0),a("/home");if(n&&!K){ze(f,s);const l=f.resolve({path:e.path,query:e.query,hash:e.hash});return a({...l,replace:!0})}if(K&&!(f.hasRoute(e.name)||["/404","/home"].includes(e.path)))return a("/404");a()})}function De(f){f.afterEach(e=>{const t=document.getElementById("layout-main");t&&(t.scrollTop=0,t.style.overflowY=e.meta.BanOverFlowY?"hidden":"auto"),document.title=e.meta.title||"BrightMoon"})}const u0=bf({history:hf("./"),routes:Ce});Se(u0);De(u0);const Le={key:0,class:"global-loading"},Re=A0({__name:"index",setup(f){const e=W();return(t,a)=>L(e).isLoading?(d(),m("div",Le,[...a[0]||(a[0]=[I0('<div class="loading-content" data-v-dbf42e04><div class="loader" data-v-dbf42e04><span data-v-dbf42e04><span data-v-dbf42e04></span><span data-v-dbf42e04></span><span data-v-dbf42e04></span><span data-v-dbf42e04></span></span><div class="base" data-v-dbf42e04><span data-v-dbf42e04></span><div class="face" data-v-dbf42e04></div></div></div><div class="longfazers" data-v-dbf42e04><span data-v-dbf42e04></span><span data-v-dbf42e04></span><span data-v-dbf42e04></span><span data-v-dbf42e04></span></div></div>',1)])])):M("",!0)}}),q0=y(Re,[["__scopeId","data-v-dbf42e04"]]),$e=f0("cacheStore",()=>{const f=I([]);return{cacheList:f,setCacheItem:s=>{f.value=f.value.filter(c=>c.key!==s.key),f.value.push(s)},getCacheItem:s=>f.value.find(c=>c.key===s)||null,setCacheList:s=>{f.value=Array.isArray(s)?s:[]},removeCacheItem:s=>{f.value=f.value.filter(c=>c.key!==s)},clearAllCache:()=>{f.value=[],Object.keys(localStorage).forEach(s=>{s.startsWith("cache_")&&localStorage.removeItem(s)})}}}),Te=f=>{if(!f){console.warn("cacheStore 实例无效，跳过清理过期缓存");return}if(!Array.isArray(f.cacheList)){f.setCacheList([]);return}const e=f.cacheList.filter(t=>!t||typeof t.expireTime!="number"?!1:Date.now()<=t.expireTime);f.setCacheList(e),Object.keys(localStorage).forEach(t=>{if(t.startsWith("cache_")){const a=JSON.parse(localStorage.getItem(t)||"{}");Date.now()>a.expireTime&&localStorage.removeItem(t)}})},F=E0.create({timeout:1e4,withCredentials:!0,headers:{"Content-Type":"application/json;charset=utf-8"}});let n0=!1,c0=[];const je=async()=>{const e=G().getRefreshToken;if(!e)throw new Error("无可用的刷新令牌");return(await E0.post("/api/refreshToken",{refreshToken:e},{withCredentials:!0,headers:{"Content-Type":"application/json;charset=utf-8"}})).data};F.interceptors.request.use(f=>{const e=G();return e.getToken&&Object.assign(f.headers,{Authorization:e.getToken}),W().startLoading(),f},f=>(W().endLoading(),Promise.reject(f)));F.interceptors.response.use(f=>{const e=f.data,{code:t,message:a}=e;return t+""==="100"&&R({offset:60,title:"温馨提示",message:j("div",{style:"color: #e6c081; font-weight: 600;"},a)}),W().endLoading(),e},async f=>{W().endLoading();let t,a,o="请求失败，请稍后再试";if(f.response){if({status:t,data:a}=f.response,o=a?.message||`请求失败（状态码：${t}）`,t===401){if(n0)return new Promise(n=>{c0.push(()=>{resolve(F(originalRequest))})});n0=!0;try{const n=await je();if(n.code===200&&n.data?.accessToken)return userStore.updateAccessToken(n.data.accessToken),c0.forEach(s=>s()),c0=[],originalRequest.headers.Authorization=userStore.getToken,F(originalRequest);throw new Error("刷新Token失败")}catch{return o="登录状态已失效，请重新登录",R({offset:60,title:"错误提示",message:j("div",{style:"color: #f56c6c; font-weight: 600;"},o)}),userStore.clearUserInfo(),userStore.setShowLogin(!0),Promise.reject(f)}finally{n0=!1}}switch(t+""){case"403":o=a.message||"权限不足，无法操作",R({offset:60,title:"错误提示",message:j("div",{style:"color: #f56c6c; font-weight: 600;"},o)});break;case"404":o="请求的接口不存在",R({offset:60,title:"错误提示",message:j("div",{style:"color: #f56c6c; font-weight: 600;"},o)});break;case"408":o=a.message||"请求超时，请重试",R({offset:60,title:"温馨提示",message:j("div",{style:"color: #e6c081; font-weight: 600;"},o)});break;case"429":o=a.message||"请求过于频繁，请稍后再试",R({offset:60,title:"温馨提示",message:j("div",{style:"color: #e6c081; font-weight: 600;"},o)});break;case"500":o=a.message||"服务器内部错误，请稍后再试",R({offset:60,title:"错误提示",message:j("div",{style:"color: #f56c6c; font-weight: 600;"},o)});break;default:R({offset:60,title:"错误提示",message:j("div",{style:"color: #f56c6c; font-weight: 600;"},o)})}}else f.request?(o="网络异常，服务器未响应",R({offset:60,title:"错误提示",message:j("div",{style:"color: #f56c6c; font-weight: 600;"},o)}),console.error("请求信息：",f.request)):(o=`请求失败：${f.message}`,R({offset:60,title:"错误提示",message:j("div",{style:"color: #f56c6c; font-weight: 600;"},o)}),console.error("请求配置错误：",f.message));return Promise.reject(f)});const Y0={USER:{LOGIN:"/api/user/login",REGISTER:"/api/user/register"}},Oe=f=>F.post(Y0.USER.LOGIN,f),Ue=f=>F.post(Y0.USER.REGISTER,f),Me={class:"card-switch"},Je={class:"switch"},Be={class:"flip-card__inner"},Fe={class:"flip-card__front"},Ne={class:"flip-card__back"},Ge={__name:"login",props:{modelValue:{type:Boolean,default:!1}},emits:["update:modelValue","login-success"],setup(f,{emit:e}){const t=G(),a=I(0),o=I(0);let n,s,c,r;const l=I(!1),_=g=>{g.stopPropagation(),l.value=!1,n=g.clientX,s=g.clientY,c=a.value,r=o.value,document.addEventListener("mouseup",k),document.addEventListener("mousemove",b)},b=z0(g=>{const u=g.clientX-n,v=g.clientY-s;l.value=!0,a.value=c+v,o.value=r+u},10),k=()=>{if(l.value){const g=u=>{u.stopImmediatePropagation(),u.preventDefault(),document.removeEventListener("click",g,!0)};document.addEventListener("click",g,!0)}document.removeEventListener("mousemove",b),document.removeEventListener("mouseup",k),l.value=!1},S=e,P=B({get(){return t.showLogin},set(g){t.showLogin=g,S("update:modelValue",g)}}),D=I({username:"",password:""}),A=I({nickname:"",username:"",password:""}),e0=()=>{P.value=!1},W0=()=>{const{username:g,password:u}=D.value;return g.trim()?u.trim()?!0:(E.error("请输入密码!"),!1):(E.error("请输入用户名!"),!1)},K0=()=>{const{nickname:g,username:u,password:v}=A.value;return g.trim()?u.trim()?v.length<6?(E.error("密码不能小于6位!"),!1):!0:(E.error("请输入用户名!"),!1):(E.error("请输入昵称!"),!1)},Z0=async g=>{if(g.preventDefault(),!!W0())try{const u=await d0(D.value,"login");R.success({offset:60,title:"登录成功",message:"欢迎回来!"}),e0(),D.value={username:"",password:""}}catch(u){console.error("登录失败：",u),E.error(u.response?.data?.message||"登录失败，请检查账号密码")}},ff=async g=>{if(g.preventDefault(),!!K0())try{const u=await Ue(A.value);E.success({offset:60,message:"注册成功!"}),D.value.password=A.value.password,D.value.username=A.value.username,d0(D.value,"register"),A.value={nickname:"",username:"",password:""},e0();const{driver:v}=await C(async()=>{const{driver:a0}=await import("./.pnpm-9G4aR1Xc.js").then(ef=>ef.aF);return{driver:a0}},__vite__mapDeps([1,2]),import.meta.url);await C(()=>import("./.pnpm-9G4aR1Xc.js").then(a0=>a0.aG),__vite__mapDeps([1,2]),import.meta.url),v({showProgress:!0,steps:[{element:"#homeBtn",popover:{title:"主页",description:'这里将按页面展示你可能"喜欢"的内容'}},{element:"#recommentBtn",popover:{title:"推荐",description:'这里将为你推荐你可能"喜欢"的内容"'}},{element:"#friendBtn",popover:{title:"朋友",description:"这里可以和你的好友happy"}},{element:"#selfBtn",popover:{title:"我的",description:"这里将展示有关你的信息"}},{element:"#notesBtn",popover:{title:"文章",description:"这里你可以发布一些文章"}},{element:"#drawBtn",popover:{title:"画画",description:"这里可以画一些有趣的画，并且上传"}},{element:"#pixelBtn",popover:{title:"像素",description:"这里可以画一些有趣的像素，并且上传"}}]}).drive()}catch(u){console.error("注册失败：",u),E.error(u.response?.data?.message||"注册失败，请稍后重试")}},d0=async(g,u="login")=>{const v=await Oe(g);if(console.log(`res:${v}`),v&&v.code===0){await t.setTokens({accessToken:v.result.token,refreshToken:v.result.refreshToken}),_0("loginForm",Y(g)),console.log("保存当前用户信息ing...");const t0=v.result.userinfo;return S("login-succes",t0),await t.setUserInfo(t0),!0}else throw R({offset:60,title:"登录失败",message:v.message,type:"error"}),new Error("登录失败!")};return N(()=>{const g=document.querySelector(".wrapper");if(g===null){a.value=window.innerHeight/2,o.value=window.innerWidth/2;return}const u=g.offsetWidth,v=g.offsetHeight;a.value=window.innerHeight/2-v/2,o.value=window.innerWidth/2-u/2}),(g,u)=>P.value?(d(),m("div",{key:0,class:"login-modal-mask",onDblclick:e0},[i("div",{class:"login-modal-content",onDblclick:u[6]||(u[6]=X(()=>{},["stop"]))},[i("div",{class:"wrapper",onMousedown:_,style:Z({top:a.value+"px",left:o.value+"px"}),onClick:u[5]||(u[5]=X(()=>{},["stop"]))},[i("div",Me,[i("label",Je,[u[11]||(u[11]=i("input",{type:"checkbox",class:"toggle"},null,-1)),u[12]||(u[12]=i("span",{class:"slider"},null,-1)),u[13]||(u[13]=i("span",{class:"card-side"},null,-1)),i("div",Be,[i("div",Fe,[u[8]||(u[8]=i("div",{class:"title"},"登录",-1)),i("form",{class:"flip-card__form",onSubmit:Z0},[V(i("input",{"onUpdate:modelValue":u[0]||(u[0]=v=>D.value.username=v),class:"flip-card__input",name:"username",placeholder:"Username"},null,512),[[q,D.value.username]]),V(i("input",{"onUpdate:modelValue":u[1]||(u[1]=v=>D.value.password=v),class:"flip-card__input",name:"password",placeholder:"password",type:"password"},null,512),[[q,D.value.password]]),u[7]||(u[7]=i("button",{class:"flip-card__btn"},"Let`s go!",-1))],32)]),i("div",Ne,[u[10]||(u[10]=i("div",{class:"title"},"注册",-1)),i("form",{class:"flip-card__form",onSubmit:ff},[V(i("input",{"onUpdate:modelValue":u[2]||(u[2]=v=>A.value.nickname=v),class:"flip-card__input",placeholder:"Name",type:"name"},null,512),[[q,A.value.nickname]]),V(i("input",{"onUpdate:modelValue":u[3]||(u[3]=v=>A.value.username=v),class:"flip-card__input",name:"username",placeholder:"Username"},null,512),[[q,A.value.username]]),V(i("input",{"onUpdate:modelValue":u[4]||(u[4]=v=>A.value.password=v),class:"flip-card__input",name:"password",placeholder:"password",type:"password"},null,512),[[q,A.value.password]]),u[9]||(u[9]=i("button",{class:"flip-card__btn"},"Confirm!",-1))],32)])])])])],36)],32)],32)):M("",!0)}},H0=y(Ge,[["__scopeId","data-v-be3203b4"]]),qe={__name:"App",setup(f){return N(()=>{const e=$e();Te(e)}),j0(),(e,t)=>{const a=P0("router-view"),o=H0,n=q0;return d(),m(H,null,[p(a),p(o),p(n)],64)}}},Ye={common:{title:"BrightMoon",switchLang:"切换语言",welcome:"欢迎来到BrightMoon",currentLang:"当前语言: {lang}",lang:"中文"},tips:{switchSuccess:"语言切换成功！",inputHint:"请输入内容"},Layout:{home:"精选",recomment:"推荐",friend:"组件",self:"我的",notes:"文章",draw:"画画",pixel:"像素",dark:"暗黑模式",mine:"我的",login:"登录",components:"组件"}},He={common:{title:"BrightMoon",switchLang:"Switch Language",welcome:"Welcome to use BrightMoon",currentLang:"Current Language: {lang}",lang:"English"},tips:{switchSuccess:"Language switched successfully!",inputHint:"Please enter content"},Layout:{home:"home",recomment:"recomment",friend:"components",self:"self",notes:"notes",draw:"draw",pixel:"pixel",dark:"dark",mine:"mine",login:"login",components:"components"}},Xe=localStorage.getItem("app-lang")||"zh-CN",Qe=gf({legacy:!1,locale:Xe,fallbackLocale:"zh-CN",messages:{"zh-CN":Ye,"en-US":He}}),We={mounted(f,e){let t,a,o;if(typeof e.value=="function"?(t=e.value,a=Number(e.arg)||300,o="click"):(t=e.value.fn,a=e.value.delay||300,o=e.value.event||"click"),typeof t!="function"){console.warn("v-debounce 需要一个函数");return}let n=null;const s=function(...c){clearTimeout(n),n=setTimeout(()=>{t.apply(this,c)},a)};f.__debounce__=s,f.__debounceEvent__=o,f.addEventListener(o,s)},unmounted(f){f.removeEventListener(f.__debounceEvent__,f.__debounce__),f.__debounce__=null}},Ke={mounted(f,e){let t,a,o;if(typeof e.value=="function"?(t=e.value,a=Number(e.arg)||300,o="click"):(t=e.value.fn,a=Number(e.value.delay)||Number(e.arg)||300,o=e.value.event||"click",e.value.leading),typeof t!="function"){console.warn("v-throttle 需要一个函数");return}let n=null;const s=function(...c){n||(n=setTimeout(()=>{t.apply(this,c),n=null},a))};f.__throttle__=s,f.__throttleEvent__=o,f.addEventListener(o,s)},unmounted(f){f.removeEventListener(f.__throttleEvent__,f.__throttle__),f.__throttle__=null,f.__throttleEvent__=null}};let J=null;const Ze=()=>{if(J)return J;const f={root:null,rootMargin:"0px 0px -50px 0px",threshold:0};return J=new IntersectionObserver(e=>{e.forEach(t=>{const a=t.target;t.isIntersecting&&(a.classList.add("animate-active"),J?.unobserve(a))})},f),J},ft={mounted(f,e){const t=e.arg||"fade-in";f.classList.add("animate-item",t),Ze().observe(f)},unmounted(f){J&&J.unobserve(f)}};function et(f){f.directive("intersection-animate",ft)}let O=null;const h0=()=>{if(O)return O;const f={root:null,rootMargin:"0px 0px 100px 0px",threshold:0};return O=new IntersectionObserver(e=>{e.forEach(t=>{const a=t.target;if(t.isIntersecting){const o=a.dataset.src;if(!o)return;const n=new Image;n.src=o,n.onload=()=>{a.src=o,a.classList.remove("lazy-placeholder")},n.onerror=()=>{a.src=a.dataset.errorSrc||"https://placeholder.pics/svg/200x200/EEEEEE/999999/加载失败"},O?.unobserve(a)}})},f),O},tt={mounted(f,e){if(f.tagName!=="IMG"){console.warn("v-lazy指令只支持img标签");return}f.dataset.src=e.value;const t=f.dataset.placeholder||"data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";if(f.src=t,f.classList.add("lazy-placeholder"),!window.IntersectionObserver){f.src=e.value,f.classList.remove("lazy-placeholder");return}h0().observe(f)},updated(f,e){if(e.value===f.dataset.src)return;f.dataset.src=e.value,h0().observe(f)},unmounted(f){O&&(O.unobserve(f),O.takeRecords().length===0&&(O.disconnect(),O=null))}};function at(f){f.directive("lazy",tt)}const ot=f=>{const e=G();return f?e.token?(e.getUserInfo.username==="admin"?["admin","user"]:["user"]).includes(f):!1:!0},it=(f,e)=>{e.modifiers.disabled?(f.disabled=f._originDisabled??!1,f.classList.remove("permission-disabled"),delete f._originDisabled):(f.style.display=f._originDisplay??"",delete f._originDisplay)},nt=f=>{f.directive("permission",{mounted(e,t){const a=t.value,o=t.modifiers.disabled,n=ot(a);o?(e.disabled=!n,n?e.classList.remove("permission-disabled"):e.classList.add("permission-disabled")):n?e.style.display="":e.style.display="none"},unmounted(e,t){it(e,t)}})},ct=["src"],st={class:"actions"},rt={__name:"index",props:{modelValue:Boolean,src:{type:String,required:!0}},emits:["update:modelValue","upload"],setup(f,{emit:e}){const t=f,a=e,o=()=>{a("update:modelValue",!1)},n=async()=>{try{await navigator.clipboard.writeText(t.src),E.success("头像链接已复制")}catch{E.error("复制失败")}},s=c=>(a("upload",c),o(),!1);return(c,r)=>{const l=l0,_=Of;return d(),z(vf,{to:"body"},[f.modelValue?(d(),m("div",{key:0,class:"mask",onClick:o},[i("div",{class:"viewer",onClick:r[0]||(r[0]=X(()=>{},["stop"]))},[i("img",{src:f.src,class:"avatar"},null,8,ct),i("div",st,[p(l,{size:"small",onClick:n},{default:h(()=>[...r[1]||(r[1]=[T(" 复制链接 ",-1)])]),_:1}),p(_,{"show-file-list":!1,"before-upload":s},{default:h(()=>[p(l,{size:"small",type:"primary"},{default:h(()=>[...r[2]||(r[2]=[T(" 上传头像 ",-1)])]),_:1})]),_:1})])])])):M("",!0)])}}},lt=y(rt,[["__scopeId","data-v-cb8f9668"]]),ut={class:"header"},dt={class:"title"},pt={key:0,class:"desc"},mt={class:"demo"},_t={key:1,class:"actions"},bt=A0({__name:"index",props:{title:{},desc:{},tag:{}},setup(f){return(e,t)=>{const a=Uf,o=V0;return d(),z(o,{class:"component-card",shadow:"hover"},{header:h(()=>[i("div",ut,[i("span",dt,x(f.title),1),p(a,{size:"small"},{default:h(()=>[T(x(f.tag),1)]),_:1})])]),default:h(()=>[f.desc?(d(),m("div",pt,x(f.desc),1)):M("",!0),i("div",mt,[Q(e.$slots,"default",{},void 0,!0)]),e.$slots.actions?(d(),m("div",_t,[Q(e.$slots,"actions",{},void 0,!0)])):M("",!0)]),_:3})}}}),ht=y(bt,[["__scopeId","data-v-2fae8178"]]),gt={};function vt(f,e){const t=l0;return d(),z(t)}const yt=y(gt,[["render",vt]]),wt={class:"empty"},Pt={__name:"index",setup(f){return(e,t)=>{const a=Mf;return d(),m("div",wt,[p(a,{description:"这里什么都没用..."})])}}},xt=y(Pt,[["__scopeId","data-v-41aca6f0"]]),X0={__name:"index",setup(f){return(e,t)=>" 错误组件... "}},Bt=Object.freeze(Object.defineProperty({__proto__:null,default:X0},Symbol.toStringTag,{value:"Module"})),kt={__name:"MdEditor",props:{modelValue:{type:String,default:""}},emits:["update:modelValue"],setup(f,{emit:e}){const t=f,a=e,o=I(null);let n=null;return N(()=>{n=new yf(o.value,{height:500,mode:"ir",cache:{enable:!1},value:t.modelValue,input:s=>{a("update:modelValue",s)}})}),s0(()=>t.modelValue,s=>{n&&s!==n.getValue()&&n.setValue(s)}),wf(()=>{n?.destroy()}),(s,c)=>(d(),m("div",{ref_key:"editorRef",ref:o},null,512))}},It={class:"skeleton-card-container"},At={class:"card-content"},Et={class:"card-left"},Ct={class:"card-right"},Vt={__name:"index",setup(f){return(e,t)=>{const a=Jf,o=C0,n=V0;return d(),m("div",It,[p(n,{class:"custom-card"},{default:h(()=>[p(o,{active:""},{default:h(()=>[i("div",At,[i("div",Et,[p(a,{shape:"circle",class:"avatar-skeleton"})]),i("div",Ct,[p(a,{class:"line-skeleton first-line"}),p(a,{class:"line-skeleton second-line"})])])]),_:1})]),_:1})])}}},zt=y(Vt,[["__scopeId","data-v-9b1ac40e"]]);function St(f){Object.entries(Object.assign({"./AvatarViewer/index.vue":lt,"./Backtop/index.vue":S0,"./Card/index.vue":B0,"./ComponentCard/index.vue":ht,"./Confirm/index.vue":yt,"./ContextMenu/contextmenu.vue":D0,"./Empty/index.vue":xt,"./ErrorBoundary/index.vue":J0,"./ErrorComponent/index.vue":X0,"./Layout/index.vue":M0,"./Layout/leftbar/leftbar.vue":L0,"./Layout/rightheader/rightheader.vue":U0,"./Layout/rightmain/rightmain.vue":R0,"./Loading/index.vue":q0,"./Login/login.vue":H0,"./MdEditor/MdEditor.vue":kt,"./SkeletonCard/index.vue":zt,"./ThemeToggle/index.vue":O0})).forEach(([t,a])=>{const o=Dt(t);f.component(o,Pf({loader:a,delay:200,timeout:3e3})),console.log(`全局组件自动注册成功: ${o}`)})}function Dt(f){let e=f.replace(/^\.\//,"").replace(/\.vue$/,"");return e=e.split("/").map(t=>t.replace(/-(\w)/g,(a,o)=>o.toUpperCase()).replace(/^\w/,a=>a.toUpperCase())).join(""),e}const U=xf(qe);U.directive("debounce",We);U.directive("throttle",Ke);et(U);nt(U);at(U);St(U);const Q0=kf();Q0.use(If);U.use(Qe);U.use(u0);U.use(Q0);U.mount("#app");export{ht as C,y as _,C as a,lt as b,b0 as c,J0 as d,B0 as e,xt as f,Bt as i,G as u};

"use strict";var Portico=(()=>{var M=Object.defineProperty;var de=Object.getOwnPropertyDescriptor;var fe=Object.getOwnPropertyNames;var ue=Object.prototype.hasOwnProperty;var pe=(t,e,o)=>e in t?M(t,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[e]=o;var ve=(t,e)=>{for(var o in e)M(t,o,{get:e[o],enumerable:!0})},ge=(t,e,o,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of fe(e))!ue.call(t,n)&&n!==o&&M(t,n,{get:()=>e[n],enumerable:!(r=de(e,n))||r.enumerable});return t};var we=t=>ge(M({},"__esModule",{value:!0}),t);var u=(t,e,o)=>pe(t,typeof e!="symbol"?e+"":e,o);var Fe={};ve(Fe,{open:()=>O,resume:()=>$,travel:()=>I,worlds:()=>x});var A=t=>Math.min(1,Math.max(0,t)),V=t=>A(t)**2*(3-2*A(t));function ye(t,e,o,r){let n=t-o.x,i=e-o.y,s=Math.max(-n,n-o.w,-i,i-o.h);for(let a=0;a<4;a++){let l=r[a],c=a===1||a===2,m=a>1,h=c?n-(o.w-l):l-n,f=m?i-(o.h-l):l-i;l&&h>0&&f>0&&(s=Math.max(s,Math.hypot(h,f)-l))}return s}var xe=(t,e,o)=>({x:(e.w-t.w*o)/2,y:(e.h-t.h*o)/2,w:t.w*o,h:t.h*o});function T(t,e,o){let r=Math.max(e.w/t.w,e.h/t.h);for(let n=0;n<40;n++){let i=o.map(l=>l*r),s=xe(t,e,r);if([[0,0],[e.w,0],[e.w,e.h],[0,e.h]].every(([l,c])=>ye(l,c,s,i)<-2))break;r*=1.08}return Math.max(1.02,r)}var k=t=>A(t)**1.9,N=(t,e,o,r)=>o<r?t:Math.min(-e,Math.max(r-e-o,t));function G(t,e,o,r,n){let i=o**k(r),s=V(r/.75),a=t.x+t.w/2,l=t.y+t.h/2,c=a+(e.w/2-a)*s,m=l+(e.h/2-l)*s;return n&&(c=a*i+N(c-a*i,n.x*i,n.w*i,e.w),m=l*i+N(m-l*i,n.y*i,n.h*i,e.h)),{scale:i,x:c-a*i,y:m-l*i,box:{x:c-t.w*i/2,y:m-t.h*i/2,w:t.w*i,h:t.h*i}}}function P(t,e,o){let r=.03*(e/.03)**(1-(1-A(o))**1.7),n=1-.22*(1-V(o))**2,i=t.w*r,s=t.h*r;return{scale:n,x:t.w/2*(1-n),y:t.h/2*(1-n),box:{x:(t.w-i)/2,y:(t.h-s)/2,w:i,h:s}}}function K(t,e,o){let r=t.map(c=>{let m=c.split(" ")[0],h=parseFloat(m)||0;return m.endsWith("%")?h/100*Math.min(e,o):h}),[n,i,s,a]=r,l=Math.min(1,e/(n+i||1),e/(a+s||1),o/(n+a||1),o/(i+s||1));return r.map(c=>c*l)}var L=class{constructor(){u(this,"pinned",[]);u(this,"saved",null);u(this,"origin",{x:0,y:0});u(this,"sheet",{x:0,y:0,w:0,h:0});u(this,"lens",null)}async steady(){let e=document.querySelector("meta[name=viewport]");!e||this.lens||/minimum-scale/.test(e.content)||(this.lens={meta:e,content:e.content},e.content+=", minimum-scale=1",await new Promise(o=>requestAnimationFrame(()=>requestAnimationFrame(()=>o()))))}hold(){let{body:e,documentElement:o}=document;if(this.saved)return;this.saved={body:e.getAttribute("style"),root:o.getAttribute("style")},this.sheet={x:-scrollX,y:-scrollY,w:Math.max(o.scrollWidth,o.clientWidth),h:Math.max(o.scrollHeight,o.clientHeight)};let r=innerWidth>o.clientWidth,n=[...e.querySelectorAll("*")].filter(a=>getComputedStyle(a).position==="fixed"),i=n.map(a=>a.getBoundingClientRect());o.style.overflow="hidden",r&&(o.style.scrollbarGutter="stable"),e.style.transition=e.style.animation="none",e.style.transformOrigin="0 0",e.style.willChange="transform",e.style.transform="translate(0,0)";let s=e.getBoundingClientRect();this.origin={x:s.left,y:s.top},n.forEach((a,l)=>{let c=i[l];if(!c.width||!c.height)return;this.pinned.push({el:a,style:a.getAttribute("style")}),Object.assign(a.style,{boxSizing:"border-box",width:`${c.width}px`,height:`${c.height}px`,maxWidth:"none",maxHeight:"none",transition:"none"});let m=a.getBoundingClientRect(),h=c.left-m.left,f=c.top-m.top;if(Math.abs(h)>.5||Math.abs(f)>.5){let[E="0px",g="0px"]=getComputedStyle(a).translate.replace("none","0px 0px").split(" ");a.style.translate=`${parseFloat(E)+h}px ${parseFloat(g)+f}px`}})}move({scale:e,x:o,y:r}){let{x:n,y:i}=this.origin;document.body.style.transform=`translate(${o+n*e-n}px, ${r+i*e-i}px) scale(${e})`}release(){if(!this.saved)return;let e=(o,r)=>r===null?o.removeAttribute("style"):o.setAttribute("style",r);for(let{el:o,style:r}of this.pinned)e(o,r);e(document.body,this.saved.body),e(document.documentElement,this.saved.root),this.lens&&(this.lens.meta.content=this.lens.content),this.lens=null,this.pinned=[],this.saved=null}};var X=`
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; } return v; }
mat2 turn(float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)); }
`,be=`
vec3 world(vec2 q, float time, float travel, float warp) {
  vec2 r = turn(time * 0.02) * q;
  vec2 g = r * (1.0 - 0.7 * warp);
  vec2 fold = vec2(fbm(g * 2.4 + time * 0.05), fbm(g * 2.4 + 9.0 - time * 0.04));
  float gas = fbm(g * 3.0 + fold * 2.6 - time * 0.03);
  float veil = fbm(g * 5.5 - fold * 2.0 + time * 0.05 + 4.0);
  vec3 color = mix(vec3(0.02, 0.035, 0.15), vec3(0.09, 0.17, 0.55), smoothstep(0.28, 0.62, gas));
  color += vec3(0.62, 0.22, 0.78) * smoothstep(0.46, 0.74, gas) * (0.35 + 0.65 * veil) * (1.0 - 0.6 * warp);
  color += vec3(0.1, 0.55, 0.8) * smoothstep(0.46, 0.75, veil) * smoothstep(0.3, 0.55, fold.y) * 0.5;
  for (int i = 0; i < 7; i++) {
    float layer = float(i), age = fract(layer / 7.0 + travel), lap = floor(layer / 7.0 + travel);
    float scale = 34.0 * pow(0.07, age);
    vec2 shift = vec2(layer * 17.3 + lap * 5.1);
    vec2 s = r * scale + shift, cell = floor(s);
    float seed = hash(cell + layer * 3.7);
    if (seed < 0.45) continue;
    vec2 at = 0.5 + (vec2(hash(cell + 1.3), hash(cell + 7.9)) - 0.5) * 0.6;
    vec2 off = fract(s) - at, away = normalize(cell + at - shift + 0.001);
    float far = length(vec2(dot(off, away) / (1.0 + warp * 14.0), dot(off, vec2(away.y, -away.x)))) / scale;
    float size = (0.0011 + 0.0034 * age) * (0.35 + 1.1 * hash(cell + 4.4));
    float seen = smoothstep(0.0, 0.2, age) * (1.0 - smoothstep(0.85, 1.0, age));
    float shine = smoothstep(size, size * 0.35, far) + 0.28 * exp(-far / (size * 1.8));
    color += mix(vec3(0.72, 0.82, 1.0), vec3(1.0, 0.86, 0.7), step(0.86, seed)) * shine * seen * (0.75 + 0.25 * sin(time * (1.5 + 3.0 * seed) + seed * 40.0));
  }
  return color;
}`,Ee=`
vec3 world(vec2 q, float time, float travel, float warp) {
  vec3 color = mix(vec3(0.99, 0.74, 0.58), vec3(0.2, 0.47, 0.8), smoothstep(0.5, -0.42, q.y));
  color += vec3(0.5, 0.32, 0.14) * exp(-dot(q, q) * 9.0) * (0.5 + 0.7 * warp);
  for (int i = 0; i < 7; i++) {
    float layer = float(i), age = fract(layer / 7.0 + travel * 0.8), lap = floor(layer / 7.0 + travel * 0.8);
    float scale = 7.0 * pow(0.12, age);
    vec2 s = q * scale * vec2(1.0, 1.35) + vec2(layer * 9.1 + lap * 3.7 + time * 0.03, layer * 4.3 + lap * 7.9);
    float body = fbm(s) + 0.13 * smoothstep(0.05, 0.75, length(q)) - 0.05;
    float cover = smoothstep(0.52, 0.66, body) * smoothstep(0.0, 0.25, age) * (1.0 - smoothstep(0.7, 1.0, age));
    float lit = smoothstep(-0.12, 0.2, body - fbm(s + vec2(-0.12, -0.3)));
    vec3 tint = mix(vec3(0.55, 0.45, 0.66), mix(vec3(1.0, 0.78, 0.66), vec3(1.0, 0.97, 0.92), smoothstep(0.3, -0.4, q.y)), lit);
    color = mix(color, tint, cover * 0.9);
  }
  return color;
}`,Me=`
vec3 world(vec2 q, float time, float travel, float warp) {
  vec2 a = abs(q) * vec2(1.0, 0.78);
  float side = step(a.y, a.x), reach = max(a.x, a.y) + 0.0001;
  float depth = -log(reach) * 1.25 + travel * 7.0;
  float room = floor(depth), into = fract(depth);
  float tone = hash(vec2(room, 3.0));
  vec3 wall = mix(vec3(0.93, 0.72, 0.52), vec3(0.72, 0.36, 0.3), tone);
  wall = mix(wall, vec3(0.32, 0.4, 0.6), step(0.86, hash(vec2(room, 8.0))));
  float shade = mix(mix(0.62, 1.0, step(0.0, q.x)), mix(0.45, 1.12, step(q.y, 0.0)), 1.0 - side);
  float grain = 0.93 + 0.14 * noise(vec2(depth * 7.0, (side > 0.5 ? a.y : a.x) / reach * 9.0) + room * 5.0);
  vec3 color = wall * shade * grain;
  color *= 0.55 + 0.45 * smoothstep(0.0, 0.5, into);
  color = mix(color, vec3(1.0, 0.94, 0.84), smoothstep(0.86, 0.9, into) * 0.85);
  color *= 1.0 - smoothstep(0.9, 0.93, into) * 0.25;
  vec3 light = vec3(1.0, 0.95, 0.86);
  return mix(color, light, clamp(exp(-reach * 13.0) * 1.7 + warp * 0.18, 0.0, 1.0));
}`,Ae=`
vec3 world(vec2 q, float time, float travel, float warp) {
  vec3 color = mix(vec3(0.0, 0.05, 0.12), vec3(0.03, 0.42, 0.5), smoothstep(0.65, -0.6, q.y));
  vec2 s = q * (3.2 - 1.5 * warp);
  float web = 0.0;
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    s += vec2(sin(s.y * 1.7 + time * 0.7 + k), cos(s.x * 1.5 - time * 0.6 + k * 2.0)) * 0.55;
    web += pow(1.0 - abs(sin(s.x + k) * cos(s.y - k)), 9.0);
  }
  color += vec3(0.25, 0.85, 0.8) * web * 0.16 * smoothstep(0.75, -0.7, q.y);
  float beam = fbm(vec2((q.x + q.y * 0.35) * 5.0, time * 0.12));
  color += vec3(0.5, 0.95, 0.88) * smoothstep(0.42, 0.75, beam) * smoothstep(0.5, -0.7, q.y) * 0.42;
  for (int i = 0; i < 6; i++) {
    float layer = float(i), age = fract(layer / 6.0 + travel), lap = floor(layer / 6.0 + travel);
    float scale = 16.0 * pow(0.09, age);
    vec2 at = q * scale + vec2(layer * 13.7 + lap * 3.3, layer * 5.9 + time * 0.3);
    vec2 cell = floor(at);
    float seed = hash(cell + layer);
    if (seed < 0.72) continue;
    vec2 off = fract(at) - 0.5 - (vec2(hash(cell + 2.0), hash(cell + 5.0)) - 0.5) * 0.4;
    float size = 0.05 + 0.13 * hash(cell + 9.0), ring = length(off) / size;
    float seen = smoothstep(0.0, 0.25, age) * (1.0 - smoothstep(0.8, 1.0, age));
    color += vec3(0.6, 1.0, 0.95) * seen * (smoothstep(1.0, 0.8, ring) * (0.08 + 0.75 * smoothstep(0.55, 1.0, ring)) + smoothstep(0.3, 0.0, length(off / size + 0.38)) * 0.9);
  }
  return color;
}`,Le=`
vec3 world(vec2 q, float time, float travel, float warp) {
  float reach = length(q) + 0.001, angle = atan(q.y, q.x);
  vec2 s = vec2(cos(angle), sin(angle)) * 1.6;
  float depth = log(reach) * 1.5 - travel * 5.0;
  float heat = fbm(s * 1.4 + vec2(depth, -depth * 0.6) + fbm(s * 2.0 + depth * 1.3 + time * 0.12) * 1.5);
  vec3 color = mix(vec3(0.07, 0.01, 0.03), vec3(0.75, 0.13, 0.04), smoothstep(0.3, 0.62, heat));
  color = mix(color, vec3(1.0, 0.58, 0.16), smoothstep(0.55, 0.78, heat));
  color += vec3(1.0, 0.62, 0.28) * exp(-reach * 6.0) * (0.9 + 0.5 * warp);
  for (int i = 0; i < 6; i++) {
    float layer = float(i), age = fract(layer / 6.0 + travel * 1.2), lap = floor(layer / 6.0 + travel * 1.2);
    float scale = 24.0 * pow(0.08, age);
    vec2 shift = vec2(layer * 11.3 + lap * 7.7, layer * 3.1 + time * 0.25);
    vec2 at = q * scale + shift, cell = floor(at);
    if (hash(cell + layer * 2.3) < 0.7) continue;
    vec2 off = fract(at) - 0.5, away = normalize(q + 0.0001);
    float far = length(vec2(dot(off, away) / (1.0 + warp * 4.0), dot(off, vec2(away.y, -away.x))));
    color += vec3(1.0, 0.72, 0.36) * max(0.0, exp(-far * 26.0) - 0.06) * 2.4 * smoothstep(0.0, 0.2, age) * (1.0 - smoothstep(0.85, 1.0, age));
  }
  return color;
}`,x={stars:be,clouds:Ee,hall:Me,water:Ae,ember:Le};var Ce="attribute vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }",qe=`
uniform vec2 size, centre;
uniform float ratio, unit, uTime, uTravel, uWarp, side;
uniform vec4 box, corner;

float bend(vec2 c, float r) { return c.x > 0.0 && c.y > 0.0 ? length(c) - r : -1e4; }
float shape(vec2 p) {
  p -= box.xy;
  vec2 e = box.zw - p;
  float d = max(max(-p.x, -e.x), max(-p.y, -e.y));
  d = max(d, max(bend(corner.x - p, corner.x), bend(corner.y - vec2(e.x, p.y), corner.y)));
  return max(d, max(bend(corner.z - e, corner.z), bend(corner.w - vec2(p.x, e.y), corner.w)));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;
  // side: 1 shows the world inside the box, -1 outside it, 0 everywhere.
  float d = side == 0.0 ? -1e4 : shape(p) * side;
  float a = smoothstep(0.6, -0.6, d);
  vec3 color = a > 0.0 ? world((p - centre) / unit, uTime, uTravel, uWarp) : vec3(0.0);
  // Leaving, the edge of the opening catches the light of the page behind it.
  if (side < 0.0) color += (vec3(0.45) + color) * exp(d / (4.0 + 0.045 * unit)) * 0.75;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0) * a, a);
}`,Se=["size","centre","ratio","unit","uTime","uTravel","uWarp","side","box","corner"],C=class{constructor(){u(this,"canvas",document.createElement("canvas"));u(this,"gl");u(this,"programs",new Map);this.gl=this.canvas.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:"high-performance"}),this.canvas.addEventListener("webglcontextlost",e=>e.preventDefault()),this.canvas.addEventListener("webglcontextrestored",()=>{this.programs.clear(),this.prepare()}),this.prepare()}get ready(){return!!this.gl&&!this.gl.isContextLost()}prepare(){let e=this.gl;e&&(e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0))}use(e){let o=this.gl,r=this.programs.get(e);if(r!==void 0)return r;let n=o.createProgram(),i=x[e]??(e.includes("world(")?e:x.stars);for(let[l,c]of[[o.VERTEX_SHADER,Ce],[o.FRAGMENT_SHADER,`precision highp float;${X}${i}${qe}`]]){let m=o.createShader(l);o.shaderSource(m,c),o.compileShader(m),o.getShaderParameter(m,o.COMPILE_STATUS)||console.error(`Portico: this world does not compile.
${o.getShaderInfoLog(m)}`),o.attachShader(n,m)}o.bindAttribLocation(n,0,"position"),o.linkProgram(n);let a=o.getProgramParameter(n,o.LINK_STATUS)?{program:n,at:Object.fromEntries(Se.map(l=>[l,o.getUniformLocation(n,l)]))}:null;return this.programs.set(e,a),a}draw(e,o){let r=this.gl;if(!r||r.isContextLost())return!1;let n=this.use(e)??this.use("stars");if(!n)return!1;let i=Math.max(1,Math.round(o.width*o.ratio)),s=Math.max(1,Math.round(o.height*o.ratio));this.canvas.width!==i&&(this.canvas.width=i),this.canvas.height!==s&&(this.canvas.height=s),r.viewport(0,0,i,s),r.useProgram(n.program);let{at:a}=n,l=o.box??{x:0,y:0,w:o.width,h:o.height};return r.uniform2f(a.size,o.width,s/o.ratio),r.uniform2f(a.centre,...o.centre),r.uniform1f(a.ratio,o.ratio),r.uniform1f(a.unit,o.unit),r.uniform1f(a.uTime,o.time),r.uniform1f(a.uTravel,o.travel),r.uniform1f(a.uWarp,o.warp),r.uniform1f(a.side,o.side),r.uniform4f(a.box,l.x,l.y,l.w,l.h),r.uniform4f(a.corner,...o.corners??[0,0,0,0]),r.drawArrays(r.TRIANGLES,0,3),!0}};var H="portico",Re=950,B=()=>performance.now(),j=t=>new Promise(e=>setTimeout(e,t)),J=t=>new Promise(e=>{let o=()=>t--?requestAnimationFrame(o):e();o()}),R=()=>{let t=y&&S?.canvas.isConnected?S.canvas:document.documentElement;return{w:t.clientWidth||innerWidth,h:t.clientHeight||innerHeight}},W=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,S=null,v=()=>S??(S=new C),d={time:0,travel:0,last:0,tick(t,e=.04){let o=d.last?Math.min(.05,(t-d.last)/1e3):0;d.last=t,d.time+=o,d.travel+=o*e}},w=new Map,F=0,y=!1,q=typeof IntersectionObserver>"u"?null:new IntersectionObserver(t=>{for(let{target:e,isIntersecting:o}of t){let r=w.get(e);r&&(r.seen=o)}b()},{rootMargin:"80px"});function Q(t){let e=t.el.clientWidth,o=t.el.clientHeight;if(!e||!o)return!1;let{w:r,h:n}=R(),i=Math.min(devicePixelRatio||1,1.5);if(!v().draw(t.world,{width:e,height:o,ratio:i,centre:[e/2,o/2],unit:Math.min(r,n),time:d.time,travel:d.travel,warp:0,side:0}))return!1;let s=v().canvas;return(t.canvas.width!==s.width||t.canvas.height!==s.height)&&(t.canvas.width=s.width,t.canvas.height=s.height),t.ink.drawImage(s,0,0),t.drawn=!0}function Z(){for(let t of w.values())if(t.seen&&!t.drawn&&Q(t))return}function Te(t){if(F=0,y)return;d.tick(t);let e=W(),o=!1;for(let r of w.values())r.seen&&!(e&&r.drawn)&&Q(r)&&(o||(o=!e));o&&b()}function b(){!F&&!y&&!document.hidden&&(F=requestAnimationFrame(Te))}function O(t,e="stars"){let o=t;if(Y(o),!v().ready)return()=>{};let r=document.createElement("canvas");return r.setAttribute("aria-hidden","true"),r.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:-1;border-radius:inherit;pointer-events:none",getComputedStyle(o).position==="static"&&(o.style.position="relative"),o.style.isolation="isolate",o.style.overflow="hidden",o.prepend(r),w.set(o,{el:o,world:e,canvas:r,ink:r.getContext("2d"),seen:!q,drawn:!1}),q?q.observe(o):b(),()=>Y(o)}function Y(t){let e=w.get(t);e&&(e.canvas.remove(),q?.unobserve(t),w.delete(t))}var p=new L,ee=t=>t.preventDefault();function te(){let{canvas:t}=v();t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;margin:0;display:block",document.documentElement.append(t);for(let e of["wheel","touchmove"])addEventListener(e,ee,{passive:!1});y=!0}function oe(){for(let t of["wheel","touchmove"])removeEventListener(t,ee);v().canvas.remove(),p.release(),y=!1,d.last=0,b()}function re(t,e){return new Promise(o=>{let r=0,n=B(),i=()=>{let s=B(),a=s-n;r+=Math.min(250,a),n=s,a>34&&a<1e3&&(z=Math.max(.4,z*.85)),e(Math.min(1,r/t),s),r<t?requestAnimationFrame(i):o()};requestAnimationFrame(i)})}var ne=0;function ae(t){let e=()=>{d.tick(B(),.9),Z();let{w:o,h:r}=R();v().draw(t,{width:o,height:r,ratio:U(),centre:[o/2,r/2],unit:Math.min(o,r),time:d.time,travel:d.travel,warp:1,side:0}),ne=requestAnimationFrame(e)};e()}var ie=()=>cancelAnimationFrame(ne),z=1,U=()=>Math.min(devicePixelRatio||1,1.25)*z;async function ke(t,e,o){y=!0,await p.steady(),te();let{w:r,h:n}=R(),i={x:r*.46,y:n*.42,w:r*.08,h:n*.16},s=[0,0,0,0];if(t){let h=t.getBoundingClientRect(),f=getComputedStyle(t);h.width>1&&h.height>1&&(i={x:h.left,y:h.top,w:h.width,h:h.height},s=K([f.borderTopLeftRadius,f.borderTopRightRadius,f.borderBottomRightRadius,f.borderBottomLeftRadius],h.width,h.height))}let a=T(i,{w:r,h:n},s),l=Math.min(r,n);p.hold();let c=p.sheet;await re(o,(h,f)=>{let E=k(h),g=G(i,{w:r,h:n},a,h,c);d.tick(f,.04+.86*E),p.move(g),v().draw(e,{width:r,height:n,ratio:U(),centre:[g.box.x+g.box.w/2,g.box.y+g.box.h/2],unit:l,time:d.time,travel:d.travel,warp:E,side:1,box:g.box,corners:s.map(he=>he*g.scale)})});let m=Math.min(i.w,i.h);return s.map(h=>h/m)}async function D(t,e){await p.steady();let{w:o,h:r}=R(),n={w:o,h:r},i=a=>e.map(l=>l*Math.min(a.w,a.h)),s=1;for(;s<4;s*=1.06){let{box:a}=P(n,s,1);if(T(a,n,i(a))<=1.021)break}p.hold(),ie(),await re(Re,(a,l)=>{let c=P(n,s,a),m=(1-a)**1.5;d.tick(l,.04+.86*m),Z(),p.move(c),v().draw(t,{width:o,height:r,ratio:U(),centre:[o/2,r/2],unit:Math.min(o,r),time:d.time,travel:d.travel,warp:m,side:-1,box:c.box,corners:i(c.box)})}),oe()}async function I({door:t,world:e,duration:o=1150,to:r}){if(y)return;let n=e??(t&&w.get(t)?.world)??"stars",i=()=>typeof r=="string"?location.assign(r):r();if(W()||!v().ready)return void await i();let s=await ke(t,n,o);if(ae(n),typeof r=="string"){let a=new URL(r,location.href);if(a.origin!==location.origin||a.pathname!==location.pathname||a.search!==location.search)return a.origin===location.origin&&Pe({world:n,shape:s,time:d.time,travel:d.travel,at:Date.now()}),location.assign(a.href),await j(8e3),_(),p.release(),D(n,s)}p.release();try{await i()}finally{await J(2),await D(n,s)}}var Pe=t=>{try{sessionStorage.setItem(H,JSON.stringify(t))}catch{}},_=()=>{try{sessionStorage.removeItem(H)}catch{}};async function $(){let t=null;try{t=JSON.parse(sessionStorage.getItem(H)??"null")}catch{}_(),!(!t||y||Date.now()-t.at>15e3||W()||!v().ready)&&(d.time=t.time+(Date.now()-t.at)/1e3,d.travel=t.travel,te(),ae(t.world),document.readyState==="loading"&&await new Promise(e=>document.addEventListener("DOMContentLoaded",e,{once:!0})),await Promise.race([document.fonts?.ready,j(500)]),await J(2),await D(t.world,t.shape))}typeof window<"u"&&(document.addEventListener("visibilitychange",b),addEventListener("resize",()=>{for(let t of w.values())t.drawn=!1;b()}),addEventListener("pageshow",t=>{t.persisted&&(ie(),_(),oe())}));$();var se=t=>{for(let e of t.querySelectorAll("[data-portico]"))e.hasAttribute("data-portico-on")||(e.setAttribute("data-portico-on",""),O(e,e.getAttribute("data-portico")||"stars"))},le=()=>{se(document),new MutationObserver(t=>{t.some(e=>e.addedNodes.length)&&se(document)}).observe(document.body,{childList:!0,subtree:!0})};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",le):le();var me=t=>{let e=t.target?.closest?.("a[href]");if(!e)return null;let o=e.dataset.through,r=o?document.querySelector(o):e.matches("[data-portico]")?e:e.querySelector("[data-portico]")??e.closest("[data-portico]");return o!==void 0||r?{link:e,door:r}:null};addEventListener("click",t=>{let e=me(t);if(!e||t.defaultPrevented||t.button||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey)return;let{link:o,door:r}=e;o.target&&o.target!=="_self"||o.hasAttribute("download")||new URL(o.href).origin!==location.origin||(t.preventDefault(),I({door:r,world:o.dataset.world||r?.getAttribute("data-portico")||void 0,to:o.href}))});var ce=new Set,Be=t=>{let e=me(t)?.link.href;!e||ce.has(e)||new URL(e).origin!==location.origin||(ce.add(e),document.head.append(Object.assign(document.createElement("link"),{rel:"prefetch",href:e})))};for(let t of["pointerover","touchstart","focusin"])addEventListener(t,Be,{passive:!0});return we(Fe);})();

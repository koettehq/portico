var ne=Object.defineProperty;var ae=(t,o,e)=>o in t?ne(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var d=(t,o,e)=>ae(t,typeof o!="symbol"?o+"":o,e);var M=t=>Math.min(1,Math.max(0,t)),U=t=>M(t)**2*(3-2*M(t));function ie(t,o,e,r){let a=t-e.x,i=o-e.y,s=Math.max(-a,a-e.w,-i,i-e.h);for(let n=0;n<4;n++){let l=r[n],c=n===1||n===2,m=n>1,h=c?a-(e.w-l):l-a,p=m?i-(e.h-l):l-i;l&&h>0&&p>0&&(s=Math.max(s,Math.hypot(h,p)-l))}return s}var se=(t,o,e)=>({x:(o.w-t.w*e)/2,y:(o.h-t.h*e)/2,w:t.w*e,h:t.h*e});function R(t,o,e){let r=Math.max(o.w/t.w,o.h/t.h);for(let a=0;a<40;a++){let i=e.map(l=>l*r),s=se(t,o,r);if([[0,0],[o.w,0],[o.w,o.h],[0,o.h]].every(([l,c])=>ie(l,c,s,i)<-2))break;r*=1.08}return Math.max(1.02,r)}var S=t=>M(t)**1.9,O=(t,o,e,r)=>e<r?t:Math.min(-o,Math.max(r-o-e,t));function _(t,o,e,r,a){let i=e**S(r),s=U(r/.75),n=t.x+t.w/2,l=t.y+t.h/2,c=n+(o.w/2-n)*s,m=l+(o.h/2-l)*s;return a&&(c=n*i+O(c-n*i,a.x*i,a.w*i,o.w),m=l*i+O(m-l*i,a.y*i,a.h*i,o.h)),{scale:i,x:c-n*i,y:m-l*i,box:{x:c-t.w*i/2,y:m-t.h*i/2,w:t.w*i,h:t.h*i}}}function k(t,o,e){let r=.03*(o/.03)**(1-(1-M(e))**1.7),a=1-.22*(1-U(e))**2,i=t.w*r,s=t.h*r;return{scale:a,x:t.w/2*(1-a),y:t.h/2*(1-a),box:{x:(t.w-i)/2,y:(t.h-s)/2,w:i,h:s}}}function $(t,o,e){let r=t.map(c=>{let m=c.split(" ")[0],h=parseFloat(m)||0;return m.endsWith("%")?h/100*Math.min(o,e):h}),[a,i,s,n]=r,l=Math.min(1,o/(a+i||1),o/(n+s||1),e/(a+n||1),e/(i+s||1));return r.map(c=>c*l)}var E=class{constructor(){d(this,"pinned",[]);d(this,"saved",null);d(this,"origin",{x:0,y:0});d(this,"sheet",{x:0,y:0,w:0,h:0});d(this,"lens",null)}async steady(){let o=document.querySelector("meta[name=viewport]");!o||this.lens||/minimum-scale/.test(o.content)||(this.lens={meta:o,content:o.content},o.content+=", minimum-scale=1",await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(()=>e()))))}hold(){let{body:o,documentElement:e}=document;if(this.saved)return;this.saved={body:o.getAttribute("style"),root:e.getAttribute("style")},this.sheet={x:-scrollX,y:-scrollY,w:Math.max(e.scrollWidth,e.clientWidth),h:Math.max(e.scrollHeight,e.clientHeight)};let r=innerWidth>e.clientWidth,a=[...o.querySelectorAll("*")].filter(n=>getComputedStyle(n).position==="fixed"),i=a.map(n=>n.getBoundingClientRect());e.style.overflow="hidden",r&&(e.style.scrollbarGutter="stable"),o.style.transition=o.style.animation="none",o.style.transformOrigin="0 0",o.style.willChange="transform",o.style.transform="translate(0,0)";let s=o.getBoundingClientRect();this.origin={x:s.left,y:s.top},a.forEach((n,l)=>{let c=i[l];if(!c.width||!c.height)return;this.pinned.push({el:n,style:n.getAttribute("style")}),Object.assign(n.style,{boxSizing:"border-box",width:`${c.width}px`,height:`${c.height}px`,maxWidth:"none",maxHeight:"none",transition:"none"});let m=n.getBoundingClientRect(),h=c.left-m.left,p=c.top-m.top;if(Math.abs(h)>.5||Math.abs(p)>.5){let[b="0px",g="0px"]=getComputedStyle(n).translate.replace("none","0px 0px").split(" ");n.style.translate=`${parseFloat(b)+h}px ${parseFloat(g)+p}px`}})}move({scale:o,x:e,y:r}){let{x:a,y:i}=this.origin;document.body.style.transform=`translate(${e+a*o-a}px, ${r+i*o-i}px) scale(${o})`}release(){if(!this.saved)return;let o=(e,r)=>r===null?e.removeAttribute("style"):e.setAttribute("style",r);for(let{el:e,style:r}of this.pinned)o(e,r);o(document.body,this.saved.body),o(document.documentElement,this.saved.root),this.lens&&(this.lens.meta.content=this.lens.content),this.lens=null,this.pinned=[],this.saved=null}};var V=`
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; } return v; }
mat2 turn(float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)); }
`,le=`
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
}`,ce=`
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
}`,me=`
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
}`,he=`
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
}`,fe=`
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
}`,C={stars:le,clouds:ce,hall:me,water:he,ember:fe};var pe="attribute vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }",de=`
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
}`,ue=["size","centre","ratio","unit","uTime","uTravel","uWarp","side","box","corner"],A=class{constructor(){d(this,"canvas",document.createElement("canvas"));d(this,"gl");d(this,"programs",new Map);this.gl=this.canvas.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:"high-performance"}),this.canvas.addEventListener("webglcontextlost",o=>o.preventDefault()),this.canvas.addEventListener("webglcontextrestored",()=>{this.programs.clear(),this.prepare()}),this.prepare()}get ready(){return!!this.gl&&!this.gl.isContextLost()}prepare(){let o=this.gl;o&&(o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0))}use(o){let e=this.gl,r=this.programs.get(o);if(r!==void 0)return r;let a=e.createProgram(),i=C[o]??(o.includes("world(")?o:C.stars);for(let[l,c]of[[e.VERTEX_SHADER,pe],[e.FRAGMENT_SHADER,`precision highp float;${V}${i}${de}`]]){let m=e.createShader(l);e.shaderSource(m,c),e.compileShader(m),e.getShaderParameter(m,e.COMPILE_STATUS)||console.error(`Portico: this world does not compile.
${e.getShaderInfoLog(m)}`),e.attachShader(a,m)}e.bindAttribLocation(a,0,"position"),e.linkProgram(a);let n=e.getProgramParameter(a,e.LINK_STATUS)?{program:a,at:Object.fromEntries(ue.map(l=>[l,e.getUniformLocation(a,l)]))}:null;return this.programs.set(o,n),n}draw(o,e){let r=this.gl;if(!r||r.isContextLost())return!1;let a=this.use(o)??this.use("stars");if(!a)return!1;let i=Math.max(1,Math.round(e.width*e.ratio)),s=Math.max(1,Math.round(e.height*e.ratio));this.canvas.width!==i&&(this.canvas.width=i),this.canvas.height!==s&&(this.canvas.height=s),r.viewport(0,0,i,s),r.useProgram(a.program);let{at:n}=a,l=e.box??{x:0,y:0,w:e.width,h:e.height};return r.uniform2f(n.size,e.width,s/e.ratio),r.uniform2f(n.centre,...e.centre),r.uniform1f(n.ratio,e.ratio),r.uniform1f(n.unit,e.unit),r.uniform1f(n.uTime,e.time),r.uniform1f(n.uTravel,e.travel),r.uniform1f(n.uWarp,e.warp),r.uniform1f(n.side,e.side),r.uniform4f(n.box,l.x,l.y,l.w,l.h),r.uniform4f(n.corner,...e.corners??[0,0,0,0]),r.drawArrays(r.TRIANGLES,0,3),!0}};var D="portico",ve=950,P=()=>performance.now(),N=t=>new Promise(o=>setTimeout(o,t)),X=t=>new Promise(o=>{let e=()=>t--?requestAnimationFrame(e):o();e()}),T=()=>{let t=y&&L?.canvas.isConnected?L.canvas:document.documentElement;return{w:t.clientWidth||innerWidth,h:t.clientHeight||innerHeight}},W=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,L=null,v=()=>L??(L=new A),f={time:0,travel:0,last:0,tick(t,o=.04){let e=f.last?Math.min(.05,(t-f.last)/1e3):0;f.last=t,f.time+=e,f.travel+=e*o}},w=new Map,B=0,y=!1,q=typeof IntersectionObserver>"u"?null:new IntersectionObserver(t=>{for(let{target:o,isIntersecting:e}of t){let r=w.get(o);r&&(r.seen=e)}x()},{rootMargin:"80px"});function Y(t){let o=t.el.clientWidth,e=t.el.clientHeight;if(!o||!e)return!1;let{w:r,h:a}=T(),i=Math.min(devicePixelRatio||1,1.5);if(!v().draw(t.world,{width:o,height:e,ratio:i,centre:[o/2,e/2],unit:Math.min(r,a),time:f.time,travel:f.travel,warp:0,side:0}))return!1;let s=v().canvas;return(t.canvas.width!==s.width||t.canvas.height!==s.height)&&(t.canvas.width=s.width,t.canvas.height=s.height),t.ink.drawImage(s,0,0),t.drawn=!0}function j(){for(let t of w.values())if(t.seen&&!t.drawn&&Y(t))return}function ge(t){if(B=0,y)return;f.tick(t);let o=W(),e=!1;for(let r of w.values())r.seen&&!(o&&r.drawn)&&Y(r)&&(e||(e=!o));e&&x()}function x(){!B&&!y&&!document.hidden&&(B=requestAnimationFrame(ge))}function Pe(t,o="stars"){let e=t;if(G(e),!v().ready)return()=>{};let r=document.createElement("canvas");return r.setAttribute("aria-hidden","true"),r.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:-1;border-radius:inherit;pointer-events:none",getComputedStyle(e).position==="static"&&(e.style.position="relative"),e.style.isolation="isolate",e.style.overflow="hidden",e.prepend(r),w.set(e,{el:e,world:o,canvas:r,ink:r.getContext("2d"),seen:!q,drawn:!1}),q?q.observe(e):x(),()=>G(e)}function G(t){let o=w.get(t);o&&(o.canvas.remove(),q?.unobserve(t),w.delete(t))}var u=new E,J=t=>t.preventDefault();function K(){let{canvas:t}=v();t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;margin:0;display:block",document.documentElement.append(t);for(let o of["wheel","touchmove"])addEventListener(o,J,{passive:!1});y=!0}function Q(){for(let t of["wheel","touchmove"])removeEventListener(t,J);v().canvas.remove(),u.release(),y=!1,f.last=0,x()}function Z(t,o){return new Promise(e=>{let r=0,a=P(),i=()=>{let s=P(),n=s-a;r+=Math.min(250,n),a=s,n>34&&n<1e3&&(F=Math.max(.4,F*.85)),o(Math.min(1,r/t),s),r<t?requestAnimationFrame(i):e()};requestAnimationFrame(i)})}var ee=0;function te(t){let o=()=>{f.tick(P(),.9),j();let{w:e,h:r}=T();v().draw(t,{width:e,height:r,ratio:H(),centre:[e/2,r/2],unit:Math.min(e,r),time:f.time,travel:f.travel,warp:1,side:0}),ee=requestAnimationFrame(o)};o()}var oe=()=>cancelAnimationFrame(ee),F=1,H=()=>Math.min(devicePixelRatio||1,1.25)*F;async function we(t,o,e){y=!0,await u.steady(),K();let{w:r,h:a}=T(),i={x:r*.46,y:a*.42,w:r*.08,h:a*.16},s=[0,0,0,0];if(t){let h=t.getBoundingClientRect(),p=getComputedStyle(t);h.width>1&&h.height>1&&(i={x:h.left,y:h.top,w:h.width,h:h.height},s=$([p.borderTopLeftRadius,p.borderTopRightRadius,p.borderBottomRightRadius,p.borderBottomLeftRadius],h.width,h.height))}let n=R(i,{w:r,h:a},s),l=Math.min(r,a);u.hold();let c=u.sheet;await Z(e,(h,p)=>{let b=S(h),g=_(i,{w:r,h:a},n,h,c);f.tick(p,.04+.86*b),u.move(g),v().draw(o,{width:r,height:a,ratio:H(),centre:[g.box.x+g.box.w/2,g.box.y+g.box.h/2],unit:l,time:f.time,travel:f.travel,warp:b,side:1,box:g.box,corners:s.map(re=>re*g.scale)})});let m=Math.min(i.w,i.h);return s.map(h=>h/m)}async function z(t,o){await u.steady();let{w:e,h:r}=T(),a={w:e,h:r},i=n=>o.map(l=>l*Math.min(n.w,n.h)),s=1;for(;s<4;s*=1.06){let{box:n}=k(a,s,1);if(R(n,a,i(n))<=1.021)break}u.hold(),oe(),await Z(ve,(n,l)=>{let c=k(a,s,n),m=(1-n)**1.5;f.tick(l,.04+.86*m),j(),u.move(c),v().draw(t,{width:e,height:r,ratio:H(),centre:[e/2,r/2],unit:Math.min(e,r),time:f.time,travel:f.travel,warp:m,side:-1,box:c.box,corners:i(c.box)})}),Q()}async function Be({door:t,world:o,duration:e=1150,to:r}){if(y)return;let a=o??(t&&w.get(t)?.world)??"stars",i=()=>typeof r=="string"?location.assign(r):r();if(W()||!v().ready)return void await i();let s=await we(t,a,e);if(te(a),typeof r=="string"){let n=new URL(r,location.href);if(n.origin!==location.origin||n.pathname!==location.pathname||n.search!==location.search)return n.origin===location.origin&&ye({world:a,shape:s,time:f.time,travel:f.travel,at:Date.now()}),location.assign(n.href),await N(8e3),I(),u.release(),z(a,s)}u.release();try{await i()}finally{await X(2),await z(a,s)}}var ye=t=>{try{sessionStorage.setItem(D,JSON.stringify(t))}catch{}},I=()=>{try{sessionStorage.removeItem(D)}catch{}};async function Fe(){let t=null;try{t=JSON.parse(sessionStorage.getItem(D)??"null")}catch{}I(),!(!t||y||Date.now()-t.at>15e3||W()||!v().ready)&&(f.time=t.time+(Date.now()-t.at)/1e3,f.travel=t.travel,K(),te(t.world),document.readyState==="loading"&&await new Promise(o=>document.addEventListener("DOMContentLoaded",o,{once:!0})),await Promise.race([document.fonts?.ready,N(500)]),await X(2),await z(t.world,t.shape))}typeof window<"u"&&(document.addEventListener("visibilitychange",x),addEventListener("resize",()=>{for(let t of w.values())t.drawn=!1;x()}),addEventListener("pageshow",t=>{t.persisted&&(oe(),I(),Q())}));export{Pe as open,Fe as resume,Be as travel,C as worlds};

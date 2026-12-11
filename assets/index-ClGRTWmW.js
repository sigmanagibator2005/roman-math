(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,t=`precision highp float;
uniform vec2 R,M;uniform float T,X,PW,GN;uniform vec4 K[4];uniform vec3 CA[6],CB[6];uniform int SA,SB;
float h1(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec2 h2(vec2 p){float a=h1(p+71.7)*6.2832;return vec2(cos(a),sin(a));}
float sn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
 return 1.5*mix(mix(dot(h2(i),f),dot(h2(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)),dot(h2(i+1.),f-1.),u.x),u.y);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float field(int s,vec2 p,float t){
 float e=smoothstep(.42,.98,abs(p.y)),v;
 if(s==0){vec2 q=rot(.5)*p;q+=.22*vec2(sn(q*1.5+t*.16),sn(q*1.3-t*.13+9.));
  v=.5+.75*sn(q*vec2(1.1,2.7)+vec2(t*.17,0.))+.3*sn(q*vec2(2.1,4.6)-t*.12);
  return v*smoothstep(-.28,.34,p.y+.12*sn(p*2.+t*.1))+.55*smoothstep(-.72,-1.05,p.y+.2*sn(p*3.-t*.1));}
 if(s==1){float a=length((p-vec2(0.,1.12))*vec2(.8,1.)),b=length((p+vec2(0.,1.12))*vec2(.8,1.));float d=min(a,b);d+=.03*sn(p*4.+t*.2);
  return (.5+.5*sin(d*21.-t*1.7))*smoothstep(.78,.08,d)*1.05;}
 if(s==2){vec2 q=rot(p.y>0.?.75:.95)*p;q.x+=.2*sn(q*1.5+t*.1);v=sn(q*vec2(1.2,5.)+vec2(t*.32,3.));return (.42+1.*v)*e*1.25;}
 if(s==3){float r=length(p),o=0.;for(int L=0;L<2;L++){float l=float(L),a=atan(p.y,p.x)/6.2832*(26.+14.*l)+l*.37,i=floor(a),f=fract(a)-.5;
   float u=fract(h1(vec2(i,7.+l))+t*(.13+.2*h1(vec2(i,3.+l)))),hd=.12+u*u*1.9,w=smoothstep(hd*.45,hd,r)*smoothstep(hd+.02,hd,r);
   o=max(o,w*smoothstep(.46,.06,abs(f+.25*(h1(vec2(i,1.))-.5)))*step(.3,h1(vec2(i,5.+l)))*(1.15-.35*l));}
  return o*smoothstep(.26,.6,r)*1.05+.16*smoothstep(.55,1.25,r)*(1.+.5*sn(p*2.+t*.2));}
 if(s==4){float y=abs(p.y)-.22*(1.-p.x*p.x*1.8)-.06*sn(vec2(p.x*2.+t*.2,p.y));v=.5+.5*sin(y*17.-t*.7+sn(p*1.7+t*.1)*1.4);return v*smoothstep(.34,.72,y)*1.1;}
 if(s==5){vec2 q=rot(-.35)*p;q.x+=.16*sn(q*2.+t*.1);v=sn(q*vec2(2.,5.2)+vec2(t*.2,t*.06));v=smoothstep(.0,.62,v+.12);return v*e*1.15;}
 vec2 q=rot(.5)*p;q+=.2*vec2(sn(q*1.5+t*.16),sn(q*1.3-t*.13+9.));v=.6+.7*sn(q*vec2(1.2,3.)+vec2(t*.17,0.));
 return v*smoothstep(.42,.72,p.y+.06*sn(p*3.+t*.1))+.95*v*smoothstep(-.76,-1.,p.y+.1*sn(p*3.-t*.1));}
vec3 ramp(float h,vec3 a,vec3 b,vec3 c,vec3 d,vec3 e,vec3 f){vec3 o=mix(a,b,smoothstep(0.,.2,h));o=mix(o,c,smoothstep(.2,.4,h));o=mix(o,d,smoothstep(.4,.56,h));o=mix(o,e,smoothstep(.56,.74,h));return mix(o,f,smoothstep(.74,.95,h));}
void main(){
 vec2 f=gl_FragCoord.xy,p=(f*2.-R)/R.y,m=(M*2.-R)/R.y,o=p;float add=0.;
 vec2 dm=p-m;float g=exp(-dot(dm,dm)*11.)*PW;p-=dm*g*.45;add+=g*.2;
 for(int i=0;i<4;i++){float a=T-K[i].z;if(K[i].w>.5&&a<2.6){vec2 d=o-(K[i].xy*2.-R)/R.y;float l=length(d),w=l-a*.95;float r=sin(w*34.)*exp(-w*w*55.)*exp(-a*1.6);p+=d/(l+.01)*r*.07;add+=max(r,0.)*.42;}}
 float k=X>=1.?1.:smoothstep(0.,1.,X*1.7-.7*(.5+.5*sn(p*1.7+3.)));
 float a=k<1.?field(SA,p,T)+add:0.,b=field(SB,p,T)+add,h=mix(a,b,k);
 vec3 c=mix(ramp(h,CA[0],CA[1],CA[2],CA[3],CA[4],CA[5]),ramp(h,CB[0],CB[1],CB[2],CB[3],CB[4],CB[5]),k);
 c+=(h1(f)-.5)*(.075+.1*dot(c,vec3(.33)))*GN;
 gl_FragColor=vec4(c,1.);}`,n={indigo:[`1c1c1d`,`4733a6`,`84b2fb`,`5b7d12`,`c8f1ea`,`ffc45c`],coral:[`1c1c1d`,`a5423f`,`10cf57`,`3d86f0`,`9be6ff`,`b5b1ff`],olive:[`1c1c1d`,`586a1c`,`ff6d5f`,`9a89ff`,`45c6cf`,`d6fbff`]},r={drift:0,rings:1,streaks:2,burst:3,lens:4,ribbons:5,tide:6},i=[`R`,`M`,`T`,`X`,`PW`,`GN`,`K`,`CA`,`CB`,`SA`,`SB`];function a(e){let t=String(e??``).split(`,`).map(e=>e.trim().replace(`#`,``)),r=n[e]??(t.length===6&&t.every(e=>/^[0-9a-f]{6}$/i.test(e))?t:n.indigo);return new Float32Array(r.flatMap(e=>[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255)))}var o=class extends HTMLElement{static observedAttributes=[`palette`,`shape`,`speed`,`grain`,`interactive`];#e;#t=null;#n=null;#r=null;#i;#a=1;#o=1;#s=0;#c=!0;#l=!1;#u=!1;#d=null;#f=null;#p=new Float32Array(16);#m=()=>this.#C();#h=null;#g=null;#_=null;constructor(){super();let e=this.attachShadow({mode:`open`});e.innerHTML=`
      <style>
        :host {
          display: block;
          position: relative;
          overflow: hidden;
          background: #1c1c1d;
          contain: strict;
        }
        canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          touch-action: auto;
        }
      </style>
      <canvas part="canvas"></canvas>
    `,this.#e=e.querySelector(`canvas`),this.#i={a:a(`indigo`),b:a(`indigo`),sa:0,sb:0,x:1,t:Math.random()*50,m:[.5,.5],mTarget:[.5,.5],pw:0,pwTarget:0,ripples:[],ri:0}}get live(){return this.getAttribute(`interactive`)!==`false`}connectedCallback(){this.#l=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,this.#t=this.#e.getContext(`webgl`,{antialias:!1,preserveDrawingBuffer:!1,powerPreference:`low-power`}),!this.#t||!this.#b()?this.#e.style.background=`radial-gradient(90% 40% at 50% 0,#84b2fb,#4733a6 50%,transparent),radial-gradient(90% 35% at 50% 100%,#5b7d12,#4733a6 50%,transparent)`:(this.#e.addEventListener(`webglcontextlost`,this.#v),this.#e.addEventListener(`webglcontextrestored`,this.#y),this.#x(!0),this.#d=new ResizeObserver(()=>this.#S()),this.#d.observe(this),this.#f=new IntersectionObserver(([e])=>{this.#c=e.isIntersecting,this.#C()}),this.#f.observe(this),document.addEventListener(`visibilitychange`,this.#m),this.#T(),this.#S())}disconnectedCallback(){cancelAnimationFrame(this.#s),this.#s=0,this.#d?.disconnect(),this.#f?.disconnect(),document.removeEventListener(`visibilitychange`,this.#m),this.#h&&this.removeEventListener(`pointermove`,this.#h),this.#g&&this.removeEventListener(`pointerdown`,this.#g),this.#_&&document.documentElement.removeEventListener(`pointerleave`,this.#_),this.#e.removeEventListener(`webglcontextlost`,this.#v),this.#e.removeEventListener(`webglcontextrestored`,this.#y)}attributeChangedCallback(){this.#t&&this.#r&&this.#x(!1)}#v=e=>{e.preventDefault(),this.#u=!0};#y=()=>{this.#u=!1,this.#b(),this.#S()};#b(){let n=this.#t,r=n.createProgram();for(let[i,a]of[[n.VERTEX_SHADER,e],[n.FRAGMENT_SHADER,t]]){let e=n.createShader(i);if(n.shaderSource(e,a),n.compileShader(e),!n.getShaderParameter(e,n.COMPILE_STATUS))return console.error(`thermal-flow:`,n.getShaderInfoLog(e)),!1;n.attachShader(r,e)}if(n.bindAttribLocation(r,0,`a`),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))return console.error(`thermal-flow:`,n.getProgramInfoLog(r)),!1;n.useProgram(r),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),this.#n=r,this.#r={};for(let e of i)this.#r[e]=n.getUniformLocation(r,e);return!0}#x(e){let t=this.#i,n=a(this.getAttribute(`palette`)),i=r[this.getAttribute(`shape`)]??0;e?(t.a=n,t.sa=i):(t.a=t.b,t.sa=t.sb,t.x=0),t.b=n,t.sb=i;let o=e=>{let t=parseFloat(this.getAttribute(e)??``);return Number.isFinite(t)?Math.max(0,t):1};this.#a=o(`speed`),this.#o=o(`grain`),this.#l?(t.x=1,this.#w()):this.#C()}#S(){let e=this.clientWidth<768?1.25:2,t=Math.min(window.devicePixelRatio||1,e),n=Math.max(1,Math.round(this.clientWidth*t)),r=Math.max(1,Math.round(this.clientHeight*t));(this.#e.width!==n||this.#e.height!==r)&&(this.#e.width=n,this.#e.height=r),this.#w(),this.#C()}#C(){if(this.#l||this.#s||!this.#c||document.hidden)return;let e=this.clientWidth<768?1e3/30:1e3/60,t=performance.now(),n=0,r=i=>{if(!this.#c||document.hidden||!this.isConnected)this.#s=0;else{if(i-n>=e){let e=Math.min(.05,(i-t)/1e3);t=i,n=i;let r=this.#i;r.t+=e*this.#a,r.x<1&&(r.x=Math.min(1,r.x+e/1.1)),r.pw+=(r.pwTarget-r.pw)*.08,r.m[0]+=(r.mTarget[0]-r.m[0])*.12,r.m[1]+=(r.mTarget[1]-r.m[1])*.12,this.#w()}this.#s=requestAnimationFrame(r)}};this.#s=requestAnimationFrame(r)}#w(){let e=this.#t,t=this.#r,n=this.#i,r=this.#e;!e||!t||this.#u||(e.viewport(0,0,r.width,r.height),e.uniform2f(t.R,r.width,r.height),e.uniform2f(t.M,n.m[0]*r.width,n.m[1]*r.height),e.uniform1f(t.T,n.t+20),e.uniform1f(t.X,n.x),e.uniform1f(t.PW,this.live&&!this.#l?n.pw:0),e.uniform1f(t.GN,this.#o),e.uniform1i(t.SA,n.sa),e.uniform1i(t.SB,n.sb),e.uniform3fv(t.CA,n.a),e.uniform3fv(t.CB,n.b),this.#p.fill(0),n.ripples.forEach((e,t)=>{this.#p.set([e[0]*r.width,e[1]*r.height,e[2]+20,+!this.#l],t*4)}),e.uniform4fv(t.K,this.#p),e.drawArrays(e.TRIANGLES,0,3))}#T(){if(!this.live)return;let e=e=>{let t=this.getBoundingClientRect();return[(e.clientX-t.left)/t.width,1-(e.clientY-t.top)/t.height]};this.#h=t=>{this.#i.mTarget=e(t),this.#i.pwTarget=1},this.#_=()=>{this.#i.pwTarget=0},this.#g=t=>{let n=e(t);n[0]<0||n[0]>1||n[1]<0||n[1]>1||(this.#i.pw<.05&&(this.#i.m=[...n]),this.#i.ripples[this.#i.ri%4]=[...n,this.#i.t],this.#i.ri+=1,this.#l&&this.#w())},this.addEventListener(`pointermove`,this.#h,{passive:!0}),this.addEventListener(`pointerdown`,this.#g,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,this.#_)}};customElements.get(`thermal-flow`)||customElements.define(`thermal-flow`,o);var s=0x6d9293c,c=`https://t.me/fortunategrandson`,l=`telegram_click`;function u(){document.addEventListener(`click`,e=>{e.target instanceof Element&&e.target.closest(`a[href^="${c}"]`)&&typeof window.ym==`function`&&window.ym(s,`reachGoal`,l)},{passive:!0})}u();
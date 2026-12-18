// Jedwab w czasie rzeczywistym (WebGL). Stan: kolor, polysk, fala, skupienie fald po prawej
(()=>{
const cv=document.getElementById('jedwab'),S=window.JEDWAB={r:.05,g:.18,b:.15,fala:1,polysk:1,prawa:0,puls:0};
const gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:/still|at=/.test(location.search)});
const css=()=>cv.style.background=`rgb(${S.r*255},${S.g*255},${S.b*255})`;
if(!gl){S.rysuj=css;return}
const fs=`precision highp float;uniform vec2 R;uniform float t,A,P,Q;uniform vec3 C;
float h(vec2 p){p=mat2(.86,-.5,.5,.86)*p;
vec2 q=p+.5*vec2(sin(p.y*1.5+t*.20),sin(p.x*1.1-t*.16));
q+=.26*vec2(sin(q.y*2.7-t*.14+1.3),cos(q.x*2.1+t*.12));
return sin(q.x*2.1+q.y*.6)*.55+sin(q.x*4.3-q.y*.9+2.)*.2+sin(q.x*8.1+q.y*1.7+t*.1)*.05;}
void main(){vec2 u=gl_FragCoord.xy/R,p=(gl_FragCoord.xy-.5*R)/R.y*2.4;
float a=A*mix(1.,smoothstep(.25,.95,u.x),Q);
float e=.012,H=h(p);vec2 d=vec2(h(p+vec2(e,0))-H,h(p+vec2(0,e))-H)/e;
vec3 n=normalize(vec3(-d*a*.62,1.));vec3 L=normalize(vec3(-.45,.62,.72)),V=normalize(L+vec3(0,0,1));
float df=dot(n,L),sp=pow(max(dot(n,V),0.),26.);
float k=smoothstep(.42,.72,dot(C,vec3(.3,.59,.11)));vec3 c=C*mix(.42+.82*df,.86+.2*df,k)+(C*.75+.08)*sp*P*mix(.42,.16,k)*a;
c*=1.-.16*dot(u-.5,u-.5)*2.;
c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)*.012;
gl_FragColor=vec4(c,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error('shader',gl.getShaderInfoLog(o));return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'v');gl.vertexAttribPointer(gl.getAttribLocation(pr,'v'),2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),u={R:U('R'),t:U('t'),A:U('A'),P:U('P'),Q:U('Q'),C:U('C')};
const size=()=>{const k=Math.min(1,1280/innerWidth);cv.width=innerWidth*k;cv.height=innerHeight*k;gl.viewport(0,0,cv.width,cv.height)};size();addEventListener('resize',size);
let czas=40;const stop=matchMedia('(prefers-reduced-motion: reduce)').matches;
S.rysuj=(dt=0)=>{czas+=stop?0:dt*(1+S.puls*5);gl.uniform2f(u.R,cv.width,cv.height);gl.uniform1f(u.t,czas);gl.uniform1f(u.A,S.fala+S.puls*.5);gl.uniform1f(u.P,S.polysk);gl.uniform1f(u.Q,S.prawa);gl.uniform3f(u.C,S.r,S.g,S.b);gl.drawArrays(gl.TRIANGLES,0,3)};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();S.rysuj=css});
})();

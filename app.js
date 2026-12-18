/* Sterowanie: strzalki / spacja / klik = dalej, strzalka w lewo = wstecz, F = pelny ekran, N = okno z tekstem */
(()=>{
gsap.registerPlugin(SplitText);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const par=new URLSearchParams(location.search),still=par.has('still'),at=par.get('at'),slow=matchMedia('(prefers-reduced-motion: reduce)').matches;
const kanal='BroadcastChannel' in window?new BroadcastChannel('wizerunek'):{postMessage(){}};
// jednoliterowe slowa nie zostaja na koncu wiersza
{const w=document.createTreeWalker($('#scena'),NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(n.data.trim())n.data=n.data.replace(/(^|[\s(„])([aiouwzAIOUWZ]) (?=\S)/g,'$1$2\u00a0')}

if(par.has('prowadzacy')){document.body.classList.add('notatki');let t0=0;
 const pokaz=i=>{const s=TEKST[i];if(!s)return;$('#kto').textContent=`${s.osoba} · slajd ${i+1} z ${TEKST.length}`;$('#tyt').textContent=s.title;const d=$('#tresc');d.textContent='';for(const x of s.notes.split('\n\n')){const p=document.createElement('p');p.textContent=x;if(x[0]==='[')p.className='klik';d.append(p)}$('#dalej').textContent=TEKST[i+1]?`Następny slajd: ${TEKST[i+1].title} (${TEKST[i+1].osoba})`:'To ostatni slajd.';if(i>0&&!t0)t0=Date.now();if(i===0)t0=0;scrollTo(0,0)};
 kanal.onmessage=e=>e.data.i!=null&&pokaz(e.data.i);kanal.postMessage({pytam:1});pokaz(0);
 setInterval(()=>{const s=t0?Math.floor((Date.now()-t0)/1000):0;$('#zegar').textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`},500);
 addEventListener('keydown',e=>{const k={ArrowRight:1,' ':1,PageDown:1,ArrowLeft:-1,PageUp:-1}[e.key];if(k){e.preventDefault();kanal.postMessage({ruch:k})}});return}

const scena=$('#scena'),dopasuj=()=>{const k=Math.min(innerWidth/1920,innerHeight/1080);scena.style.transform=`scale(${k}) translate(-50%,-50%)`};dopasuj();addEventListener('resize',dopasuj);
const PAD=44;$$('[data-g]').forEach(e=>{const [w,h]=G[e.dataset.g],k=e.dataset.w/w;e.src=`img/${e.dataset.g}.webp`;Object.assign(e.style,{left:e.dataset.x-PAD*k+'px',top:e.dataset.y-PAD*k+'px',width:(w+2*PAD)*k+'px',height:(h+2*PAD)*k+'px'})});
const J=JEDWAB;gsap.ticker.add((t,d)=>J.rysuj(Math.min(d,60)/1000));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const jedwab=(s,szybko)=>{const [h,f,p]=s.split(' '),[r,g,b]=hex(h);gsap.to(J,{r,g,b,fala:+f,polysk:+p,duration:szybko?0:1.5,ease:'power2.inOut',overwrite:'auto'});if(!szybko)gsap.fromTo(J,{puls:0},{puls:1,duration:.55,ease:'sine.out',yoyo:true,repeat:1,overwrite:false})};

const out='expo.out',tl=o=>gsap.timeline(o);
const szyj=(path,igla,dur,od=0,doo=1,ease='power2.inOut')=>{const L=path.getTotalLength(),o={v:od},f=()=>{const p=path.getPointAtLength(L*o.v),q=path.getPointAtLength(Math.min(L,L*o.v+3)),q0=path.getPointAtLength(Math.max(0,L*o.v-3));path.style.strokeDasharray=`${L*o.v} ${L}`;if(igla)igla.setAttribute('transform',`translate(${p.x},${p.y}) rotate(${Math.atan2(q.y-q0.y,q.x-q0.x)*180/Math.PI})`)};f();return gsap.to(o,{v:doo,duration:dur,ease,onUpdate:f})};
const wisi=(e,i=0)=>{gsap.set(e,{transformOrigin:'50% 6%'});return tl().from(e,{autoAlpha:0,y:-160,duration:.9,ease:out},0).fromTo(e,{rotation:i%2?11:-11},{rotation:0,duration:3.2,ease:'elastic.out(1.1,.28)'},.05)};
const spadaj=(els,t,pos=0)=>t.from(els,{autoAlpha:0,y:i=>-120-i*12,x:i=>(i%2?40:-40),rotation:i=>(i%2?9:-12),scale:1.14,duration:1.05,ease:out,stagger:.085},pos);
const wstep=s=>{const t=tl();const T=$$('[data-t]',s);if(T.length){const sp=SplitText.create(T,{type:'words',mask:'words',wordsClass:'sl'});sp.masks.forEach(m=>{m.style.padding='.12em .06em .22em';m.style.margin='-.12em -.06em -.22em'});t.from(sp.words,{yPercent:130,rotation:4,duration:1.1,ease:out,stagger:.07},.1)}const R=$$('[data-r]',s);if(R.length)t.from(R,{autoAlpha:0,y:34,duration:.9,ease:out,stagger:.12},.55);return t};
const lista=(s,t,pos)=>t.from($$('.lista>div',s),{autoAlpha:0,x:60,duration:.8,ease:out,stagger:.09},pos);
// podswietlanie wierszy tabeli
const rzedy=(s,ktore)=>{const c=$$('.siatka>div',s),n=4,w=r=>c.slice(r*n,r*n+n),ile=c.length/n;const t=wstep(s);for(let r=0;r<ile;r++)t.from(w(r),{autoAlpha:0,y:26,duration:.6,ease:out,stagger:.05},.35+r*.08);
 return{t,k:[...ktore.map((r,i)=>()=>{const a=tl();for(let q=1;q<ile;q++)a.to(w(q),{opacity:q===r?1:.42,duration:.45,ease:'power2.out'},0);a.to(w(r),{color:'#F4DDA9',duration:.45},0);if(i)a.to(w(ktore[i-1]),{clearProps:'color',duration:.01},0);return a})]}};
const zestaw=s=>{const t=wstep(s),[a,b]=s.dataset.dot.split(' ').map(Number);spadaj($$('.g',s),t,.15);t.from($$('.podpis',s),{autoAlpha:0,y:14,duration:.6,ease:out,stagger:.06},.8);lista(s,t,.55);t.from($('.skala',s),{autoAlpha:0,duration:.5},.2).fromTo($('.kropka',s),{x:a},{x:b,duration:1.3,ease:'power3.inOut'},.5);return{t}};

const SL={
cover:s=>{const t=wstep(s);t.add(szyj($('.nic',s),$('.igla',s),2.6),0).add(wisi($('.wisi',s)),.5);return{t}},
elementy:s=>{const t=wstep(s);t.add(szyj($('.nic',s),null,1.5),.1);$$('.metka',s).forEach((e,i)=>t.add(tl().from(e,{autoAlpha:0,y:-90,duration:.7,ease:out},0).fromTo(e,{rotation:i%2?-13:13},{rotation:[-1.5,1.2,-.8,1.6][i],duration:2.8,ease:'elastic.out(1,.3)'},0),.5+i*.16));return{t}},
wrazenie:s=>{gsap.set([$('.w2',s),$('.blysk',s),$('.w3',s)],{autoAlpha:0});const t=tl().from($('.w1',s),{autoAlpha:0,scale:.96,duration:1.4,ease:'power2.out'},.3);
 const l={v:0},e=$('.liczba',s);return{t,k:[()=>tl().to($('.w1',s),{autoAlpha:0,duration:.35}).set($('.blysk',s),{autoAlpha:1},'+=.7').set($('.blysk',s),{autoAlpha:0},'+=.1').to($('.w2',s),{autoAlpha:1,duration:.9},'+=.6'),
 ()=>tl().to($('.w2',s),{autoAlpha:0,duration:.35}).set($('.w3',s),{autoAlpha:1}).from($('.w3 h2',s),{autoAlpha:0,y:40,duration:.8,ease:out},'<').fromTo(e,{clipPath:'inset(-10% 100% -20% -5%)'},{clipPath:'inset(-10% -5% -20% -5%)',duration:1.1,ease:'power3.inOut'},'<').from($$('.w3r',s),{autoAlpha:0,y:36,duration:.8,ease:out,stagger:.1},'<.5')],js:[null,'#5A1522 1 .9']}},
poziomy:s=>{const t=wstep(s);t.from($$('.n',s),{autoAlpha:0,duration:.7,stagger:.06},.4);['.k1','.k2','.k3'].forEach((k,i)=>t.from($$(k,s),{autoAlpha:0,y:44,duration:.85,ease:out,stagger:.06},.5+i*.3));return{t}},
sytuacje:s=>{const t=wstep(s);t.add(szyj($('.nic',s),null,1.3),.1);$$('.wisi',s).forEach((e,i)=>t.add(wisi(e,i),.45+i*.22));t.from($$('.s3',s),{autoAlpha:0,y:34,duration:.8,ease:out,stagger:.2},.9);return{t}},
zarzad:zestaw,zespol:zestaw,integracja:zestaw,
garderoba:s=>rzedy(s,[1,2,3,4,5,6,7]),
kolor:s=>{const K=$$('.kol',s),P=$$('.probki div',s),H=$('h2',s);const znaki=K.map(k=>{const p=SplitText.create($('.nazwa',k),{type:'chars',mask:'chars'});p.masks.forEach(m=>{m.style.padding='.1em .05em .24em';m.style.margin='-.1em -.05em -.24em'});return p.chars});
 gsap.set(K.slice(1),{autoAlpha:0});gsap.set(P[0],{y:26,scale:1.14});const we=(i,t,p)=>t.from(znaki[i],{yPercent:135,duration:1.1,ease:out,stagger:.045},p).from($$('.mowi,.gdzie',K[i]),{autoAlpha:0,y:34,duration:.8,ease:out,stagger:.12},p+.35);
 const t=wstep(s);t.from(P,{autoAlpha:0,y:-120,duration:.8,ease:out,stagger:.07},.3);we(0,t,.35);
 return{t,k:[1,2,3,4,5].map(i=>()=>{const a=tl();a.to(znaki[i-1],{yPercent:-135,duration:.5,ease:'power3.in',stagger:.02},0).to($$('.mowi,.gdzie',K[i-1]),{autoAlpha:0,duration:.3},0).to(P[i-1],{y:0,scale:1,duration:.5,ease:out},0).to(P[i],{y:26,scale:1.14,duration:.7,ease:out},.1).to(H,{color:i===2||i===3?'#1C1A18':'#F6F1E7',duration:.6},.2).set(K[i],{autoAlpha:1},.45);we(i,a,.5);return a}),js:['#5C6367 1.2 1','#E9E3D6 .9 .5','#C2986A 1.1 .8','#671526 1.3 1.1','#124B3C 1.3 1.1']}},
proporcje:s=>{const A=$$('.pasy',s),Z=$$('.zest',s),t=wstep(s);gsap.set(Z.slice(1),{autoAlpha:0});gsap.set(A.slice(1),{autoAlpha:0});const pas=(i,tt,p)=>tt.fromTo($$('div',A[i]),{yPercent:j=>j%2?101:-101},{yPercent:0,duration:1.15,ease:'expo.inOut',stagger:.1},p);
 pas(0,t,.2);spadaj($$('.g',Z[0]),t,.7);t.from($('h3',Z[0]),{autoAlpha:0,duration:.6},1.2);
 return{t,k:[1,2].map(i=>()=>{const a=tl().set(A[i],{autoAlpha:1},0);pas(i,a,0);a.to(Z[i-1],{autoAlpha:0,x:80,duration:.4,ease:'power2.in'},0).set(Z[i],{autoAlpha:1},.45);spadaj($$('.g',Z[i]),a,.45);a.from($('h3',Z[i]),{autoAlpha:0,duration:.6},.9);return a}),js:['#DCCDB4 .6 .5','#C6CBB0 .6 .5']}},
przedstawianie:s=>{const t=wstep(s),[a,b]=$$('.wiz',s);t.from(b,{autoAlpha:0,y:120,rotation:8,duration:1.1,ease:out},.3).from(a,{autoAlpha:0,x:-420,rotation:-14,duration:1.2,ease:out},.65).to(a,{rotation:-2,duration:.4},1.5).to(b,{rotation:1.5,duration:.4},1.5).add(szyj($('.nic',s),null,.8),1.3);const q=SplitText.create($('.cyt',s),{type:'words'});t.from(q.words,{autoAlpha:0,y:18,duration:.6,ease:out,stagger:.06},1.3);lista(s,t,.8);return{t}},
savoir:s=>rzedy(s,[1,2,3,4,5]),
niedopasowanie:s=>{const b=$('#iskry',s);b.textContent='';for(let i=0;i<26;i++){const e=document.createElement('div');e.className='iskra';b.append(e);const z=()=>gsap.fromTo(e,{x:gsap.utils.random(40,1880),y:1110,opacity:0,scale:gsap.utils.random(.4,1.2)},{y:gsap.utils.random(120,700),x:'+='+gsap.utils.random(-140,140),opacity:gsap.utils.random(.5,1),duration:gsap.utils.random(3,7),ease:'sine.out',onComplete:()=>gsap.to(e,{opacity:0,duration:.6,onComplete:z})});if(!slow)gsap.delayedCall(i*.17,z)}
 gsap.set($$('.p2,.p2g,.p2t',s),{autoAlpha:0});const t=tl().from($('.p1',s),{autoAlpha:0,y:50,duration:.9,ease:out},.1);spadaj($$('.p1g .g',s),t,.2);t.from($$('.p1t>div',s),{autoAlpha:0,x:60,duration:.8,ease:out,stagger:.12},.7);
 return{t,k:[()=>{const a=tl().to($$('.p1g .g',s),{x:-500,y:-200,rotation:-25,autoAlpha:0,duration:.7,ease:'power2.in',stagger:.05},0).to($$('.p1,.p1t',s),{autoAlpha:0,duration:.35},0).set($$('.p2,.p2g,.p2t',s),{autoAlpha:1},.6).fromTo($('.p2',s),{y:50,opacity:0},{y:0,opacity:1,duration:.9,ease:out},.6);spadaj($$('.p2g .g',s),a,.6);a.from($$('.p2t>div',s),{autoAlpha:0,x:60,duration:.8,ease:out,stagger:.12},.9);return a}],js:['#3C4A2C .8 .8']}},
online:s=>{const q=c=>$$(c,s),W=q('.wiersz');gsap.set(q('.ok,.k-porzadek,.k-swiatlo,.k-cialo-ok,.k-kol-ok,.k-usta-ok,.k-mik-ok'),{autoAlpha:0});gsap.set(q('.k-osoba'),{svgOrigin:'500 400',scale:1.5,y:-70});
 const t=wstep(s);t.from('#kadr',{autoAlpha:0,y:80,scale:.96,duration:1,ease:out},.2).from(W,{autoAlpha:0,x:60,duration:.8,ease:out,stagger:.1},.5);
 const w=(i,a)=>a.to($('.zle',W[i]),{autoAlpha:0,x:-30,duration:.35,ease:'power2.in'},0).fromTo($('.ok',W[i]),{autoAlpha:0,x:30},{autoAlpha:1,x:0,duration:.6,ease:out},.3).to($('h3',W[i]),{color:'#7A5A1E',duration:.4},.3);
 const zm=(a,z,n)=>a.to(q(z),{autoAlpha:0,duration:.6},.1).to(q(n),{autoAlpha:1,duration:.7},.25);
 return{t,k:[()=>w(0,tl().to(q('.k-osoba'),{scale:1,y:30,duration:1.2,ease:'power3.inOut'},0)),()=>{const a=w(1,tl());a.to(q('.k-balagan'),{y:360,autoAlpha:0,duration:.8,ease:'power2.in'},0).fromTo(q('.k-porzadek'),{y:-60,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,ease:out},.6);return a},
 ()=>w(2,tl().to(q('.k-okno'),{x:-760,autoAlpha:0,duration:1,ease:'power3.inOut'},0).to(q('.k-cien'),{autoAlpha:0,duration:1.1},.2).to(q('.k-swiatlo'),{autoAlpha:1,duration:1.1},.4)),
 ()=>zm(w(3,tl()),'.k-cialo-zle,.k-kol-zle','.k-cialo-ok,.k-kol-ok'),()=>zm(w(4,tl()),'.k-mik-zle,.k-usta-zle','.k-mik-ok,.k-usta-ok')]}},
roznorodnosc:s=>{const t=wstep(s),m=$$('.m3',s).reverse(),p=$$('.m4',s);lista(s,t,.3);m.forEach((e,j)=>t.from(e,{autoAlpha:0,x:120,y:-50,rotation:6,duration:1.2,ease:out},1.1+j*1.15).from(p[j],{autoAlpha:0,y:24,duration:.7,ease:out},1.55+j*1.15));return{t}},
wnioski:s=>{const t=wstep(s),p=$('.nic',s),ig=$('.igla',s),B=$$('.guziki use',s),Z=$$('.zasada',s),L=p.getTotalLength();const ud=[300,440,580,720,860].map(y=>{let a=0;for(let l=0;l<L;l+=2)if(p.getPointAtLength(l).y>=y){a=l/L;break}return a});
 gsap.set(Z,{autoAlpha:0});t.from(B,{autoAlpha:0,scale:.6,transformOrigin:'50% 50%',duration:.7,ease:'back.out(2)',stagger:.08},.4);
 let pop=0;const st=ud.map((u,i)=>[i?ud[i-1]:0,u]);t.add(szyj(p,ig,.9,0,.02),.3);
 return{t,k:st.map(([a,b],i)=>()=>tl().add(szyj(p,ig,.9,i?a:.02,b),0).to(B[i],{scale:1.22,transformOrigin:'50% 50%',duration:.2,yoyo:true,repeat:1,ease:'power2.out'},.75).fromTo(Z[i],{autoAlpha:0,x:-40,clipPath:'inset(-20% 100% -30% 0%)'},{autoAlpha:1,x:0,clipPath:'inset(-20% -5% -30% 0%)',duration:.9,ease:'power3.out'},.6)).concat(()=>tl().add(szyj(p,ig,2,ud[4],1),0))}},
koniec:s=>{const t=wstep(s);t.add(szyj($('.nic',s),$('.igla',s),3),.3);return{t}}};

const sek=$$('section');let i=-1,ctx,akt={},krok=0,tla=[];
const kolorKroku=n=>{const js=akt.js||[];for(let q=n-1;q>=0;q--)if(js[q])return js[q];return sek[i].dataset.s};
function idz(n,koniec=false,szybko=false){if(n<0||n>=sek.length||n===i)return;
 const stary=sek[i],sctx=ctx;if(akt.t)akt.t.progress(1);
 const wejdz=()=>{blok=false;if(sctx)sctx.revert();if(stary){stary.style.visibility='hidden';gsap.set(stary,{clearProps:'opacity,transform'})}
  i=n;krok=0;const s=sek[i];s.style.visibility='visible';let b;ctx=gsap.context(()=>{b=SL[s.id](s)},s);akt={t:b.t,k:b.k||[],js:b.js,g:[]};
  if(koniec){akt.t.progress(1);akt.k.forEach(()=>dalej(true))}else if(slow||still)akt.t.progress(1);
  jedwab(kolorKroku(krok),szybko);history.replaceState(null,'',location.search+'#'+(i+1));kanal.postMessage({i});
  gsap.to('#postep',{scaleX:(i+1)/sek.length,duration:.6,ease:out});blok=false};
 if(stary&&!szybko){blok=true;gsap.to(stary,{opacity:0,y:n>i?-50:50,duration:.38,ease:'power2.in',onComplete:wejdz})}else wejdz();}
let blok=false;
function dalej(cicho){if(blok)return;if(akt.t&&akt.t.progress()<1)akt.t.progress(1);
 if(krok<akt.k.length){const p=akt.g[krok-1];if(p)p.progress(1);let a=akt.g[krok];if(!a){ctx.add(()=>{a=akt.k[akt.g.length]()});akt.g[krok]=a}else a.play(0);krok++;if(cicho===true||slow)a.progress(1);else jedwabKrok();}
 else if(cicho!==true)idz(i+1)}
const jedwabKrok=()=>{if(akt.js)jedwab(kolorKroku(krok))};
function wstecz(){if(blok)return;if(krok>0){krok--;const a=akt.g[krok];a.progress(0).pause();jedwabKrok()}else idz(i-1,true)}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(['ArrowRight','ArrowDown',' ','PageDown','Enter'].includes(k)){e.preventDefault();dalej()}else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){e.preventDefault();wstecz()}else if(k==='Home')idz(0);else if(k==='End')idz(sek.length-1);else if(k==='f'||k==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}else if(k==='n'||k==='N')open(location.pathname+'?prowadzacy','notatki','width=900,height=900')});
addEventListener('click',()=>dalej());
let mt;addEventListener('mousemove',()=>{document.body.classList.add('mysz');clearTimeout(mt);mt=setTimeout(()=>document.body.classList.remove('mysz'),1500)});
kanal.onmessage=e=>{if(e.data.pytam)kanal.postMessage({i});if(e.data.ruch)e.data.ruch>0?dalej():wstecz()};
const [a,b]=(location.hash.slice(1)||'1').split('.').map(Number);
const gotowe=Promise.all([document.fonts.load('500 80px Bodoni','ąż'),document.fonts.load('500 80px Bodoni','a'),document.fonts.load('italic 500 80px Bodoni','ąa'),document.fonts.load('400 30px Hanken','ąa')]).catch(()=>{});
gotowe.then(()=>{idz((a||1)-1,false,true);if(still||at){gsap.ticker.lagSmoothing(0);for(let q=0;q<(b||0);q++)dalej(true);if(akt.js)jedwab(kolorKroku(krok),true);if(at){if(b){const g=akt.g[b-1];g.pause(+at)}else akt.t.pause(+at)}}});
})();

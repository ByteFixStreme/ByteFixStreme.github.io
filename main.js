/* ByteFix Streme — núcleo compartido: navegación, transiciones, color por página, cursor, scroll. */
window.BF=window.BF||{};
(function(){
const WA='https://wa.me/593992353948?text=';
// [archivo, nombre, color, ¿existe?]  → true = la página existe
const PAGES=[['index','Inicio','#2DE2C9',true],['servicios','Servicios','#7C5CFF',true],['licencias','Licencias','#F5B84B',true],['hardware','Hardware','#3AA7FF',true],['recuperacion','Recuperación','#3DFF9A',true],['proceso','Proceso','#FF4FD8',true],['contacto','Contacto','#2DE2C9',true]];
const ready=PAGES.filter(p=>p[3]),page=document.body.dataset.page,cur=PAGES.find(p=>p[0]===page);
const nx=ready[(ready.indexOf(ready.find(p=>p[0]===page))+1)%ready.length];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
BF.WA=WA;BF.accent=cur[2];
BF.setAccent=h=>{document.documentElement.style.setProperty('--accent',h);BF.accent=h;BF.onAccent&&BF.onAccent(h)};
const prev=sessionStorage.getItem('bf-acc')||cur[2];BF.setAccent(prev);
document.body.insertAdjacentHTML('afterbegin',`<div id="bar"></div><div class="cv"></div><div class="cur"></div><nav><a class="logo d" href="./index.html"><b></b>ByteFix Streme</a><ul class="links">${ready.map(p=>`<li><a href="./${p[0]}.html" class="${p[0]===page?'on':''}">${p[1]}</a></li>`).join('')}</ul><button class="bg" aria-label="Abrir menú">☰</button></nav><div class="grid-bg"></div>`);
document.querySelector('.bg').onclick=()=>document.querySelector('nav').classList.toggle('open');
const main=document.querySelector('main');
main.insertAdjacentHTML('beforeend',`<section class="sec"><a class="next card" href="./${nx[0]}.html"><span class="m" style="color:var(--accent)">Siguiente destino</span><h2 class="d">${nx[1]} →</h2></a></section>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="acts"><a class="btn p mag" href="${WA}¡Hola!%20Vi%20tu%20web%20ByteFix%20Streme%20y%20quiero%20más%20info" target="_blank" rel="noopener">💬 WhatsApp</a><a class="btn g mag" href="https://newsolutions1.github.io/NexSolutions1.github.io/" target="_blank" rel="noopener">🌐 Página alterna</a></div><p>© 2025 ByteFix Streme — Soluciones tecnológicas con calidad y confianza</p><p class="m">Founder CEO — L G · CEO — Hector P</p></footer><a class="wa" href="${WA}¡Hola!%20Vi%20tu%20web%20ByteFix%20Streme%20y%20quiero%20más%20info" target="_blank" rel="noopener" aria-label="WhatsApp">💬</a>`);
// enlaces data-go: van a la página si existe, si no a WhatsApp
document.querySelectorAll('[data-go]').forEach(a=>{const p=ready.find(x=>x[0]===a.dataset.go);if(p)a.href=`./${p[0]}.html`;else{a.href=WA+'¡Hola!%20Quiero%20info%20de%20'+a.dataset.go;a.target='_blank'}});
// Cambio de color suave desde la página anterior
const o={t:0},a=rgb(prev),b=rgb(cur[2]);
gsap.to(o,{t:1,duration:1.4,ease:'power2.out',onUpdate(){BF.setAccent('#'+a.map((v,i)=>Math.round(v+(b[i]-v)*o.t).toString(16).padStart(2,'0')).join(''))}});
// Transición de salida/entrada (cortina con líneas de escaneo)
const cv=document.querySelector('.cv'),root=document.documentElement;
if(root.classList.contains('tr')){gsap.fromTo(cv,{clipPath:'inset(0% 0% 0% 0%)'},{clipPath:'inset(0% 0% 100% 0%)',duration:.9,delay:.1,ease:'power4.inOut',onComplete:()=>{root.classList.remove('tr');sessionStorage.removeItem('bf-t')}})}
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="./"]');if(!l||l.target||e.metaKey||e.ctrlKey)return;e.preventDefault();
const to=PAGES.find(p=>l.getAttribute('href')==`./${p[0]}.html`),c=to?to[2]:BF.accent;
sessionStorage.setItem('bf-t',c);sessionStorage.setItem('bf-acc',BF.accent);cv.style.setProperty('--cvc',c);
gsap.fromTo(cv,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.6,ease:'power3.in',onComplete:()=>location.href=l.href})});
addEventListener('pageshow',e=>{if(e.persisted){root.classList.remove('tr');gsap.set(cv,{clipPath:'inset(100% 0% 0% 0%)'})}});
// Pantalla "booting" solo la primera visita
BF.booted=new Promise(res=>{if(sessionStorage.getItem('bf-boot')||matchMedia('(prefers-reduced-motion:reduce)').matches||root.classList.contains('tr'))return res();
document.body.insertAdjacentHTML('afterbegin','<div id="boot" class="m"><div><p>&gt; bytefix_os v2.0</p><p>&gt; cargando módulos...</p><i></i></div></div>');
sessionStorage.setItem('bf-boot',1);requestAnimationFrame(()=>document.querySelector('#boot i').style.width='100%');
setTimeout(()=>{document.getElementById('boot').classList.add('off');res()},1500)});
// Scroll suave + progreso + revelado
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const L=BF.L=new Lenis();L.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>L.raf(t*1000));gsap.ticker.lagSmoothing(0)}
ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{BF.prog=s.progress;document.getElementById('bar').style.transform=`scaleX(${s.progress})`}});
document.querySelectorAll('.rv').forEach(el=>gsap.to(el,{opacity:1,y:0,filter:'blur(0px)',duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
// Título letra por letra
BF.splitTitle=h=>{(function s(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{const e=document.createElement('span');e.className='ch';e.innerHTML=ch===' '?'&nbsp;':ch;f.appendChild(e)});c.replaceWith(f)}else if(c.nodeName!=='BR')s(c)})})(h);BF.booted.then(()=>gsap.to(h.querySelectorAll('.ch'),{opacity:1,y:0,rotateX:0,stagger:.025,duration:.7,ease:'back.out(1.6)'}))};
// Terminal con efecto typewriter
BF.type=async(el,lines)=>{let t='';for(const l of lines){for(const c of l){t+=c;el.innerHTML=t+'<span class="cursor"></span>';await new Promise(r=>setTimeout(r,22))}t+='\n';await new Promise(r=>setTimeout(r,260))}el.innerHTML=t+'<span class="cursor"></span>'};
// Cursor, tilt 3D e imanes
const cu=document.querySelector('.cur');addEventListener('mousemove',e=>gsap.to(cu,{x:e.clientX,y:e.clientY,duration:.2}));
document.addEventListener('mouseover',e=>cu.classList.toggle('h',!!e.target.closest('a,button,.card,select')));
document.querySelectorAll('.card').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ry',(x-.5)*8+'deg');c.style.setProperty('--rx',(.5-y)*8+'deg');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});c.addEventListener('mouseleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
document.querySelectorAll('.mag').forEach(m=>{m.addEventListener('mousemove',e=>{const r=m.getBoundingClientRect();gsap.to(m,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.35,duration:.3})});m.addEventListener('mouseleave',()=>gsap.to(m,{x:0,y:0,duration:.5,ease:'elastic.out(1,.5)'}))});
// Indicador lateral de sección + anclas con scroll suave
const secs=[...document.querySelectorAll('main section[id]')];
if(secs.length>1){const ul=document.createElement('ul');ul.className='dots';ul.setAttribute('aria-label','Secciones');secs.forEach(s=>{const n=s.dataset.l||s.id,li=document.createElement('li');li.innerHTML=`<a href="#${s.id}" aria-label="${n}"><span>${n}</span></a>`;ul.appendChild(li);ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',toggleClass:{targets:li,className:'on'}})});document.body.appendChild(ul)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href')==='#')return;const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();BF.L?BF.L.scrollTo(t,{offset:-70}):t.scrollIntoView({behavior:'smooth'})});
// Easter egg: código Konami → modo turbo
const kk=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];let ki=0;
addEventListener('keydown',e=>{ki=(e.key.toLowerCase()===kk[ki].toLowerCase())?ki+1:(e.key===kk[0]?1:0);if(ki===kk.length){ki=0;BF.turbo=!BF.turbo;BF.rainbow=BF.turbo;document.body.classList.toggle('turbo',BF.turbo);
const t=document.createElement('div');t.className='toast m';t.textContent=BF.turbo?'> MODO TURBO activado':'> modo turbo desactivado';document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}});
})();

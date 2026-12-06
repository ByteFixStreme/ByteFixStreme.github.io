/* ByteFix Streme — widgets interactivos. Cada bloque se activa solo si su contenedor existe en la página. */
(function(){const BF=window.BF,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa=t=>BF.WA+encodeURIComponent(t);
// Filtros animados (GSAP Flip si está disponible)
const fb=$$('#filters button');if(fb.length){const cards=$$('#cat .card');
fb.forEach(b=>b.onclick=()=>{fb.forEach(x=>x.classList.toggle('on',x===b));const k=b.dataset.f,run=()=>cards.forEach(c=>c.style.display=(k==='all'||c.dataset.cat===k)?'':'none');
if(window.Flip&&!RM){const st=Flip.getState(cards);run();Flip.from(st,{duration:.55,ease:'power2.inOut',absolute:true,onEnter:e=>gsap.fromTo(e,{opacity:0,scale:.85},{opacity:1,scale:1,duration:.4}),onLeave:e=>gsap.to(e,{opacity:0,scale:.85,duration:.3})})}else run()})}
// Acordeón FAQ
$$('#faq .q').forEach(q=>q.onclick=()=>{const a=q.nextElementSibling,o=q.getAttribute('aria-expanded')==='true';q.setAttribute('aria-expanded',String(!o));a.setAttribute('aria-hidden',String(o));gsap.to(a,{height:o?0:'auto',duration:RM?0:.4,ease:'power2.out'})});
// Diagnóstico interactivo
const qz=$('#quiz');if(qz){
const S=[['Está lento','lento'],['Se calienta o hace ruido','calor'],['No enciende','off'],['Ventanas raras o posible virus','virus'],['Perdí archivos','datos'],['Windows u Office pide activación','lic']];
const R={lento:{L:['Mantenimiento de laptop','desde $10','Limpieza interna, pasta térmica y optimización.'],P:['Mantenimiento de PC','desde $12','Diagnóstico, eliminación de virus y actualización.']},
calor:{L:['Mantenimiento de laptop','desde $10','Limpieza interna y cambio de pasta térmica.'],P:['Mantenimiento de PC','desde $12','Diagnóstico y actualización de componentes.']},
off:{L:['Diagnóstico del equipo','Cotizar por WhatsApp','Revisamos el equipo y te decimos qué necesita.'],P:['Diagnóstico del equipo','Cotizar por WhatsApp','El mantenimiento de PC (desde $12) incluye diagnóstico.']},
virus:{A:['Antivirus y seguridad','desde $9','Protección y limpieza del equipo.']},datos:{A:['Recuperación de datos','desde $5','Discos duros, USB y tarjetas de memoria.']},lic:{A:['Licencias originales','desde $7','Office temporal $8, permanente $12, Windows 10/11 Pro $7.']}};
const view=qz.querySelector('.view');let sym;
const start=()=>{view.innerHTML='<div class="step">Paso 1</div><h3 class="d">¿Qué le pasa a tu equipo?</h3><div class="opts"></div>';const o=view.querySelector('.opts');S.forEach(([t,k])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{sym=[t,k];R[k].A?res('A'):eq()};o.appendChild(b)});anim()};
const eq=()=>{view.innerHTML='<div class="step">Paso 2</div><h3 class="d">¿Qué tipo de equipo es?</h3><div class="opts"></div>';const o=view.querySelector('.opts');[['Laptop','L'],['PC de escritorio','P']].forEach(([t,k])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>res(k,t);o.appendChild(b)});anim()};
const res=(k,e)=>{const r=R[sym[1]][k];view.innerHTML=`<div class="step">Recomendado</div><h3 class="d">${r[0]}</h3><div class="pr">${r[1]}</div><p>${r[2]}</p><a class="btn p mag" target="_blank" rel="noopener">💬 Pedir por WhatsApp</a><br><button class="reset">Empezar de nuevo</button>`;
view.querySelector('a').href=wa(`¡Hola ByteFix Streme! Diagnóstico web: "${sym[0]}"${e?' ('+e+')':''}. Me interesa: ${r[0]}.`);view.querySelector('.reset').onclick=start;anim()};
const anim=()=>!RM&&gsap.from(view.children,{opacity:0,y:14,stagger:.06,duration:.4});start()}
// Monitor de sistema simulado (datos ilustrativos)
const mon=$('#mon');if(mon){const c=mon.getContext('2d'),W=mon.width,H=mon.height,L=[['CPU',.35,.5],['RAM',.55,.2],['TEMP',.4,.25],['DISCO',.25,.6]],hist=L.map(()=>Array(120).fill(.3));let vis=true,t=0;
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(mon);
(function f(){requestAnimationFrame(f);if(!vis||document.hidden)return;t+=.03;const ac=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#2DE2C9';
c.clearRect(0,0,W,H);L.forEach(([n,b,a],i)=>{const h=hist[i],v=Math.max(.05,Math.min(.97,b+Math.sin(t*(1+i*.4))*a*.5+Math.sin(t*3.1+i)*.06));h.push(v);h.shift();const y0=i*(H/4),lh=H/4-10;
c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,y0+4,W,lh);c.strokeStyle=ac;c.lineWidth=2;c.beginPath();h.forEach((p,x)=>{const X=x/119*W,Y=y0+4+lh*(1-p);x?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke();
c.fillStyle=ac;c.font='600 14px JetBrains Mono,monospace';c.fillText(n,12,y0+22);c.textAlign='right';c.fillText(n==='TEMP'?Math.round(35+v*50)+'°C':Math.round(v*100)+'%',W-12,y0+22);c.textAlign='left'})})()}
// Comparador antes/después
const cmp=$('#cmp');if(cmp){const r=cmp.querySelector('input');r.oninput=()=>cmp.style.setProperty('--p',r.value+'%');
$$('#cmp .bar i').forEach(i=>gsap.from(i,{scaleX:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:cmp,start:'top 80%'}}))}
// Calculadora de ahorro (solo con el precio que escribe el usuario)
const calc=$('#calc');if(calc){const s=$('#cl'),p=$('#cp'),o=$('#co'),u=()=>{const mine=+s.value,other=parseFloat(p.value);
if(!(other>0)){o.innerHTML='Escribe el precio de la licencia nueva que viste en otra tienda.';return}
const d=other-mine;o.innerHTML=d>0?`Ahorras <b>$${d.toFixed(2)}</b> frente a $${other.toFixed(2)}.`:`Con ese precio no hay ahorro. Cotiza por WhatsApp y lo revisamos.`};
s.onchange=p.oninput=u;u()}
// Línea de tiempo
const tl=$('.tl');if(tl){gsap.to('.tl>i',{scaleY:1,ease:'none',scrollTrigger:{trigger:tl,start:'top 65%',end:'bottom 65%',scrub:true}});
$$('.tl .step').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 70%',onEnter:()=>s.classList.add('on'),onLeaveBack:()=>s.classList.remove('on')}))}
// Formulario de contacto → WhatsApp
const wf=$('#wf');if(wf){const go=$('#wfs'),n=$('#fn'),sv=$('#fs'),m=$('#fm');const u=()=>{go.href=wa(`¡Hola ByteFix Streme! Soy ${n.value||'[nombre]'}. Servicio: ${sv.value}.${m.value?'\n'+m.value:''}`)};[n,sv,m].forEach(e=>e.oninput=u);u();
go.onclick=e=>{if(!n.value.trim()){e.preventDefault();n.focus();n.setAttribute('aria-invalid','true')}}}
// Contadores: solo animan si data-count tiene una cifra real
$$('[data-count]').forEach(el=>{const v=parseFloat(el.dataset.count);if(!(v>0))return;const o={n:0};gsap.to(o,{n:v,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%'},onUpdate:()=>el.textContent=Math.round(o.n).toLocaleString('es-EC')})});
// Efecto decode/glitch al pasar el cursor
if(!RM)$$('.card h3').forEach(h=>{const o=h.textContent,ch='01<>/{}#$%';let k;h.addEventListener('mouseenter',()=>{clearInterval(k);let n=0;k=setInterval(()=>{h.textContent=[...o].map((c,i)=>i<n||c===' '?c:ch[Math.random()*ch.length|0]).join('');if(++n>o.length){clearInterval(k);h.textContent=o}},28)})});
})();

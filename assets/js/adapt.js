/* ByteFix Streme — perfil de rendimiento y navegación accesible. Cargar DESPUÉS de las librerías CDN y ANTES de main.js. */
(function(){const d=document.documentElement,n=navigator,c=n.connection||{},mq=q=>matchMedia(q).matches;
const RM=mq('(prefers-reduced-motion:reduce)'),coarse=mq('(pointer:coarse)'),hover=mq('(hover:hover)')&&!coarse,
slow=!!c.saveData||mq('(prefers-reduced-data:reduce)')||/^(slow-2g|2g|3g)$/.test(c.effectiveType||''),
cores=n.hardwareConcurrency||4,mem=n.deviceMemory||4,dpr=devicePixelRatio||1;
let sc=(cores>=8?2:cores>=4?1:0)+(mem>=8?2:mem>=4?1:0)+(innerWidth>=1024&&!coarse?1:0)-(coarse&&dpr>2.5?1:0);
let tier=sc>=4?'high':sc>=2?'mid':'low';if(slow)tier='low';
const q=new URLSearchParams(location.search).get('perf');if(q)tier={low:'low',mid:'mid',medium:'mid',high:'high'}[q]||tier;
const T={high:{k:1,pk:1,pr:1.75,fps:0},mid:{k:.6,pk:.7,pr:1.5,fps:45},low:{k:.25,pk:.45,pr:1,fps:30}}[tier];
if(coarse&&tier==='mid'){T.pr=1.25;T.fps=30;T.pk=.55}
window.BFP=Object.assign({tier,rm:RM,slow,coarse,hover},T);
d.dataset.perf=tier;d.classList.toggle('touch',coarse);d.classList.toggle('hov',hover);
if(coarse||tier==='low')window.Lenis=null; /* scroll nativo en táctil / perfil bajo */
try{window.ScrollTrigger&&ScrollTrigger.config({ignoreMobileResize:true})}catch(e){}
addEventListener('DOMContentLoaded',()=>{
const m=document.querySelector('main');if(m){m.id=m.id||'main';m.tabIndex=-1;document.body.insertAdjacentHTML('afterbegin','<a class="skip" href="#main">Saltar al contenido</a>')}
const nav=document.querySelector('nav'),bg=nav&&nav.querySelector('.bg'),lk=nav&&nav.querySelector('.links');if(!nav)return;
if(bg&&lk){lk.id='menu';bg.setAttribute('aria-controls','menu');bg.setAttribute('aria-expanded','false');
const set=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');bg.textContent=o?'✕':'☰'};
bg.addEventListener('click',e=>{e.stopPropagation();set(!nav.classList.contains('open'))});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target))set(false)});
lk.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
addEventListener('resize',()=>{if(innerWidth>880)set(false)});
nav.addEventListener('keydown',e=>{if(!nav.classList.contains('open'))return;
if(e.key==='Escape'){set(false);bg.focus()}
if(e.key==='Tab'){const f=[...nav.querySelectorAll('a,button')].filter(x=>x.offsetParent),a=f[0],z=f[f.length-1];
if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}})}
let t=0;addEventListener('scroll',()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;nav.classList.toggle('sm',scrollY>40)})},{passive:true});
});})();

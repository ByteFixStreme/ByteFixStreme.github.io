/* ByteFix Streme — perfil de rendimiento + navegación accesible. Debe cargarse ANTES de main.js y scene.js. */
(function(){const d=document.documentElement,n=navigator,c=n.connection||{},mq=q=>matchMedia(q).matches;
const RM=mq('(prefers-reduced-motion:reduce)'),coarse=mq('(pointer:coarse)'),
SD=!!c.saveData||mq('(prefers-reduced-data:reduce)')||/^(slow-)?2g$/.test(c.effectiveType||''),
cores=n.hardwareConcurrency||4,mem=n.deviceMemory||4,dpr=devicePixelRatio||1;
let sc=(cores>=8?2:cores>=4?1:0)+(mem>=8?2:mem>=4?1:0)+(innerWidth>=1024&&!coarse?1:0)-(coarse&&dpr>2.5?1:0);
let tier=sc>=4?'high':sc>=2?'mid':'low';if(RM||SD)tier='low';
const P=window.BFP={tier,rm:RM,saveData:SD,coarse,static:RM||SD,k:{high:1,mid:.55,low:.2}[tier],pr:{high:1.75,mid:1.5,low:1}[tier]};
d.dataset.perf=tier;d.classList.toggle('touch',coarse);
if(tier==='low'||coarse)window.Lenis=null; /* scroll nativo en táctil y equipos modestos */
addEventListener('DOMContentLoaded',()=>{
const nav=document.querySelector('nav'),bg=nav&&nav.querySelector('.bg'),lk=nav&&nav.querySelector('.links');if(!nav)return;
if(bg){lk.id='menu';bg.setAttribute('aria-controls','menu');bg.setAttribute('aria-expanded','false');
const set=o=>{nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');bg.textContent=o?'✕':'☰'};
bg.addEventListener('click',e=>{e.stopPropagation();set(!nav.classList.contains('open'))});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target))set(false)});
lk.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
addEventListener('resize',()=>{if(innerWidth>1099)set(false)});
nav.addEventListener('keydown',e=>{if(!nav.classList.contains('open'))return;
if(e.key==='Escape'){set(false);bg.focus()}
if(e.key==='Tab'){const f=[...nav.querySelectorAll('a,button')].filter(x=>x.offsetParent),a=f[0],z=f[f.length-1];
if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}})}
let t=0;addEventListener('scroll',()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;nav.classList.toggle('sm',scrollY>40)})},{passive:true});
});})();

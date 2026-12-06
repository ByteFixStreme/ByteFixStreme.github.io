/* ByteFix Streme — terminal clicable. Comandos: help, servicios, precios, licencias, hardware, datos, contacto, clear */
(function(){const BF=window.BF,box=document.getElementById('term');if(!box)return;
const out=box.querySelector('.out'),inp=box.querySelector('input'),wa='https://wa.me/593992353948';
const CMD={
help:'Comandos: servicios · precios · licencias · hardware · datos · contacto · clear',
servicios:'Licencias · Ensamblaje de PC · Mantenimiento de laptop y PC · Antivirus y seguridad · Recuperación de datos',
precios:'Office Temporal $8 · Office Permanente $12 · Windows 10/11 Pro $7\nEnsamblaje de PC desde $17 · Mant. laptop desde $10 · Mant. PC desde $12\nAntivirus desde $9 · Recuperación de datos desde $5',
licencias:'Office (temporal o permanente) y Windows 10/11 Pro, originales. Más en licencias.html',
hardware:'Ensamblaje desde $17 (Office y Windows gratis al ensamblar con nosotros). Más en hardware.html',
datos:'Recuperación de discos duros, USB y tarjetas de memoria desde $5. Más en recuperacion.html',
contacto:'WhatsApp: '+wa+'  ·  contacto.html'};
let busy=Promise.resolve();
const typeLine=(txt)=>busy=busy.then(async()=>{const d=document.createElement('div');out.appendChild(d);for(const c of txt){d.textContent+=c;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)await new Promise(r=>setTimeout(r,8))}out.scrollTop=out.scrollHeight});
const run=raw=>{const c=raw.trim().toLowerCase();if(!c)return;const e=document.createElement('div');e.style.color='var(--text)';e.textContent='> '+c;out.appendChild(e);
if(c==='clear'){out.textContent='';return}typeLine(CMD[c]||`comando "${c}" no reconocido. Escribe help.`)};
inp.addEventListener('keydown',e=>{if(e.key==='Enter'){run(inp.value);inp.value=''}});
box.parentNode.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>run(b.textContent));
typeLine('ByteFix terminal — escribe "help" o toca un comando.');
})();

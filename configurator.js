/* ByteFix Streme — configurador de PC gamer. Cambia la torre 3D en vivo y arma el mensaje de WhatsApp. Sin precios inventados: se cotiza por WhatsApp. */
(function(){const BF=window.BF,$=i=>document.getElementById(i);if(!$('send'))return;let col='Color del tema';
function upd(){BF.sc&&BF.sc.set({ram:+$('ram').value,gpu:$('gpu').value});
const txt=`Uso: ${$('u').value}\nProcesador: ${$('cpu').value}\nGráfica: ${$('gpu').selectedOptions[0].text}\nRAM: ${$('ram').selectedOptions[0].text}\nAlmacenamiento: ${$('sto').value}\nRGB: ${col}`;
$('sum').textContent='> resumen_pc.txt\n'+txt+'\n\nPrecio: cotizar por WhatsApp';$('send').href=BF.WA+encodeURIComponent('¡Hola ByteFix Streme! Quiero cotizar una PC:\n'+txt)}
['u','cpu','gpu','ram','sto'].forEach(i=>$(i).onchange=upd);
const sw=$('sw');[['#2DE2C9','Turquesa'],['#7C5CFF','Violeta'],['#F5B84B','Ámbar'],['#3AA7FF','Azul'],['#FF4FD8','Magenta'],['#3DFF9A','Verde']].forEach(([c,n])=>{const b=document.createElement('button');b.style.setProperty('--c',c);b.setAttribute('aria-label','Color '+n);b.onclick=()=>{BF.rainbow=false;BF.setAccent(c);col=n;upd()};sw.appendChild(b)});
const rb=document.createElement('button');rb.className='rb';rb.setAttribute('aria-label','Arcoíris');rb.onclick=()=>{BF.rainbow=true;col='Arcoíris';upd()};sw.appendChild(rb);upd();
})();

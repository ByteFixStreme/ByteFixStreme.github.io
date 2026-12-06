/* ByteFix Streme — capa navideña: nieve (canvas 3 capas), luces, ramas con péndulo, árbol, muñeco, destellos. */
(function(){
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,MOB=innerWidth<720,rnd=(a,b)=>a+Math.random()*(b-a);
const xm=document.createElement('div');xm.id='xm';xm.setAttribute('aria-hidden','true');
/* Rama de pino con nieve y esferas */
function needles(){let s='';const P=(t)=>{const u=1-t;return[u*u*-10+2*u*t*160+t*t*310,u*u*10+2*u*t*20+t*t*150]};
for(let i=0;i<90;i++){const t=i/90,[x,y]=P(t),a=rnd(-1.2,1.2)+1.57,l=rnd(34,62)*(1-t*.45),sg=i%2?1:-1;
const ex=x+Math.cos(a*sg+.4)*l*sg*.55,ey=y+Math.abs(Math.sin(a))*l;
s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}L${ex.toFixed(0)} ${ey.toFixed(0)}" stroke="${i%3?'#0f4a2c':'#16723f'}" stroke-width="${rnd(2.4,4).toFixed(1)}" stroke-linecap="round" fill="none"/>`;
if(i%4==0)s+=`<path d="M${x.toFixed(0)} ${(y-1).toFixed(0)}L${((x+ex)/2).toFixed(0)} ${((y+ey)/2).toFixed(0)}" stroke="#f4f8ff" stroke-width="3.4" stroke-linecap="round" opacity=".92" fill="none"/>`}
return`<svg viewBox="0 0 330 240"><path d="M-10 10Q160 20 310 150" stroke="#3b2418" stroke-width="7" fill="none"/>${s}<path d="M-10 6Q160 14 305 144" stroke="#f4f8ff" stroke-width="5" fill="none" opacity=".85" stroke-linecap="round"/></svg>`}
const ball=c=>`<svg viewBox="0 0 36 72"><path d="M18 0v26" stroke="#c9a24a" stroke-width="1.3"/><rect x="14" y="24" width="8" height="6" rx="1.5" fill="#d6b258"/><defs><radialGradient id="g${c.slice(1)}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="${c}"/><stop offset="1" stop-color="#3a0509"/></radialGradient></defs><circle cx="18" cy="48" r="17" fill="url(#g${c.slice(1)})"/><g stroke="#fff" stroke-width="1.4" opacity=".75" stroke-linecap="round"><path d="M18 38v20M9.3 43l17.4 10M9.3 53l17.4-10"/></g><ellipse cx="12" cy="40" rx="4" ry="2.4" fill="#fff" opacity=".5" transform="rotate(-35 12 40)"/></svg>`;
const br=(side,pts)=>`<div class="br ${side}">${needles()}${pts.map(([l,t,d,c])=>`<div class="or" style="left:${l}%;top:${t}%;--d:-${d}s">${ball(c)}</div>`).join('')}</div>`;
/* Árbol */
function tree(){let L='';const cs=['#F5B84B','#E11D2E','#3B82F6','#fff','#FF4FD8'];
const tiers=[[110,18,52,'#0f5a32'],[110,60,78,'#0d6a38'],[110,112,104,'#0b7a3f']];
tiers.forEach(([cx,y,w,f])=>{L+=`<path d="M${cx} ${y}L${cx+w} ${y+w*1.05}Q${cx} ${y+w*1.25} ${cx-w} ${y+w*1.05}Z" fill="${f}"/><path d="M${cx-w*.8} ${y+w*.88}Q${cx-w*.4} ${y+w*1.05} ${cx} ${y+w*.98}Q${cx+w*.4} ${y+w*1.05} ${cx+w*.8} ${y+w*.88}" stroke="#f4f8ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>`});
for(let i=0;i<26;i++){const y=50+Math.random()*170,half=(y-18)*.62,x=110+rnd(-half,half)*.85;L+=`<circle class="xtl" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="2.8" fill="${cs[i%5]}" style="--d:-${rnd(0,3).toFixed(1)}s"/>`}
[[84,120,'#E11D2E'],[138,150,'#F5B84B'],[100,190,'#3B82F6'],[148,205,'#E11D2E'],[70,215,'#F5B84B']].forEach(([x,y,c])=>L+=`<circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/><circle cx="${x-2.5}" cy="${y-2.5}" r="2.2" fill="#fff" opacity=".7"/>`);
const star='M110 -4l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z';
return`<svg viewBox="-10 -26 240 340"><defs><radialGradient id="sg"><stop offset="0" stop-color="#fff6c4"/><stop offset=".5" stop-color="#F5B84B" stop-opacity=".6"/><stop offset="1" stop-color="#F5B84B" stop-opacity="0"/></radialGradient></defs>
<rect x="100" y="226" width="20" height="26" fill="#4a2b17"/>${L}<circle cx="110" cy="6" r="30" fill="url(#sg)"/><g class="rays" stroke="#fff3b0" stroke-width="1.6" stroke-linecap="round" opacity=".85">${[0,45,90,135].map(a=>`<path d="M110 -22v56" transform="rotate(${a} 110 6)"/>`).join('')}</g><path class="star" d="${star}" transform="translate(0 -3)" fill="#F5B84B" stroke="#fff3b0" stroke-width="1"/>
<g><rect x="30" y="252" width="44" height="34" rx="3" fill="#E11D2E"/><rect x="48" y="252" width="8" height="34" fill="#F5B84B"/><path d="M52 252c-14-16-24-4-12 0zM52 252c14-16 24-4 12 0z" fill="#F5B84B"/>
<rect x="84" y="262" width="40" height="30" rx="3" fill="#16A34A"/><rect x="100" y="262" width="8" height="30" fill="#F4F8FF"/><path d="M104 262c-12-14-22-3-11 0zM104 262c12-14 22-3 11 0z" fill="#F4F8FF"/>
<rect x="134" y="248" width="52" height="42" rx="3" fill="#B91C1C"/><rect x="154" y="248" width="9" height="42" fill="#F5B84B"/><path d="M158 248c-15-18-26-4-13 0zM158 248c15-18 26-4 13 0z" fill="#F5B84B"/></g></svg>`}
/* Muñeco de nieve */
const snowman=()=>`<svg viewBox="0 0 170 230"><defs><radialGradient id="sn" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9cdea"/></radialGradient></defs>
<ellipse cx="85" cy="224" rx="80" ry="12" fill="#e9f1ff"/><circle cx="85" cy="170" r="52" fill="url(#sn)"/><circle cx="85" cy="108" r="38" fill="url(#sn)"/><circle cx="85" cy="58" r="28" fill="url(#sn)"/>
<path d="M58 88q27 20 54 0l4 14q-31 22-62 0z" fill="#E11D2E"/><path d="M58 88q27 20 54 0" stroke="#16A34A" stroke-width="4" fill="none" stroke-dasharray="7 7"/><path d="M104 98l8 36 12-3-7-34z" fill="#E11D2E"/>
<rect x="60" y="30" width="50" height="6" rx="3" fill="#15181d"/><rect x="68" y="6" width="34" height="28" rx="3" fill="#15181d"/><rect x="68" y="24" width="34" height="6" fill="#E11D2E"/>
<circle cx="76" cy="54" r="3" fill="#15181d"/><circle cx="94" cy="54" r="3" fill="#15181d"/><path d="M85 60l24 5-24 4z" fill="#f97316"/><g fill="#15181d"><circle cx="85" cy="120" r="3.2"/><circle cx="85" cy="144" r="3.2"/><circle cx="85" cy="168" r="3.2"/></g>
<path d="M48 120L16 96M122 120l32-24M30 104l-8-12M142 104l8-12" stroke="#5b3a22" stroke-width="4" stroke-linecap="round"/></svg>`;
xm.innerHTML=br('l',[[36,13,0,'#E11D2E'],[56,25,1.4,'#F5B84B'],[74,41,2.6,'#E11D2E']])+br('r',[[36,13,.8,'#E11D2E'],[56,25,2.1,'#16A34A'],[74,41,3.3,'#E11D2E']])+`<div id="xn">${snowman()}</div><div id="xt">${tree()}</div><div id="xf"></div>`;
document.body.appendChild(xm);
const T=document.getElementById('xt');if(!RM)for(let i=0;i<Math.round((MOB?6:14)*Math.max(.4,window.BFP?BFP.k:1));i++){const s=document.createElement('i');s.className='sp';s.style.cssText=`left:${rnd(5,95)}%;top:${rnd(0,85)}%;--d:-${rnd(0,3).toFixed(1)}s`;T.appendChild(s)}
T.style.position='absolute';
/* Guirnalda de luces */
const xl=document.createElement('div');xl.id='xl';xl.setAttribute('aria-hidden','true');document.body.appendChild(xl);
function lights(){const W=innerWidth,y0=MOB?64:70,sag=MOB?14:22,n=Math.round(W/(MOB?38:46)),C=['#E11D2E','#F5B84B','#16A34A','#3B82F6','#FF4FD8'];
let h=`<svg><path d="M-10 ${y0}Q${W/2} ${y0+sag*2} ${W+10} ${y0}"/></svg>`;
for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=t*W,y=u*u*y0+2*u*t*(y0+sag*2)+t*t*y0;h+=`<span class="bu k${i%3==0?1:i%3==1?2:0}" style="left:${x.toFixed(0)}px;top:${(y+4).toFixed(0)}px;--c:${C[i%5]};--d:-${(i*.37%2.4).toFixed(2)}s"></span>`}
xl.innerHTML=h}
lights();let lwW=innerWidth,lT;addEventListener('resize',()=>{if(innerWidth===lwW)return;lwW=innerWidth;clearTimeout(lT);lT=setTimeout(lights,200)});
/* Badge de disponibilidad (solo portada) y promo editable */
if(document.body.dataset.page==='index'){
const tag=document.querySelector('.hero .tag');
if(tag)tag.insertAdjacentHTML('beforebegin',`<a class="xbadge m" href="https://wa.me/593992353948?text=%C2%A1Hola!%20Quiero%20soporte%20navide%C3%B1o" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M4 6l16 12M4 18L20 6M9 3l3 3 3-3M9 21l3-3 3 3"/></svg>¿Disponibilidad y soporte navideño?<i></i><b>¡Contáctanos!</b></a><br>`);
}
/* Nieve */
if(RM)return;
const cv=document.createElement('canvas');cv.id='xs';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
const c=cv.getContext('2d'),DPR=(window.BFP&&BFP.tier==='high')?Math.min(devicePixelRatio||1,2):1;let W,H,mx=.5,wind=0,fl=[],bs=[],run=true;
const size=()=>{W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;c.setTransform(DPR,0,0,DPR,0,0)};size();addEventListener('resize',size);
const N=Math.round(Math.min(220,Math.max(24,W*H/9000))*(window.BFP?BFP.k:1));
for(let i=0;i<N;i++){const z=i<N*.55?0:i<N*.85?1:2;fl.push({x:rnd(0,W),y:rnd(0,H),z,r:z==0?rnd(.8,1.8):z==1?rnd(1.8,3.2):rnd(4,7.5),v:z==0?rnd(.25,.5):z==1?rnd(.6,1):rnd(1,1.6),p:rnd(0,6.28),a:z==0?.45:z==1?.75:.9,rot:rnd(0,6.28),vr:rnd(-.02,.02)})}
addEventListener('mousemove',e=>{mx=e.clientX/W},{passive:true});
document.addEventListener('click',e=>{if(!e.target.closest('.btn'))return;for(let i=0;i<14;i++){const a=rnd(0,6.28),s=rnd(1.5,4.5);bs.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.5,l:1,r:rnd(1.5,3.5)})}});
document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)requestAnimationFrame(f)});
const crystal=(f)=>{c.save();c.translate(f.x,f.y);c.rotate(f.rot);c.strokeStyle=`rgba(244,248,255,${f.a})`;c.lineWidth=1.3;c.shadowColor='rgba(180,220,255,.9)';c.shadowBlur=(window.BFP&&BFP.tier==='high')?6:0;c.beginPath();for(let k=0;k<6;k++){c.rotate(Math.PI/3);c.moveTo(0,0);c.lineTo(0,f.r);c.moveTo(0,f.r*.6);c.lineTo(f.r*.28,f.r*.85);c.moveTo(0,f.r*.6);c.lineTo(-f.r*.28,f.r*.85)}c.stroke();c.restore()};
let last=performance.now();
function f(now){if(!run)return;if(window.BFP&&BFP.fps&&now-last<1000/BFP.fps-2){requestAnimationFrame(f);return}const dt=Math.min((now-last)/16.7,3);last=now;c.clearRect(0,0,W,H);
wind+=((mx-.5)*1.4-wind)*.03;const sc=scrollY;
for(const o of fl){o.y+=o.v*dt;o.x+=(Math.sin(now*.0008+o.p)*.35+wind*(o.z+1)*.5)*dt*(o.z+1)*.6;o.rot+=o.vr*dt;
if(o.y>H+10){o.y=-10;o.x=rnd(0,W)}if(o.x>W+10)o.x=-10;if(o.x<-10)o.x=W+10;
const py=((o.y-sc*.04*(o.z+1))%(H+20)+H+20)%(H+20)-10;
if(o.z==2){const y0=o.y;o.y=py;c.globalAlpha=.16;c.fillStyle='#cfe4ff';c.beginPath();c.arc(o.x,o.y,o.r*2,0,6.28);c.fill();c.globalAlpha=1;crystal(o);o.y=y0}
else{c.globalAlpha=o.a*(.75+.25*Math.sin(now*.002+o.p));c.fillStyle=o.z?'#f4f8ff':'#cfe0ff';c.beginPath();c.arc(o.x,py,o.r,0,6.28);c.fill()}}
c.globalAlpha=1;
for(let i=bs.length-1;i>=0;i--){const b=bs[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=.12*dt;b.l-=.03*dt;if(b.l<=0){bs.splice(i,1);continue}c.globalAlpha=b.l;c.fillStyle='#f4f8ff';c.shadowColor='#2DE2C9';c.shadowBlur=8;c.beginPath();c.arc(b.x,b.y,b.r,0,6.28);c.fill();c.shadowBlur=0}
c.globalAlpha=1;requestAnimationFrame(f)}
requestAnimationFrame(f);
})();

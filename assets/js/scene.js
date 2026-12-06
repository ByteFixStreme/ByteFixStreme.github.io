window.BFP=window.BFP||{tier:'mid',pr:1.5,pk:.7,fps:0,hover:true};
/* ByteFix Streme — escenas 3D procedurales (Three.js). BF.initScene('laptop'|'tower', {stage}) */
(function(){
const BF=window.BF;
BF.initScene=function(kind,opts={}){
const mob=innerWidth<860,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=document.getElementById('gl');
let _g=null;try{const t=document.createElement('canvas');_g=t.getContext('webgl2')||t.getContext('webgl')}catch(e){}if(!_g){cv.style.display='none';BF.noGL=true;return new Proxy({},{get:()=>()=>{}})}
const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:BFP.tier==='high'&&!mob,powerPreference:BFP.tier==='low'?'low-power':'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio,BFP.pr,mob?1.25:1.75));
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,100);C.position.set(0,0,{laptop:10,tower:12.5}[kind]||11);const Z0=C.position.z;
const acc=new THREE.Color(BF.accent),tgt=new THREE.Color(BF.accent);BF.onAccent=h=>{if(!BF.rainbow)tgt.set(h)};
const G=new THREE.Group();S.add(G);
const glow=[],lines=[];
const gm=(o={})=>{const m=new THREE.MeshStandardMaterial({color:0x070d15,emissive:acc,emissiveIntensity:1.3,...o});glow.push(m);return m};
const lm=()=>{const m=new THREE.LineBasicMaterial({color:acc});lines.push(m);return m};
const dark=new THREE.MeshStandardMaterial({color:0x0c1520,metalness:.85,roughness:.35});
const edges=(mesh)=>{const e=new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry),lm());e.position.copy(mesh.position);e.rotation.copy(mesh.rotation);return e};
const spin=[];
function fan(r,face){const w=new THREE.Group(),f=new THREE.Group();
f.add(new THREE.Mesh(new THREE.TorusGeometry(r,.025*r+.01,8,32),gm()));
f.add(new THREE.Mesh(new THREE.CylinderGeometry(.18*r,.18*r,.05,16).rotateX(Math.PI/2),dark));
for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=new THREE.Mesh(new THREE.BoxGeometry(.22*r,.62*r,.012),gm({emissiveIntensity:.5}));b.position.set(Math.cos(a)*.5*r,Math.sin(a)*.5*r,0);b.rotation.z=a-Math.PI/2+.35;f.add(b)}
w.add(f);w.rotation.y=face==='x'?Math.PI/2:0;spin.push(f);return w}
let api={},scr,ctx,tex,keys,kn=0;
function laptop(){
const base=new THREE.Mesh(new THREE.BoxGeometry(3.4,.14,2.3),dark);G.add(base,edges(base));
keys=new THREE.InstancedMesh(new THREE.BoxGeometry(.18,.05,.18),new THREE.MeshBasicMaterial(),70);
for(let r=0;r<5;r++)for(let c=0;c<14;c++){const m=new THREE.Matrix4().setPosition(-1.45+c*.223,.1,-.62+r*.23);keys.setMatrixAt(r*14+c,m);keys.setColorAt(r*14+c,acc)}G.add(keys);
const pad=new THREE.Mesh(new THREE.BoxGeometry(1,.01,.5),dark);pad.position.set(0,.08,.78);G.add(pad,edges(pad));
const lid=new THREE.Group();lid.position.set(0,.07,-1.15);lid.rotation.x=-1.83;G.add(lid);
const slab=new THREE.Mesh(new THREE.BoxGeometry(3.4,.06,2.3),dark);slab.position.z=1.15;lid.add(slab,edges(slab));lid.children[1].position.z=1.15;
const c=document.createElement('canvas');c.width=512;c.height=320;ctx=c.getContext('2d');tex=new THREE.CanvasTexture(c);
scr=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.1),new THREE.MeshBasicMaterial({map:tex}));scr.rotation.x=Math.PI/2;scr.position.set(0,-.034,1.15);lid.add(scr);
const ring=new THREE.Mesh(new THREE.RingGeometry(2.3,2.36,64).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:acc,transparent:true,opacity:.6}));ring.position.y=-.5;lines.push(ring.material);G.add(ring);
G.position.y=-.5;G.rotation.x=.3}
const code=['const equipo = new Pc();','equipo.diagnosticar();','if (temp > 80) limpiar();','await optimizar(sistema);','licencias.activar("original");','datos.recuperar(disco);','soporte.whatsapp(cliente);','// listo para el servicio'];
function drawScreen(t){const w=512,h=320;ctx.fillStyle='#05080D';ctx.fillRect(0,0,w,h);const a='#'+acc.getHexString();
ctx.fillStyle=a;ctx.font='bold 22px monospace';ctx.fillText('ByteFix OS',16,32);ctx.fillRect(0,44,w,1);
ctx.font='15px monospace';for(let i=0;i<9;i++){const l=code[(i+((t*2)|0))%code.length];ctx.globalAlpha=.35+.65*(i/8);ctx.fillText('> '+l,16,76+i*24)}ctx.globalAlpha=1;
ctx.fillStyle='rgba(255,255,255,.1)';ctx.fillRect(16,h-34,w-32,8);ctx.fillStyle=a;ctx.fillRect(16,h-34,(w-32)*((t*.25)%1),8);tex.needsUpdate=true}
let ramM=[],gpuG;
function tower(){
const W=2.2,H=4.2,D=3.6,cs=new THREE.Mesh(new THREE.BoxGeometry(W,H,D),dark);cs.material=new THREE.MeshStandardMaterial({color:0x0a121c,metalness:.9,roughness:.4,transparent:true,opacity:.35,side:THREE.BackSide});G.add(cs,edges(cs));
const gl=new THREE.Mesh(new THREE.PlaneGeometry(D,H).rotateY(Math.PI/2),new THREE.MeshBasicMaterial({color:acc,transparent:true,opacity:.05,side:THREE.DoubleSide}));gl.position.x=W/2;lines.push(gl.material);G.add(gl);
const mb=new THREE.Mesh(new THREE.BoxGeometry(.06,H-.4,D-.4),dark);mb.position.x=-W/2+.1;G.add(mb);
const tp=[];for(let i=0;i<26;i++){const y=(Math.random()-.5)*(H-.8),z=(Math.random()-.5)*(D-.8);tp.push(new THREE.Vector3(-W/2+.15,y,z),new THREE.Vector3(-W/2+.15,y+(Math.random()-.5)*.6,z+(Math.random()-.5)*.9))}
G.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tp),lm()));
[-1.2,0,1.2].forEach(y=>{const f=fan(.5);f.rotation.y=0;f.position.set(0,y,-D/2+.12);G.add(f)});
const tf=fan(.55,'y');G.add(tf);tf.position.set(0,H/2-.12,.3);tf.rotation.x=Math.PI/2;tf.rotation.y=0;
gpuG=new THREE.Group();gpuG.position.set(.45,-.5,.1);
const gb=new THREE.Mesh(new THREE.BoxGeometry(.28,1.5,2.7),dark);gpuG.add(gb,edges(gb));
const gs=new THREE.Mesh(new THREE.BoxGeometry(.3,.06,2.7),gm());gs.position.y=.78;gpuG.add(gs);
[-.65,.65].forEach(z=>{const f=fan(.5,'x');f.position.set(.16,0,z);gpuG.add(f)});G.add(gpuG);
for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(.07,1.1,.14),gm());r.position.set(-W/2+.3,1,.5+i*.22);G.add(r);ramM.push(r)}
const cp=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.3,32).rotateZ(Math.PI/2),gm({emissiveIntensity:.8}));cp.position.set(-W/2+.4,1,-.55);G.add(cp);
const cu=new THREE.CatmullRomCurve3([new THREE.Vector3(-W/2+.4,1.1,-.55),new THREE.Vector3(-.2,1.7,-.9),new THREE.Vector3(0,1.95,-.2)]);
G.add(new THREE.Mesh(new THREE.TubeGeometry(cu,24,.045,8),gm({emissiveIntensity:1.6})));
G.rotation.y=-.9;G.scale.setScalar(.85)}
// ---- Escenas adicionales (una por página) ----
let tick=()=>{};
function shield(){
const sh=new THREE.Shape();sh.moveTo(0,1.8);sh.bezierCurveTo(.5,1.55,1.1,1.5,1.5,1.5);sh.lineTo(1.5,.2);sh.bezierCurveTo(1.5,-.9,.7,-1.55,0,-1.95);sh.bezierCurveTo(-.7,-1.55,-1.5,-.9,-1.5,.2);sh.lineTo(-1.5,1.5);sh.bezierCurveTo(-1.1,1.5,-.5,1.55,0,1.8);
const g=new THREE.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:20});g.translate(0,0,-.15);
G.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x08131d,metalness:.9,roughness:.25,transparent:true,opacity:.6})),new THREE.LineSegments(new THREE.EdgesGeometry(g,25),lm()));
const cp=new THREE.CurvePath();cp.add(new THREE.LineCurve3(new THREE.Vector3(-.65,-.05,.3),new THREE.Vector3(-.2,-.55,.3)));cp.add(new THREE.LineCurve3(new THREE.Vector3(-.2,-.55,.3),new THREE.Vector3(.7,.6,.3)));
G.add(new THREE.Mesh(new THREE.TubeGeometry(cp,24,.1,8),gm({emissiveIntensity:2})));
const seal=new THREE.Group(),tm=new THREE.MeshBasicMaterial({color:acc});lines.push(tm);seal.add(new THREE.Mesh(new THREE.TorusGeometry(2.55,.015,8,96),tm));
for(let i=0;i<36;i++){const a=i/36*6.283,b=new THREE.Mesh(new THREE.BoxGeometry(.03,i%3?.12:.24,.03),gm());b.position.set(Math.cos(a)*2.75,Math.sin(a)*2.75,0);b.rotation.z=a;seal.add(b)}
G.add(seal);tick=t=>{seal.rotation.z=-t*.35}}
function ssd(){
const W=3.4,D=2.2,mk=(w,h,d,m)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),ly=[];
const pcb=new THREE.MeshStandardMaterial({color:0x0a1c1a,metalness:.3,roughness:.6}),glass=new THREE.MeshStandardMaterial({color:0x0c1520,metalness:.9,roughness:.2,transparent:true,opacity:.4}),gold=new THREE.MeshStandardMaterial({color:0xF5B84B,emissive:0xF5B84B,emissiveIntensity:.5});
const add=g=>{G.add(g);ly.push(g)};let g=new THREE.Group(),m=mk(W,.08,D,dark);g.add(m,edges(m));add(g);
g=new THREE.Group();m=mk(W-.2,.04,D-.2,pcb);g.add(m,edges(m));const tp=[];for(let i=0;i<40;i++){const x=(Math.random()-.5)*(W-.6),z=(Math.random()-.5)*(D-.6);tp.push(new THREE.Vector3(x,.03,z),new THREE.Vector3(x+(Math.random()-.5)*.9,.03,z))}
g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tp),lm()));for(let i=0;i<12;i++){const k=mk(.1,.02,.3,gold);k.position.set(-1.3+i*.2,.03,D/2-.3);g.add(k)}add(g);
g=new THREE.Group();[[-.9,-.5],[.2,-.5],[-.9,.5],[.2,.5]].forEach(([x,z])=>{const c=mk(.8,.07,.8,dark);c.position.set(x,0,z);const s=mk(.55,.02,.55,gm());s.position.set(x,.05,z);g.add(c,edges(c),s)});add(g);
g=new THREE.Group();m=mk(.7,.07,.7,dark);m.position.x=1.2;const cs=mk(.45,.02,.45,gm({emissiveIntensity:2}));cs.position.set(1.2,.05,0);g.add(m,edges(m),cs);add(g);
g=new THREE.Group();m=mk(W,.06,D,glass);g.add(m,edges(m));add(g);
const N=60,sp=new Float32Array(N*3),sx=[];for(let i=0;i<N;i++)sx.push([(Math.random()-.5)*2.6,(Math.random()-.5)*1.5]);
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));const pm=new THREE.PointsMaterial({color:acc,size:.07,transparent:true,opacity:.9});lines.push(pm);G.add(new THREE.Points(sg,pm));
tick=(t,s)=>{const ex=Math.min(1,s*1.8);ly.forEach((l,i)=>l.position.y=(i-2)*(.1+ex*.85));for(let i=0;i<N;i++){sp[i*3]=sx[i][0];sp[i*3+1]=((t*.5+i/N)%1)*3.8-1.9;sp[i*3+2]=sx[i][1]}sg.attributes.position.needsUpdate=true};
G.rotation.x=.55}
function chip(){
const bd=new THREE.Mesh(new THREE.BoxGeometry(5.4,.12,5.4),new THREE.MeshStandardMaterial({color:0x07121a,metalness:.7,roughness:.5}));G.add(bd,edges(bd));
const cp=new THREE.Mesh(new THREE.BoxGeometry(1.7,.26,1.7),dark);cp.position.y=.19;G.add(cp,edges(cp));
const die=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),gm({emissiveIntensity:.9}));die.position.y=.33;G.add(die);
const dim=new THREE.Color(0x1b3340),tr=[];
for(let k=0;k<12;k++){const a=k/12*Math.PI*2+.26,d=new THREE.Vector3(Math.cos(a),0,Math.sin(a)),p=new THREE.Vector3(-d.z,0,d.x),P=[d.clone().multiplyScalar(.95)];
P.push(P[0].clone().addScaledVector(d,.3+Math.random()*.4));P.push(P[1].clone().addScaledVector(p,(Math.random()-.5)*1.1));P.push(P[2].clone().addScaledVector(d,.3+Math.random()*.4));P.forEach(v=>v.y=.14);
const sg=[];for(let i=0;i<3;i++)sg.push(P[i],P[i+1]);const lmat=new THREE.LineBasicMaterial({color:dim.clone()});G.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(sg),lmat));
const pm=new THREE.MeshStandardMaterial({color:0x070d15,emissive:dim.clone()}),pad=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.05,12),pm);pad.position.copy(P[3]);G.add(pad);tr.push({l:lmat,p:pm})}
// Los circuitos se encienden en secuencia al avanzar el scroll
tick=(t,s)=>tr.forEach((o,i)=>{const on=Math.max(THREE.MathUtils.clamp(s*13-i*1.05,0,1),.18+.14*Math.sin(t*2.4+i));o.l.color.copy(dim).lerp(acc,on);o.p.emissive.copy(dim).lerp(acc,on);o.p.emissiveIntensity=.3+on*1.5});
G.rotation.x=.95}
function globe(){
const gp=new THREE.Group();gp.rotation.y=78*Math.PI/180;G.add(gp);
const ll=(la,lo,r=2.2)=>{la*=Math.PI/180;lo*=Math.PI/180;return new THREE.Vector3(r*Math.cos(la)*Math.sin(lo),r*Math.sin(la),r*Math.cos(la)*Math.cos(lo))};
const N=Math.round((mob?420:760)*BFP.pk),pos=new Float32Array(N*3),ga=Math.PI*(3-Math.sqrt(5));
for(let i=0;i<N;i++){const y=1-2*i/(N-1),r=Math.sqrt(1-y*y),th=ga*i;pos.set([Math.cos(th)*r*2.2,y*2.2,Math.sin(th)*r*2.2],i*3)}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.PointsMaterial({color:acc,size:.045,transparent:true,opacity:.75});lines.push(pm);gp.add(new THREE.Points(pg,pm));
gp.add(new THREE.Mesh(new THREE.SphereGeometry(2.12,32,24),new THREE.MeshStandardMaterial({color:0x060c14,metalness:.6,roughness:.5})));
const ec=ll(-1.8,-78.2);// Ecuador
[[40,-74],[34,-118],[-23,-46],[51,0],[35,139],[-34,18],[19,72],[-33,151],[4.7,-74],[-12,-77],[20,-100],[60,25]].forEach(([a,b])=>{const p=ll(a,b),m=p.clone().add(ec).multiplyScalar(.5).normalize().multiplyScalar(2.2+p.distanceTo(ec)*.28);
gp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.QuadraticBezierCurve3(ec,m,p).getPoints(32)),lm()));const n=new THREE.Mesh(new THREE.SphereGeometry(.045,8,8),gm());n.position.copy(p);gp.add(n)});
const nrm=ec.clone().normalize(),mk=new THREE.Mesh(new THREE.SphereGeometry(.1,16,16),gm({emissiveIntensity:2.5}));mk.position.copy(ec);gp.add(mk);
const beam=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,1,8),gm({emissiveIntensity:2}));beam.position.copy(nrm.clone().multiplyScalar(2.7));beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),nrm);gp.add(beam);
const rm=new THREE.MeshBasicMaterial({color:acc,transparent:true,side:THREE.DoubleSide});lines.push(rm);const rg=new THREE.Mesh(new THREE.RingGeometry(.12,.15,40),rm);rg.position.copy(nrm.clone().multiplyScalar(2.22));rg.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),nrm);gp.add(rg);
tick=t=>{const f=(t*.7)%1;rg.scale.setScalar(1+f*3);rm.opacity=.9*(1-f)};G.rotation.x=.25}
function hub(){
const ico=new THREE.Mesh(new THREE.IcosahedronGeometry(1.5,1),dark);G.add(ico,edges(ico));
const core=new THREE.Mesh(new THREE.OctahedronGeometry(.6),gm({emissiveIntensity:1.6}));G.add(core);
const rings=[2.3,2.9,3.5].map((r,i)=>{const mt=new THREE.MeshBasicMaterial({color:acc}),m=new THREE.Mesh(new THREE.TorusGeometry(r,.012,8,96),mt);lines.push(mt);m.rotation.x=1.1+i*.35;m.rotation.y=i*.6;G.add(m);return m});
tick=t=>{core.rotation.y=t*.8;core.rotation.x=t*.5;rings.forEach((r,i)=>r.rotation.z=t*(.25+i*.12)*(i%2?-1:1))}}
({laptop,tower,shield,ssd,chip,globe,hub}[kind]||hub)();
// Partículas, luces
const N=Math.round((mob?140:380)*BFP.pk),pa=new Float32Array(N*3);for(let i=0;i<N;i++){const r=3.5+Math.random()*3,a=Math.random()*6.28,b=Math.acos(2*Math.random()-1);pa.set([r*Math.sin(b)*Math.cos(a),r*Math.cos(b)*.7,r*Math.sin(b)*Math.sin(a)],i*3)}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pa,3));const parts=new THREE.Points(pg,new THREE.PointsMaterial({color:acc,size:.04,transparent:true,opacity:.8}));S.add(parts);
S.add(new THREE.AmbientLight(0xffffff,.45));const L=new THREE.PointLight(acc,3,25);L.position.set(3,3,5);S.add(L);const L2=new THREE.PointLight(0x7C5CFF,2,25);L2.position.set(-4,-2,4);S.add(L2);
let lw=0,lh=0;function size(){if(BFP.coarse&&lw===innerWidth&&Math.abs(lh-innerHeight)<160)return;lw=innerWidth;lh=innerHeight;R.setSize(innerWidth,innerHeight,false);const a=innerWidth/innerHeight;C.aspect=a;C.fov=a<1?40+Math.min(14,(1-a)*22):40;C.position.z=Z0*(a<1?1+(1-a)*.55:1);C.updateProjectionMatrix()}size();if(window.ResizeObserver)new ResizeObserver(size).observe(document.documentElement);else addEventListener('resize',size);addEventListener('pagehide',()=>{S.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&[].concat(o.material).forEach(m=>m.dispose())});R.dispose()});
// Arrastrar para rotar
let dr=0,vel=0,last=0,drag=false;const st=opts.stage||window;
st.addEventListener('pointerdown',e=>{drag=true;last=e.clientX});addEventListener('pointerup',()=>drag=false);
addEventListener('pointermove',e=>{if(drag){vel=(e.clientX-last)*.012;dr+=vel;last=e.clientX}});
let mx=0,my=0;addEventListener('mousemove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const clk=new THREE.Clock();let sm=0,f=0;
let lt=0;(function loop(now){requestAnimationFrame(loop);if(document.hidden)return;if(BFP.fps&&now-lt<1000/BFP.fps-2)return;lt=now;
const t=clk.getElapsedTime();f++;sm+=((BF.prog||0)-sm)*.06;
if(BF.rainbow)tgt.setHSL((t*.12)%1,.9,.55);acc.lerp(tgt,.08);
glow.forEach(m=>m.emissive.copy(acc));lines.forEach(m=>m.color.copy(acc));L.color.copy(acc);parts.material.color.copy(acc);
if(keys){for(let i=0;i<70;i++){const c=new THREE.Color().setHSL((t*.15+i*.012)%1,.9,.55);if(!BF.rainbow)c.lerp(acc,.55);keys.setColorAt(i,c)}keys.instanceColor.needsUpdate=true;if(f%4==0)drawScreen(t)}
const tb=BF.turbo?4:1;spin.forEach((s,i)=>s.rotation.z-=(.06+.01*i)*tb);
const base={laptop:-.5,tower:-.9,globe:0,shield:0,ssd:-.5,chip:-.3}[kind]??-.4;
G.rotation.y=base+(RM?0:Math.sin(t*.4)*.35)+dr+sm*Math.PI*2+mx*.5;if(kind==='laptop')G.rotation.x=.3+my*.3;
if(!drag)dr+=vel,vel*=.94;
G.position.x=(mob?0:2.3)+(mob?0:Math.sin(sm*Math.PI*2)*1.4);G.position.y=(kind==='laptop'?-.5:0)+Math.sin(t*.8)*.1;
parts.rotation.y=t*.03*tb+sm*2;cv.style.opacity=mob?.5:1;tick(t,sm);R.render(S,C)})();
BF.pausedGL=false;api.set=o=>{if(o.ram!=null)ramM.forEach((r,i)=>r.visible=i<o.ram);if(o.gpu&&gpuG){gpuG.visible=o.gpu!=='integrada';gpuG.scale.set(1,o.gpu==='alta'?1:.75,o.gpu==='alta'?1:.8)}};
return api};
// Arranque estándar de página: título letra por letra + escena 3D + entrada del hero
BF.hero=function(kind){BF.splitTitle(document.getElementById('h1'));BF.sc=BF.initScene(kind,{stage:document.getElementById('stage')});
BF.booted.then(()=>gsap.from('.tag,.sub,.acts',{opacity:0,y:20,stagger:.12,delay:.5,duration:.7}))};
})();

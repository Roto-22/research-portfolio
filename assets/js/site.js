'use strict';
document.documentElement.classList.add('js');
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const toggle=$('#nav-toggle'), nav=$('#nav');
if(toggle&&nav)toggle.addEventListener('click',()=>{let x=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(x));});
const box=$('#lightbox');let last=null;
$$('.zoom').forEach(b=>b.addEventListener('click',()=>{if(!box)return;last=b;$('img',box).src=b.dataset.image;$('img',box).alt=$('img',b).alt;$('p',box).textContent=b.dataset.caption;if(box.showModal)box.showModal();else box.setAttribute('open','');}));
if(box){$('#lightbox-close').addEventListener('click',()=>box.close());box.addEventListener('click',e=>{if(e.target===box)box.close()});box.addEventListener('close',()=>{if(last)last.focus()});}
$$('video').forEach(v=>v.addEventListener('play',()=>$$('video').forEach(other=>{if(other!==v)other.pause()})));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const search=$('#faq-search'),prof=$('#faq-profile'),topic=$('#faq-topic');
function faq(){let n=0;$$('.faq').forEach(x=>{let match=(!search||norm(x.textContent).includes(norm(search.value)))&&(!prof||prof.value==='all'||x.dataset.profile===prof.value)&&(!topic||topic.value==='all'||x.dataset.topic===topic.value);x.hidden=!match;n+=Number(match)});if($('#faq-count'))$('#faq-count').textContent=n+' preguntas visibles';}
if(search){[search,prof,topic].filter(Boolean).forEach(x=>x.addEventListener(x===search?'input':'change',faq));faq();}
const gf=$('#gallery-filter'),gk=$('#gallery-kind'),gs=$('#gallery-search');
function gallery(){let n=0;$$('.media-item').forEach(x=>{let type=$('video',x)?'video':'figura';let ok=(!gf||gf.value==='all'||x.dataset.category===gf.value)&&(!gk||gk.value==='all'||gk.value===type)&&(!gs||norm(x.textContent).includes(norm(gs.value)));x.hidden=!ok;if(!ok)$$('video',x).forEach(v=>v.pause());n+=Number(ok)});if($('#gallery-count'))$('#gallery-count').textContent=n+' recursos';}
[gf,gk,gs].filter(Boolean).forEach(x=>x.addEventListener(x===gs?'input':'change',gallery));if(gf)gallery();
const svgNS='http://www.w3.org/2000/svg';function el(s,n,a={},t=''){let e=document.createElementNS(svgNS,n);Object.entries(a).forEach(([k,v])=>e.setAttribute(k,String(v)));if(t)e.textContent=t;s.append(e);return e}
function line(s,x1,y1,x2,y2,c='#c6d6e0',w=1){el(s,'line',{x1,y1,x2,y2,stroke:c,'stroke-width':w})}
function txt(s,x,y,t,extra={}){el(s,'text',{x,y,fill:'#183b56','font-size':13,...extra},t)}
function circle(s,cx,cy,r,stroke='#102a43',fill='none',w=2){el(s,'circle',{cx,cy,r,stroke,fill,'stroke-width':w})}
function blend(a,b,t){t=Math.max(0,Math.min(1,t));return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function update(d){let s=$('svg',d),x=Number($('input',d).value),kind=d.dataset.demo,read=$('.demo-readout',d);$('output',d).textContent=x.toLocaleString('es-PE',{maximumFractionDigits:2});s.replaceChildren();
 if(kind==='level'){
  const n=34,side=246,start=177,top=25,R=.53;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){let a=2*(i+.5)/n-1,b=2*(j+.5)/n-1,z=x*(Math.hypot(a,b)-R),c=z<0?blend([245,247,250],[30,92,166],-z/1.2):blend([245,247,250],[180,40,55],z/1.2);el(s,'rect',{x:start+i*side/n,y:top+j*side/n,width:side/n+.5,height:side/n+.5,fill:c});}
  circle(s,300,148,R*side/2,'#102a43','none',2.5);txt(s,300,294,'φ = 0: misma circunferencia',{ 'text-anchor':'middle'});txt(s,12,60,'Interior');txt(s,12,78,'φ < 0');txt(s,445,60,'Exterior');txt(s,445,78,'φ > 0');read.textContent='El factor cambia |∇φ| a '+x.toFixed(2)+' donde d es diferenciable. El conjunto de ceros no cambia.';
 }else if(kind==='mesh'){
  const n=x,side=252,left=174,top=22,R=82,cx=300,cy=148,h=side/n;let cut=0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){let a=left+i*h,b=top+j*h,dx=Math.max(a-cx,0,cx-(a+h)),dy=Math.max(b-cy,0,cy-(b+h)),min=Math.hypot(dx,dy),max=Math.max(...[[a,b],[a+h,b],[a,b+h],[a+h,b+h]].map(p=>Math.hypot(p[0]-cx,p[1]-cy)));let c=min<=R&&max>=R;if(c)cut++;el(s,'rect',{x:a,y:b,width:h,height:h,fill:c?'#8edce3':max<R?'#dce6eb':'#fff',stroke:'#9fb5c4','stroke-width':.6})}circle(s,cx,cy,R,'#102a43','none',2.5);txt(s,300,295,'Cian = celdas que contienen la frontera',{'text-anchor':'middle'});read.textContent=n+' × '+n+' celdas; '+cut+' intersectadas en este esquema. El contorno analítico permanece fijo.';
 }else if(kind==='integral'){
  let left=48,top=25,w=505,h=235;for(let i=0;i<=4;i++){let y=top+h*i/4;line(s,left,y,left+w,y);txt(s,12,y+4,(2-i*.5).toFixed(1))}line(s,left,top,left,top+h,'#183b56',1.5);line(s,left,top+h,left+w,top+h,'#183b56',1.5);let path=[];for(let i=0;i<=200;i++){let a=i/200,y=1+x*Math.sin(2*Math.PI*a);path.push((i?'L':'M')+(left+w*a)+' '+(top+h*(1-y/2)))}el(s,'path',{d:path.join(' '),stroke:'#087e91','stroke-width':3,fill:'none'});line(s,left,top+h/2,left+w,top+h/2,'#a33c65',2);txt(s,left,290,'0');txt(s,left+w,290,'1',{'text-anchor':'end'});read.textContent='Integral de ambas funciones = 1 exactamente. La amplitud modifica la distribución, no el balance.';
 }else if(kind==='arrival'){
  let cx=300,cy=148,r=42;for(let i=5;i>=0;i--)circle(s,cx,cy,r+i*16,'#9bb8c9','none',1);circle(s,cx,cy,r,'#183b56','#e2eef3',2);circle(s,cx,cy,r+x*80,'#087e91','none',4);txt(s,300,293,'Curva inicial (gris) y nivel seleccionado (cian)',{'text-anchor':'middle'});read.textContent='Nivel de llegada seleccionado: '+x.toFixed(2)+' (adimensional). Es una ilustración analítica de contornos, no una ejecución del solver.';
 }else if(kind==='normal'){
   const r=94,cx=300,cy=146,t=x*Math.PI/180,px=cx+r*Math.cos(t),py=cy-r*Math.sin(t);
   circle(s,cx,cy,r,'#102a43','#e5f3f5',2);line(s,cx,cy,px,py,'#9ab3c3',1.5);circle(s,px,py,5,'#102a43','#087e91',2);
   let ex=px+55*Math.cos(t),ey=py-55*Math.sin(t);line(s,px,py,ex,ey,'#087e91',4);el(s,'polygon',{points:[ [ex,ey],[ex-12*Math.cos(t+.45),ey+12*Math.sin(t+.45)],[ex-12*Math.cos(t-.45),ey+12*Math.sin(t-.45)] ].map(a=>a.join(',')).join(' '),fill:'#087e91'});
   line(s,px-45*Math.sin(t),py-45*Math.cos(t),px+45*Math.sin(t),py+45*Math.cos(t),'#a33c65',3);txt(s,300,293,'Cian: normal · magenta: tangente',{'text-anchor':'middle'});read.textContent='La normal apunta radialmente y es perpendicular a la tangente.';
 }else if(kind==='sphere'){
   const t=x*Math.PI/180,rot=(a,b,c)=>{let y=b*Math.cos(t)-c*Math.sin(t),z=b*Math.sin(t)+c*Math.cos(t);return [300+104*(a*Math.cos(.55)-y*Math.sin(.55)),145-104*(z*.85+(a*Math.sin(.55)+y*Math.cos(.55))*.35)]};
   for(let j=-4;j<=4;j++){let lat=j*Math.PI/10;let pts=[];for(let i=0;i<=80;i++){let a=i*2*Math.PI/80;pts.push(rot(Math.cos(lat)*Math.cos(a),Math.cos(lat)*Math.sin(a),Math.sin(lat)).join(','))}el(s,'polyline',{points:pts.join(' '),fill:'none',stroke:'#087e91','stroke-width':1.6})}
   for(let j=0;j<8;j++){let a=j*Math.PI/4,pts=[];for(let i=0;i<=80;i++){let lat=-Math.PI/2+i*Math.PI/80;pts.push(rot(Math.cos(lat)*Math.cos(a),Math.cos(lat)*Math.sin(a),Math.sin(lat)).join(','))}el(s,'polyline',{points:pts.join(' '),fill:'none',stroke:'#176b87','stroke-width':1.1})}
   const p=rot(0,0,1);circle(s,p[0],p[1],5,'#102a43','#f3aa34',2);txt(s,300,294,'Superficie ideal · rotación del sistema de vista',{'text-anchor':'middle'});read.textContent='Cambiar la orientación no cambia la geometría. El punto marca un polo de la esfera.';
 }else if(kind==='color'){
   let left=44,w=512;for(let i=0;i<100;i++){let t=i/99,c=t<.5?blend([29,53,104],[25,157,158],2*t):blend([25,157,158],[245,209,95],2*t-1);el(s,'rect',{x:left+w*i/100,y:75,width:w/100+1,height:106,fill:c})}
   line(s,left+w*x,62,left+w*x,207,'#102a43',3);circle(s,left+w*x,57,5,'#102a43','#fff',2);txt(s,left,225,'0');txt(s,left+w,225,'1',{'text-anchor':'end'});txt(s,300,275,'Campo ilustrativo q(x)=x',{'text-anchor':'middle'});read.textContent='Valor adimensional q = '+x.toFixed(2)+'. Una escala de color necesita variable y unidades.';
 }else if(kind==='kymo'){
   let left=45,top=26,w=510,h=240;for(let j=0;j<48;j++)for(let i=0;i<76;i++){let t=j/47,a=i/75,center=.15+.7*x*t,q=Math.exp(-Math.pow((a-center)/.055,2));el(s,'rect',{x:left+w*i/76,y:top+h*j/48,width:w/76+.5,height:h/48+.5,fill:blend([23,26,68],[250,225,100],q)})}
   txt(s,300,290,'Posición relativa →',{'text-anchor':'middle'});txt(s,8,42,'t=0');txt(s,8,262,'t=1');read.textContent='Traza sintética: cada fila es un instante, de arriba abajo. El control cambia únicamente el desplazamiento del punto artificial.';
 }}
$$('[data-demo]').forEach(d=>{const input=$('input',d),initial=input.value;input.addEventListener('input',()=>update(d));const reset=$('.reset-demo',d);if(reset)reset.addEventListener('click',()=>{input.value=initial;update(d)});update(d)});

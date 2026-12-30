'use strict';
const el=id=>document.getElementById(id);
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const pruebas=Array.from(document.querySelectorAll('.prueba'));
const textos=pruebas.map(p=>normal(p.textContent+' '+el('era'+p.dataset.era).querySelector('.lugar').textContent));
const ventana=el('cita');
function filtrar(){
 const trozos=normal(el('buscar').value).split(' ').filter(t=>!['el','de','del','la','los','las'].includes(t));
 const g=el('grado').value,e=el('periodo').value;
 let n=0;
 pruebas.forEach((p,i)=>{
  p.hidden=Boolean((e&&p.dataset.era!==e)||(g&&p.dataset.grado!==g)||!trozos.every(t=>textos[i].includes(t)));
  if(!p.hidden)n++
 });
 el('recuento').textContent=n?n+(n===1?' ficha':' fichas')+' de '+pruebas.length:'Sin coincidencias en las fichas de esta edición. Prueba otro término o limpia los filtros.'
}
function restablecer(j=''){
 el('periodo').value=j;el('grado').value='';el('buscar').value='';filtrar()
}
function foco(){
 const id=location.hash.slice(1),p=el(id);
 if(p?.classList.contains('prueba')){
  restablecer();p.open=true;requestAnimationFrame(()=>p.scrollIntoView({block:'start'}))
 }
}
for(const a of document.querySelectorAll('.cita'))a.addEventListener('click',evento=>{
 if(evento.ctrlKey||evento.metaKey||!ventana.showModal)return;
 const k=a.hash.slice(1),p=el(k);if(!p)return;
 evento.preventDefault();
 el('tipo').textContent=k+' · '+p.querySelector('summary small').textContent;
 el('tit').textContent=p.querySelector('summary span').lastChild.textContent;
 const cuerpo=p.querySelector('.detalle').cloneNode(true);
 for(const x of cuerpo.querySelectorAll('.acciones a'))if(x.hash.startsWith('#era'))x.remove();
 const directo=document.createElement('a');directo.href=a.hash;directo.textContent='Abrir en el fichero de fuentes ↗';
 directo.onclick=()=>{ventana.close();if(a.hash===location.hash)foco()};
 el('dato').replaceChildren(cuerpo,directo);ventana.showModal();ventana.scrollTop=0
});
for(const a of document.querySelectorAll('[data-filtro]'))a.onclick=()=>restablecer(a.dataset.filtro);
for(const id of ['periodo','grado','buscar'])el(id).addEventListener('input',filtrar);
el('limpiar').onclick=()=>restablecer();
el('grado').querySelectorAll('option').forEach(opt=>{if(opt.value&&!pruebas.some(p=>p.dataset.grado===opt.value))opt.disabled=true});
window.addEventListener('hashchange',foco);foco();

// La referencia viaja con el localizador y el enlace persistente a la ficha.
document.addEventListener('click',async evento=>{
 const boton=evento.target.closest('button[data-copiar]');
 if(!boton)return;
 const codigo=boton.dataset.copiar,p=el(codigo);
 const links=Array.from(p.querySelectorAll('li'),li=>{
  const a=li.querySelector('a');
  return a.textContent.replace(' ↗','')+'. '+li.querySelector('small').textContent+'\n'+a.href
 });
 const texto='Badajozistoria · '+codigo+' · '+p.querySelector('summary span').lastChild.textContent+'\n'+new URL('#'+codigo,location.href).href+'\n\n'+links.join('\n\n');
 try{
  await navigator.clipboard.writeText(texto);
  boton.textContent='Referencias copiadas';
  setTimeout(()=>{boton.textContent='Copiar referencias'},2400)
 }catch{
  const area=boton.parentElement.querySelector('textarea')||document.createElement('textarea');
  area.readOnly=true;area.rows=6;area.style.width='100%';
  area.setAttribute('aria-label','Referencias para copiar');
  area.value=texto;boton.after(area);area.focus();area.select()
 }
});

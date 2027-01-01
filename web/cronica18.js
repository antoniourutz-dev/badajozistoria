'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 if(!window.HTMLDialogElement || !$('ficha').showModal)return;
 const lista=$('lista'), q=$('q'), sumario=$('sumario'), ficha=$('ficha');
 const capitulos=Array.from(document.querySelectorAll('article'));
 const parrafos=Array.from(document.querySelectorAll('.escena p'));
 const escenas=Array.from(document.querySelectorAll('.escena'));
 const lateral=Array.from(document.querySelectorAll('.margen nav a'));
 const linea=document.querySelector('.avance');
 const nombre=c=>c.querySelector('h2').textContent;
 const normal=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 const parrafosTexto=parrafos.map(p=>{
   const t=p.firstChild.textContent.trim(),cap=p.closest('article'),s=p.closest('.escena').dataset.nombre;
   return {id:p.id,t,cap,s,busca:normal(t+' '+s+' '+cap.querySelector('.cap span').textContent+' '+nombre(cap))};
 });
 let actual='',seccion='',punto='',pendiente=false,tiempo;
 function indice(){
   const consulta=normal(q.value);
   lista.replaceChildren();
   if(!consulta){
     const ol=$('indice').querySelector('ol').cloneNode(true);
     for(const a of ol.querySelectorAll('a'))if(a.hash==='#'+seccion)a.setAttribute('aria-current','location');
     lista.append(ol);$('estado').textContent='';return;
   }
   const partes=consulta.split(' ');
   const ol=document.createElement('ol');ol.className='resultados';
   for(const {id,t,cap,s,busca} of parrafosTexto){
     if(!partes.every(x=>busca.includes(x)))continue;
     const li=document.createElement('li'),a=document.createElement('a'),tit=document.createElement('span');
     const dir=document.createElement('small'),extracto=document.createElement('em');
     dir.textContent='Capítulo '+cap.dataset.num;
     extracto.textContent=t;
     tit.append(dir,s,extracto);a.href='#'+id;a.append(tit);li.append(a);ol.append(li)
   }
   const n=ol.children.length;
   $('estado').textContent=n?(n===1?'Un párrafo':n+' párrafos'):'Sin resultados. Prueba otro nombre o quita el filtro.';
   lista.append(ol);
 }
 document.querySelector('[data-menu]').addEventListener('click',ev=>{
   if(ev.metaKey||ev.ctrlKey||ev.shiftKey)return;
   ev.preventDefault();q.value='';indice();sumario.showModal();sumario.scrollTop=0
 });
 q.addEventListener('input',indice);
 function ir(a){
   const el=$(a.hash.slice(1));if(!el)return;
   if(location.hash!==a.hash)location.hash=a.hash;
   el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});calcular()
 }
 lista.onclick=ev=>{
   const a=ev.target.closest('a');if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;
   ev.preventDefault();sumario.close();ir(a)
 };
 for(const dlg of [sumario,ficha])dlg.addEventListener('click',ev=>{
   if(ev.target!==dlg)return;
   const r=dlg.getBoundingClientRect();
   if(ev.clientY<r.top||ev.clientY>r.bottom||ev.clientX<r.left||ev.clientX>r.right)dlg.close()
 });
 document.querySelector('.libro').addEventListener('click',ev=>{
   const a=ev.target.closest('.ref');if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;
   const notas=a.dataset.fichas.split(' ').map(k=>$('nota-'+k));
   if(!notas.every(x=>x?.content))return;
   ev.preventDefault();$('tit-nota').textContent='Fuentes del párrafo '+a.textContent;
   $('dossier').replaceChildren(...notas.map(t=>t.content.cloneNode(true)));
   ficha.showModal();ficha.scrollTop=0;
 });
 function ultimo(elementos,y){
   let a=0,b=elementos.length;
   while(a<b){
     const mitad=(a+b)>>1;
     if(elementos[mitad].getBoundingClientRect().top<=y)a=mitad+1;else b=mitad;
   }
   return elementos[a-1]
 }
 function calcular(){
   pendiente=false;
   const ref=Math.max(150,Math.min(innerHeight*.32,250));
   const cap=ultimo(capitulos,ref),id=cap?.id||'';
   const cambio=actual!==id;
   if(cambio){
     actual=id;document.body.classList.toggle('leyendo',Boolean(id));
     $('donde').textContent=cap?cap.dataset.num+' · '+nombre(cap):'Prólogo';
     $('donde').href='#'+(id||'principio');
   }
   const esc=ultimo(escenas,ref);
   const clave=esc?.closest('article')===cap&&esc?.id?esc.id:id;
   if(clave!==seccion){
      seccion=clave;for(const a of lateral){
        if(a.hash==='#'+clave)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
      }
   }
   const p=ultimo(parrafos,ref);
   punto=cap&&p&&p.closest('article')===cap&&p.closest('.escena')===esc?p.id:clave||'principio';
   const y0=capitulos[0].getBoundingClientRect().top;
   const y1=document.querySelector('.fin').getBoundingClientRect().bottom;
   const porcentaje=Math.min(1,Math.max(0,(125-y0)/Math.max(1,y1-y0-innerHeight+125)));
   linea.style.setProperty('--x',porcentaje);
   const valor=Math.floor(porcentaje*100)+' %';
   if($('porcentaje').textContent!==valor)$('porcentaje').textContent=valor
 }
 function mover(){if(!pendiente){pendiente=true;requestAnimationFrame(calcular)}}
 $('letra').onclick=()=>{
   const p=$(punto),y=p?.getBoundingClientRect().top;
   $('letra').setAttribute('aria-pressed',String(document.body.classList.toggle('grande')));
   if(y!==undefined&&actual)window.scrollBy(0,p.getBoundingClientRect().top-y);
   mover()
 };
 $('guardar').onclick=async()=>{
   calcular();
   const enlace=new URL('#'+punto,location.href);
   try{
     await navigator.clipboard.writeText(enlace.href);
     $('guardar').textContent='Copiado';clearTimeout(tiempo);tiempo=setTimeout(()=>$('guardar').textContent='Copiar enlace',2100);
   }catch{
     $('tit-nota').textContent='Copia el enlace de lectura';
     const campo=document.createElement('input');campo.value=enlace.href;campo.readOnly=true;
     campo.setAttribute('aria-label','Enlace al punto de lectura');
     $('dossier').replaceChildren(campo);ficha.showModal();campo.select()
   }
 };
 document.body.classList.add('activo');
 for(const ev of ['scroll','resize','pageshow','hashchange'])window.addEventListener(ev,mover,{passive:true});
 if('ResizeObserver'in window)new ResizeObserver(mover).observe(document.querySelector('.libro'));
 if(location.hash==='#indice')document.querySelector('[data-menu]').click();
 calcular()
})();

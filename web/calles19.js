// El HTML contiene los relatos completos y las referencias, incluso sin JavaScript.
(()=>{
 const $=id=>document.getElementById(id);
 const normal=t=>t.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 const q=$('q'),era=$('era'),destino=$('destino'),ficha=$('ficha');
 const temas=Array.from(document.querySelectorAll('.temas button'));
 const relatos=Array.from($('indice').children,a=>{
   const id=a.hash.substring(1),hoja=$(id),lugar=hoja.querySelector('.sitio').textContent;
   const titulo=hoja.querySelector('h2').textContent;
   const cuerpo=hoja.querySelector('.texto').textContent;
   const palabras=normal([lugar,titulo,a.dataset.temas,hoja.querySelector('.rotulo span').textContent,cuerpo].join(' '));
   return {id,a,hoja,lugar,titulo,palabras}
 });
 let actual=relatos[0].id,tema='';
 const enlazar=(k,v,t)=>{
   const a=$(k);a.replaceChildren();a.hidden=!v;
   if(!v){a.removeAttribute('href');return}
   a.href='#'+v.id;
   const span=document.createElement('span');span.textContent=t;
   a.append(span,document.createTextNode(v.titulo))
 };
 function pintar(){
   const claves=normal(q.value).split(' ').filter(x=>!['de','el','la','los','las','del'].includes(x));
   for(const a of temas)a.setAttribute('aria-pressed',String(tema===a.textContent));
   const lista=relatos.filter(r=>{
    const d=r.a.dataset;
    const vale=(!tema||d.temas.split(' ').includes(tema))&&(!era.value||d.era===era.value)&&claves.every(x=>r.palabras.includes(x));
    r.a.hidden=!vale;return vale
   });
   const i=Math.max(0,lista.findIndex(r=>r.id===actual)),v=lista[i];
   actual=v?.id||'';
   for(const r of relatos){
    r.hoja.hidden=r!==v;
    if(v===r)r.a.setAttribute('aria-current','true');
    else r.a.removeAttribute('aria-current')
   }
   $('estado').textContent=lista.length===relatos.length?lista.length+' relatos':lista.length+' de '+relatos.length+' relatos';
   destino.replaceChildren(...lista.map(r=>new Option(r.lugar+' · '+r.titulo,r.id)));
   destino.value=actual;destino.parentElement.hidden=!v;
   $('vacio').hidden=!!v;
   document.querySelector('.pasar').hidden=lista.length<2;
   enlazar('anterior',lista[i-1],'← Anterior');
   enlazar('siguiente',lista[i+1],'Siguiente →');
   if(v){
     const n=$('indice'),a=v.a;
     if(a.offsetTop<n.scrollTop+n.offsetTop||a.offsetTop+a.offsetHeight>n.scrollTop+n.offsetTop+n.clientHeight)
       n.scrollTop=a.offsetTop-n.offsetTop-20
   }
   document.title=v?v.titulo+' · Calle a calle · Badajozistoria':'Calle a calle · Badajozistoria'
 }
 function limpiar(){q.value=tema=era.value=''}
 function cambiar(id='',mover=false){
   actual=id;pintar();
   const u=new URL(location.href);
   for(const [k,v] of [['q',q.value.trim()],['era',era.value],['tema',tema]]){
     if(v)u.searchParams.set(k,v);
     else u.searchParams.delete(k)
   }
   u.hash=actual?'#'+actual:'';
   if(u.href!==location.href)history[mover?'pushState':'replaceState']({},'',u);
   if(mover&&actual){
     $('lectura').scrollIntoView();
     $(actual).focus({preventScroll:true})
   }
 }
 function restaurar(){
   const p=new URLSearchParams(location.search);
   q.value=p.get('q')||'';era.value=p.get('era')||'';
   tema=temas.find(a=>a.textContent===p.get('tema'))?.textContent||'';
   const slug=location.hash.substring(1);
   actual=slug;pintar();
   if(slug&&relatos.some(r=>r.id===slug)){
    if(slug!==actual){limpiar();actual=slug;pintar()}
    requestAnimationFrame(()=>$('lectura').scrollIntoView())
   }
 }
 document.addEventListener('click',ev=>{
   const a=ev.target.closest('a');
   if(!a||ev.ctrlKey||ev.metaKey||ev.altKey||ev.shiftKey||ev.button!==0)return;
   if(a.dataset.k&&typeof ficha.showModal==='function'){
     ev.preventDefault();
     $('prueba').replaceChildren($('nota-'+a.dataset.k).content.cloneNode(true));
     ficha.showModal();ficha.scrollTop=0;return
   }
   if(a.getAttribute('href')?.startsWith('#')&&relatos.some(r=>r.id===a.hash.substring(1))){
    ev.preventDefault();
    if(a.closest('.atajos'))limpiar();
    cambiar(a.hash.substring(1),true)
   }
 });
 for(const a of temas)a.onclick=()=>{tema=tema===a.textContent?'':a.textContent;cambiar()};
 q.oninput=era.onchange=()=>cambiar();
 destino.onchange=()=>cambiar(destino.value,true);
 $('limpiar').onclick=$('todo').onclick=()=>{limpiar();cambiar();q.focus()};
 addEventListener('popstate',restaurar);
 document.documentElement.classList.add('activa');
 restaurar()
})();

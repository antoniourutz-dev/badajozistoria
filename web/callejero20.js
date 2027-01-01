'use strict';
const id=s=>document.getElementById(s);
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norma=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').replace(/\b(de|la|las|los|del|el)\b/g,' ').replace(/ +/g,' ').trim();
const num=n=>n.toLocaleString('es-ES',{useGrouping:true});
const enlace=(ruta,n,cl='')=>'<a class="'+cl+'" href="'+e(ruta)+'">'+e(n)+'</a>';
const indice=k=>'callejero.html?id='+encodeURIComponent(k);
const actual=r=>r.codigo!==undefined;
const antigua=r=>!!(r.lozano||r.sanidad||r.placas);
const estado=r=>[!actual(r)?'Solo en los textos':'',r.sanidad?'1892':'',r.lozano?'1930':'',r.placas?'Azulejo':'',r.frentes?r.frentes+(r.frentes===1?' frente':' frentes'):''].filter(Boolean).join(' · ')||'Sin mención vinculada';
function empezar({entradas,fuentes}){
 const porId=new Map(entradas.map(r=>[r.id,r]));
 const params=new URLSearchParams(location.search);
 const ficha=id('ficha'),filtro=id('filtro'),q=id('q'),limite=10;
 let elegida=porId.get(params.get('id'))||porId.get('1496'),p=0,lista=[];
 const cat=entradas.filter(actual),n=cat.filter(antigua).length;
 id('cifras').innerHTML='<b>'+num(cat.length)+' entradas catastrales</b> · '+n+' con nombres documentados en el índice histórico. '+(entradas.length-cat.length)+' fichas de época se leen por separado.';
 const opciones={'':()=>true,actual,lozano:r=>r.lozano,sanidad:r=>r.sanidad,placas:r=>r.placas,municipal:r=>r.municipal,sin:r=>!actual(r),frentes:r=>r.frentes,pendiente:r=>actual(r)&&!antigua(r)};
 for(const o of filtro.options)o.textContent+=' ('+num(entradas.filter(opciones[o.value]).length)+')';
 for(const r of entradas){
  r.busca=norma([r.n,r.codigo||'',r.sanidad?.[3]||'',...(r.placas||[]).map(a=>a[1]),...(r.lozano||[]).flatMap(a=>a.slice(1))].join(' '));
  r.prioridad=r.edificios?-1:r.texto?0:r.cuentos?2:antigua(r)?3:r.frentes?4:5
 }
 function cita(tipo,pagina){
  const [nombre,url]=fuentes[tipo],n=Number(pagina.split('–')[0]);
  return '<p class="fuente">'+enlace(url.split('#')[0]+'#page='+(n+(tipo==='lozano'?-116:4)),nombre+' · '+(pagina.includes('–')?'pp. ':'p. ')+pagina+' ↗')+'</p>'
 }
 function dibujar(){
  const r=elegida;
  if(!r){ficha.innerHTML='<h2>Sin coincidencias</h2><p>Prueba solo con una parte del nombre o cambia el filtro.</p>';return}
  let h='<small>'+(actual(r)?'Índice actual':'Mención de época · Ubicación pendiente')+'</small><h2>'+e(r.n)+'</h2>';
  if(r.texto)h+='<p class="entradilla">'+e(r.texto)+'</p>';
  if(r.edificios)h+='<p class="entradilla">En el número 2, mira por encima del reloj. En el 13, busca el mirador de la izquierda y fíjate en cómo cambia la luz entre los barrotes. Puedes cruzar la plaza y mirar los dos frentes desde la acera.</p>';
  const bot=[];
  if(r.edificios)for(const k of r.edificios)bot.push(enlace('/?soledad='+k,k===2?'Las Tres Campanas ↗':'Soledad, 13 ↗'));
  if(r.frentes)bot.push(enlace('/?via='+r.id+'&frente=0','Ver '+r.frentes+(r.frentes===1?' frente':' frentes')+' en 3D ↗'));
  if(r.ruta)bot.push(enlace('/?vuelo=ciguena&calle='+r.ruta,'Volar con la cigüeña ↗'));
  if(actual(r))bot.push(enlace('/?via='+r.id,'Situar en la ciudad ↗'));
  h+='<div class="acciones">'+bot.join('')+'</div>';
  if(r.cuentos)for(const [slug,t] of r.cuentos)h+=enlace('calle-a-calle.html#'+slug,t,'enlace');
  if(r.sanidad){
   const [pagina,a,b,nombre]=r.sanidad;
   h+='<section class="tramo"><small>1892 · Documentado en el apéndice</small><h3>Distrito '+a+' · Barrio '+b+'</h3><p>En el reparto sanitario figura «'+e(nombre)+'».</p>'+cita('sanidad',pagina)+'</section>'
  }
  for(const [pagina,nombre,otros] of r.lozano||[]){
   const relacion=otros==='*'?'<p>Lozano incluye este nombre entre los que se conservaban al escribir el libro.</p>':'<div class="rotulos">'+otros.split(' / ').map(n=>'<span>'+e(n)+'</span>').join('')+'</div>';
   h+='<section class="tramo"><small>1930 · Documentado en el cuadro de nombres</small><h3>'+e(nombre)+'</h3>'+relacion+cita('lozano',pagina)+'</section>'
  }
  if(r.placas){
   h+='<section class="tramo"><small>2020 · Placas documentadas</small><h3>La esquina en la galería municipal</h3>';
   h+='<div class="placas">'+r.placas.map(([i,n,f])=>'<a href="https://turismo.aytobadajoz.es/wp-content/uploads/2020/12/'+e(f)+'" target="_blank" rel="noopener"><span>'+e(n)+'</span>Ver foto '+i+' ↗</a>').join('')+'</div>';
   h+='<p class="fuente">Transcripción de los rótulos. '+enlace(fuentes.placas,'Turismo de Badajoz, 10 de diciembre de 2020 ↗')+'. Los originales se consultan en la web municipal.</p></section>'
  }
  if(r.municipal){
   const [numero,pagina,articulos]=r.municipal;
   h+='<section class="tramo"><small>2020 · Callejero municipal</small><h3>Referencia '+e(numero)+'</h3><p>'+(articulos?'Identificación probable al omitir artículos o preposiciones.':'Coincidencia única de nombre normalizado y tipo de vía en el cruce.')+'</p><p class="fuente">'+enlace(fuentes.municipal+'#page='+pagina,'Ayuntamiento de Badajoz, Servicios Fiscales · p. '+(162+pagina)+' ↗')+'</p></section>'
  }
  if(r.nota)h+='<p class="nota">'+e(r.nota)+'</p>';
  if(actual(r)){
   h+='<section class="tramo"><small>Catastro · Documentado en la base de direcciones</small><h3>'+num(r.total)+(r.total===1?' registro':' registros')+'</h3>';
   h+='<p class="fuente">'+e(r.codigo)+' · '+enlace(fuentes.ad,'Dirección General del Catastro, 06900 · ZIP ↗')+'</p>';
   if(r.frentes)h+='<p>'+r.casas+(r.casas===1?' edificio asociado':' edificios asociados')+' en la maqueta. Los segmentos pueden doblar una esquina o mirar hacia otra calle. La decoración de serie es orientativa.</p>';
   h+='</section>';
   h+='<p class="nota">'+(antigua(r)?'Vínculo probable por nombre y contexto. Quedan por determinar la continuidad del trazado y las fechas de rotulación.':'Pendiente de investigación histórica. Las bases de direcciones modernas no permiten datar el origen de la vía.')+'</p>'
  }else h+='<p class="nota">Falta identificar con seguridad el tramo en el callejero actual.</p>';
  if(r.ver)h+='<p>Otras entradas para contrastar</p>'+r.ver.map(k=>enlace(indice(k),porId.get(k).n,'enlace')).join('');
  if(r.texto&&['165','382','392','167','1044','1468','787','1161','790','480'].includes(r.id))h+='<p class="fuente">La lectura reúne también los testimonios de las entradas relacionadas.</p>';
  if(r.edificios)h+=enlace('historia.html#K30','Las fechas y los documentos de la obra','enlace')+enlace('/?soledad=13','Fuentes de los dos alzados','enlace');
  ficha.innerHTML=h+'<a class="volver" href="#q">↑ Buscar otro nombre</a>'
 }
 function listar(){
  const a=p*limite,b=Math.min(a+limite,lista.length);
  id('cuantos').textContent=lista.length?(a+1)+'–'+b+' de '+num(lista.length):'Sin resultados';
  id('anterior').disabled=!p;id('siguiente').disabled=b===lista.length;
  const panel=id('resultados');
  panel.innerHTML=lista.slice(a,b).map(r=>'<a href="'+indice(r.id)+'" data-k="'+r.id+'"'+(r===elegida?' aria-current="true"':'')+'>'+e(r.n)+'<span>'+e(estado(r))+'</span></a>').join('')
 }
 function guardar(nueva=false){
  const u=new URL(location.href);u.search='';u.hash='';
  for(const [k,v] of [['id',elegida?.id],['q',q.value],['en',filtro.value]])if(v)u.searchParams.set(k,v);
  history[nueva?'pushState':'replaceState']({},'',u)
 }
 function filtrar(inicio=false){
  const frase=norma(q.value),tokens=frase.split(' ');
  lista=entradas.filter(r=>opciones[filtro.value](r)&&tokens.every(t=>r.busca.includes(t)));
  const peso=r=>!frase?0:norma(r.n)===frase?-2:norma(r.n).includes(frase)?-1:0;
  lista.sort((a,b)=>peso(a)-peso(b)||a.prioridad-b.prioridad||a.n.localeCompare(b.n,'es'));
  if(!inicio||!lista.includes(elegida))elegida=lista[0];
  p=Math.max(0,Math.floor(lista.indexOf(elegida)/limite));
  listar();dibujar();id('resultados').scrollTop=0;
  if(!inicio)guardar();
  if(inicio&&elegida&&innerWidth<=750){
   const a=id('resultados').querySelector('[aria-current]');
   if(a)id('resultados').scrollTop=a.offsetTop-id('resultados').firstElementChild.offsetTop
  }
 }
 function recuperar(){
  const u=new URLSearchParams(location.search);
  elegida=porId.get(u.get('id'))||(u.has('q')?null:porId.get('1496'));
  q.value=u.get('q')||'';filtro.value=Object.hasOwn(opciones,u.get('en'))?u.get('en'):'';
  filtrar(true)
 }
 id('resultados').onclick=ev=>{
  const a=ev.target.closest('a');
  if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;
  ev.preventDefault();elegida=porId.get(a.dataset.k);guardar(true);listar();dibujar();
  ficha.focus({preventScroll:true});
  if(innerWidth<=750||ficha.getBoundingClientRect().top<0)ficha.scrollIntoView()
 };
 for(const [b,d] of [['anterior',-1],['siguiente',1]])id(b).onclick=()=>{p+=d;listar();id('resultados').scrollTop=0};
 q.oninput=filtro.onchange=()=>filtrar();window.onpopstate=recuperar;recuperar()
}
fetch('data/callejero.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(empezar).catch(()=>{
 id('cifras').textContent='No se ha podido abrir el índice. Vuelve a cargar la página.'
});

function reloj8(){
 let m=Math.round(v8.hora*60)%1440,h=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
 $('hora8').textContent=h;$('reloj8').value=m;$('dia8').value=v8.dia;
 $('play8').textContent=v8.ciclo?'Pausa':'Ciclo';$('vida8').setAttribute('aria-pressed',v8.vida);
 $('play8').setAttribute('aria-pressed',v8.ciclo)
}
function tiempo8(h){if(!now())epoch('today');v8.hora=h;v8.ciclo=false;reloj8();animate()}
function perfil8(){
 if(!v8.escena){
  let s=new T.Scene();v8.escena=s;s.background=new T.Color('#f5edda');let objeto=corte8();s.add(objeto);
  let luz=new T.DirectionalLight('#fff1dd',2.4);luz.position.set(17,21,32);s.add(luz,new T.HemisphereLight('#fff7e2','#ecc29a',1.72));
  v8.cam=new T.OrthographicCamera(-12,12,17,-17,.1,180)
 }
 let c=v8.cam,alto=Math.max(18,9*camH/camW),ancho=alto*camW/camH;
 c.left=-ancho;c.right=ancho;c.top=alto;c.bottom=-alto;c.updateProjectionMatrix();
 c.position.set(Math.sin(v8.giro)*54,22,Math.cos(v8.giro)*54);c.lookAt(0,14.6,0);
 viewer.render(v8.escena,c);
}
function cerrar8(){
 v8.corte=false;stageBox.classList.remove('enCorte');$('seccion8').hidden=true;animate();
}
function seccion8(){
 if(!readyView)return;v8.ciclo=false;v8.vida=false;reloj8();reset();mode='today';labels=false;ev=false;state();
 v8.corte=true;v8.giro=.26;$('girar8').value=.26;stageBox.classList.add('enCorte');$('seccion8').hidden=false;
 read('<small>Espantaperros · Corte explicativo</small><h2>Una torre dentro de otra</h2><p>El camino de ronda llega a media altura. Por debajo de ese paso, el cuerpo de la torre es macizo. Encima se abren dos pisos. El pasillo de cada uno rodea una cámara cuadrada.</p>'+table([['Adarve','14,50 m'],['Terraza','21,15 m'],['Espesor exterior','1,40 m'],['Núcleo cuadrado','3,05 m de lado'],['Cámara','1,85 m de lado']])+'<p class="note">Interpretación didáctica. El piso intermedio se ha situado a mitad del tramo. Los arcos indican el espacio abovedado. Las escaleras, los pasos y el templete se simplifican. El corte no sirve para tomar medidas de obra.</p><button onclick="tema8(0)">Ver el campanario</button>'+fuente8(),'data');
 mobile();animate()
}
function fuente8(){
 return '<p>'+href('ATARAL · ficha y autoría','https://www.ataral.es/inventario.php?id=torre-albarrana-de-espantaperros')+[34,37,42,44,46].map(n=>href('D313_'+n+' · A. Martínez Rubio','https://www.ataral.es/pdf/D313_'+n+'.pdf')).join('')+'</p>'
}
function fichas8(n){
 let lugar=['Espantaperros','La Galera','Puerta de Palmas'][n];
 return v8.datos.filter(f=>f.lugar===lugar).map(f=>'<div class="dato8"><small>'+textEsc(f.evidencia+(f.discrepancia?' · '+f.discrepancia:''))+'</small><h3>'+textEsc(f.periodo)+'</h3><p>'+textEsc(f.afirmacion)+'</p>'+href(textEsc(f.publicacion),f.url)+'</div>').join('')
}
function campana8(old){
 v8.antigua=old;
 $('pieza8').hidden=false;$('pieza8').textContent=old?'Hueco de 2003 · entorno actual':'Réplica de 2021 · entorno actual';
 for(let b of buttons('[data-bell]'))b.setAttribute('aria-pressed',String(old===Boolean(+b.dataset.bell)));
 animate()
}
function tema8(n){
 cerrar8();reset();ev=false;labels=false;mode='today';v8.antigua=false;$('pieza8').hidden=true;
 let texto='';placeTarget=-1;
 if(n===0){
   X=2455.5;Z=1212;dist=20;pitch=.094;Y=24.2;yaw=.35;
   texto='<small>01 / Espantaperros</small><h2>¿Qué falta entre los arcos?</h2><p>Fija la vista en el hueco del templete. Compara el levantamiento de 2003 con la réplica instalada en 2021. Solo cambia la campana. Todo lo que la rodea pertenece a la maqueta actual.</p><div class="row"><button data-bell="1" onclick="campana8(true)">2003 · Hueco</button><button data-bell="0" onclick="campana8(false)">2021 · Réplica</button></div><button class="solid" onclick="seccion8()">Abrir la torre en sección</button>'+fichas8(0)+href('Ayuntamiento · memoria 1231/21','https://www.aytobadajoz.es/files/archivos/ayto/2021_07/1231-21_memoria_y_presupuesto.pdf')+href('Crónica de la instalación · elDiario.es','https://www.eldiario.es/extremadura/badajoz/campana-torre-espantaperros-vuelve-repicar-143-anos-despues_1_8610910.html')+fuente8()
 }else if(n===1){
   X=2459;Z=1196;dist=46;pitch=.17;Y=7;yaw=1.39;
   texto='<small>02 / La Galera</small><h2>Seis luces en el muro</h2><p>Empieza a contar desde la torre. En la lámina de Martínez Rubio los huecos cambian de tamaño al acercarse a los extremos. La maqueta adapta las proporciones del dibujo a la longitud provisional del frente.</p><button onclick="tema8(0)">Subir al templete</button>'+fichas8(1)+fuente8()
 }else if(n===2){
   X=1746.6;Z=1288.8;Y=6;dist=36;pitch=.092;yaw=-2.62;placeTarget=4;
   texto='<small>03 / Puerta de Palmas</small><h2>La fecha y la piedra</h2><p>Una inscripción, una escalera y la piel de los torreones cuentan historias distintas. La maqueta muestra el estado de referencia. Los episodios documentados se leen a continuación.</p><button onclick="toGate()">A pie ante la puerta</button>'+fichas8(2)
 }else if(n===3){
   X=2400;Z=1212;dist=71;pitch=.45;Y=5;yaw=-.73;
   texto='<small>04 / Casas Coloradas</small><h2>A la sombra del soportal</h2><p>Acércate a las puertas, mira los balcones y sube a la altura de los tejados. La carpintería y las tejas se han modelado para dar escala. Queda por medir cada vano sobre el terreno.</p><div class="row"><button onclick="squareWalk()">Pasear</button><button onclick="go(5)">Fotografías y relato</button><button onclick="captura8()">Estudio fotogramétrico</button></div>'
 }
 read(texto,'walks');state();if(n===0)campana8(false);mobile()
}
function captura8(){
 read('<small>Casas Coloradas · Control de captura</small><h2>¿Se puede medir con estas fotos?</h2><p>Se compararon las imágenes DD 49 y DD 50 de Diego Delso. Los elementos repetidos de la fachada dificultan identificar la misma esquina en dos fotografías.</p>'+table([['Candidatas SIFT','123'],['Compatibles con plano','6'],['Compatibles con geometría epipolar','34'],['Puntos 3D certificados','0']])+'<p>Faltan una serie solapada, calibración, escala y puntos medidos de control. La malla de la plaza conserva su etiqueta de interpretación.</p><button onclick="go(5)">Ver las dos fotografías</button><h3>Revisar una serie local</h3><p class="note">Selecciona fotografías propias. El análisis local comprueba resolución y duplicados exactos. No envía archivos, conserva coordenadas ni genera una reconstrucción.</p><input id="fotos8" type="file" accept="image/jpeg,image/png,image/webp" multiple><div id="diag8" role="status"></div>','data');
 $('fotos8').onchange=async e=>{
  const out=$('diag8'),files=Array.from(e.target.files),seen=new Set();let fail=0,dup=0,validos=0,mn=Infinity;
  for(let f of files){
    out.textContent='Comprobando '+(fail+dup+validos+1)+' de '+files.length;
    try{
     if(!crypto.subtle)throw Error('Falta contexto seguro');
     let huella=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await f.arrayBuffer()))).join('.');
     if(seen.has(huella)){dup++;continue}
     let im=await createImageBitmap(f);seen.add(huella);mn=Math.min(mn,Math.min(im.width,im.height));im.close();validos++
    }catch{fail++}
  }
  out.innerHTML=table([['Imágenes únicas',validos],['Duplicadas',dup],['No leídas',fail],['Lado mínimo',isFinite(mn)?mn+' px':'—']])+'<p>'+(validos<2?'No hay un par de imágenes legibles y distintas.':'Hay imágenes distintas. Queda por comprobar el solape y la escala.')+'</p>'
 }
}
function controles8(){
 $('reloj8').oninput=e=>tiempo8(Number(e.target.value)/60);
 $('dia8').onchange=e=>{v8.dia=Number(e.target.value);tiempo8(v8.hora)};
 $('play8').onclick=()=>{if(!now())epoch('today');v8.ciclo=!v8.ciclo;v8.ultimo=0;reloj8();animate()};
 $('vida8').onclick=()=>{if(!now())epoch('today');v8.vida=!v8.vida;reloj8();animate()};
 $('luz8').onclick=()=>{let b=$('panel8');b.hidden=!b.hidden;$('luz8').setAttribute('aria-expanded',!b.hidden)};
 $('fin8').onclick=()=>{$('panel8').hidden=true;$('luz8').setAttribute('aria-expanded','false')};
 $('girar8').oninput=e=>{v8.giro=+e.target.value;animate()};
 $('salir8').onclick=()=>tema8(0);
 for(let b of buttons('[data-tema]'))b.onclick=()=>{$('fin8').click();tema8(+b.dataset.tema)};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(v8.corte)tema8(0);else $('fin8').click()}});
 if(!standalone){
   let nav=document.createElement('p');nav.innerHTML='<a href="casco.html" target="_blank" rel="noopener">Plano del casco ↗</a> · <a href="atlas.html" target="_blank" rel="noopener">Atlas ↗</a> · <a href="paseo.html" target="_blank" rel="noopener">Paseo visual ↗</a>';$('panel8').append(nav)
 }
 reloj8()
}


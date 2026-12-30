(()=>{
 const $=id=>document.getElementById(id);
 const vistas={
  persona:{sitio:'Calle San Juan',titulo:'El caminante',texto:'Elige una de las dos marchas capturadas en Carnegie Mellon. Mira cómo cambia el balanceo de los brazos. Observa los pliegues en los codos y las rodillas.',accion:'Pasear por San Juan',ruta:'calle=san-juan&persona=3',centro:[0,.9,0],vista:[2.48,.14,3.8],detalle:[0,1.563,-.032,2.8,.054,1.06],radio:1.12},
  ciguena:{sitio:'Sobre el Guadiana',titulo:'La cigüeña',texto:$('detalle').textContent,accion:'Volar sobre Badajoz',ruta:'vuelo=ciguena',centro:[0,.05,0],vista:[2.52,.62,3.44],detalle:[0,.066,-.48,2.12,.28,1.84],radio:1.3},
  globo:{sitio:'A la altura de las nubes',titulo:'El globo',texto:'Sigue con la vista los cables que unen la cesta y la envoltura. Acércate al quemador para ver la llama. En la ciudad, el vaivén del globo acompaña la deriva sobre el río.',accion:'Subir al globo',ruta:'vuelo=globo',centro:[0,4.9,0],vista:[.55,.14,45],detalle:[0,-4.24,0,.65,.24,10.15],radio:13},
  avioneta:{sitio:'Por encima de los tejados',titulo:'La avioneta',texto:'Busca las luces en los extremos de las alas y gira hasta ver la hélice de frente. En el vuelo sobre Badajoz prueba a inclinarte hacia una orilla y luego hacia la otra.',accion:'Pilotar la avioneta',ruta:'vuelo=avioneta',centro:[0,.21,.23],vista:[2.48,.47,15.8],detalle:[0,.21,-1.32,2.29,.21,7.77],radio:6.5}
 };
 const caja=$('encuadre'),botones=[...document.querySelectorAll('nav button')],modelos={};
 const s=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.012,320);
 let r;
 try{r=new GL({antialias:true,alpha:true})}
 catch(e){$('aviso').hidden=false;document.querySelector('.barra').hidden=true}
 if(r){
  r.setPixelRatio(Math.min(window.devicePixelRatio,2));
  r.outputColorSpace=T.SRGBColorSpace;
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
  caja.appendChild(r.domElement)
 }
 const luz=new T.DirectionalLight('#fff0da',2.24),borde=new T.DirectionalLight('#fff6de',1.68);
 s.add(luz,luz.target,borde,borde.target,new T.HemisphereLight('#fffaf0','#beb9ac',1.85));
 luz.castShadow=true;luz.shadow.mapSize.set(1024,1024);luz.shadow.bias=-.0002;
 const suelo=mesh(s,new T.PlaneGeometry(12,12),new T.ShadowMaterial({opacity:.16,color:0x1a2924}));
 suelo.castShadow=false;suelo.rotation.x=-pi/2;
 let id,modo,figura,punto,distancia,giro,elevacion,zoom,t=0,antes=0,frame=0,cerca=false;
 let pausa=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function pedir(){if(r&&!frame&&!document.hidden)frame=requestAnimationFrame(animar)}
 function animar(ahora){
  frame=0;
  if(!pausa&&antes)t+=Math.min(.08,(ahora-antes)/1000)*Number($('velocidad').value);
  antes=ahora;
  const n=Number($('marcha').value);
  const paso=t*2*pi/tomas16[n].duracion;
  figura.animar(t,paso,1,0,null,n,id==='ciguena'?$('patron17').value:'auto');
  const dis=distancia*Math.max(1,(cerca?.75:id==='persona'?.46:id==='globo'?.81:1.19)/cam.aspect)/zoom;
  const radio=dis*Math.cos(elevacion);
  cam.position.set(radio*Math.sin(giro),dis*Math.sin(elevacion),radio*Math.cos(giro)).add(punto);
  cam.lookAt(punto);r.render(s,cam);
  if(!pausa)pedir()
 }
 function reencuadrar(detalle=false){
  cerca=detalle;zoom=1;
  let a=detalle?modo.detalle:[...modo.centro,...modo.vista];
  punto=V(a[0],a[1],a[2]);[giro,elevacion,distancia]=a.slice(3);
  $('foco').textContent=cerca?'Entero':'Detalle';$('foco').setAttribute('aria-pressed',String(cerca));pedir()
 }
 function rotular(){
  $('reproducir').textContent=pausa?'Continuar':'Pausa';
  $('numero').textContent='0'+(Object.keys(vistas).indexOf(id)+1)+' / 04 · '+(pausa?'En pausa':'En movimiento')
 }
 function elegir(k){
  if(!Object.hasOwn(vistas,k))k='ciguena';
  id=k;modo=vistas[k];t=k==='ciguena'?.23:.09;
  $('modo').textContent=modo.sitio;$('titulo').textContent=modo.titulo;
  $('detalle').textContent=modo.texto;$('accion').textContent=modo.accion;
  $('entrar').href='./?'+modo.ruta;
  for(let b of botones)b.setAttribute('aria-pressed',String(b.dataset.id===k));
  $('captura').hidden=k!=='persona';$('vuelo17').hidden=k!=='ciguena';
  rotular();
  if(!r)return;
  if(figura)figura.p.visible=false;
  if(!modelos[k]){const p=group(s);modelos[k]={p,animar:figuras15[k](p)}}
  figura=modelos[k];figura.p.visible=true;
  const d=modo.radio,o=V(...modo.centro);
  suelo.visible=k==='persona';
  luz.position.set(-1.6,2.85,-2.36).multiplyScalar(d).add(o);luz.target.position.copy(o);
  borde.position.set(1.34,.9,2.3).multiplyScalar(d).add(o);borde.target.position.copy(o);
  Object.assign(luz.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:.05,far:7*d});
  luz.shadow.normalBias=d*.003;
  luz.shadow.camera.updateProjectionMatrix();
  reencuadrar()
 }
 function ajustar(){
  let w=caja.clientWidth,h=caja.clientHeight;
  if(!r||!w||!h)return;
  r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();pedir()
 }
 const mover=(x,y)=>{giro-=x;elevacion=clamp(elevacion+y,id==='persona'?-.04:-1.3,1.49);pedir()};
 const acercar=f=>{zoom=clamp(zoom*f,.7,cerca?1.82:2.65);pedir()};
 let raton=null;
 caja.onpointerdown=e=>{if(raton)return;caja.setPointerCapture(e.pointerId);raton=e};
 caja.onpointermove=e=>{
  if(!raton||raton.pointerId!==e.pointerId)return;
  mover((e.clientX-raton.clientX)*.009,(e.clientY-raton.clientY)*.008);raton=e
 };
 caja.onlostpointercapture=()=>raton=null;
 caja.addEventListener('wheel',e=>{if(!e.ctrlKey){e.preventDefault();acercar(Math.exp(-e.deltaY*.0012))}},{passive:false});
 const teclas={ArrowLeft:()=>mover(-.15,0),ArrowRight:()=>mover(.15,0),ArrowUp:()=>mover(0,.14),ArrowDown:()=>mover(0,-.14),'+':()=>acercar(1.14),'-':()=>acercar(.88),' ':()=>$('reproducir').click()};
 caja.onkeydown=e=>{if(Object.hasOwn(teclas,e.key)){e.preventDefault();teclas[e.key]()}};
 for(const b of botones)b.onclick=()=>{location.hash=b.dataset.id};
 $('mas').onclick=()=>acercar(1.2);$('menos').onclick=()=>acercar(1/1.2);
 $('foco').onclick=()=>reencuadrar(!cerca);$('volver').onclick=()=>reencuadrar();
 $('reproducir').onclick=()=>{pausa=!pausa;antes=0;rotular();pedir()};
 document.addEventListener('visibilitychange',()=>{antes=0;pedir()});
 window.addEventListener('hashchange',()=>elegir(location.hash.slice(1)));
 $('patron17').onchange=()=>{figura.p.rotation.z=0;t=.14;pedir()};
 $('marcha').onchange=()=>{t=.09;pedir()};
 materia16.avisar(pedir);materia16.entorno(s,true);
 elegir(location.hash.slice(1));ajustar();new ResizeObserver(ajustar).observe(caja)
})();

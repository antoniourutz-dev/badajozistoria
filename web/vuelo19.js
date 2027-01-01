// Vuelo de la cigüeña en la ciudad actual y las escenas interpretativas. Coordenadas del visor en metros.
// El apoyo se calcula sobre la malla de visita. No representa nidos observados.
const vuelo19=(()=>{
 const pies=.466,subida=4.8,curva=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const activo=()=>visita10.tipo==='ciguena'&&(now()||eras20.activa());
 const choque=(...args)=>now()&&obstaculos20.choque(...args);
 const sobreAgua=(x,z)=>isWater(x,z)&&(!now()||!atCross(x,z));
 const caja=(b,x,z,d)=>Math.abs(b[0]-x)<=d+b[3]&&Math.abs(z+b[1])<=d+b[7];
 let cache,estado,sombra;
 // Índice en torno al ave. Proyectar los triángulos, incluidas las cubiertas
 // inclinadas y las piezas singulares transformadas a coordenadas de la ciudad.
 function entorno(){
  const pasado=!now();
  const locales=pasado?[]:active.filter(n=>n.o.visible&&caja(n.boundingVolume.box,X,Z,21));
  const edificios=pasado?(visita10.era>=3?[visita10.erario[visita10.era]]:[]):[PLA,GAL,MON,castillito,templo14.torre,templo14.base,soledad20.grupo].filter(o=>o?.visible);
  if(cache&&cache.pasado===pasado&&Math.hypot(cache.x-X,cache.z-Z)<5&&cache.n===locales.length&&cache.m===edificios.length&&
      locales.every(n=>cache.vistos.has(n.o)))return cache;
  const tabla=new Map(),x0=X-16,z0=Z-16;
  const a=V(),b=V(),c=V(),vol=new T.Box3();
  function indexar(o){
   if(!o.isMesh||o.isInstancedMesh||!o.visible)return;
   const g=o.geometry;
   if(!g.boundingBox)g.computeBoundingBox();
   vol.copy(g.boundingBox).applyMatrix4(o.matrixWorld);
   if(vol.max.x<x0||vol.min.x>x0+32||vol.max.z<z0||vol.min.z>z0+32)return;
   const q=g.attributes.position,id=g.index?.array,total=id?id.length:q.count;
   for(let i=0;i<total;i+=3){
    a.fromBufferAttribute(q,id?id[i]:i).applyMatrix4(o.matrixWorld);
    b.fromBufferAttribute(q,id?id[i+1]:i+1).applyMatrix4(o.matrixWorld);
    c.fromBufferAttribute(q,id?id[i+2]:i+2).applyMatrix4(o.matrixWorld);
    const xi=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x)-x0)),xe=Math.min(31,Math.floor(Math.max(a.x,b.x,c.x)-x0));
    if(xi>xe)continue;
    const zi=Math.max(0,Math.floor(Math.min(a.z,b.z,c.z)-z0)),ze=Math.min(31,Math.floor(Math.max(a.z,b.z,c.z)-z0));
    if(zi>ze)continue;
    const dx=b.x-a.x,dz=b.z-a.z,ex=c.x-a.x,ez=c.z-a.z,d=dx*ez-ex*dz;
    if(Math.abs(d)<1e-6)continue;
    const cara={x:a.x,z:a.z,h:a.y,u:ez/d,v:-ex/d,s:-dz/d,t:dx/d,b:b.y-a.y,c:c.y-a.y};
    for(let j=zi;j<=ze;j++)for(let k=xi;k<=xe;k++){
     const l=j*32+k;
     if(!tabla.has(l))tabla.set(l,[]);
     tabla.get(l).push(cara)
    }
   }
  }
  for(const n of locales){n.o.updateWorldMatrix(true,false);indexar(n.o)}
  for(const o of edificios){o.updateWorldMatrix(true,true);o.traverseVisible(indexar)}
  const suelo=pasado?eras20.piso:pavimento15(X,Z);
  function techo(x,z){
   const celda=tabla.get(Math.floor(z-z0)*32+Math.floor(x-x0));
   let h=-Infinity;
   if(celda)for(const f of celda){
    const dx=x-f.x,dz=z-f.z,l=f.u*dx+f.v*dz,m=f.s*dx+f.t*dz;
    if(l>=-1e-6&&m>=-1e-6&&l+m<=1.000001)h=Math.max(h,f.h+l*f.b+m*f.c)
   }
   return h
  }
  cache={pasado,x:X,z:Z,n:locales.length,m:edificios.length,vistos:new Set(locales.map(n=>n.o)),techo,
   piso:pasado?suelo:(x,z)=>sobreAgua(x,z)?riverLevel:suelo(x,z)};
  return cache
 }
 const borde=Array.from({length:12},(_,k)=>[Math.cos(k*pi/6),Math.sin(k*pi/6)]);
 function altura(c,x,z,r=0){
  let h=c.techo(x,z);
  if(r)for(const [a,b] of borde)h=Math.max(h,c.techo(x+a*r,z+b*r));
  return h
 }
 function apoyo(c,x,z){
  const pav=c.piso(x,z),techo=c.techo(x,z),y=Math.max(pav,techo);
  if(sobreAgua(x,z)&&techo<pav+.3)return null;
  if(now()&&obstaculos20.despeje(x,z,y+pies,Math.max(y+3.8,estado?.cota??y)))return null;
  // Rechazar aleros, desniveles abruptos y rincones sin sitio para desplegar las alas.
  for(const [a,b] of borde){
   const u=x+.46*a,v=z+.46*b;
   if(Math.abs(Math.max(c.piso(u,v),c.techo(u,v))-y)>.19||c.techo(x+1.34*a,z+1.34*b)>y+.26)return null;
   if(sobreAgua(u,v)&&techo<pav+.3)return null
  }
  return {y,tipo:techo>pav+.38?'Cubierta':now()&&atCross(x,z)?'Puente':'Suelo'}
 }
 function crearSombra(){
  const can=document.createElement('canvas');can.width=can.height=96;
  const ctx=can.getContext('2d'),g=ctx.createRadialGradient(48,48,1,48,48,47);
  g.addColorStop(0,'rgba(0,0,0,.68)');g.addColorStop(.4,'rgba(0,0,0,.3)');g.addColorStop(1,'#0000');
  ctx.fillStyle=g;ctx.fillRect(0,0,96,96);
  const a=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(can),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));
  a.rotation.x=-pi/2;a.visible=false;scene.add(a);return a
 }
 function iniciar(r=null,posada=false){
  const v=visita10;cache=null;
  estado={fase:'vuelo',cota:null,objetivo:r?subida:32,vel:r?4:9,apoyo:0,alas:0,obstaculo:false,
    r,s:r?r.s:0,espera:true,plan:posada,rumbo:yaw,ascenso:0};
  v.altura=estado.objetivo;
  if(r){pitch=.062;dist=59}
  if(!sombra)sombra=crearSombra();
  stageBox.classList.add('ave19');
  $('vuelo19').hidden=false;
  controles()
 }
 function salir(){
  cache=null;estado=null;
  if(sombra)sombra.visible=false;
  stageBox.classList.remove('ave19');
  $('vuelo19').hidden=true
 }
 function controles(){
  const e=estado,v=visita10;
  if(!e)return;
  const pos=e.fase==='posada',baja=e.fase==='aterrizando',sube=e.fase==='despegando';
  const boton=$('posar19');
  boton.textContent=e.plan?'Cancelar':pos?'Despegar':baja?'Remontar':sube?'Despegando':'Posarse';
  boton.disabled=sube;
  $('aire10').hidden=pos;
  const ruta=$('ruta19');
  ruta.textContent=e.r?'Libre':now()?'Calles':'Circuito';
  ruta.title=e.r?'Dejar de seguir el trazado':now()?'Elegir una calle para volar':'Repetir el vuelo de esta época';
  $('vehiculo10').textContent=pos?'Cigüeña · '+e.apoyada.tipo:e.obstaculo?(e.motivo||'Gira o sube'):e.espera?'Leyendo el terreno…':
   (e.r?e.r.name:now()?'Cigüeña':'Era '+(v.era+1))+' · '+v.altura.toLocaleString('es',{maximumFractionDigits:v.altura<10?1:0})+' m'
 }
 function soltar(){
  if(estado?.r){estado.r=null;controles()}
 }
 function calle(j,posada=false){
  cerrarMenu10();ir9(j);
  const r=bz9.tramo;
  elegir10('ciguena',r,posada);
  $('query').blur();
  state()
 }
 function rutas(){
  if(estado.r){soltar();msg('Vuelo libre. Gira con las flechas o arrastra.');return}
  if(!now())return eras20.comenzar(visita10.era);
  menu10(0);
  $('lista19').scrollIntoView({block:'nearest'})
 }
 function partir(){
  const e=estado;
  e.apoyada??={y:entorno().piso(X,Z)};e.plan=false;e.fase='despegando';e.objetivo=Math.max(subida,e.cota-entorno().piso(X,Z)+3.5);
  e.obstaculo=false;e.espera=false;
  if(e.r&&e.s>=e.r.L-4)soltar();
  if(visita10.pausa)pausar10();
  controles();animate()
 }
 function posar(){
  if(!activo()||!estado)return;
  const e=estado,v=visita10;
  if(e.fase==='posada'||e.fase==='aterrizando'){partir();return}
  if(e.fase==='despegando')return;
  if(e.espera){e.plan=!e.plan;controles();return}
  e.apoyada=apoyo(entorno(),X,Z);
  if(!e.apoyada){
   msg('Busca una superficie ancha y seca para posarte.');return
  }
  if(v.pausa)pausar10();
  e.fase='aterrizando';e.vel=Math.min(2.4,e.vel);e.obstaculo=false;
  controles();animate()
 }
 function regular(delta){
  const e=estado;
  if(!e)return;
  if(delta>0&&['posada','aterrizando'].includes(e.fase)){partir();return}
  if(e.fase!=='vuelo')return;
  if(visita10.pausa)pausar10();
  const c=entorno(),minima=Math.max(1.22,altura(c,X,Z,1.22)-c.piso(X,Z)+1.2);
  if(delta<0&&e.objetivo<=minima+.03&&visita10.altura<minima+.55){posar();return}
  e.objetivo=clamp(e.objetivo+delta,minima,650);animate()
 }
 function girar(a){
  if(!a)return;
  if(estado?.fase==='posada'){estado.vista=(estado.vista||0)+a;animate();return}
  soltar();yaw+=a
 }
 function pendiente(x,z){
  if(!now())return false;
  // Esperar las teselas locales cuando se baja. No se bloquea por el resto de la ciudad.
  function sinDatos(n){
   if(!n||!caja(n.boundingVolume.box,x,z,5))return false;
   if(n.content&&!n.o?.visible)return true;
   return !!n.children?.some(sinDatos)
  }
  return sinDatos(root)
 }
 function paso(t,dt){
  const e=estado,v=visita10,d=autoKeys;
  if(!e)return;
  if(!now()&&!v.plano)mostrarEra10();
  if(e.cota==null)e.cota=(now()?ground7(X,Z):eras20.piso(X,Z))+e.objetivo;
  if(v.pausa)return;
  if(v.altura<48&&pendiente(X,Z)){
   e.espera=true;controles();
   if(!inflight&&!queue.length&&failed.length)msg('Faltan datos de edificios para volar bajo aquí.');
   return
  }
  const c=entorno();
  if(e.espera){
   e.espera=false;
   e.cota=Math.max(e.cota,altura(c,X,Z,1.23)+1.25);
   while(choque(X,e.cota,Z))e.cota+=.28;
   if(e.plan){e.plan=false;posar()}
  }
  v.tiempo+=dt;
  const giro=d.has('a')-d.has('d'),tecla=v.tecla;
  if(e.fase==='posada'){
   if(tecla==='e'||d.has('w'))partir();
   else if(giro){girar(giro*dt*1.7);animate()}
   controles();return
  }
  if(giro)girar(giro*dt*1.38);
  if(tecla)regular((tecla==='e'?1:-1)*dt*clamp(v.altura*.8,3.8,38));
  const baja=e.fase==='aterrizando',sube=e.fase==='despegando';
  let y0=e.cota;
  const deseada=baja?0:sube?4:e.r?5.8:clamp(4+v.altura*.48,4.2,12);
  e.vel+=((d.has('s')?deseada*.3:d.has('w')?deseada*1.75:deseada)-e.vel)*(1-Math.exp(-dt*(baja?3.5:3)));
  if(e.r&&e.s>=e.r.L-3&&!baja){soltar();msg('Fin del trazado. Sigues en vuelo libre.')}
  e.obstaculo=false;e.motivo='';
  let m=e.vel*dt*(sube?curva((e.cota-e.apoyada.y-.5)/1.8):1);
  while(m>1e-6){
   const avance=Math.min(m,.24);
   let nx=X-Math.sin(yaw)*avance,nz=Z-Math.cos(yaw)*avance;
   if(e.r){
    const s=e.s+avance;[nx,nz]=e.r.pos(s);
    const a=e.r.pos(s-1.6),b=e.r.pos(s+3.1),ang=Math.atan2(a[0]-b[0],a[1]-b[1]);
    yaw+=Math.atan2(Math.sin(ang-yaw),Math.cos(ang-yaw))*Math.min(1,avance*2)
   }
   const min=altura(c,nx,nz,1.31);
   const motivo=choque(nx,e.cota,nz);
   if(motivo)e.motivo=motivo+' · gira o sube';
   if(motivo||(!now()&&(nx<125||nz<110||nx>3650||nz>2800))||nx< -4800||nz< -4800||nx>17900||nz>13200||min>e.cota-.38||
     c.piso(nx,nz)>e.cota-.44||baja&&!apoyo(c,nx,nz)){
    e.obstaculo=!baja;e.vel=0;break
   }
   X=nx;Z=nz;if(e.r)e.s+=avance;m-=avance
  }
  const suelo=c.piso(X,Z),bajo=c.techo(X,Z),obst=altura(c,X,Z,1.23);
  let y=Math.max(suelo+e.objetivo,obst+1.12);
  if(e.r&&!baja){
   // La malla puede cerrar un paso cubierto. Ganar altura antes, sin atravesarlo.
   for(let i=.45;i<=8;i+=.45){
    const [a,b]=e.r.pos(e.s+i);
    y=Math.max(y,altura(c,a,b,1.34)+1.2-i*.47);
    // Elevar la ruta solo si encuentra un volumen a la altura de paso.
    // También se puede volar por debajo de un tirante o de una copa.
    let paso=Math.max(e.cota,Math.min(y,e.cota+i*.45));
    while(paso<e.cota+5&&choque(a,paso,b,1.39,.8))paso+=.29;
    if(paso>e.cota+i*.45)y=Math.max(y,paso+.16-i*.37)
   }
  }
  if(baja){
   const base=apoyo(c,X,Z);
   if(!base){e.fase='vuelo';e.objetivo=Math.max(v.altura,subida);msg('No hay apoyo suficiente aquí.')}
   else{
    e.apoyada=base;
    y=base.y+pies
   }
  }
  const rapidez=baja?clamp((e.cota-y)*1.43,.66,30):sube?3.45:clamp(v.altura*1.3,4.7,48);
  const inc=clamp(y-e.cota,-dt*rapidez,dt*rapidez);
  const fin=Math.max(e.cota+inc,Math.max(bajo,suelo)+pies),n=Math.ceil(Math.abs(fin-e.cota)/.16);
  for(let i=1;i<=n;i++){
   const h=y0+(fin-y0)*i/n,obstaculo=choque(X,h,Z);
   if(obstaculo){
    e.obstaculo=true;e.motivo=obstaculo+' · gira';
    e.objetivo=Math.max(1.22,e.cota-suelo);
    if(baja||sube)e.fase='vuelo';
    break
   }
   e.cota=h
  }
  const rel=e.cota-Math.max(suelo,bajo);
  if(baja&&e.apoyada&&Math.abs(e.cota-y)<.005&&e.vel<.15){
   e.cota=y;e.fase='posada';e.vel=0;e.vista=0;e.alas=e.apoyo=1;v.inclina=0
  }else if(sube&&rel>2.9){e.fase='vuelo';e.vista=0}
  e.apoyo=baja||sube?1-curva((rel-.58)/1.7):0;
  e.alas=baja||sube?1-curva((rel-pies)/.64):0;
  e.ascenso+=((dt?(e.cota-y0)/dt:0)-e.ascenso)*(1-Math.exp(-dt*5));
  v.altura=Math.max(0,e.cota-suelo);
  dist=clamp(54+v.altura*1.7,54,820);pitch=clamp(pitch,-.23,1.1);
  controles();animate()
 }

 function camara(){
  const v=visita10,e=estado,{p,animar}=v.modelos.ciguena;
  const c=entorno(),dt=v.pausa?0:v.dt,apoyada=e.fase==='posada',j=v.toma;
  const viraje=clamp(Math.atan2(Math.sin(yaw-v.anterior),Math.cos(yaw-v.anterior))/Math.max(.016,dt),-1,1);
  v.anterior=yaw;
  v.inclina+=((apoyada?0:.46*viraje)-v.inclina)*(1-Math.exp(-dt*5.8));
  const y=e.cota??(c.piso(X,Z)+e.objetivo),t=v.tiempo;
  const oscila=(1-e.apoyo)*(.038*Math.sin(t*2)-.018*Math.sin(t*12.35));
  p.visible=true;p.position.set(X,y+oscila,Z);p.rotation.order='YXZ';
  p.rotation.y=yaw;p.rotation.z=v.inclina;
  p.rotation.x=apoyada?0:clamp(e.ascenso*.032,-.21,.25)*(1-e.apoyo)+.11*e.apoyo*(1-e.alas);
  const aleteo=e.fase==='despegando'||e.fase==='aterrizando'||e.ascenso>1;
  animar(t,0,0,v.inclina,null,0,aleteo?'batido':'auto',e.apoyo,e.alas);
  const base=Math.max(c.piso(X,Z),c.techo(X,Z)),h=y-base;
  sombra.visible=h<6&&!sobreAgua(X,Z);
  if(sombra.visible){
   sombra.position.set(X,base+.023,Z);sombra.scale.set(1.59-1.11*e.alas,.9,.8);
   sombra.material.opacity=clamp(1.04-h*.17,.08,1);sombra.rotation.z=yaw
  }
  // Orbitar alrededor de la cigüeña posada, sin arrastrar sus patas.
  const foco=!now()&&e.r&&j===2&&v.era>=3&&!apoyada;
  const rumbo=yaw+(foco?-1.35:[0,.72,1.52,2.84][j])+(e.vista||0)+e.alas*.89;
  const ajuste=foco?[.31,.24,.046,.128][v.era-3]*clamp(1.37-v.altura/15,0,1):0;
  const inclinacion=clamp(pitch+(j?.03:.126)+.11*e.alas-ajuste,-.36,1.19);
  const radio=(3.57-e.alas*1.53)*Math.max(1,.83/camera.aspect);
  const si=Math.sin(rumbo),co=Math.cos(rumbo),dx=si*Math.cos(inclinacion),dz=co*Math.cos(inclinacion),dy=Math.sin(inclinacion);
  let largo=radio;
  for(let k=.22;k<=radio;k+=.14){
   const u=X+k*dx,w=Z+k*dz;
   if(choque(u,y+k*dy,w,.14,.15)||y+k*dy<Math.max(c.techo(u,w),c.piso(u,w))+.2){largo=Math.max(.16,k-.25);break}
  }
  p.visible=largo>(apoyada?.57:.94);
  camera.position.set(X+largo*dx,y+largo*dy+.08*e.alas,Z+largo*dz);
  camera.lookAt(X-.38*si,y+.09-.38*dy,Z-.38*co)
 }
 function tecla(k,on){
  if(k!=='p')return false;
  if(on)posar();return true
 }
 return {iniciar,activo,pendiente,salir,calle,soltar,rutas,regular,girar,posar,paso,camara,tecla,get estado(){return estado}}
})();

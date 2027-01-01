// Los cuatro modelos son guías visuales del visitante. Nunca forman parte de una restitución histórica.
const visita10={modelos:{},tipo:'',ultimo:0,tiempo:0,pausa:false,paso:0,erario:[],historia:[],era:-1};
const formatos10={
 avioneta:['Avioneta',31,135,17.4],globo:['Globo',4,111,46],ciguena:['Cigüeña',12,66,4.12],persona:['Tercera persona',0,0,4.23]
};
function crearModelo10(tipo){
 const p=group(scene),animar=figuras15[tipo](p);
 // Evitar que una sombra de la figura quede congelada en el mapa solar del barrio.
 p.traverse(o=>{if(o.isMesh)o.castShadow=false});
 if(tipo==='persona'){
  const c=document.createElement('canvas');c.width=c.height=64;
  const g=c.getContext('2d'),d=g.createRadialGradient(32,32,1,32,32,32);
  d.addColorStop(0,'rgba(0,0,0,.58)');d.addColorStop(.54,'rgba(0,0,0,.26)');d.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=d;g.fillRect(0,0,64,64);
  const a=new T.Mesh(new T.PlaneGeometry(.72,.95),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
  a.rotation.x=-pi/2;a.position.y=.018;p.add(a)
 }
 p.visible=false;return {p,animar}
}
const tomas15=['Seguimiento','Tres cuartos','Perfil','De frente'];
function camara15(){
 const v=visita10;
 v.toma=(v.toma+1)%tomas15.length;
 mostrarToma15();animate()
}
function mostrarToma15(){
 const n=visita10.toma,b=$('camara15');
 b.textContent=tomas15[n]+' ↻';b.title='Cambiar a '+tomas15[(n+1)%tomas15.length];
 b.setAttribute('aria-label','Cámara en '+tomas15[n]+'. '+b.title)
}
function parar10(){
 vuelo19.salir();
 const v=visita10,m=v.modelos[v.tipo];
 if(m)m.p.visible=false;
 v.tipo='';v.tiempo=0;v.inclina=0;v.ultimo=0;v.pausa=false;v.tecla='';v.prev=null;autoKeys.clear();
 $('camara15').hidden=true;$('mandos10').hidden=true
}
function pausar10(){
 const v=visita10;v.pausa=!v.pausa;v.ultimo=0;$('pausa10').textContent=v.pausa?'Continuar':'Pausa';animate()
}
function salir10(){
 const modo=visita10.tipo;parar10();parar9();passage=null;if(modo&&modo!=='persona'){dist=289;pitch=.6;Y=0;flyMode=false}state()
}
function elegir10(tipo,tramo=null,posada=false){
 $('explora10').close();$('fin8').click();
 if(tipo==='libre'){parar10();flyView();return}
 const a=tipo==='persona',v=visita10;
 parar10();if(v8.corte)cerrar8();
 if(a&&!walk){
   if(!now()){ir9(0);msg('El paseo con caminante comienza en el San Juan actual.')}
   else if(Math.hypot(X-2400,Z-1200)>5000)ir9(0);else footView()
 }
 if(!a){parar9();walk=false;passage=null;flyMode=true;dist=245;pitch=.315;Y=0}
 ride=false;ev=false;labels=false;turn='girar';v.tipo=tipo;
 v.modelos[tipo]??=crearModelo10(tipo);v.altura=formatos10[tipo][2];v.vel=1;v.anterior=yaw;
 v.modelos[tipo].p.visible=true;v.ultimo=0;
 v.toma=0;v.paso=0;v.giro=0;v.impulso=0;v.altitud=null;v.fraccion=0;v.ritmo=0;
 $('camara15').hidden=false;mostrarToma15();
 $('mandos10').hidden=false;$('vehiculo10').textContent=formatos10[tipo][0];
 $('aire10').hidden=a;$('pausa10').textContent='Pausa';$('persona10').hidden=!a;
 if(vuelo19.activo())vuelo19.iniciar(tramo,posada);
 $('persona10').textContent=bz9.tramo?'Paseo automático':atCross(X,Z)?'Cruzar':'Caminar';
 state();mobile()
}
function tecla10(k,on){
 const v=visita10;if(!v.tipo||v.tipo==='persona')return false;
 if(vuelo19.activo()&&vuelo19.tecla(k,on))return true;
 if(k===' '&&on){pausar10();return true}
 if(!['q','e'].includes(k))return false;
 if(on||v.tecla===k)v.tecla=on?k:'';animate();return true
}
function avanzar10(t){
 const v=visita10,modo=v.tipo;
 if(!modo)return;
 if((modo==='persona'&&!walk)||ev||ride){parar10();return}
 const a=modo==='persona',dt=v.ultimo?clamp((t-v.ultimo)*.001,0,.12):0;
 v.ultimo=t;v.dt=dt;
 if(document.hidden||document.querySelector('dialog[open]')){v.ultimo=0;return}
 if(vuelo19.activo()){vuelo19.paso(t,dt);return}
 const [nombre,speed]=formatos10[modo],d=autoKeys;
 if(!a){
  const avance=v.pausa?0:dt;
  yaw+=(d.has('a')-d.has('d'))*dt*(modo==='globo'?.53:.9);
  v.altura=clamp(v.altura+dt*((v.tecla==='e')-(v.tecla==='q'))*43,60,650);
  const viento=modo==='globo'?.17*Math.sin(v.tiempo*.234):0;
  let m=speed*avance*(d.has('w')?2.45:d.has('s')?.28:1);
  X-=Math.sin(yaw+viento)*m;Z-=Math.cos(yaw+viento)*m;
  const [x0,z0,x1,z1]=/^e[0-6]$/.test(mode)?[125,110,3650,2800]:[-4800,-4800,17900,13200];
  if(X<x0||Z<z0||X>x1||Z>z1){
   X=clamp(X,x0,x1);Z=clamp(Z,z0,z1);
   yaw=Math.atan2(X-2060,Z-1390);
   if(!v.pausa){pausar10();msg('Límite del modelo. Pulsa Continuar para volver hacia la ciudad.')}
  }
  v.tiempo+=avance;dist=v.altura+119;pitch=clamp(pitch,.095,1.13);
  if(!v.pausa||d.size||v.tecla)animate()
 }
}
function camara10(h,eye,t){
 const v=visita10,modo=v.tipo;
 if(!modo)return;
 if(vuelo19.activo()){vuelo19.camara();return}
 const {p,animar}=v.modelos[modo],a=modo==='persona';
 const vuelo=modo==='ciguena',flota=modo==='globo',j=v.toma||0;
 const desvio=a?[0,.87,1.57,2.88][j]:[0,.62,1.47,2.81][j];
 const ang=yaw+desvio,si=Math.sin(ang),co=Math.cos(ang);
 const dis=formatos10[modo][3]*(a?[1,.86,.89,.83][j]:[1,.9,.82,.96][j])*(a?1:Math.max(1,.88/camera.aspect));
 if(a){
  const dx=v.prev?X-v.prev[0]:0,dz=v.prev?Z-v.prev[1]:0;
  const recorrido=Math.hypot(dx,dz),paso=recorrido>1.5?0:recorrido;v.prev=[X,Z];
  const moviendo=paso>.0004;
  if(moviendo){
   v.paso=(v.paso+paso*pi/.678)%(2*pi);
   const deseado=Math.atan2(-dx,-dz)-yaw;
   v.giro+=Math.atan2(Math.sin(deseado-v.giro),Math.cos(deseado-v.giro))*.47
  }
  const deseado=moviendo?1:0;
  v.impulso+=(deseado-v.impulso)*(1-Math.exp(-Math.max(.016,v.dt)*19));
  if(!moviendo&&v.impulso>.015&&!document.hidden)animate();
  if(!moviendo&&v.impulso<=.015)v.impulso=0;
  const firme=pavimento15(X,Z),altura=firme(X,Z),rumbo=yaw+v.giro;
  const c=Math.cos(rumbo),s=Math.sin(rumbo);
  p.position.set(X,altura,Z);p.rotation.y=rumbo;
  v.ritmo+=(clamp((paso/Math.max(.001,v.dt)-1.5)/.32,0,1)-v.ritmo)*(1-Math.exp(-v.dt*6));
  animar(t*.001,v.paso,v.impulso,0,(x,z)=>firme(X+x*c+z*s,Z+z*c-x*s)-altura,v.ritmo);
  const centro=V(X,altura+1.04,Z);
  const dir=V(si,clamp((j?.197:.344)+pitch*.64,.12,1),co).normalize();
  walker.set(centro,dir);walker.far=dis+.31;
  const candidatos=active.filter(n=>n.o.visible&&n._box.distanceToPoint(centro)<6).map(n=>n.o);
  for(const o of [PLA,MON,GAL,castillito,templo14.torre,templo14.base])if(o?.visible&&o.position.distanceTo(centro)<135)candidatos.push(...o.children);
  const golpe=walker.intersectObjects(candidatos,false)[0];
  const largo=golpe?clamp(golpe.distance-.52,.4,dis):dis;
  const cam=centro.clone().addScaledVector(dir,largo);
  p.visible=largo>1.3;
  camera.position.copy(cam);camera.position.y=Math.max(cam.y,ground7(cam.x,cam.z)+.68);
  camera.lookAt(X-si*(j?.22:1.04),altura+(j?1.03:1.13)-pitch*1.35,Z-co*(j?.22:1.04));
  $('vehiculo10').textContent='Tercera persona'
 }else{
  const reloj=v.tiempo,balance=vuelo?Math.max(0,Math.sin(1.11*reloj+.38))**2:0;
  v.altitud=v.altitud==null?h:v.altitud+(h-v.altitud)*(1-Math.exp(-v.dt*2.35));
  const alto=v.altitud+v.altura+Math.sin(reloj*1.5)*(flota?.36:vuelo?.083:.037)-.033*balance*Math.sin(reloj*12.35);
  p.position.set(X,alto,Z);p.rotation.order='YXZ';p.rotation.y=yaw;
  const giro=clamp(Math.atan2(Math.sin(yaw-v.anterior),Math.cos(yaw-v.anterior))/Math.max(.016,v.dt),-1,1);v.anterior=yaw;
  v.inclina+=(giro*.48-v.inclina)*(1-Math.exp(-6*v.dt));
  p.rotation.z=flota?.021*Math.sin(reloj):v.inclina;
  p.rotation.x=vuelo?Math.sin(reloj*2)*.028:0;
  p.visible=true;animar(reloj,0,0,v.inclina);
  const angulo=clamp(pitch+(vuelo?[.29,.21,.03,.13][j]:flota?-.115:0),.09,1.28);
  const atras=dis*Math.cos(angulo),foco=alto+(flota?4.7:0);
  camera.position.set(X+si*atras,foco+dis*Math.sin(angulo),Z+co*atras);
  camera.lookAt(X-si*dis*.135,foco+dis*.037-Math.sin(angulo)*dis*.135,Z-co*dis*.135);
  $('vehiculo10').textContent=formatos10[modo][0]+' · '+Math.round(v.altura)+' m'
 }
}

// Reutilizar las caras del firme en un radio corto. Las coordenadas de las vías
// ya están en el sistema del visor. La explanada tiene su propia transformación.
function pavimento15(cx,cz){
 let cache=visita10.firme;
 if(!cache||Math.hypot(cache.x-cx,cache.z-cz)>3.4||laneGroups.length!==cache.n){
  const caras=[];
  for(const {o} of laneGroups){
   const geo=o.geometry;
   if(!geo.boundingBox)geo.computeBoundingBox();
   const b=geo.boundingBox;
   if(b.max.x<cx-18||b.min.x>cx+18||b.max.z<cz-18||b.min.z>cz+18)continue;
   const a=geo.attributes.position.array;
   for(let i=0;i<a.length;i+=9){
    const x=a[i],z=a[i+2];
    if(Math.max(x,a[i+3],a[i+6])<cx-18||Math.min(x,a[i+3],a[i+6])>cx+18||
       Math.max(z,a[i+5],a[i+8])<cz-18||Math.min(z,a[i+5],a[i+8])>cz+18)continue;
    const ax=a[i+3]-x,az=a[i+5]-z,bx=a[i+6]-x,bz=a[i+8]-z,d=ax*bz-az*bx;
    if(Math.abs(d)>.00001)caras.push({x,z,ax,az,bx,bz,inv:1/d,h:a[i+1],ha:a[i+4]-a[i+1],hb:a[i+7]-a[i+1]})
   }
  }
  cache=visita10.firme={x:cx,z:cz,n:laneGroups.length,caras}
 }
 const patio=templo14.suelo;
 const usaPatio=patio?.visible&&Math.hypot(cx-patio.position.x,cz-patio.position.z)<47;
 const rayo=usaPatio?new T.Raycaster(V(0,0,0),V(0,-1,0),0,3):null;
 if(usaPatio)patio.updateMatrixWorld(true);
 return (x,z)=>{
  if(onSquare(x,z))return 195.84;
  if(atCross(x,z))return ground7(x,z);
  let alto=ground7(x,z)+.075;
  for(const c of cache.caras){
   const a=((x-c.x)*c.bz-(z-c.z)*c.bx)*c.inv;
   if(a<0||a>1)continue;
   const b=((z-c.z)*c.ax-(x-c.x)*c.az)*c.inv;
   if(b>=0&&a+b<=1)alto=Math.max(alto,c.h+a*c.ha+b*c.hb)
  }
  if(usaPatio){
   rayo.ray.origin.set(x,alto+1,z);
   const p=rayo.intersectObject(patio,false)[0];
   if(p)alto=Math.max(alto,p.point.y)
  }
  return alto
 }
}

// Los cuatro modelos son guías visuales del visitante. Nunca forman parte de una restitución histórica.
const visita10={modelos:{},tipo:'',ultimo:0,tiempo:0,pausa:false,paso:0,erario:[],historia:[],era:-1};
const formatos10={
 avioneta:['Avioneta',31,135,19],globo:['Globo',4,111,57],ciguena:['Cigüeña',12,66,5.9],persona:['Tercera persona',0,0,4.4]
};
const oval10=(p,m,x,y,z,w,h,d)=>{let o=mesh(p,new T.SphereGeometry(1,20,14),m,x,y,z);o.scale.set(w,h,d);return o};
function crearModelo10(tipo){
 const p=group(scene),blanco=mat('#fff6de'),negro=mat('#243038'),rojo=mat('#b64227'),azul=mat('#245168'),dorado=mat('#ecaa38'),vidrio=mat('#568493',{metalness:.22,roughness:.22});
 const unir=(g,m,a,b,r)=>linkBar(g,a,b,m,r,9);
 let animar=()=>{};
 if(tipo==='avioneta'){
  oval10(p,blanco,0,0,.33,.79,.78,3.65);
  oval10(p,rojo,0,-.18,.18,.81,.39,3.52);
  oval10(p,vidrio,0,.53,-.42,.746,.624,1.31);
  oval10(p,blanco,0,.93,-.62,5.55,.159,1.03);
  block(p,azul,0,1.025,-.53,1.45,.14,1.53);
  oval10(p,rojo,0,.31,3.48,2.1,.105,.56);
  oval10(p,rojo,0,.79,3.51,.086,1.02,.52).rotation.x=.31;
  for(let s of [-1,1]){
   oval10(p,rojo,s*5,.93,-.62,.65,.11,.53);
   unir(p,azul,[s*.61,-.37,-.31],[s*3.54,.9,-.81],.051);
   unir(p,negro,[s*.53,-.45,-1],[s*1.04,-1.23,-1],.07);
   oval10(p,negro,s*1.04,-1.23,-1,.126,.31,.31)
  }
  const helice=group(p);helice.position.z=-3.4;
  oval10(helice,negro,0,0,0,.085,1.4,.08);oval10(p,rojo,0,0,-3.39,.24,.24,.34);
  animar=t=>helice.rotation.z=t*34
 }else if(tipo==='globo'){
  const cesta=mat('#925937'),cuerda=mat('#64503d');
  block(p,cesta,0,-5.7,0,2.56,1.59,2.16);
  for(let h of [-6.37,-5.03])block(p,negro,0,h,0,2.67,.11,2.28);
  for(let s of [-1,1])for(let t of [-1,1])unir(p,cuerda,[1.15*s,-5.1,.92*t],[s*1.6,-1.63,t*1.4],.046);
  for(let i=0;i<16;i++){
   let g=new T.SphereGeometry(1,6,26,i*pi/8,pi/8,0,pi*.933),pos=g.attributes.position;
   for(let j=0;j<pos.count;j++){
    const y=pos.getY(j),r=7.6*(1+.225*y+.026*Math.sin((j%7)*pi/6));
    pos.setXYZ(j,pos.getX(j)*r,y*9.1,pos.getZ(j)*r)
   }
   g.computeVertexNormals();mesh(p,g,[rojo,dorado,blanco,azul][i%4],0,6.6,0)
  }
  drum(p,rojo,2.14,1.32,1.35,0,-2,0,32);
  const flama=oval10(p,mat('#ffad43',{emissive:0xff8122}),0,-3.25,0,.22,.59,.22);
  animar=t=>flama.scale.y=.5+.3*Math.sin(t*5)
 }else if(tipo==='ciguena'){
  oval10(p,blanco,0,0,.06,.153,.151,.407);
  oval10(p,blanco,0,.056,-.46,.069,.069,.4);
  oval10(p,blanco,0,.071,-.83,.083,.086,.14);
  let pico=drum(p,rojo,.003,.051,.324,0,.076,-1.09,12);pico.rotation.x=-pi/2;
  for(const s of [-1,1]){
   bead(p,negro,s*.079,.09,-.86,.014);
   unir(p,rojo,[s*.073,-.063,.21],[s*.071,-.083,1],.015);
   for(let k=-1;k<=1;k++)unir(p,rojo,[s*.071,-.083,.98],[s*.071+k*.027,-.091,1.089],.006)
  }
  oval10(p,blanco,0,0,.42,.18,.031,.194);
  const alas=[];
  for(const s of [-1,1]){
   const g=group(p);alas.push([g,s]);g.position.x=s*.097;
   oval10(g,negro,s*.55,.017,.041,.568,.035,.275);
   oval10(g,blanco,s*.447,.051,-.066,.5,.051,.21);
   for(let j=0;j<7;j++){
    const f=oval10(g,negro,s*(.858+.038*j),.02,.264-.067*j,.245,.023,.052);
    f.rotation.y=(j-4)*s*.112
   }
  }
  animar=t=>{for(let [g,s] of alas)g.rotation.z=s*(.10+Math.pow(Math.max(0,Math.sin(.82*t)),2)*Math.sin(10*t)*.46)}
 }else{
  const ropa=mat('#185453'),piel=mat('#b77e57'),pelo=mat('#3d3129');
  const torso=group(p);oval10(torso,ropa,0,1.17,0,.251,.409,.168);
  oval10(torso,piel,0,1.604,-.015,.14,.181,.14);oval10(torso,pelo,0,1.688,.001,.153,.125,.146);
  oval10(torso,pelo,0,1.6,.068,.142,.133,.099);
  drum(torso,dorado,.132,.162,.09,0,1.422,0,11);
  const mochila=block(torso,rojo,0,1.17,.179,.331,.424,.15);mochila.rotation.x=-.055;
  block(torso,cereza10(),0,1.1,.269,.268,.143,.058);
  function cereza10(){return mat('#732f23')}
  const pasos=[];
  for(const s of [-1,1]){
   const brazo=group(torso),muslo=group(p),pierna=group(muslo);
   brazo.position.set(s*.238,1.366,0);muslo.position.set(s*.113,.891,0);pierna.position.y=-.405;
   oval10(brazo,ropa,0,-.178,0,.084,.219,.079);oval10(brazo,piel,0,-.456,-.033,.056,.17,.054);
   oval10(brazo,piel,0,-.62,-.064,.052,.075,.05);
   drum(muslo,azul,.121,.092,.453,0,-.18,0,11);
   drum(pierna,azul,.097,.069,.381,0,-.179,0,11);
   oval10(pierna,negro,0,-.403,-.064,.1,.078,.164);oval10(pierna,blanco,0,-.452,-.07,.103,.028,.16);
   pasos.push([s,brazo,muslo,pierna])
  }
  animar=(t,f,v)=>{for(let [s,b,m,r] of pasos){
   const q=s*Math.sin(f)*v;b.rotation.x=-.42*q+.078;m.rotation.x=.54*q+.048*v;r.rotation.x=-.64*Math.max(0,s*Math.cos(f))*v
  }torso.position.y=Math.abs(Math.sin(f))*.034*v;torso.rotation.y=.097*Math.sin(f)*v}
 }
 p.visible=false;return {p,animar}
}
function parar10(){
 const v=visita10,m=v.modelos[v.tipo];
 if(m)m.p.visible=false;
 v.tipo='';v.tiempo=0;v.inclina=0;v.ultimo=0;v.pausa=false;v.tecla='';v.prev=null;autoKeys.clear();
 $('mandos10').hidden=true
}
function pausar10(){
 const v=visita10;v.pausa=!v.pausa;v.ultimo=0;$('pausa10').textContent=v.pausa?'Continuar':'Pausa';animate()
}
function salir10(){
 const modo=visita10.tipo;parar10();parar9();passage=null;if(modo&&modo!=='persona'){dist=289;pitch=.6;Y=0;flyMode=false}state()
}
function elegir10(tipo){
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
 $('mandos10').hidden=false;$('vehiculo10').textContent=formatos10[tipo][0];
 $('aire10').hidden=a;$('pausa10').textContent='Pausa';$('persona10').hidden=!a;
 $('persona10').textContent=bz9.tramo?'Paseo automático':atCross(X,Z)?'Cruzar':'Caminar';
 state();mobile()
}
function tecla10(k,on){
 const v=visita10;if(!v.tipo||v.tipo==='persona')return false;
 if(k===' '&&on){pausar10();return true}
 if(!['q','e'].includes(k))return false;
 if(on||v.tecla===k)v.tecla=on?k:'';animate();return true
}
function avanzar10(t){
 const v=visita10,modo=v.tipo;
 if(!modo)return;
 if((modo==='persona'&&!walk)||ev||ride){parar10();return}
 const a=modo==='persona',dt=v.ultimo?clamp((t-v.ultimo)*.001,0,.12):0;
 v.ultimo=t;
 if(document.hidden||document.querySelector('dialog[open]')){v.ultimo=0;return}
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
 const {p,animar}=v.modelos[modo],a=modo==='persona';
 const si=Math.sin(yaw),co=Math.cos(yaw),dis=formatos10[modo][3];
 if(a){
  const paso=v.prev?Math.min(.4,Math.hypot(X-v.prev[0],Z-v.prev[1])):0;v.prev=[X,Z];
  v.paso+=paso*4.04;
  const altura=eye-1.74+.13;p.position.set(X,altura,Z);p.rotation.y=yaw;
  animar(t*.001,v.paso,paso>.001?1:0);
  const centro=V(X,altura+1.15,Z);
  const dir=V(si,clamp(.334+pitch*.64,.12,1),co).normalize();
  walker.set(centro,dir);walker.far=dis+.31;
  const candidatos=active.filter(n=>n.o.visible&&n._box.distanceToPoint(centro)<6).map(n=>n.o);
  for(const o of [PLA,MON,GAL,castillito])if(o?.visible&&o.position.distanceTo(centro)<130)candidatos.push(...o.children);
  const golpe=walker.intersectObjects(candidatos,false)[0];
  const largo=golpe?clamp(golpe.distance-.52,.4,dis):dis;
  const cam=centro.clone().addScaledVector(dir,largo);
  p.visible=largo>1.3;
  camera.position.copy(cam);camera.position.y=Math.max(cam.y,ground7(cam.x,cam.z)+.68);
  camera.lookAt(X-si*2.35,altura+1.01-pitch*1.57,Z-co*2.35);
  $('vehiculo10').textContent='Tercera persona'
 }else{
  const reloj=v.tiempo,vuelo=modo==='ciguena',flota=modo==='globo';
  const base=h+v.altura,alto=base+Math.sin(reloj*1.5)*(flota?.36:vuelo?.12:.037);
  p.position.set(X,alto,Z);p.rotation.order='YXZ';p.rotation.y=yaw;
  v.inclina=(v.inclina||0)*.84+clamp(yaw-v.anterior,-.08,.08)*.98;v.anterior=yaw;
  p.rotation.z=flota?.021*Math.sin(reloj):clamp(v.inclina,-.52,.52);
  p.rotation.x=vuelo?Math.sin(reloj*2)*.045:0;
  p.visible=true;animar(reloj);
  const atras=dis*Math.cos(pitch);
  camera.position.set(X+si*atras,alto+dis*Math.sin(pitch)+(flota?4:0),Z+co*atras);
  camera.lookAt(X-si*dis*.3,alto+dis*(flota?.034:.076)-Math.sin(pitch)*dis*.24,Z-co*dis*.3);
  $('vehiculo10').textContent=formatos10[modo][0]+' · '+Math.round(v.altura)+' m'
 }
}

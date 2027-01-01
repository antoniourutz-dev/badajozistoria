// Edición v9. La ornamentación es una interpretación reversible, sin modificar la cartografía.
const bz9={malla:{},dudas:{},ejes:new Map,barrios:new Map,fachadas:true,grupos:new Map,pendiente:null};
const ruta9=[
 ['San Juan','san-juan',[688208095,688208096,96634753],true],
 ['Moreno Zancudo','moreno-zancudo',[96634404,96634523],true],
 ['Menacho','menacho',[685807083],false],
 ['Montesinos','montesinos',[688208094],false],
 ['Vasco Núñez','vasco-nunez',[609254624],false],
 ['Plaza de López de Ayala','descalzas',[882789159,882789160],false],
 ['Plaza de Minayo','minayo',[275675917,275675920,96634787,754326569,754326571,754326572],false]
];
function arrancar9(model){
 for(const [id,, ,name,p] of model.roads)bz9.ejes.set(id,{name,p});
 for(const {o} of laneGroups)o.material.needsUpdate=true;
}
async function datos9(){
 const [datos,frentes]=await Promise.all([json('malla.json'),json('frentes.json')]);
 [bz9.malla,bz9.dudas]=datos;
 for(let f of frentes){
  if(f[6]===58239||bz9.malla[f[6]]?.length>6)continue; // evitar tapar o prolongar los planos ajustados
  let k=Math.floor((f[0]+f[2])/800)+'/'+Math.floor((f[1]+f[3])/800);
  if(!bz9.barrios.has(k))bz9.barrios.set(k,[]);
  bz9.barrios.get(k).push(f);
 }
}
function ficha9(q){
 const v=bz9.malla[q.clave],d=bz9.dudas[q.clave];
 if(!v)return '<p>Fuera del recorte de la malla de edificación v9.</p>';
 const [estado,n,i,c,h,r]=v;
 return '<div class="fact"><small>IGN · Edificación · malla de 2,5 m</small>'+
 '<p>'+c+' valores positivos de '+i+' centros interiores. '+(c?'Mediana '+(h/10).toLocaleString('es')+' m. Rango intercuartílico '+(r/10).toLocaleString('es')+' m. ':'')+
 ['Altura aplicada.','La huella admite menos de tres celdas interiores.','Faltan valores de edificación.','La dispersión o la proporción respecto a las plantas impide aplicar la malla.','Se conserva el sondeo previo.','Zona de estudio singular.','La diferencia entre fuentes queda abierta.'][estado]+'</p>'+
 (d?'<p><b>'+d+'</b> · Discrepancia superior a tres metros con el sondeo. Se conservan por separado.</p>':'')+
 (v.length>6?'<p>Plano inclinado interpretativo. Error interno de predicción '+(v[9]/100).toLocaleString('es')+' m. Sin validación independiente.</p>':'')+
 href('Criterios y discrepancias','metodo.html')+(bz9.destinos?.[q.clave]?href('Ver en el plano del casco','casco.html?cuerpo='+q.clave):'')+'</div>';
}
async function entrada9(){
 if(pageParams.has('plaza')&&/^[0-3]$/.test(pageParams.get('plaza')))return visitaPlaza17(+pageParams.get('plaza'));
 if(pageParams.has('lugar')&&verLugar13(pageParams.get('lugar')))return;
 const era=Number(pageParams.get('era')),vehiculo=pageParams.get('vuelo');
 if(Number.isInteger(era)&&era>=1&&era<=8)return abrirEra10(era-1);
 const calle19=ruta9.findIndex(a=>a[1]===pageParams.get('calle'));
 if(vehiculo==='ciguena'&&calle19>=0)return vuelo19.calle(calle19,pageParams.get('posada')==='1');
 if(['avioneta','globo','ciguena'].includes(vehiculo)){puente(0);yaw=-2.52;elegir10(vehiculo);return}
 if(pageParams.get('visita')==='historias'){puente(0);menu10(2);return}
 const id=Number(pageParams.get('cuerpo')),r=ruta9.findIndex(a=>a[1]===pageParams.get('calle'));
 if(r>=0){
  if(r<5&&pageParams.has('edificio')){
   const i=frentes17(r).findIndex(a=>a.edificio===Number(pageParams.get('edificio')));
   if(i>=0)return mirar17(r,i)
  }
  ir9(r);if(pageParams.get('persona')==='3')elegir10('persona');return}
 if(id&&bz9.destinos[id]){
  [X,Z]=bz9.destinos[id].map(n=>n/10);Y=6;dist=100;yaw=.1;pitch=1.28;labels=false;bz9.pendiente=id;state();return
 }
 puente(0);state()
}
function foco9(){
 if(!bz9.pendiente)return;
 for(let {o} of active){
  if(!o?.visible)continue;
  const f=o.userData.fields,i=f.clave.indexOf(bz9.pendiente);
  if(i<0)continue;
  bz9.pendiente=null;selectInfo(Object.fromEntries(Object.keys(f).map(k=>[k,f[k][i]])));flash(o,i);break
 }
}
function tramo9(j){
 const [name,slug,ids,reverse]=ruta9[j],path=[];
 for(const id of ids){
  const chain=[...bz9.ejes.get(id).p];
  if(reverse && id!==688208096 || id===882789160)chain.reverse();
  if(j>=5 && path.length && Math.hypot(path.at(-1)[0]-chain[0][0],path.at(-1)[1]-chain[0][1])>2)throw Error('Ejes de la plaza sin continuidad');
  for(let p of chain)if(!path.length||Math.hypot(path.at(-1)[0]-p[0],path.at(-1)[1]-p[1])>.05)path.push(p)
 }
 const pts=[0];for(let i=1;i<path.length;i++)pts.push(pts.at(-1)+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const L=pts.at(-1);
 const pos=s=>{s=clamp(s,0,L);let i=Math.max(1,pts.findIndex(n=>n>=s)),u=(s-pts[i-1])/(pts[i]-pts[i-1]);return path[i-1].map((x,k)=>x+u*(path[i][k]-x))};
 return {name,slug,ids,pos,L,j}
}
function situar9(r,s){
 let [a,b]=r.pos(s-2),[c,d]=r.pos(s+5);
 [X,Z]=r.pos(s);yaw=Math.atan2(a-c,b-d);r.s=s
}
function ir9(j){
 reset();$('fin8').click();mode='today';labels=false;walk=true;dist=48;pitch=-.085;Y=0;
 const r=bz9.tramo=tramo9(j);situar9(r,Math.min(11,r.L*.16));
 $('query').value='';$('answers').hidden=true;$('jump').selectedIndex=0;
 read('<small>Casco histórico · <span class="andar19">A pie</span><span class="volar19">Cigüeña</span></small><h1>'+(j>=5?'':'Calle ')+r.name+'</h1><div class="andar19"><div class="row"><button id="andar9" class="solid" onclick="andar9()">Iniciar paseo</button><button onclick="ir9('+j+')">Al inicio</button><button onclick="vista9()">Desde arriba</button></div>'+
 '<p>Arrastra para mirar. Para salir del paseo automático y seguir por tu cuenta, usa las flechas o W, A, S, D.</p>'+
 '<div class="row"><button onclick="elegir10(\'persona\')">Tercera persona</button><button onclick="vuelo19.calle('+j+')">Volar con la cigüeña</button>'+enlaceCalle10(j)+'</div></div>'+
 '<div class="volar19"><div class="row"><button class="solid" onclick="vuelo19.calle('+j+')">Repetir vuelo</button><button onclick="ir9('+j+');elegir10(\'persona\')">A pie</button></div>'+
 '<p>La cigüeña sigue el eje de la calle. Gira para dejar la ruta. Pulsa <b>Posarse</b> sobre suelo firme o una cubierta despejada. Arrastra para mirarla de cerca.</p>'+
 '<p class="note">P para posarte o despegar. Q baja y E sube. W acelera, S frena. Las flechas permiten girar. Las alturas y los apoyos son aproximados.</p></div>'+
 '<a class="enlace11" href="calle-a-calle.html#'+r.slug+'">Calle a calle · '+textEsc(relatos19[r.slug][1])+' →</a>'+
 (j>=5?plaza14(j):boton17(j))+
 '<div class="ribnav">'+ruta9.map(([n],k)=>'<button class="'+(k===j?'on':'')+'" onclick="vuelo19.activo()?vuelo19.calle('+k+'):ir9('+k+')">'+n+'</button>').join('')+'</div>'+
 '<div class="row"><button onclick="puente(0,1)">Puente de Palmas</button><button onclick="squareWalk();article(5)">Plaza Alta</button><button onclick="alternar9()" id="realce9"></button></div>'+
 '<p class="note">Recorrido virtual de unos '+Math.round(r.L)+' m sobre ejes de OpenStreetMap. Las fachadas, el mobiliario y el pavimento se recrean para dar escala. No representan un inventario de puertas, comercios ni itinerarios accesibles.</p>'+
 '<div class="fact"><small>Origen y límites</small><p>Contornos transformados del Catastro. Alturas de la malla IGN, sondeos y estimaciones. Pulsa una cubierta para ver su ficha.</p>'+
 r.ids.map(n=>href('OpenStreetMap · vía '+n,'https://www.openstreetmap.org/way/'+n)).join('')+href('Cómo se han calculado las alturas','metodo.html')+href('Plano de las 6.028 partes','casco.html')+'</div>','walks');
 revisarBoton9();state();mobile()
}
function revisarBoton9(){
 for(const id of ['realce9','ambiente9'])if($(id)){$(id).textContent=bz9.fachadas?'Ocultar recreación':'Mostrar recreación';$(id).setAttribute('aria-pressed',bz9.fachadas)}
}
function alternar9(){bz9.fachadas=!bz9.fachadas;revisarBoton9();animate()}
function vista9(){
 if(!bz9.tramo)return;
 parar9();walk=false;pitch=1.06;dist=99;Y=5;state();mobile()
}
function parar9(){
 bz9.auto=false;
 if($('andar9'))$('andar9').textContent='Iniciar paseo';if(visita10.tipo==='persona'&&bz9.tramo)$('persona10').textContent='Paseo automático';
}
function andar9(){
 const r=bz9.tramo;if(!r)return;
 if(bz9.auto){parar9();return}
 const seguir=visita10.tipo==='persona';
 if(!walk||!now()||!$('andar9')||r.s>=r.L-.4||Math.hypot(X-r.pos(r.s)[0],Z-r.pos(r.s)[1])>2){ir9(r.j);if(seguir)elegir10('persona')}
 if(seguir)$('persona10').textContent='Pausa';
 bz9.auto=true;bz9.tick=performance.now();$('andar9').textContent='Pausar';animate();mobile()
}
function paso9(t){
 if(!bz9.auto)return;
 const r=bz9.tramo;
 if(!r||!walk||!now()||autoKeys.size||ride||document.querySelector('dialog[open]')){parar9();return}
 const dt=clamp((t-bz9.tick)/1000,0,.12);bz9.tick=t;
 if(document.hidden)return;
 if(!pointers.size){
  let ang=yaw,antes=r.prev??yaw;
  situar9(r,Math.min(r.L,r.s+1.52*dt));r.prev=yaw;
  yaw=ang+Math.atan2(Math.sin(yaw-antes),Math.cos(yaw-antes));
 }
 if(r.s>=r.L-.02){parar9();msg('Fin del tramo. Puedes seguir a pie.')}
 animate()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)parar9()});
// Agrupación por material y sector para el relieve de los frentes. Escala métrica en el plano de cada muro.
const cal9=['#f1e7d2','#ede8de','#ecd9b3','#e5b57e','#faf2df','#e0c3ab','#efe9df','#e6decf','#d4a591'];
const marcos9=['#b89468','#b67952','#b09369','#d2b37f','#9a7261','#d4cbc0'];
function frente9(f,caja,cerca){
 const [x0,z0,x1,z1,t,floors,id,b,kind,way]=f;
 const x=x0/10,z=z0/10,s=(x1-x0)/10,l=(z1-z0)/10,L=Math.hypot(s,l),co=s/L,si=l/L;
 const h=H(x+s/2,z+l/2),top=t/10,alto=top-h;
 if(alto<2.35||alto>42||onSquare(x+s/2,z+l/2,1.8))return;
 const clasico=floors<5,yeso=cal9[b%cal9.length],borde=marcos9[b%6],hierro='#283834',tierra='#867968';
 const madera=['#623b29','#394f48','#524137','#774232','#40494d'][b%5];
 const cristal=['#405056','#466064','#435054','#37474b'][b%4];
 const nf=Math.max(1,Math.min(floors,Math.floor(alto/2.26))),paso=alto/nf;
 function pieza(u,y,d,w,a,e,color){
  if(w<=0||a<=0||e<=0)return;
  caja(x+co*u-si*d,y,z+si*u+co*d,w,a,e,co,si,color)
 }
 const low=Math.min(H(x,z),H(x+s,z+l),h)-.48;
 pieza(L/2,(low+top)*.5,.025,L,top-low,.046,yeso);
 pieza(L/2,low+(h-low+.61)*.5,.061,L,h-low+.61,.036,tierra);
 pieza(L/2,h+.63,.077,L,.08,.08,'#b7a593');
 pieza(L/2,top-.24,.126,L+.046,.21,.23,borde);
 pieza(L/2,top-.094,.20,L+.06,.106,.34,'#f1e2c6');
 pieza(L/2,top-.025,.21,L+.085,.065,.445,clasico?'#a95d39':'#978b7a');
 if(cerca&&clasico){
  for(let k=.135;k<L;k+=.235)pieza(k,top-.013,.39,.143,.065,.135,k%1<.45?'#ac623f':'#bd704e');
 }
 const n=Math.max(1,Math.round(L/(clasico?3.06:3.58))),ancho=L/n;
 for(let j=0;j<n;j++){
  const u=(j+.5)*ancho,portal=j===b%n||n===1;
  const cota=H(x+co*u,z+si*u);
  for(let a=0;a<nf;a++){
   const base=a?h+paso*a:cota, altoPlanta=h+paso*(a+1)-base;
   if(altoPlanta<1.6)continue;
   const comercio=a===0&&!portal&&kind===2&&ancho>2.42&&(b%4!==1);
   const puerta=!a&&(portal||comercio),balcon=a>0&&clasico&&((a+b+j)%3!==1)&&ancho>2.08;
   const anchoHueco=Math.min(ancho-.48,comercio?2.36:puerta?1.38:balcon?1.20:1.04);
   const altoHueco=Math.min(comercio?2.68:puerta?2.58:balcon?2.19:1.54,altoPlanta*(puerta?.83:balcon?.75:.56));
   const y=base+(puerta?.025:balcon?.17:Math.min(.93,altoPlanta-altoHueco-.39)),yt=y+altoHueco,v=y+altoHueco*.5;
   pieza(u,v,.065,anchoHueco+.24,altoHueco+.22,.076,a%2===0&&b%3===0?borde:'#f7edda');
   pieza(u,v,.107,anchoHueco,altoHueco,.032,'#271f1a');
   const puertaCiega=puerta&&!comercio;
   pieza(u,v,.131,anchoHueco-.108,altoHueco-.106,.027,puertaCiega?madera:cristal);
   pieza(u,v,.158,.046,altoHueco-.078,.047,puertaCiega?'#976646':'#c6bda8');
   pieza(u,yt-.35,.155,anchoHueco-.06,.05,.058,puertaCiega?'#a67a54':'#d7cdb5');
   pieza(u,yt+.116,.15,anchoHueco+.38,.095,.244,b%3?'#e1ccac':borde);
   pieza(u,y-.037,.166,anchoHueco+.31,.126,.28,'#b9a489');
   if(comercio){
    pieza(u,yt-.1,.275,anchoHueco+.2,.205,.48,madera);
    pieza(u,yt+.013,.375,anchoHueco+.26,.045,.36,'#ceb28a');
    for(let i=0;i<4;i++)pieza(u-anchoHueco*.29+i*.32,y+.32,.15,.22,.33+.15*(i%2),.04,['#aa835a','#acac96','#8e7455','#c1ab84'][i])
   }
   if(cerca&&puertaCiega){
    for(let k of [-1,1]){
     for(let i of [.22,.57]){
      const ax=u+k*anchoHueco*.25,ay=y+altoHueco*i;
      pieza(ax,ay,.151,anchoHueco*.36,altoHueco*.29,.051,'#302820');
      pieza(ax,ay,.176,anchoHueco*.31,altoHueco*.25,.042,madera)
     }
     pieza(u+k*.098,y+1.01,.213,.06,.114,.064,'#c29c56')
    }
   }else if(cerca&&!comercio){
    pieza(u,v-.07,.165,anchoHueco-.04,.034,.04,'#c9b68f');
    if(clasico&&b%3!==0&&ancho>2.25)for(let k of [-1,1]){
     const px=u+k*(anchoHueco*.5+.235);
     pieza(px,v,.13,.304,altoHueco,.069,madera);
     for(let it=1;it<10;it++)pieza(px,y+altoHueco*it/10,.179,.269,.032,.04,'#796d54')
    }
   }
   if(balcon||!puerta&&!a){
    const salida=balcon?.68:.27,w=anchoHueco+(balcon?.52:.08),y0=balcon?base+.14:y,hv=balcon?.94:altoHueco;
    if(balcon)pieza(u,y0-.079,.34,w+.14,.119,.8,'#918474');
    for(let l of [y0+.085,y0+hv])pieza(u,l,salida,w,.045,.047,hierro);
    if(cerca)for(let i=0;i<=12;i++)pieza(u+w*(i/12-.5),y0+hv*.5,salida,.019,hv,.025,hierro);
    if(balcon)for(let k of [-1,1]){
     pieza(u+k*w*.5,y0+hv,.41,.035,.048,.565,hierro);
     pieza(u+k*w*.5,y0+.48,.42,.03,.92,.032,hierro);
     if((b+j)%4===0){
      pieza(u+k*.32,y0+.175,.46,.39,.26,.25,'#a45234');
      pieza(u+k*.32,y0+.342,.46,.43,.134,.279,'#496642');
      pieza(u+k*.32,y0+.42,.45,.16,.098,.109,b%2?'#b63436':'#bf5757')
     }
    }
   }
  }
 }
 if(cerca&&clasico){
  pieza(.15,h+alto*.49,.235,.079,alto*.957,.086,'#625848');
  for(let i=1;i<alto-1;i+=2.2)pieza(.15,h+i,.19,.119,.052,.203,'#50473d')
 }
}
function actualizar9(){
 const visible=bz9.fachadas&&now()&&!ev&&(walk||dist<230);
 const x=camera.position.x,z=camera.position.z;
 const token=visible?[Math.floor(x/10),Math.floor(z/10),walk,dist<116].join('/'):'-';
 if(token===bz9.token)return;
 bz9.token=token;
 const usar=new Set;
 if(visible){
  const lim=walk?90:122;
  for(let a=Math.floor((x-lim)/40);a<=Math.floor((x+lim)/40);a++)
  for(let b=Math.floor((z-lim)/40);b<=Math.floor((z+lim)/40);b++){
   let k=a+'/'+b,list=bz9.barrios.get(k);
   if(!list)continue;
   let d=Math.hypot(x-40*a-20,z-40*b-20);
   if(d>lim)continue;
   const cerca=d<47&&(walk||dist<116),tag=k+'/'+cerca;
   usar.add(tag);
   if(!bz9.grupos.has(tag))bz9.grupos.set(tag,acabados16.sector(list,cerca))
  }
 }
 for(const [k,obj] of bz9.grupos)if(!usar.has(k)){
  scene.remove(obj);obj.dispose();bz9.grupos.delete(k)
 }
 lastShadow=''
}
// Mapas periódicos de oleaje corto y largo para la ruta WebGPU.
function agua9(){
 const n=384,normal=document.createElement('canvas'),albedo=document.createElement('canvas');
 normal.width=normal.height=albedo.width=albedo.height=n;
 const a=normal.getContext('2d'),b=albedo.getContext('2d'),A=a.createImageData(n,n),B=b.createImageData(n,n);
 const tex=(can,r)=>{const t=new T.CanvasTexture(can);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(r,r);t.anisotropy=4;return t};
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=i/n*pi*2,y=j/n*pi*2,k=(j*n+i)*4;
   const ola=Math.sin(x*5+y*19+2*Math.cos(x*3+y*2))+Math.cos(6*x-8*y+Math.sin(3*y)*2.9);
   const rip=Math.cos(y*46+x*14+ola*3)+.53*Math.sin(y*91-x*18+ola*4);
   const v=Math.sin(x*2+Math.cos(y*3))+Math.cos(x*4+y*7+ola);
   const luz=Math.max(0,rip+ola*.48-1.3)**2*69;
   A.data.set([128+16*ola,128+38*rip,240,255],k);
   B.data.set([63+8*v+luz,117+10*v+luz,119+11*v+luz,255],k)
 }
 a.putImageData(A,0,0);b.putImageData(B,0,0);
 const map=tex(albedo,1/63),normalMap=tex(normal,1/18);
 map.colorSpace=T.SRGBColorSpace;
 return new T.MeshStandardMaterial({map,normalMap,normalScale:new T.Vector2(.47,.37),roughness:.27,metalness:.035,side:T.DoubleSide});
}
function corriente9(t){
 if(!water.visible||!water.material.normalMap||!liveRipples||ev||dist>1100||document.hidden)return;
 water.material.normalMap.offset.set((t*.000007)%1,(t*.000003)%1);
 water.material.map.offset.set((t*.0000017)%1,(t*.00000091)%1);
 animate()
}
function puente9(p,br,beam){
 const {len:L,w,i:id,at:h}=br;
 if(id===0){
   for(const lado of [-1,1]){
    for(let i=0;i<L-.2;i+=1.36){
     const u=Math.min(i+1.325,L);
     beam(i,u,i%8<3?grey7:trim7,lado*3.13,.97,.072,.59)
    }
    for(let i=3;i<L;i+=9.6){
     block(p,iron7,i,h(i)+.178,lado*2.76,.36,.027,.207);
     for(const a of [-.11,-.055,0,.055,.11])block(p,grey7,i+a,h(i)+.195,lado*2.76,.025,.02,.203)
    }
   }
 }else{
   for(let side of [-1,1]){
    const z=side*(w*.5-.11);
    beam(0,L,iron7,z,.32,.052,.086);
    for(let i=.8;i<L;i+=.8)block(p,id===3?rust7:iron7,i,h(i)+.69,z,.036,.83,.045);
    for(let i=0;i<L;i+=3.8)beam(i,Math.min(i+3.759,L),grit7,side*(w*.5-1.56),.139,.062,.21)
   }
 }
}
// La proyección de las sombras sobre el río es una ayuda visual. Se recorta con la máscara del cauce.
function sombra9(){
 const p=[],col=[];
 for(let b of crossDefs){
  for(let u=0;u<b.len-3;u+=3){
   const [x,z]=b.point(u+1.5);
   if(!isWater(x,z))continue;
   const ancho=b.w*.5;
   for(const lado of [-1,1])for(let [s,k] of [[0,0],[3,0],[3,1],[0,0],[3,1],[0,1]]){
    const [a,c]=b.point(u+s,lado*(ancho+9)*k);
    p.push(a,riverLevel+.04,c);col.push(.018,.056,.059,k?0:.46)
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.computeVertexNormals();
 bz9.sombra=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,vertexColors:true,depthWrite:false}));
 scene.add(bz9.sombra)
}
function escena9(t){
 bz9.sombra.visible=water.visible&&!ev;
 actualizar9();foco9();registro17();corriente9(t);paso9(t)
}

// El recorrido usa la orientación y anchura de cada segmento. El vínculo al eje
// es espacial y nunca se interpreta como número de portal o titularidad.
const calles17=new Map();
function frentes17(j){
 if(calles17.has(j))return calles17.get(j);
 const r=tramo9(j),porCasa=new Map(),ejes=new Set(r.ids);
 for(const lista of bz9.barrios.values())for(const f of lista){
  if(!ejes.has(f[9]))continue;
  const [a,b,c,d,top,plantas,clave,edificio]=f;
  const x=(a+c)/20,z=(b+d)/20,ancho=Math.hypot(c-a,d-b)/10;
  if(top/10-H(x,z)<2.35||top/10-H(x,z)>42||onSquare(x,z,1.8))continue;
  let mejor=Infinity,s=0;
  for(let i=0;i<r.L;i+=.4){
   const [u,v]=r.pos(i),e=(x-u)**2+(z-v)**2;
   if(e<mejor){mejor=e;s=i}
  }
  const [u,v]=r.pos(s),[px,pz]=r.pos(s-.7),[qx,qz]=r.pos(s+.7);
  const sentido=(qx-px)*(z-v)-(qz-pz)*(x-u)>0?'Derecha':'Izquierda';
  if(mejor>121||mejor<1||porCasa.get(edificio)?.ancho>=ancho)continue;
  porCasa.set(edificio,{clave,edificio,x,z,u,v,s,ancho,plantas,sentido})
 }
 const lista=[...porCasa.values()].sort((a,b)=>a.s-b.s||a.edificio-b.edificio);
 calles17.set(j,lista);return lista
}
function boton17(j){
 if(j>=5)return '';
 const m=frentes17(j);if(!m.length)return '';
 return '<div class="row"><button id="casas17" onclick="mirar17('+j+',0)">Edificio a edificio · '+m.length+'</button></div>'
}
function mirar17(j,i){
 const m=frentes17(j),a=m[i];if(!a)return;
 reset();walk=true;mode='today';dist=48;labels=false;Y=0;
 const d=Math.hypot(a.u-a.x,a.v-a.z);
 X=a.u+(a.u-a.x)*.82/d;Z=a.v+(a.v-a.z)*.82/d;
 yaw=Math.atan2(X-a.x,Z-a.z);pitch=-Math.min(.47,Math.atan(1.43/d));
 const url='./?calle='+ruta9[j][1]+'&amp;edificio='+a.edificio;
 const opciones=m.map((f,k)=>'<option value="'+k+'" '+(k===i?'selected':'')+'>'+(k+1)+' · '+f.sentido+' · '+f.edificio+'</option>').join('');
 const enlace='<a class="link" href="'+url+'">Enlace a este frente</a>';
 read('<small>'+textEsc(ruta9[j][0])+' · '+(i+1)+' de '+m.length+'</small><h2>Edificio '+a.edificio+'</h2>'+
  '<div class="row"><button aria-label="Edificio anterior" onclick="mirar17('+j+','+((i+m.length-1)%m.length)+')">‹</button><select id="frente17" style="max-width:65%" aria-label="Frentes del recorrido" onchange="mirar17('+j+',Number(this.value))">'+opciones+'</select><button aria-label="Edificio siguiente" onclick="mirar17('+j+','+((i+1)%m.length)+')">›</button></div>'+
  '<p>'+a.sentido+' en el sentido del paseo, a unos '+Math.round(a.s)+' m del inicio. Segmento de fachada de unos '+a.ancho.toFixed(1).replace('.',',')+' m.</p>'+
  '<div id="dato17" data-clave="'+a.clave+'">Consultando la geometría del cuerpo '+a.clave+'…</div>'+
  '<div class="row"><button onclick="ir9('+j+')">Volver a la calle</button><button onclick="alternar9()" id="realce9"></button></div>'+enlace+
  '<p class="note">Número interno del modelo. La relación con la calle procede de la proximidad al eje de OpenStreetMap. La huella procede del Catastro. El año administrativo no acredita una fase constructiva. Los huecos y acabados son interpretativos.</p>'+href('Geometría, alturas y fuentes','metodo.html'),'data');
 revisarBoton9();registro17();state();mobile()
}
function registro17(){
 const panel=$('dato17');if(!panel||!panel.dataset.clave||!walk||!now())return;
 const id=Number(panel.dataset.clave);
 for(const {o} of active){
  const campos=o?.userData?.fields;if(!campos)continue;
  const i=campos.clave.indexOf(id);if(i<0)continue;
  const q=Object.fromEntries(Object.keys(campos).map(k=>[k,campos[k][i]]));
  delete panel.dataset.clave;
  const metodo=({0:'Estimación por plantas',1:'Sondeo IGN',6:'Malla de edificación IGN'})[q.metodo]||'Tratamiento individual';
  panel.innerHTML=table([['Cuerpo',q.clave],['Vía indicativa',textEsc(ST[q.via]?.[0]||'Sin dato')],['Plantas',q.plantas],['Año catastral',q.fecha||'Sin dato'],['Altura del modelo',(q.altoDm/10).toFixed(1).replace('.',',')+' m'],['Método',metodo]])+
   '<div class="row"><button class="solid" id="vuelos17">Comparar vuelos</button><button id="ficha17">Ficha 3D</button></div>';
  $('vuelos17').onclick=()=>{choice=q;evolution()};$('ficha17').onclick=()=>selectInfo(q);return
 }
}

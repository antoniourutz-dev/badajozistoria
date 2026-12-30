// Casas Coloradas. Fotoalzado y lectura de huecos CC BY-SA 4.0, Diego Delso y adaptación del proyecto.
// Se mantiene la escala previa de la maqueta. Los píxeles identifican paños, nunca cotas de obra.
const alzados17=[
 {n:1291,w:26.35,soportes:[0,2.43,5.68,8.42,11.03,13.57,16.11,18.72,21.30,23.80,26.35],
 vanos:[35,103,178,246,322,399,477,548,623,701,776,856,935,1003,1088,1167,1230],galeria:[23,89,165,230,322,398,474,551,628,705,782,859,933,1011,1090,1166,1240]},
 {n:1433,w:29.24,soportes:[0,2.51,5.03,7.53,10.15,12.62,15.2,17.96,20.51,23.1,25.77,28.5],
 vanos:[57,129,205,272,355,428,505,582,655,733,809,886,960,1035],bajos:[55,129,203,273,348,428,502,577,656,730,807,887,966,1040,1117,1193,1270,1350],
 galeria:[60,133,203,274,353,428,502,577,655,732,807,886,961]},
 {n:507,w:10.36,soportes:[0,2.58,5.19,7.86,10.36],vanos:[45,117,190,260,332,402,472],galeria:[44,117,189,259,331,402,472]}
];
function casas17(root,k,x,z,ang){
 const {w,n,soportes,vanos,galeria,bajos=vanos}=alzados17[k];
 const m=group(root);m.rotation.y=ang;m.position.set(x,0,z);
 const sx=w/n,sy=(14.32-4.42)/354,Y=v=>14.32-v*sy;
 const blanco=k===2,claro=mat('#ece2d2'),ocre=mat(blanco?'#b8a186':'#863831'),gris=mat(blanco?'#c2af97':'#3e3639');
 const hierro=mat('#3b3937',{metalness:.48,roughness:.5});
 const foto=materia16.mapa('plaza17-'+k+'.webp',true);
 foto.wrapS=foto.wrapT=T.ClampToEdgeWrapping;foto.anisotropy=8;
 const pintura=mat(0xffffff,{map:foto,roughness:.92,side:T.DoubleSide});
 pintura.name='Fotoalzado DD '+['31 y 50','35','49'][k];
 if(k===0)pintura.color.setRGB(1.48,1.42,1.42);
 const cristal=pintura.clone();cristal.roughness=.29;cristal.metalness=.16;
 const pos=[[],[]],uv=[[],[]];
 function panel(a,b,u,v,t=0,d=0){
  if(b-a<.0001||v-u<.0001)return;
  for(let [i,j] of [[a,v],[b,v],[b,u],[a,v],[b,u],[a,u]]){
   pos[t].push(sx*i,Y(j),d);uv[t].push(i/n,1-j/354)
  }
 }
 function fila(lista,ancho,u,v,lim,superior=false){
  let a=0;
  for(let [i,c] of lista.entries()){
   const l=c-ancho/2,r=c+ancho/2,alto=(v-u)*sy,centro=Y((u+v)*.5);
   panel(a,l,u,v);
   // Los alfeizares y jambas salen del plano. Cada ventana conserva su lugar en la foto.
   panel(l,r,u,v,1,-.114);
   for(let b of [l,r])block(m,ocre,b*sx,centro,-.061,.026,alto,.13);
   block(m,gris,c*sx,Y(u),-.058,ancho*sx,.03,.13);
   block(m,claro,c*sx,Y(v),.017,ancho*sx+.046,.046,.262);
   if(!superior){
    const y=Y(v)+.032;
    block(m,hierro,c*sx,y+.8,.104,(ancho+1)*sx,.028,.039);
    block(m,hierro,c*sx,y+.064,.103,ancho*sx,.026,.031);
    for(let b=0;b<=8;b++)block(m,hierro,(l+b*ancho/8)*sx,y+.43,.104,.012,.76,.013)
   }
   a=r
  }
  panel(a,lim,u,v)
 }
 const fin=k===1?1005:n,medio=k===1?1076:n;
 panel(0,fin,0,38);fila(galeria,blanco?45:40,38,77,fin,true);panel(0,fin,77,84);
 panel(0,medio,84,167);fila(vanos,blanco?29:32,167,228,medio);panel(0,medio,228,249);
 panel(0,n,249,285);fila(bajos,30,285,350,n);panel(0,n,350,354);
 for(const t of [0,1]){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos[t],3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv[t],2));g.computeVertexNormals();
  mesh(m,g,t?cristal:pintura)
 }
 for(let [a,b,v] of [[0,fin,0],[fin,medio,84],[medio,n,249]]){
  if(b<=a)continue;
  const h=Y(v),cx=(a+b)*.5*sx,l=(b-a)*sx;
  block(m,blanco?stuc:ocre,cx,(h+4.4)*.5,-4.43,l,h-4.4,8.48);
  block(m,cream,cx,h,.02,l+.013,.105,.36);
  for(let s of [-1,1]){
   const tejado=block(m,roofc,cx,h+.49,-4.25+s*2.19,l+.018,.16,4.52);
   tejado.rotation.x=s*.214
  }
  drum(m,roofc,.121,.121,l,cx,h+.98,-4.25,10).rotation.z=pi/2
 }
 for(let [v,b] of [[84,medio],[249,n],[350,n]])block(m,claro,b*sx*.5,Y(v)-.015,.064,b*sx,.066,.235);
 block(m,claro,w/2,4.36,-1.62,w,.14,3.83);
 const basas=mat('#cab7a4',materia16.superficie('baldosa',false,.64)),fondo=mat('#7f7067',materia16.superficie('walls',false,.68)),junta=mat('#b0a290');
 const suelo=mat('#c4bcb0',materia16.superficie('baldosa',true,.65));
 block(m,suelo,w*.5,.123,-1.34,w,.215,3.98);
 block(m,stuc,w*.5,.194,.637,w,.059,.19);
 // En el encuentro se prolonga la segunda crujía hasta el muro posterior.
 if(k===1){
  block(m,fondo,-1.5,2.16,-5.7,3.1,4.4,5.6);
  block(m,fondo,-5.7,2.16,-1.45,5.6,4.4,2.94);
  block(m,cream,-1.45,4.36,-1.45,2.92,.14,2.92);
  block(m,stuc,-4.24,9.3,-4.24,8.48,9.75,8.48);
  block(m,roofc,-4.24,14.31,-4.24,8.48,.20,8.48)
 }
 for(let j=1;j<soportes.length;j++){
  const a=soportes[j-1],b=soportes[j],l=b-a,c=(a+b)*.5,radio=(l-.445)*.5;
  const salida=2.86;
  arch(m,claro,c,2.54,-.22,l,1.79,.61,l-.445,salida-2.54+radio);
  // Dovelas en abanico con intradós continuo. Los colores alternan alrededor del arco.
  for(let i=0;i<11;i++){
   const h=i*pi/11,r=radio-.005,R=radio+.242;
   const o=mesh(m,new T.RingGeometry(r,R,5,1,h,pi/11+.001),[gris,claro,ocre,claro][i%4],c,salida,.099);
   o.castShadow=false
  }
  for(let it=0;it<4;it++)block(m,(it+j)%2?gris:claro,a+l*(it+.5)/4,4.181,.091,l*.25,.217,.022);
  for(const off of [-1,1]){
   const u=c+off*(radio+.107);
   block(m,ocre,u,2.788,.092,.218,.323,.016)
  }
  // Los dos pasos de la izquierda se distinguen de los paños cerrados del fondo.
  if(k||j>2){
   block(m,fondo,c,2.13,-5.7,l+.005,4.52,5.6);
   for(let h of [1.01,1.63])block(m,junta,a+l*.39,h,-2.889,.022,.59,.025);
   for(let h of [.46,2.21])block(m,junta,a+l*.68,h,-2.889,.022,.57,.025);
   for(let h of [.73,1.32,1.93])block(m,junta,c,h,-2.89,l,.027,.037);
   if(blanco||!k&&[4,5,6,7,9].includes(j)||k===1&&[1,2,4,8].includes(j)){
    block(m,opening,c,1.53,-2.84,1.16,2.73,.18);
    block(m,glassc,c,1.54,-2.72,.92,2.58,.075);
    block(m,darkc,c,1.53,-2.65,.042,2.61,.08)
   }
  }
 }
 if(k===1)block(m,stuc,(w+28.5)/2,2.16,-4.21,w-28.5,4.35,8.44);
 for(let [j,u] of soportes.entries()){
  if(!j&&k===1||blanco&&j===soportes.length-1)continue;
  block(m,basas,u,1.41,-.22,.368,2.57,.412);
  for(const h of [.81,1.29,1.75,2.25])block(m,junta,u,h,-.22,.376,.018,.42);
  for(let [h,l,b] of [[.28,.6,.34],[.51,.49,.136],[2.5,.51,.17],[2.62,.58,.097]])
   block(m,h<2?basas:stuc,u,h,-.22,l,b,l+.057)
 }
}
function visitaPlaza17(j=0){
 const [x,z,u,v,alt]=[[-23,13.2,0,13.2,.254],[-23,8,-12,26,.238],[-13,11,-5,0,.345],[-6,18,0,26,.40]][j];
 squareWalk();[X,Z]=loc(x,z);const [a,b]=loc(u,v);yaw=Math.atan2(X-a,Z-b);pitch=-alt;
 labels=false;ev=false;article(5);state();mobile()
}
function panelPlaza17(){
 return '<div class="row">'+['Frente','Lateral','Paño claro','Esquina'].map((a,i)=>'<button onclick="visitaPlaza17('+i+')">'+a+'</button>').join('')+'</div><p>El alzado recoge las fotografías de Diego Delso de 2020. Los soportales, la profundidad de los huecos y las cubiertas son interpretativos.</p><p><a class="link" href="plaza.html">Ver la restitución y sus límites ↗</a></p><p class="note">© Diego Delso, delso.photo · Adaptación Badajozistoria · CC BY-SA 4.0</p>'
}

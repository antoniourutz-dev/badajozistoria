// Catedral de San Juan. El origen y el rumbo se leen del cuerpo 58239. Las cotas son relativas.
const sanJuan14=/*cotas14*/{};
const angulo14=-Math.atan2(27.5,21.6);
const templo14={altura:41,muestras:false,vista:0};
function punto14(u,v){
 return [sanJuan14.origen[0]+u*Math.cos(angulo14)-v*Math.sin(angulo14),
         sanJuan14.origen[1]-u*Math.sin(angulo14)-v*Math.cos(angulo14)]
}
function superficie14(base,piedra,teja){
 const {techo,caras,bordes}=sanJuan14;
 function paneles(material,filas){
  const vertices=[],uv=[];
  for(const [x,v,h] of filas){vertices.push(x,h,-v);uv.push(x/5,(v+h)/5)}
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
  mesh(base,g,material)
 }
 paneles(teja,caras.flatMap(c=>c.map(i=>techo[i])));
 let paños=[];
 for(const [a,b] of bordes){
  let A=techo[a],B=techo[b],C=[B[0],B[1],-4],D=[A[0],A[1],-4];
  paños.push(A,B,C,A,C,D)
 }
 paneles(piedra,paños)
}
function construir14(){
 const perfil=templo14;
 const base=perfil.base=group(scene),torre=perfil.torre=group(scene),marcas=perfil.marcas=group(scene);
 const [x,z]=sanJuan14.origen;
 for(const p of [base,torre,marcas]){
  p.rotation.y=angulo14;p.position.set(x,H(x,z),z);p.visible=false
 }
 const piel=mat('#ffffff',{side:T.DoubleSide,map:surf('#d8b287',32,false)}),
 teja=mat('#ffffff',{side:T.DoubleSide,map:surf('#ad664a',16,false)}),
 yeso=mat('#fff9ec',{map:surf('#ddb997',32,false)}),canteria=mat('#b3977b'),cara=mat('#c9aa8b'),pardo=mat('#8d7564'),claro=mat('#f2e7d2'),
 hierro=mat('#343436'),bronce=mat('#534032',{metalness:.36,roughness:.5}),vidrio=mat('#364044'),
 sombra=mat('#594636'),madera=mat('#613826'),borde=mat('#804931'),esfera=mat('#eee5cc');
 superficie14(base,piel,teja);
 const B=block;
 // Despiece de acabado para sugerir escala. No es un inventario de sillares.
 function muro(p,x,y,z,w,h,d){
  const bloque=B(p,yeso,x,y,z,w,h,d),g=bloque.geometry;
  const uv=g.attributes.uv,v=g.attributes.position;
  for(let i=0;i<uv.count;i++){
   const k=Math.abs(g.attributes.normal.getX(i))>.5;
   uv.setXY(i,(k?v.getZ(i):v.getX(i))/9,v.getY(i)/9)
  }
 }
 // Remate superior. Los perfiles son esquemáticos y la distribución de adornos es interpretativa.
 function pinaculo(p,x,y,z,k=1){
  const g=group(p);g.position.set(x,y,z);g.scale.setScalar(k);
  B(g,canteria,0,.26,0,.57,.52,.57);B(g,cara,0,.55,0,.7,.13,.7);
  drum(g,canteria,.17,.34,.45,0,.84,0,4,.785);drum(g,cara,.28,.16,.35,0,1.235,0,4,.785);
  drum(g,canteria,.04,.29,.69,0,1.755,0,4,.785)
 }
 function cornisa(p,y,w,d){
  B(p,pardo,0,y-.16,0,w+.12,.14,d+.12);B(p,cara,0,y-.02,0,w+.32,.16,d+.32);
  B(p,canteria,0,y+.16,0,w+.56,.2,d+.56)
 }
 const cuerpo=group(torre);cuerpo.position.set(5.5,0,-5.4);
 muro(cuerpo,0,13,0,11,34,10.8);
 B(cuerpo,canteria,0,-.7,0,11.46,6.6,11.26);
 cornisa(cuerpo,2.65,11.13,10.93);
 for(let cota of [10.26,20.06,29.98,38.55])cornisa(cuerpo,cota,11,10.8);
 B(cuerpo,canteria,0,38.72,0,11,.36,10.8);
 // Esferas y agujas fijas. El dial se usa como referencia visual, sin atribuir una hora al relato.
 function reloj(g,z){
  const y=22.72;
  for(let [r,d,m] of [[1.24,.15,pardo],[1.06,.21,esfera]]){
   drum(g,m,r,r,d,0,y,z+d/2,36).rotation.x=pi/2
  }
  for(let i=0;i<12;i++){
   let a=i*pi/6;
   B(g,hierro,.89*Math.sin(a),y+.89*Math.cos(a),z+.23,.065,.185,.05).rotation.z=-a
  }
  for(let [a,l] of [[-.94,.58],[.99,.85]])B(g,hierro,.5*l*Math.sin(a),y+.5*l*Math.cos(a),z+.26,.09,l,.05).rotation.z=-a;
  for(let s of [-1,1]){
   B(g,canteria,s*1.14,y-.29,z+.08,.25,2.19,.25);
   B(g,canteria,s*.61,y+1.15,z+.08,1.59,.26,.25).rotation.z=-s*.66
  }
  B(g,pardo,0,y-1.42,z+.1,2.82,.22,.38);pinaculo(g,0,y+1.56,z,.42)
 }
 function ventana(g,z,gotica){
  const ancho=gotica?2.16:2.68;
  B(g,pardo,0,14.4,z+.08,ancho+.52,4.52,.23);B(g,vidrio,0,14.4,z+.23,ancho,4.03,.12);
  for(let i=-1;i<=1;i++)B(g,cara,i*ancho*.5,14.4,z+.27,.22,4.1,.29);
  for(let h of [12.26,15.23,16.58])B(g,canteria,0,h,z+.39,ancho+.46,.24,.31);
  for(let i=-4;i<=4;i++)B(g,hierro,i*ancho/10,13.7,z+.41,.038,2.6,.035);
  if(gotica){
   for(let s of [-1,1])B(g,cara,s*.61,17.18,z+.19,1.99,.27,.39).rotation.z=-s*.84;
   pinaculo(g,0,17.88,z,.54)
  }else{
   B(g,pardo,0,16.94,z+.31,3.54,.35,.48);B(g,cara,0,17.24,z+.32,3.93,.27,.66);
   for(let i=-3;i<=3;i++)B(g,canteria,i*.46,16.95,z+.6,.23,.22,.13)
  }
  B(g,canteria,0,11.99,z+.3,ancho+.87,.28,.64);
  for(let k of [-.89,0,.89])B(g,pardo,k,11.63,z+.19,.27,.57,.53);
  B(g,pardo,0,5.98,z+.04,1.47,2.56,.21);B(g,sombra,0,6,z+.17,1.02,2.19,.16);
  drum(g,sombra,.51,.51,.17,0,7.07,z+.17,24).rotation.x=pi/2
 }
 for(let j=0;j<4;j++){
  const g=group(cuerpo);g.rotation.y=-j*pi/2;
  const w=j%2?10.8:11,z=j%2?5.5:5.4;
  for(let s of [-1,1]){
   for(let i=0;i<58;i++){
    let ancho=1.28+((i+(s>0?1:0)+j)%2)*.57;
    B(g,i%3===0?canteria:cara,s*(w-ancho)/2,3.14+i*.607,z+.035,ancho,.589,.112)
   }
   const centro=s*w/4;
   // Dos huecos abiertos en cada paño del campanario.
   muro(g,centro,30.96,z-.42,w/2,1.5,.84);
   arch(g,yeso,centro,31.7,z-.42,w/2,6.76,.84,2.47,5.53);
   for(let a of [-1,1]){
    B(g,canteria,centro+a*1.36,33.73,z+.05,.25,4.18,.27);
    B(g,cara,centro+a*1.36,35.81,z+.1,.44,.28,.4)
   }
   mesh(g,new T.TorusGeometry(1.37,.14,6,20,pi),canteria,centro,35.97,z+.1);
   if(j<2){
    B(g,sombra,centro,35.55,z-.46,2.67,.31,.41);
    drum(g,bronce,.44,.65,1.28,centro,34.59,z-.45,16);
    drum(g,bronce,.63,.88,.48,centro,33.73,z-.45,16);
    drum(g,hierro,.06,.12,.58,centro,33.26,z-.45,8)
   }
  }
  if(j<2){reloj(g,z);ventana(g,z,!!j)}
  for(let i=0;i<7;i++)pinaculo(g,-w/2+i*w/7,38.9,z)
 }
 // Puerta del Perdón. Proporciones aproximadas sobre el frente de la plaza.
 const f=group(base);f.position.set(22.36,0,0);
 muro(f,.64,5.58,-.16,24.07,19.06,.52);
 B(f,canteria,.64,.79,.07,24.02,2.45,.31);
 B(f,canteria,.64,15.12,.08,24.31,.3,.68);
 for(let j=-7;j<=8;j++)pinaculo(f,j*1.52,15.25,0,.77);
 for(let x of [-7.3,7.3]){
  B(f,cara,x,8,.12,2.03,2.32,.32);B(f,vidrio,x,8,.3,1.59,1.88,.08);
  for(let i=-2;i<=2;i++)B(f,hierro,x+i*.28,8,.39,.04,1.96,.07)
 }
 B(f,canteria,11.31,7.61,.39,1.44,15.5,1.34);pinaculo(f,11.31,15.41,.4,.96);
 for(let i=0;i<7;i++)B(f,cara,0,.18*i-.18,1.1+.36*(6-i),13.1+i*.36,.35,2.52);
 B(f,pardo,0,4.27,.23,7.1,6.67,.25);B(f,claro,0,4.16,.41,5.59,6.11,.34);
 B(f,madera,0,3.9,.61,4.17,5.73,.19);
 for(let s of [-1,1]){
  for(let i=0;i<4;i++)for(let j=0;j<5;j++)B(f,borde,s*(.29+i*.49),1.68+j*1.1,.73,.38,.9,.13);
  for(let i=0;i<2;i++){
   let x=s*(2.61+i*.79);
   B(f,canteria,x,1.84,.93,.79,1.68,1.09);
   for(let h of [2.78,6.71])B(f,claro,x,h,1,.85,.39,1);
   drum(f,claro,.276,.34,3.74,x,4.79,1,16)
  }
  B(f,claro,s*2.67,9.12,.53,1.97,2.18,.75);
  B(f,cara,s*2.67,9.05,.94,1.2,1.4,.21);
  for(let t of [-1,1])B(f,claro,s*2.67+t*.57,10.42,.65,1.27,.24,.89).rotation.z=-t*.39;
  B(f,claro,s*1.22,10.06,.77,.34,4.19,.78);
  B(f,claro,s*.96,12.42,.79,1.65,.42,.88).rotation.z=-s*.48;
 }
 B(f,pardo,0,7.16,.87,7.82,.52,1.24);B(f,claro,0,7.61,.98,8.36,.41,1.59);
 B(f,pardo,0,9.86,.37,2.3,3.67,.44);
 arch(f,claro,0,7.92,.76,2.49,4.1,.41,1.72,3.69);
 B(f,claro,0,8.14,.91,2.98,.44,1.11);
 B(f,vidrio,0,13.6,.15,1.24,2.02,.16);
 for(let s of [-1,1]){
  B(f,claro,s*.78,13.6,.37,.31,2.26,.46);
  for(let i=0;i<2;i++)for(let j of [-1,1])
   drum(f,canteria,.115,.115,.18,s*(2.61+i*.79)+j*.27,6.53,1.33,10).rotation.x=pi/2;
  const esc=new T.Shape();
  esc.moveTo(-.47,.66);esc.lineTo(.47,.66);esc.lineTo(.47,-.28);
  esc.quadraticCurveTo(.47,-.52,0,-.78);esc.quadraticCurveTo(-.47,-.52,-.47,-.28);esc.closePath();
  mesh(f,new T.ExtrudeGeometry(esc,{depth:.07,bevelEnabled:false}),claro,s*2.67,9.1,1.06);
  // Reja de la portada, esquematizada según la fotografía de Hernández Nieves (p. 188).
  for(let j=0;j<=2;j++)B(f,hierro,s*3.11,1.36+j*.74,1.91,6.22,.052,.059);
  for(let j=0;j<=31;j++){
   let x=s*(.11+j*.194);
   B(f,hierro,x,2.15,1.91,.039,2.05,.043);
   drum(f,hierro,.007,.072,.16,x,3.2,1.91,5)
  }
  for(let x of [.06,2.31,4.14,6.24]){
   B(f,hierro,s*x,2.16,1.91,.106,2.08,.106);
   drum(f,hierro,.033,.106,.23,s*x,3.31,1.91,6)
  }
 }
 B(f,claro,0,14.81,.31,2.35,.35,.77);
 // Pavimento interpretativo ajustado a la pendiente del terreno.
 const losas=surf('#dbcebb',32,false);
 losas.repeat.set(5,3);
 const piso=new T.PlaneGeometry(43,22,43,22);piso.rotateX(-pi/2);
 const pos=piso.attributes.position;
 for(let i=0;i<pos.count;i++){
  const u=pos.getX(i)+15,v=-pos.getZ(i)-10.85,[a,b]=punto14(u,v);
  pos.setXYZ(i,u,H(a,b)-H(x,z)+.23,-v)
 }
 piso.computeVertexNormals();
 const suelo=perfil.suelo=mesh(scene,piso,mat('#fff',{map:losas}),x,H(x,z),z);
 suelo.castShadow=false;suelo.rotation.y=angulo14;suelo.visible=false;
 // Sin inventar el relieve de los escudos ni los rasgos de la escultura.
 compact(torre);compact(base);
 for(let [a,color] of [[sanJuan14.medidas.filter(m=>m[3]),'#39f3d9'],[sanJuan14.medidas.filter(m=>!m[3]),'#ffb42c'],[sanJuan14.fuera,'#ff4968']]){
  const dots=new T.InstancedMesh(new T.SphereGeometry(.31,8,6),new T.MeshBasicMaterial({color,depthTest:false}),a.length);
  a.forEach(([u,d,h],i)=>dots.setMatrixAt(i,new T.Matrix4().makeTranslation(u,h,-d)));dots.renderOrder=99;marcas.add(dots)
 }
}
function escena14(){
 const p=templo14;
 const ver=hi&&now()&&!ev;
 p.suelo.visible=p.base.visible=p.torre.visible=ver;
 p.marcas.visible=ver&&p.muestras&&Math.hypot(X-2250,Z-1520)<165&&dist<260;
}
function altura14(h){
 templo14.altura=h;templo14.torre.scale.y=h/41;lastShadow='';
 for(let v of [40,41])$('cota'+v)?.setAttribute('aria-pressed',v===h);
 animate()
}
function puntos14(){
 const alternar=!templo14.muestras;
 if(!now()||ev||Math.hypot(X-2250,Z-1520)>165||dist>=260)ir14(3);
 templo14.muestras=alternar;ficha14();
 animate()
}
function ficha14(){
 const p=templo14;
 const controles=['Desde la plaza','A pie','Campanas','Cubiertas'].map((t,j)=>'<button onclick="ir14('+j+')" class="'+(p.vista===j?'solid':'')+'">'+t+'</button>').join('');
 const enlace=(id,t)=>'<a class="enlace11" href="historia.html#'+id+'">'+t+' · '+id+' →</a>';
 const texto=[
 'Mira la ventana labrada sobre el zócalo de la torre. La fecha de la plateresca es 1532. Para entonces todavía faltaba rematar el campanario.'+enlace('N03','Las dos ventanas'),
 'La puerta principal se debe a dos canteros de Elvas. Sigue las columnas por parejas, hasta los escudos a ambos lados de la hornacina.'+enlace('N07','La Puerta del Perdón'),
 'El reloj mira en dos direcciones. En 1715 ya hubo que renovarlo. ¿Cuánto antes daba la hora en la plaza? La noticia de la reparación deja la pregunta abierta.'+enlace('N04','El reloj'),
 'Localiza el hueco del claustro. El patio quedó fuera del cálculo de la cubierta. La superficie entre muestras se ha interpolado y las pendientes son aproximadas.'+enlace('N05','Del crucero al patio')
 ];
 read('<small>Plaza de España · Recreación actual</small><h2>Catedral de San Juan</h2><div class="row">'+controles+'</div>'+
 '<p>'+texto[p.vista]+'</p><a class="enlace11" href="catedral.html">Historia de una obra de siglos →</a>'+
 '<div class="fact"><small>D14-01 · Altura en debate</small><div class="row">'+[41,40].map(v=>'<button id="cota'+v+'" aria-pressed="'+(p.altura===v)+'" onclick="altura14('+v+')">'+v+' m · '+(v===41?'Ayuntamiento':'Cabildo')+'</button>').join('')+'</div>'+
 '<p>La cronología del Cabildo dice más de 40 m. Alterna las dos cifras publicadas para comparar escalas. Se desconocen los extremos de medición.</p>'+
 enlace('N01','Ver las tres referencias')+'</div>'+
 '<div class="row"><button id="muestras14" aria-pressed="'+p.muestras+'" onclick="puntos14()">'+(p.muestras?'Ocultar':'Mostrar')+' malla IGN</button><button onclick="ir14(1);elegir10(\'persona\')">Caminar en tercera persona</button></div>'+
 (p.muestras?'<p class="note">En turquesa, 467 celdas usadas. En ámbar, las descartadas con valor positivo. En rojo, tres centros altos fuera del contorno. Los puntos se ven a través del modelo.</p>':'')+
 '<p class="note">Contorno transformado del Catastro. Malla IGN de 2,5 m. Campanas, relojes, huecos, materiales y proporciones interpretativos. Sin levantamiento de detalle.</p>'+
 '<a class="enlace11" href="catedral.html#medir">Cómo se ha modelado →</a>'+indice13('c0'),'landmarks');
}
function ir14(j=0){
 const habia=templo14.muestras;reset();templo14.muestras=habia;cerrarMenu10();$('fin8').click();mode='today';labels=false;templo14.vista=j;
 const [u,v,h,giro,inclina,radio]=[[16,6,17,-.55,.18,69],[17,-20,0,-.02,-.28,40],[5.5,5.4,32,-.61,.14,28],[35,38,10,.36,1.08,131]][j];
 [X,Z]=punto14(u,v);Y=h;yaw=angulo14+giro;pitch=inclina;dist=radio*(j===1?1:Math.max(1,.88/Math.max(.5,stageBox.clientWidth/stageBox.clientHeight)));walk=j===1;
 $('query').value='';$('answers').hidden=true;$('jump').selectedIndex=0;
 ficha14();reveal();state();mobile()
}

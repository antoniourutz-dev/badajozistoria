// Plaza de la Soledad. Orígenes y orientación en el plano de los cuerpos
// catastrales. Imagen de referencia y límites en la ficha de cada modelo.
// Las proporciones verticales, la talla y el color se interpretan a mano.
const soledad20=(()=>{
 const piezas=[
  {n:2,x:2115.35,z:1315.45,u:2121.96,v:1308.11,y:179,clave:54687,titulo:'Las Tres Campanas'},
  {n:13,x:2135.83,z:1311.61,u:2132.21,v:1317.47,y:179.9,clave:54527,titulo:'La casa del mirador'}
 ];
 const libro='https://cdiex.es/storage/files/2025_06/l3vtKGA2ksnFRdIhGemzvs4nP3bHdoxfyzxp95NB.pdf#page=';
 let edificio,encuadre;
 // Sección de la plaza para la vista de alzado. Cortar por delante del mirador
 // evita que la casa opuesta tape la lectura. Al orbitar vuelve el plano normal.
 function corte(){
  if(!encuadre||!now()||walk||ev||visita10.tipo||X!==encuadre.x||Z!==encuadre.z||
     yaw!==encuadre.yaw||pitch!==0||Y!==7.65)return 0;
  return Math.max(.07,dist-2.32)
 }
 function construir(){
  const p=group(scene);
  const cal=mat('#f9e7bc'),ocre=mat('#dcb584'),sombra=mat('#9e744f'),estuco=mat('#db9b83');
  const cristal=mat('#384f59',{metalness:.29,roughness:.16}),luz=mat('#677978',{roughness:.24});
  const madera=mat('#583727'),hierro=mat('#393637',{metalness:.55,roughness:.41});
  const teja=mat('#3c4248',{metalness:.28,roughness:.68}),bronce=mat('#c39960',{metalness:.59,roughness:.37});
  for(const a of piezas){
   const f=group(p),L=Math.hypot(a.u-a.x,a.v-a.z),ang=Math.atan2(a.v-a.z,a.u-a.x);
   const cx=L/2,dos=a.n===2;
   f.position.set(a.x,a.y,a.z);f.rotation.y=-ang;
   const box=(m,x,y,z,w,h,d)=>block(f,m,x,y,z,w,h,d);
   const linea=(m,x,y,u,v,z,r=.022)=>linkBar(f,[x,y,z],[u,v,z],m,r,6);
   const arco=(m,x,y,rx,ry,z,r,comienzo=0,fin=pi,n=16)=>{
    for(let i=0;i<n;i++){
     const a=comienzo+i*(fin-comienzo)/n,b=comienzo+(i+1)*(fin-comienzo)/n;
     linea(m,x+Math.cos(a)*rx,y+Math.sin(a)*ry,x+Math.cos(b)*rx,y+Math.sin(b)*ry,z,r)
    }
   };
   function hueco(x,y,z,w,h,panos=2){
    box(madera,x,y,z,w+.14,h+.14,.105);
    const m=w/panos;
    for(let i=0;i<panos;i++){
     const u=x-w/2+(i+.5)*m;
     box(i%3===2?luz:cristal,u,y-.16,z+.06,m-.06,h-.38,.04);
     box(cristal,u,y+h/2-.15,z+.06,m-.06,.24,.038);
     box(bronce,u,y+h/2-.31,z+.1,m,.033,.036)
    }
    for(const s of [-1,1])box(ocre,x+s*(w/2+.102),y,z+.048,.108,h+.29,.16);
    box(cal,x,y+h/2+.14,z+.065,w+.38,.15,.25)
   }
   function galeria(x,y,z,w){
    for(const h of [0,.54])box(cal,x,y+h,z,w,.105,.17);
    const n=Math.max(2,Math.round(w/.46)),paso=w/n;
    for(let i=0;i<n;i++){
     const u=x-w/2+paso*(i+.5);
     for(const s of [-1,1]){
      linea(cal,u,y+.06,u+s*paso*.5,y+.27,z,.043);
      linea(cal,u+s*paso*.5,y+.27,u,y+.48,z,.043)
     }
     bead(f,ocre,u,y+.27,z,.07,6)
    }
   }
   function moldura(y,z,w,x=cx){
    for(const [h,e,d,m] of [[-.15,.09,.13,sombra],[-.045,.16,.22,ocre],[.065,.08,.28,cal]])
     box(m,x,y+h,z,w,e,d)
   }
   if(dos){
    // Galerías laterales y mirador curvo de la primera planta.
    box(ocre,cx,6.03,.024,L,12.86,.18);
    hueco(cx,1.52,1.28,4.14,3.31,5);
    for(const s of [-1,1])box(ocre,cx+s*2.15,1.45,.77,.216,3.61,1.57);
    for(const s of [-1,1]){
     const x=cx+s*3.58;
     box(cal,x,6.18,.37,2.44,12.61,.85);
     hueco(x,1.46,.83,1.69,3.21,2);
     for(const y of [3.38,6.5]){
      box(ocre,x,y+1.54,.99,2.34,3.03,.76);
      hueco(x,y+1.77,1.39,1.84,2.02,2);
      for(const k of [-1,1])box(cal,x+k*1.065,y+1.6,1.43,.148,2.83,.21);
      galeria(x,y+.13,1.57,2.12);moldura(y,1.47,2.5,x);
      for(let d of [-.7,.7]){
       box(cal,x+d,y-.29,1.26,.24,.41,.38);
       bead(f,ocre,x+d,y-.45,1.36,.15,8)
      }
     }
     hueco(x,10.96,.89,1.72,2.02,2);
     galeria(x,9.79,1.19,2.14);moldura(9.63,1.19,2.42,x);
     for(const k of [-1,1])for(let i=0;i<8;i++)
      box(cal,x+k*1.052,9.8+i*.315,1.026,.285,.278,.218);
     for(let i=0;i<2;i++)moldura(12.32+i*.24,1.05,2.52-i*.18,x);
     box(cal,x,12.9,.8,2.17,.82,.39);
     arco(ocre,x,12.53,1.04,.94,1.12,.112);
     arco(cal,x,12.58,.85,.77,1.24,.103);
     arco(cal,x,12.81,.36,.33,1.23,.078,0,2*pi);
     // Cúpula con gajos, nervios y remate. El frente oculta la base.
     drum(f,teja,1.14,1.16,.93,x,13.23,.29,24);
     const dom=mesh(f,new T.SphereGeometry(1.16,24,12,0,2*pi,0,pi/2),teja,x,13.68,.29);dom.scale.y=1.64;
     for(let j=0;j<8;j++){
      const a=j*pi/4;
      const punto=t=>[x+1.17*Math.cos(t)*Math.cos(a),13.68+1.912*Math.sin(t),.29+1.17*Math.cos(t)*Math.sin(a)];
      for(let i=0;i<6;i++)linkBar(f,punto(i*pi/12),punto((i+1)*pi/12),hierro,.027)
     }
     drum(f,cal,.08,.18,.61,x,13.58,1.074,8);
     bead(f,cal,x,13.97,1.07,.15,8)
    }
    for(const y of [3.38,6.5]){
     hueco(cx,y+1.71,.41,4.1,2.18,5);
     if(y<4)for(let i=-5;i<=5;i++){
      const x=i*.411,z=1.29-.107*x*x;
      box(ocre,cx+x,y-.064,z*.5,.414,.207,z);
      for(const h of [.11,.72])box(cal,cx+x,y+h,z,.427,.126,.172).rotation.y=Math.atan(.214*x);
      arco(cal,cx+x,y+.423,.176,.262,z,.039,0,2*pi,10);
      bead(f,ocre,cx+x,y+.418,z,.087,6)
     }else{galeria(cx,y+.135,.61,4.38);moldura(y,.53,4.54)}
    }
    hueco(cx,11.02,.25,4.15,1.97,5);
    for(let i of [-1,1]){
     const x=cx+i*.985;
     drum(f,cal,.092,.116,2.65,x,11.05,.48,12);
     for(const h of [9.78,12.21])box(cal,x,h,.48,.36,.22,.38)
    }
    galeria(cx,9.77,.57,4.48);moldura(9.65,.53,4.62);
    moldura(12.4,.51,4.89);galeria(cx,12.54,.45,5.1);
    // Esfera sin hora histórica atribuida.
    box(cal,cx,13.14,.22,2.21,1.43,.73);
    for(const [r,m,z] of [[1.14,ocre,.61],[1.055,cal,.68],[.93,hierro,.755],[.83,cristal,.817]])
     drum(f,m,r,r,.12,cx,13.32,z,46).rotation.x=pi/2;
    for(let j=0;j<12;j++){
     const a=j*pi/6;
     box(bronce,cx+.69*Math.sin(a),13.32+.69*Math.cos(a),.894,.052,.174,.027).rotation.z=-a
    }
    linea(cal,cx,13.32,cx-.4,13.57,.913,.034);linea(cal,cx,13.32,cx+.61,13.36,.913,.028);
    for(const s of [-1,0,1]){
     const x=cx+s*.43;
     drum(f,bronce,.088,.162,.29,x,14.57,.97,12);bead(f,hierro,x,14.38,.97,.044,6)
    }
    mesh(f,new T.SphereGeometry(.71,24,9,0,2*pi,0,pi/2),teja,cx,14.77,.72);
    drum(f,teja,.715,.735,.11,cx,14.76,.72,24);
    drum(f,bronce,.018,.046,.68,cx,15.65,.72,8)
   }else{
    // Número 13. El mirador poligonal está en el extremo izquierdo.
    box(estuco,cx,7.23,.032,L,15.43,.154);
    for(const [x,w] of [[1.11,1.42],[3.3,1.55],[5.53,1.54]])hueco(x,1.49,.22,w,3.59);
    for(const h of [3.54,7.7,11.7,14.88])moldura(h,.297,L);
    for(const y of [3.72,7.87]){
     for(const x of [3.39,5.64]){
      hueco(x,y+1.46,.22,1.27,2.83);
      box(cal,x,y+3.13,.34,1.83,.23,.26);
      arco(ocre,x,y+3.19,.67,.316,.48,.057);
      for(let s of [-1,1])bead(f,cal,x+.78*s,y+2.94,.39,.118,7)
     }
     box(ocre,4.5,y-.1,.57,4.54,.17,1.1);
     for(let h of [0,.17,.98])box(hierro,4.5,y+h,1.09,4.55,.058,.067);
     for(let x=2.28;x<6.78;x+=.245)box(hierro,x,y+.51,1.08,.023,.99,.024);
     for(let x of [3.39,5.64]){
      arco(hierro,x,y+.17,.52,.49,1.131,.031);
      for(let j=0;j<=10;j++){
       const t=j*pi/10;
       linea(hierro,x+.5*Math.cos(t),y+.17+.48*Math.sin(t),x+.86*Math.cos(t),y+.17+.78*Math.sin(t),1.134)
      }
     }
     for(const x of [2.28,6.75])for(const h of [0,.98])box(hierro,x,y+h,.67,.041,.046,.84);
     const x=1.11;
     box(ocre,x,y+1.88,.5,1.95,3.89,.96);
     hueco(x,y+2.04,1.03,1.53,2.61,3);
     for(const s of [-1,1]){
      const costado=box(madera,x+s*.936,y+2.02,.857,.106,2.89,.697);
      costado.rotation.y=-s*.51;
      box(cal,x+s*.99,y+1.9,1.117,.102,3.58,.146)
     }
     galeria(x,y+.064,1.19,1.83);moldura(y,1.1,2.093,x);
     arco(cal,x,y+3.37,.91,.32,1.16,.068)
    }
    for(const x of [1.11,3.39,5.64])hueco(x,13.28,.197,1.38,1.29,3);
    galeria(cx,14.96,.25,L-.11);
    for(let x of [.245,2.11,4.5,L-.245])box(cal,x,15.23,.22,.29,.88,.29);
    for(let s of [-1,1])for(let k=0;k<6;k++)
     bead(f,k%2?cal:ocre,1.11+s*(.21+k*.116),3.29-.04*k,.81-.075*k,.145,7)
   }
  }
  edificio=compact(p);edificio.name='Plaza de la Soledad · dos alzados interpretados';
  for(const o of edificio.children){o.castShadow=o.receiveShadow=true}
 }
 function cerca(){return now()&&!ev&&bz9.fachadas&&Math.hypot(X-2126,Z-1314)<410}
 function mostrar(){
  if(!edificio&&cerca())construir();
  if(edificio)edificio.visible=cerca()
 }
 function visitar(n,detalle=false){
  encuadre=null;
  const a=piezas.find(o=>o.n===n);
  if(!a)return;
  reset();mode='today';labels=false;bz9.fachadas=true;
  const dos=n===2,ang=Math.atan2(a.v-a.z,a.u-a.x),d=detalle?8.2:dos?14.12:14.34;
  const x=(a.x+a.u)/2,z=(a.z+a.v)/2;
  X=x-Math.sin(ang)*d;Z=z+Math.cos(ang)*d;
  yaw=Math.atan2(X-x,Z-z);walk=true;dist=48;
  pitch=detalle?-.9:-.367;Y=0;
  if(detalle===2){
   X=x;Z=z;walk=false;Y=7.65;dist=Math.max(19.65,13.2/camera.aspect);pitch=0;encuadre={x,z,yaw}
  }
  const titulo=dos?'El reloj entre dos cúpulas':'El sol en la barandilla';
  const introduccion=dos?'Empieza en la puerta. Sigue el vuelo curvo del primer balcón. A los lados suben dos miradores acristalados y, entre las cúpulas, asoma el reloj.':'Mira a la izquierda. Un mirador sobresale del muro rosa. A su lado, la luz pasa entre los radios de la reja. Habela compara ese dibujo con la cabecera de El Iris.';
  const fuentes=dos?'Figuras 215–226, pp. 105–107':'Figuras 900–916, pp. 402–404';
  const contraste=dos?'D20-05 · El Colegio de Arquitectos distingue el proyecto inicial de Ventura Vaca y la reconstrucción de Francisco Franco Pineda y Adel Pinna. El hotel reúne la autoría bajo Franco y Pinna. El año administrativo no resuelve la secuencia.':'D20-06 · Habela propone a Ventura Vaca por comparación de motivos. La atribución sigue abierta hasta localizar el proyecto firmado.';
  read('<small>Plaza de la Soledad · '+n+'</small><h2>'+titulo+'</h2><p>'+introduccion+'</p>'+
   '<div class="row"><button class="solid" onclick="soledad20.visitar('+n+','+(detalle===2?false:2)+')">'+(detalle===2?'A pie de calle':'Ver alzado')+'</button><button onclick="soledad20.visitar('+n+','+(detalle!==true)+')">'+(detalle===true?'Bajar':'Mirar arriba')+'</button><button onclick="soledad20.visitar('+(dos?13:2)+')">Cruzar al '+(dos?'13':'2')+'</button><button id="realce9" onclick="alternar9()"></button></div>'+
   '<div class="fact"><small>Documentado · '+a.titulo+'</small><p>Posición y orientación según las direcciones y huellas del Catastro. Composición visible en la publicación de Emiliana Habela Vaca, Los gloriosos Vaca, libro 2, Fundación CB, 2025.</p>'+
   href(fuentes,libro+(dos?105:402))+href('Catastro · Direcciones',src.ad)+href('Catastro · Edificación',src.bu)+'</div>'+
   '<p class="note">Interpretación a partir de fotografías. Escala vertical, colores, vidrio y ornamentos aproximados. Sin levantamiento de alzado ni fotogrametría. Las imágenes se consultan en su fuente.</p>'+
   '<p>'+contraste+'</p>'+(dos?href('Colegio de Arquitectos','https://www.coade.org/noticias/ciclo-in-situ-visita-guiada-a-la-rehabilitacion-del-edificio-de-las-3-campanas-23-01-2024/')+href('Historia del hotel','https://hotel3campanas.com/historia/')+'<a class="enlace11" href="historia.html#K30">Dos fechas para el almacén ↗</a>':'')+
   '<a class="enlace11" href="callejero.html?id=1496">Volver a la plaza en el callejero →</a><div id="dato17" data-clave="'+a.clave+'"></div>','data');
  revisarBoton9();mostrar();state();mobile()
 }
 return {mostrar,visitar,corte,get grupo(){return cerca()?edificio:null}}
})();

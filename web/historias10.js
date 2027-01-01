// Zonas de lectura de la edición 3D. No son coordenadas de excavación.
const tiempos10=[
 ['La Muela antes de la ciudad','Antes de 875','antes',2380,1020,611,1.02,'La Muela','En lo alto de la Muela hubo ocupaciones separadas en el tiempo. Al girar la cámara, sigue las curvas del cerro. ¿Qué quedó de quienes pasaron por aquí antes de que hubiera una ciudad?','Relieve actual con curvas de nivel. Se destaca el cerro, sin dibujar un poblado ni una fortificación sin planta comprobada.','Antes de Badajoz · fichas de la primera parada'],
 ['Batalyaws','875–930','batalyaws',2154,750,1060,1.10,'Dos cerros, una elección','Ibn Marwan, nacido en Mérida, obtuvo permiso para fundar Batalyaws en 875. Las crónicas hablan también del lugar que pidió primero. Mira a la otra orilla.','La Muela y San Cristóbal son referencias actuales. La identificación de Baxarnal con el segundo cerro está debatida, D38. La secuencia entre 930 y 1022 sigue abierta.','Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Fichas B1–B8'],
 ['La taifa aftasí','Desde 1022','herederos',2319,1162,590,1.06,'Una ciudad bajo las calles','Un aparcamiento en Montesinos abrió una ventana a la ciudad de la taifa. Las cerámicas invitan a mirar más allá de la Alcazaba. La lucha por el gobierno, en cambio, lleva hasta Lisboa.','Los puntos comparan dos áreas de lectura. El uso del oratorio está debatido, D33. No conocemos la planta completa de las calles del siglo XI.','La cultura material del Garb al-Andalus, p. 145 y notas 7–9. Ficha de Montesinos'],
 ['Almohades y conquista','1094–1230','asedio',2455,1208,89,.41,'Espantaperros sin el campanario','En 1169 se podía entrar en Badajoz y seguir sitiándola. La diferencia entre tomar la ciudad y dominar su recinto alto cambió la suerte de un rey.','Estudio del fuste octogonal y el paso elevado a partir de las cotas conservadas. Se omite el remate posterior. D07 mantiene abierta la fecha de la torre. No se la sitúa en la batalla de 1169.','A. Martínez Rubio · ATARAL D313_42 y 44. Guillermo Kurtz, 2019, pp. 803–835'],
 ['Ciudad cristiana y la Raya','1230–1640','molucas',1747,1289,94,.40,'Una puerta en la frontera','La inscripción de la Puerta de Palmas lleva la fecha de 1551. En otra frontera, la del Caya, se reunieron en el siglo XVI quienes intentaban trazar una división en el otro extremo del mundo.','Volúmenes de estudio de los dos torreones y su unión. El cuerpo central es provisional. La fecha de la inscripción no resuelve la secuencia de obra, D56. La reunión del Caya se lee en el relato.','A. González Rodríguez, Badajoz cara al Guadiana, p. 47. Catálogo municipal de monumentos'],
 ['Plaza fuerte','1640–1812','princesas',2130,1430,1550,1.08,'El contorno de la defensa','Antes de entrar, rodea el recinto desde el aire. Unas líneas salen al encuentro de quien se acerca y otras se retiran. Más allá de estas defensas, en el Caya, el intercambio de dos princesas obligó a preparar una casa en la frontera.','Los trazados conservados sirven de guía espacial. Las alturas son interpretativas. No se completan los lienzos desaparecidos ni se atribuye el conjunto a un año concreto.','Trazas actuales de OpenStreetMap · ODbL. Fuentes históricas en Una casa para dos reinos'],
 ['Del siglo XIX a 1936','Siglo XIX–1936','riada',2387,1200,114,.47,'Un mercado en mitad de la plaza','En 1890 Tomás Brioso Mapelli proyectó el mercado. Sigue con la vista sus tres naves e imagina cuánto espacio dejaban en la Plaza Alta. En el río, otro episodio del siglo XIX cambió el paso hacia la ciudad.','Volumen interpretativo del mercado de San José. La orientación se estima con un vuelo posterior. La escena no reconstruye el episodio de 1936, pendiente de decisión editorial.','Declaración de bien de interés cultural, BOE-A-2013-875'],
 ['Badajoz contemporánea','Hasta hoy','gevora',1540,1026,780,.48,'La ciudad cruza el río','Desde el puente, cambia de orilla. Más allá del núcleo urbano, una calle pensada para el paso de carros cuenta cómo se proyectó Gévora.','Maqueta de hoy. Se combinan alturas de superficie, datos documentales y estimaciones. El visor de 1956–57 permite contrastar los cambios.','Catastro, IGN/CNIG y OpenStreetMap. Fuentes del proyecto de Gévora en el relato']
];
const biblioteca10=[
 ['Personajes','Rafael Menacho','Vinculado · nacido en Cádiz','documentado',1860,1699,'Camina por la calle Menacho. El general que le da nombre era gaditano. En 1811, mientras los franceses sitiaban la ciudad, dirigía la defensa de Badajoz. El 4 de marzo una herida de metralla resultó mortal.','El paseo sitúa la calle actual. No identifica el lugar de la herida.','E. García-Menacho y Osset · Revista de Historia Militar, «D. Rafael Menacho y Tutlló»','https://publicaciones.defensa.gob.es/media/downloadable/files/links/R/E/REVISTAS_PDF714.pdf#page=128',2],
 ['Personajes','Manuel Godoy','Pacense · calle Santa Lucía','documentado',1893,1325,'Manuel Godoy tuvo que corregir hasta su propia fecha de nacimiento. En sus memorias insistió en que había nacido en Badajoz el 12 de mayo de 1767. El estudio sobre su paso por el seminario de San Atón sitúa el comienzo de su vida en la calle Santa Lucía.','La cámara busca la calle. Queda por documentar la puerta exacta.','Revista de Estudios Extremeños, 2014, «Godoy, el Príncipe de la Paz», p. 599 y nota 2','https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXX/2014/T.%20LXX%20numero%20extraordinario%202014/67936.pdf#page=599'],
 ['Personajes','Ibn Marwan','Vinculado · nacido en Mérida','documentado',2380,1020,'Desde la Muela se ve el otro cerro que complica el relato de la fundación. El permiso de Muhammad I para establecerse en Badajoz se fecha en 875. ¿Fue este el lugar que había pedido el rebelde?','La identificación del primer emplazamiento propuesto sigue abierta. El año de la fundación no permite fijar su día.','B. Franco Moreno · Revista de Estudios Extremeños, 2017',refs.fr[0],null,'batalyaws'],
 ['Batallas','El asedio de 1169','La ciudad y el recinto alto','documentado',2380,1020,'El rey de León, Fernando II, acudió en ayuda de los almohades frente al rey portugués Afonso Henriques. El rey de Portugal terminó cautivo. Para entender ese desenlace hay que distinguir la entrada en la ciudad del control del recinto alto.','Las crónicas difieren en detalles de la captura. El relato conserva sus versiones y evita fijar el recorrido de la huida.','Guillermo Kurtz Schaefer · Revista de Estudios Extremeños, 2019, pp. 803–835','https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106588.pdf#page=1',null,'asedio'],
 ['Batallas','La batalla del Gévora','19 de febrero de 1811','documentado',1942,449,'Al amanecer, la niebla dificultaba ver los movimientos franceses. El ejército que debía acudir en auxilio de la plaza quedó derrotado. Para quienes aguardaban dentro de Badajoz, el sitio continuó.','Vista de orientación hacia el norte desde el entorno de San Cristóbal. Quedan por validar el campo de batalla y los movimientos en el terreno.','«Sitio de Badajoz. Defensa del general Menacho» · Revista de Estudios Extremeños, 2020, pp. 371–403','https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXVI/2020/T.%20LXXVI%20numero%20extraordinario%202020/00111881.pdf#page=9'],
 ['Leyendas','La Sirena Negra','El anzuelo del Guadiana','leyenda',1538,1030,'En un relato recogido por la Revista de Estudios Extremeños, unos amigos preparan una broma. Convencen a un hombre para que se meta en el Guadiana y finja haber mordido el anzuelo. Al tirar de la caña, el pescador cree que ha sacado del fondo un monstruo. El cuento acaba con su muerte del susto.','Es un relato popular. El mismo estudio recoge otra historia sobre una joven rescatada tras la caída de un carruaje. Se conserva separada de la broma del anzuelo.','«Sobre la presencia de sirenas en Extremadura» · Revista de Estudios Extremeños, 2018, pp. 1297–1298','https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIV/2018/T.%20LXXIV%20n.%202018%20mayo.-ag/96552.pdf#page=454'],
 ['Calles','De San Juan a Menacho','Cómo cambió el paseo comercial','documentado',2272,1401,'Prueba a hacer dos recorridos. Primero San Juan, después Menacho. El estudio de Roberto Alonso Asensio cuenta cómo San Juan, la Soledad y Meléndez Valdés fueron perdiendo actividad comercial. San Francisco y la calle Mayor atraían clientes, y el primer tramo de Menacho se benefició del cambio.','Los escaparates son una recreación. No se ha asignado a cada local la tienda que tuvo en el pasado.','Roberto Alonso Asensio · Revista de Estudios Extremeños, 2019, p. 504','https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%202%202019%20mayo.-ag/00102854.pdf#page=504',0],
 ['Calles','Los nombres de Vasco Núñez','De Peinados a Cabios','probable',1827,1535,'Camina hacia la plaza de Portugal. Durante siglos, para contar un paseo como este habría hecho falta aprenderse varios nombres. Manuel Cuerpo Rocha recoge para el siglo XVI los de Antonio Peinado o Peinados, Jerónimo de Orduña y Cabios. Sitúa en 1860 la unificación hasta la plaza. El último tramo aún se haría esperar. En su relato, primero fue Romero de Cepeda, después Riego, luego General Aranda y por fin, en 1984, Vasco Núñez.','H5 · Cadena recogida en divulgación local. Pendiente el cotejo con las actas del Ayuntamiento. No se asignan las placas antiguas a esquinas concretas.','M. Cuerpo Rocha · Calles del Badajoz histórico, noviembre de 2023','https://manuelcuerporochacallesdebadajoz.blogspot.com/2023/11/',4],
 ['Leyendas','La Puerta de la Traición','Tres relatos para un nombre','tradición',2380,1020,'¿Por qué puerta huyó el rey de Portugal? La ficha de monumentos de Badajoz sitúa su captura de 1169 en la Coraxa. La guía municipal de la Alcazaba prefiere la puerta del embarcadero para el percance del rey. La misma guía cuenta otra traición. En 1396 un portero habría dejado franco el paso a los portugueses. La memoria apuntó a la Coracha, aunque la guía propone Yelves para la entrada en la Alcazaba. Y en 1652 dos sargentos ofrecieron abrir otra puerta, la del Alpendiz. Los descubrieron antes.','D10-01 · Tradición del nombre. Las crónicas y las fichas municipales no permiten reducir estos tres episodios a un solo lugar. La cámara encuadra el recinto.','Ayuntamiento · Recorriendo la Alcazaba, apartados La Coracha y La traición de los sargentos','https://turismo.aytobadajoz.es/wp-content/uploads/2020/05/Recorriendo-Alcazaba.pdf#page=22',null,'asedio'],
 ['Batallas','Sagrajas o Zallaqa','23 de octubre de 1086','documentado',7868,-3569,'Desde la Muela, cambia el centro del mapa. El nombre que buscas está hoy fuera del casco. Un viernes de octubre, cerca de Badajoz, los almorávides vencieron a Alfonso VI. La ciudad había servido de base a los vencedores. El nombre de aquella batalla todavía se puede leer en el mapa actual. ¿Cuánta gente acudió a combatir? Ahí termina el acuerdo.','D10-02 · Efectivos debatidos. La síntesis enlazada contrapone 60.000 combatientes de la tradición cronística a unos 2.500 del ejército cristiano en la estimación que atribuye a Bernard F. Reilly. Falta cotejar la crónica y la edición de Reilly. Se muestra el núcleo actual de Sagrajas como referencia, sin situar allí la línea de batalla.','Bruno Franco Moreno · Revista de Estudios Extremeños, 2019, p. 1388','https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106547.pdf#page=641'],
 ['Batallas','La noche de las brechas','El plan de asalto del 6 de abril de 1812','documentado',2601,1577,'Faltaba poco para las diez de la noche cuando las bengalas dejaron a la vista las columnas de asalto. El plan de Wellington reservaba el golpe principal para dos baluartes. La IV División atacaría La Trinidad y la Ligera se ocuparía de Santa María. Para abrir el paso a la primera iban granaderos portugueses. Uno de los relatos de aquella noche lo dejó Antonio de Oliva, que corrió junto al jefe del batallón y sobrevivió para contarlo.','La imagen se centra en el entorno de la actual calle Trinidad. No sitúa la brecha. La ficha estudia el plan y la vanguardia del asalto. La relación de Bances, con víctimas de la calle San Juan, se estudia en la crónica. El balance total sigue abierto.','Revista de Estudios Extremeños · O Corneteiro de Badajoz, 2016, pp. 1109–1111, notas 33–38','https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXII/2016/T.%20LXXII%20n.%202%202016%20mayo-ag/85497.pdf#page=331'],
 ['Personajes','Luis de Morales','Pacense · la Virgen del Pajarito','documentado',2153,1078,'En la calle Morales, busca la salida hacia el río. Para encontrar al pintor hay que levantar la mirada hasta el segundo piso de la ermita de los Pajaritos. La capilla guardó una de sus pinturas tempranas, la Virgen del Pajarito. El cuadro dio nombre al lugar. Con el tiempo hubo quien puso allí al propio Morales, viviendo o pintando. ¿Llegó a trabajar en esa habitación?','La ficha municipal documenta la relación de la obra con la ermita. Clasifica como leyenda el taller, la vivienda y la visita de Felipe II. El Ayuntamiento propone 1510–1520 para el nacimiento. Se mantiene la fecha debatida y se usa como referencia la calle actual.','Ayuntamiento · Ermita de los Pajaritos','https://www.aytobadajoz.es/es/ayto/monumentos/ermita-de-los-pajaritos'],
 ['Leyendas','El taller junto al río','Morales y Felipe II','leyenda',2155,1014,'Una versión convierte la ermita de los Pajaritos en taller. Otra va más lejos y hace de ella la casa del pintor. En el episodio más célebre entra en escena Felipe II. El rey encontraría al artista ya anciano y con pocos recursos y le concedería una pensión. El visitante que busca el taller en la ermita está siguiendo el rastro de una leyenda.','El catálogo municipal relata estas tradiciones. Que la capilla albergara una obra de Morales no prueba que hubiese allí un taller ni sitúa el encuentro con el rey. La referencia de vista es la actual calle San Atón.','Ayuntamiento · Ermita de los Pajaritos','https://www.aytobadajoz.es/es/ayto/monumentos/ermita-de-los-pajaritos']
];
const apoyos10={
 8:[['Ayuntamiento · ficha de la Puerta de la Coraxa','https://www.aytobadajoz.es/es/ayto/monumentos/puerta-de-la-coraxa-o-de-la-traicion'],['La traición de los sargentos · Alpendiz','https://turismo.aytobadajoz.es/wp-content/uploads/2020/05/Recorriendo-Alcazaba.pdf#page=30']],
 9:[['Diputación · Partido judicial de Badajoz','https://www2.dip-badajoz.es/municipios/municipio_dinamico/partido_judicial/index_partido.php?partido=2'],['Cifras en discusión · síntesis secundaria, referencias y bibliografía','https://es.wikipedia.org/w/index.php?title=Batalla_de_Sagrajas&oldid=171838315']],
 11:[['Ayuntamiento · Historia de Badajoz','https://www.aytobadajoz.es/es/ayto/historia']]
};
function relato10(i){
 $('explora10').close();reset();let [grupo,n,t,grado,x,z,relato,limite,obra,url,calle,libro]=biblioteca10[i];
 mode='today';X=x;Z=z;dist=i===8?608:grupo==='Batallas'?770:grupo==='Leyendas'?425:201;Y=5;pitch=.84;yaw=.22;labels=true;aim=[n,x,z,18];state();reveal();
 read('<small>'+grupo+' · '+grado+'</small><h1>'+n+'</h1><p><strong>'+t+'</strong></p><div class="story"><p>'+relato+'</p></div><div class="fact"><small>Ficha de evidencia · '+grado+'</small><p>'+limite+'</p>'+href(obra,url)+(apoyos10[i]||[]).map(([a,b])=>href(a,b)).join('')+'</div>'+enlaceEscena18(i)+indice13('r'+i)+'<div class="row">'+
 (calle!=null?'<button onclick="ir9('+calle+')">Ir a pie</button>':'')+(i===6?'<button onclick="ir9(2)">Pasear por Menacho</button>':'')+
 (i===11?'<button onclick="relato10(12)">La leyenda</button>':i===12?'<button onclick="relato10(11)">El pintor</button>':'')+
 (i===3?'<button onclick="relato10(8)">La Puerta de la Traición</button>':'')+
 (i===5?'<button onclick="go(7)">Variantes de la Dama Blanca</button>':'')+
 (libro?'<button onclick="leer10(\''+libro+'\')">Leer el relato</button>':'')+
 '<button onclick="menu10(2)">Más historias</button></div>','walks');mobile()
}
function leer10(id){$('explora10').close();const f=$('readbook').querySelector('iframe');f.src='data/lecturas.html#'+id;$('readbook').showModal()}
function abrirEra10(j){
 $('explora10').close();reset();
 let a=tiempos10[j];visita10.era=j;mode=j===7?'today':'e'+j;
 [X,Z,dist,pitch]=a.slice(3,7);Y=j===3?10:j===4?6:1;yaw=j===3?.67:j===4?-2.57:j===7?-1.35:.42;labels=true;
 aim=[a[7],X,Z,Y+10];state();panelEra10(j);reveal();mobile()
}
function panelEra10(j){
 const a=tiempos10[j],r=[null,8,12,0,10,null,4,null][j];
 read('<small>Era '+(j+1)+' de 8 · '+a[1]+'</small><h1>'+a[0]+'</h1><div class="row"><button aria-label="Era anterior" onclick="abrirEra10('+((j+7)%8)+')">←</button><button class="solid" onclick="leer10(\''+a[2]+'\')">Leer el relato</button><button aria-label="Era siguiente" onclick="abrirEra10('+((j+1)%8)+')">→</button></div>'+
 '<button class="solid" onclick="eras20.comenzar('+j+')">Volar bajo con la cigüeña</button><h2>'+a[7]+'</h2><p>'+a[8]+'</p><a class="enlace11" href="cronica.html#'+cronica18[j]+'">Leer el capítulo de la crónica →</a><a class="enlace11" href="historia.html#era'+(j+1)+'">Esta etapa en breve y sus fuentes →</a><div class="fact"><small>Reconstrucción interpretativa</small><p>'+a[9]+'</p><p>'+a[10]+'</p><p>Terreno del IGN y cauce actual de referencia según OpenStreetMap. Las marcas indican zonas de lectura.</p></div>'+
 '<div class="row">'+(r!==null?'<button onclick="article('+r+')">Ficha del lugar</button>':'')+
 ([0,3].includes(j)?'<a class="enlace11" href="subsuelo.html">Excavar Puerta de Carros ↓</a>':'')+
 ([4,5,7].includes(j)?'<button onclick="ir14()">La Catedral hoy</button>':'')+
 (j===2?'<button onclick="relato10(9)">Sagrajas</button>':'')+(j===4?'<button onclick="relato10(11)">Luis de Morales</button>':'')+(j===5?'<button onclick="relato10(10)">Las brechas de 1812</button>':'')+
 (j===3?'<button onclick="relato10(3)">El asedio</button>':'')+(j===5?'<button onclick="relato10(4)">Batalla del Gévora</button>':'')+
 (j===7?'<button onclick="epoch(\'b\')">Vuelo de 1956–57</button>':'')+
 '<button onclick="menu10(1)">Ocho eras</button><button onclick="menu10(0)">Sobrevolar</button><button onclick="puente(0)">Hoy</button></div>','walks')
}
function terreno10(){
 const w=5050,h=4070,g=new T.PlaneGeometry(w,h,550,450);g.rotateX(-pi/2);g.translate(1900,0,1450);
 const pos=g.attributes.position,cols=new Float32Array(pos.count*3),verde=new T.Color('#849478'),arena=new T.Color('#ead5ac'),piedra=new T.Color('#bd9065');
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),y=H(x,z),canal=isWater(x,z);
  const c=verde.clone().lerp(arena,clamp((y-162)/30,0,1)).lerp(piedra,clamp((y-192)/57,0,1));
  if(canal)c.set('#427e81');pos.setY(i,canal?riverLevel:y+.14);c.toArray(cols,i*3)
 }
 g.computeVertexNormals();g.setAttribute('color',new T.BufferAttribute(cols,3));
 const plano=new T.Mesh(g,new T.MeshLambertMaterial({map:eras20.grano(),vertexColors:true,side:T.DoubleSide}));plano.receiveShadow=true;scene.add(plano);
 // Curvas de nivel del modelo actual, espaciadas 5 m en la vertical.
 const lineas=[],ar=g.index.array;
 for(let k=0;k<ar.length;k+=3){
  const A=ar[k],B=ar[k+1],C=ar[k+2],pts=[A,B,C,A],a=pos.getY(A),b=pos.getY(B),c=pos.getY(C);
  for(let y=Math.ceil(Math.min(a,b,c)/5)*5;y<Math.max(a,b,c);y+=5){
   for(let j=0;j<3;j++){
    const u=pts[j],v=pts[j+1],h=pos.getY(u),i=pos.getY(v);
    if((h>y)===(i>y))continue;
    const t=(y-h)/(i-h);lineas.push(pos.getX(u)+(pos.getX(v)-pos.getX(u))*t,y+.13,pos.getZ(u)+(pos.getZ(v)-pos.getZ(u))*t)
   }
  }
 }
 const curvas=new T.BufferGeometry();curvas.setAttribute('position',new T.Float32BufferAttribute(lineas,3));
 plano.add(new T.LineSegments(curvas,new T.LineBasicMaterial({color:'#664a27',transparent:true,opacity:.32})));
 const torre=compact(towerModel(true)),puerta=group(scene);
 puerta.position.set(1746.6,H(1746.6,1288.8),1288.8);puerta.rotation.y=.62;
 const piedra2=mat('#d4b481');
 for(const s of [-1,1])drum(puerta,piedra2,4.1,4.1,16,s*7,8,0,32);
 arch(puerta,piedra2,0,0,0,9,9,4,4.8,6.9);
 const nodos=grupo=>{
  const p=group(scene);
  for(let [x,z,r] of grupo){
   let yy=H(x,z);
   const pin=mat('#ad4e2d');drum(p,pin,r*.016,r*.016,r*.46,x,yy+r*.23,z,10);
   bead(p,pin,x,yy+r*.48,z,r*.058);
   const tr=[];
   for(let i=0;i<91;i++){
    const a=2*pi*i/90,u=x+r*Math.sin(a),v=z+r*Math.cos(a);
    tr.push(V(u,H(u,v)+1.4,v))
   }
   const geom=new T.BufferGeometry().setFromPoints(tr);
   p.add(new T.Line(geom,new T.LineBasicMaterial({color:'#f9e7ad'})))
  }return p
 };
 const trazas=[];
 for(const [x,z,u,v,y,b] of visita10.segmentos){
  trazas.push(x,Math.max(y+1,H(x,z)+1.5),z,u,Math.max(b+1,H(u,v)+1.5),v)
 }
 const gr=new T.BufferGeometry();gr.setAttribute('position',new T.Float32BufferAttribute(trazas,3));
 visita10.defensa=new T.LineSegments(gr,new T.LineBasicMaterial({color:'#792e19'}));scene.add(visita10.defensa);
 visita10.erario=[nodos([[2380,1020,125]]),nodos([[2380,1020,125],[1942,449,95]]),nodos([[2396,950,68],[2275,1328,64]]),torre,puerta,fort7,MER];
 visita10.plano=plano
}
function mostrarEra10(){
 const v=visita10,j=v.era,act=j>=0&&j<7&&mode==='e'+j;
 if(act&&!v.plano)terreno10();
 if(!v.plano)return;
 v.plano.visible=act;v.defensa.visible=act&&j===5;
 v.erario.forEach((g,k)=>{if(k!==5&&k!==6)g.visible=act&&k===j&&(k>=3||!vuelo19.activo())});
 if(!act)return;
 v.plano.children[0].visible=!vuelo19.activo()||v.altura>=45;
 for(const o of terrain)o.visible=false;
 fort7.visible=j===5;MER.visible=j===6;
 $('sub').textContent='Interpretación · relieve y cauce actuales';
}
const cronica18=/*cronica18*/[];
const relatos19=/*calles19*/{};
const escenas18=/*escenas18*/{};
function enlaceEscena18(i){
 const punto={0:'trigo',1:'trigo',2:'batalyaws',3:'el-rey',4:'trigo',6:'la-otra-orilla',8:'el-rey',9:'sagrajas',10:'san-juan',11:'el-caya',12:'el-caya'}[i];
 return punto?'<a class="enlace11" href="cronica.html#'+punto+'">En la crónica · '+textEsc(escenas18[punto])+' →</a>':''
}
function portada11(){
 return '<a class="enlace11" href="cronica.html">Badajoz, de puerta en puerta · Leer la crónica ↗</a><a class="enlace11" href="calle-a-calle.html">Calle a calle · La vida cotidiana ↗</a><a class="enlace11" href="callejero.html">Callejero histórico y fachadas ↗</a><a class="enlace11" href="historia.html">Badajoz en 10 minutos · {{totalFichas}} fichas ↗</a>'
}
function tema10(k){
 const a=$('vistas10');
 [...$('pestanias10').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
 const boton=(evento,t,sub)=>'<button onclick="'+evento+'"><strong>'+textEsc(t)+'</strong><span>'+textEsc(sub)+'</span></button>';
 if(k===0){
  a.innerHTML=portada11()+'<div class="grid10">'+Object.entries(formatos10).map(([v,[n]],i)=>boton("elegir10('"+v+"')",n,['Vuela con motor sobre los tejados','Déjate llevar sobre el Guadiana','Vuela bajo y pósate en las ocho escenas','Sigue a tu caminante por detrás'][i])).join('')+
  boton("elegir10('libre')",'Vista libre','Recorre la ciudad sin vehículo')+boton("ir9(0);elegir10('persona')",'Paseo por San Juan','Entra en la calle con el caminante')+'</div><h3 id="lista19">Entre fachadas con la cigüeña</h3><div class="grid10">'+ruta9.map(([n],i)=>boton("vuelo19.calle("+i+")",n,"Vuelo bajo · "+Math.round(tramo9(i).L)+" m")).join('')+'</div><p>Elige una calle para seguir su trazado. Gira o pulsa Libre para pilotar. P permite posarse y despegar. Busca una superficie amplia y seca. En «8 eras en 3D» puedes iniciar cada circuito interpretativo desde su ficha. Las superficies y la animación son simuladas.</p><p><a href="figuras.html"><strong>Ver las cuatro figuras en detalle ↗</strong></a></p><p>El botón de cámara cambia entre seguimiento, tres cuartos, perfil y frontal. Arrastra para orientar el vuelo. A y D giran, W acelera, S reduce la velocidad. E sube, Q baja. Pulsa espacio para detenerte. Los vehículos son modos de visita simulados.</p><h3>Recorridos a pie</h3><div class="grid10">'+ruta9.map(([n],i)=>boton("cerrarMenu10();ir9("+i+")",n,"Calle · "+Math.round(tramo9(i).L)+" m")).join('')+boton('cerrarMenu10();puente(0,1)','Puente de Palmas','Desde el tablero')+'</div>';
 }else if(k===1){
 a.innerHTML=portada11()+'<button onclick="leer10(\'inicio\')">Abrir el cuaderno de relatos ↗</button><p>Elige una escena y pulsa «Volar bajo con la cigüeña». Los circuitos usan el relieve actual. Las primeras épocas muestran el paisaje de referencia, sin calles antiguas inventadas.</p><div class="grid10">'+tiempos10.map(([n,t],i)=>boton('abrirEra10('+i+')',n,'0'+(i+1)+' · '+t)).join('')+'</div><p>Para 930–1022 contamos con noticias de 936 y 973. <a href="historia.html#era3">Lee los indicios y sus límites.</a></p>'
 }else{
  let h=portada11()+'<a class="enlace11" href="lugares.html">Badajoz, lugar a lugar ↗</a><a class="enlace11" href="/?lugar=catedral">La Catedral en 3D ↗</a><a class="enlace11" href="subsuelo.html">Bajo la Alcazaba · Ocho capas ↓</a>';
  for(let grupo of ['Personajes','Batallas','Leyendas','Calles','Lugares']){
    let items=biblioteca10.map(([g,n,t,gr],i)=>g===grupo?boton('relato10('+i+')',n,gr+' · '+t):'').join('');
    for(let i=0;i<cards.length;i++)if((i===7?'Leyendas':[1,12].includes(i)?'Calles':'Lugares')===grupo)
     items+=boton('cerrarMenu10();go('+i+')',cards[i].name,(i===7?'Leyenda · ':'')+cards[i].title);
    h+='<h3>'+grupo+'</h3><div class="grid10">'+items+'</div>'
  }
  a.innerHTML=h
 }
 $('explora10').scrollTop=0
}
function cerrarMenu10(){$('explora10').close()}
function menu10(k=0){
 if(!readyView)return;
 $('fin8').click();if(v8.corte)cerrar8();tema10(k);$('explora10').showModal()
}
function plaza14(j){
 const a=j===5;
 return '<p>'+(a?'Las Descalzas llegaron a estas casas el 11 de mayo de 1674. Para adaptarlas a la clausura hubo que instalar un torno y preparar una capilla. El regidor que adelantó el dinero recuperó sus 357 reales el 5 de junio.':'En el Campo de San Francisco, el notario Jacinto Roque de Guzmán contó doce celdas y veintiuna alacenas en la casa que habían dejado las religiosas. Allí acabaría el Hospital de San Sebastián.')+'</p>'+
 '<a class="enlace11" href="catedral.html#mudanza">Los cuatro coches de las Descalzas →</a>'+indice13(a?'c1':'c2')+
 '<p class="note">Paseo por el entorno actual. No conocemos el itinerario de los coches ni la planta completa de 1674.</p>'
}
function enlaceCalle10(j){
 if(j===5||j===6)return '<button onclick="ir9('+(j===5?6:5)+')">'+(j===5?'Ir a Minayo':'Ir a las Descalzas')+'</button>';
 const a=['relato10(6)','article(1)','relato10(0)','article(12)','relato10(7)'];
 return '<button onclick="'+a[j]+'">'+['Comercios y paseos','Historia de la calle','Quién fue Menacho','Bajo Montesinos','Los nombres de Vasco Núñez'][j]+'</button>'
}
function cerca10(x,z){
 const entradas=[[Math.hypot(2024-x,1483-z),'El traslado de las Descalzas','ir9(5)','Lugares'],[Math.hypot(2110-x,1687-z),'El Campo de San Francisco','ir9(6)','Lugares'],[Math.hypot(2233-x,1522-z),'Catedral de San Juan','ir14()','Lugares']];
 biblioteca10.forEach(([grupo,n,,,a,b],i)=>entradas.push([Math.hypot(a-x,b-z),n,'relato10('+i+')',grupo]));
 cards.forEach(({x:a,z:b,name},i)=>entradas.push([Math.hypot(a-x,b-z),name,'go('+i+')',i===7?'Leyendas':'Lugares']));
 const proxima=entradas.filter(e=>e[0]<=225).sort((a,b)=>a[0]-b[0]).slice(0,3);
 return '<h3>Historias del entorno</h3>'+(proxima.length?'<p>Referencias de lectura próximas a esta parte del edificio. La cercanía no acredita que el suceso ocurriera aquí.</p><div class="row">'+proxima.map(([d,n,cmd,g])=>'<button onclick="'+cmd+'">'+textEsc(n)+' · '+(g==='Leyendas'?'leyenda · ':'')+Math.round(d)+' m</button>').join('')+'</div>':'<p>Sin relato verificado a menos de 225 m en esta edición.</p>')+'<button onclick="menu10(2)">Todas las historias</button>'
}
function preparar10(){
 DB.push(['Callejero histórico y fachadas',0,0,'',-18,norm('Callejero histórico nombres y fachadas'),'1496']);
 for(const [numero,titulo] of [[2,'Las Tres Campanas'],[13,'Plaza de la Soledad, 13']])
  DB.push(['3D · '+titulo,0,0,'',-19,norm(titulo+' plaza de la soledad '+numero),numero]);
 fetch('data/indice-nombres.json').then(r=>r.json()).then(lista=>{
  for(const [id,nombre,pistas] of lista)DB.push(['Callejero · '+nombre,0,0,'',-18,norm(nombre+' '+pistas),id])
 }).catch(()=>console.warn('Índice de nombres históricos sin cargar'));
 $('guidebox').querySelector('h2').insertAdjacentHTML('afterend',
   '<a class="enlace11" href="calle-a-calle.html">Calle a calle · La vida cotidiana ↗</a>'+
   '<p><b>Cigüeña en la ciudad actual.</b> Abre <a href="/?vuelo=ciguena&amp;calle=san-juan">el vuelo de San Juan</a>. A y D giran, W y S regulan la velocidad, Q baja y E sube. Pulsa P para posarte o despegar. Evita el agua, los aleros y las pendientes. El vuelo sigue una maqueta y no reproduce una trayectoria observada.</p>');
 DB.push(['3D · Catedral de San Juan',2233,1522,'',-15,norm('Catedral de San Juan Bautista Plaza de España Puerta del Perdón campanario'),0]);
 for(const d of document.querySelectorAll('dialog'))d.addEventListener('close',()=>{if(visita10.tipo)animate()});
 for(const [j,a] of tiempos10.entries())L['e'+j]={s:a[1],t:a[0],title:a[7]};
 for(const [i,c] of cards.entries())DB.push([c.name,c.x,c.z,'',i,norm(c.name+' '+c.tag+' '+c.title),-1]);
 for(const [i,[g,n,t,,x,z]] of biblioteca10.entries())DB.push([n,x,z,g,-10,norm(n+' '+t+' '+g),i]);
 for(const [i,[n,,ids]] of ruta9.entries())DB.push(['A pie · '+n,0,0,'',-11,norm('paseo calle '+n+(i===5?' plaza de las descalzas':i===6?' campo de San Francisco hospital de san sebastián':'')),i]);
 for(const [j,a] of tiempos10.entries())DB.push(['Era '+(j+1)+' · '+a[0],a[3],a[4],'',-13,norm('era '+(j+1)+' '+a[0]+' '+a[1]+' '+a[7]),j]);
 for(const [slug,t] of Object.entries(escenas18))DB.push(['Crónica · '+t,0,0,'',-16,norm('cronica '+t),slug]);
 for(const [slug,campos] of Object.entries(relatos19)){
  const [lugar,titulo]=campos;
  DB.push(['Calle a calle · '+lugar+' · '+titulo,0,0,'',-17,norm('Calle a calle '+campos.join(' ')),slug])
 }
 for(const [slug,[titulo]] of Object.entries(rutas13))DB.push(['Archivo · '+titulo,0,0,'',-14,norm('archivo lugar '+titulo),slug]);
 fetch('data/indice-relatos.json').then(res=>{
  if(!res.ok)throw Error('Índice no disponible');
  return res.json()
 }).then(fichas=>{
  for(const [k,n,fecha,txt] of fichas)DB.push(['Ficha '+k+' · '+n,0,0,'',-12,norm('Ficha '+n+' '+k+' '+fecha+' '+txt),k]);
  if($('query').value&&!$('answers').hidden)$('query').dispatchEvent(new Event('input'))
 }).catch(()=>{
  $('query').placeholder='Calles y lugares · fichas desde Historia';
  $('guidebox').insertAdjacentHTML('beforeend','<p>El índice de fichas no se ha podido cargar.</p>'+portada11())
 });
 $('persona10').onclick=()=>{
  if(bz9.tramo){andar9();$('persona10').textContent=bz9.auto?'Pausa':'Paseo automático'}
  else if(atCross(X,Z)){walkBridge();$('persona10').textContent=passage?'Pausa':'Cruzar'}
  else msg('Usa las flechas o W, A, S, D para caminar.')
 };
 for(const b of document.querySelectorAll('[data-altura]')){
  b.onclick=()=>{
   if(vuelo19.activo()){vuelo19.regular(Math.sign(Number(b.dataset.altura))*clamp(visita10.altura*.39,1,18));return}
   visita10.altura=clamp(visita10.altura+Number(b.dataset.altura),60,650);animate()}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&visita10.tipo&&visita10.tipo!=='persona'&&!visita10.pausa)pausar10()});
}

// El generador comprueba las claves de cada lugar antes del despliegue.
const rutas13=/*rutas13*/{},origen13=/*origen13*/{};
function verLugar13(slug){
 if(!Object.hasOwn(rutas13,slug))return false;
 const destino=rutas13[slug][1];
 if(!destino){location.href='lugares.html#'+slug;return true}
 const i=Number(destino.slice(1));
 if(destino==='c0')ir14();
 else if(destino==='c1'||destino==='c2')ir9(4+i);
 else if(destino[0]==='p')go(i);
 else if(destino[0]==='b')puente(i);
 else relato10(i);
 return true
}
function indice13(clave){
 const slug=origen13[clave];
 const inicio=clave==='b0'?'<a class="enlace11" href="calle-a-calle.html">Calle a calle · Historias de Badajoz →</a><a class="enlace11" href="/?vuelo=ciguena&amp;calle=san-juan">Volar entre las fachadas de San Juan ↗</a>':'';
 return slug?inicio+'<a class="enlace11" href="lugares.html#'+slug+'">'+textEsc(rutas13[slug][0])+' · Consultar fichas ↗</a>':''
}

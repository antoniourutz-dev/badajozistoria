/* Ensayos geométricos sin rasterizar la ciudad. Ejecutar node pruebas/movimiento.cjs */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
globalThis.window=globalThis;globalThis.self=globalThis;
require('../dist/motor.js');
const modelos=Function('pi','V','group','mesh','clamp',
 fs.readFileSync('dist/modelos15.js','utf8')+'\nreturn figuras15;')(Math.PI,(...p)=>new T.Vector3(...p),
 p=>{let a=new T.Group();p.add(a);return a},(p,g,m)=>{let a=new T.Mesh(g,m);p.add(a);return a},T.MathUtils.clamp);
function montar(k){
 const p=new T.Group(),animar=modelos[k](p),m=[];
 p.traverse(o=>{if(o.isMesh){m.push(o);assert(o.geometry.attributes.color.array.every(Number.isFinite))}});
 return [p,animar,m]
}
for(const ritmo of [0,.5,1]){
 const [p,caminar,mallas]=montar('persona');
 caminar(0,0,0);p.updateMatrixWorld(true);
 const botas=mallas.filter(m=>m.getWorldPosition(new T.Vector3()).y<.12);
 assert.equal(botas.length,2);
 const origen=new Map(),desv=[],apoyos=[];
 let minimo=1,alto=0;
 for(let j=0;j<=120;j++){
  const fase=j/120;
  caminar(fase,2*Math.PI*fase,1,0,null,ritmo);p.updateMatrixWorld(true);
  for(let m of botas){
   const b=new T.Box3().setFromObject(m,true),pie=m.getWorldPosition(new T.Vector3());
   const u=(fase+(pie.x<0?.5:0))%1;
   minimo=Math.min(minimo,b.min.y);alto=Math.max(alto,b.min.y);
   if(u>.499999||u<.000001)continue;
   apoyos.push(b.min.y);
   const posicion=pie.z-.678*2*u;
   if(!origen.has(m))origen.set(m,posicion);
   desv.push(Math.abs(posicion-origen.get(m)))
  }
 }
 console.log('Contacto en metros',Math.min(...apoyos),Math.max(...apoyos),'deslizamiento máximo',Math.max(...desv),'altura de suela',minimo,alto);
 assert(Math.max(...desv)<.001&&Math.max(...apoyos)<.003&&minimo>-.003&&alto>.04);
}
{
 const [p,volar,mallas]=montar('ciguena');
 const alas=mallas.sort((a,b)=>b.geometry.attributes.position.count-a.geometry.attributes.position.count).slice(0,2);
 const extremos=[];
 for(let j=0;j<=90;j++){
  volar(j/15,0,0,0);p.updateMatrixWorld(true);
  const a=alas.map(m=>new T.Box3().setFromObject(m,true));
  assert(Math.abs(a[0].min.x+a[1].max.x)<.00001);
  assert(Math.abs(a[0].max.y-a[1].max.y)<.00001);
  extremos.push(a[0].max.y)
 }
 assert(Math.max(...extremos)-Math.min(...extremos)>.3);
 console.log('Simetría en vuelo recto y amplitud del aleteo verificadas')
}
{
 // Calle sintética con pendiente longitudinal del 6 % y bordillo de 9 cm.
 const calzada=new T.BufferGeometry(),puntos=[];
 for(let [x0,x1,y] of [[-2,0,1.14],[0,2,1.23]]){
  for(let [x,z] of [[x0,-1],[x1,-1],[x0,1],[x0,1],[x1,-1],[x1,1]])puntos.push(x,y+.06*z,z)
 }
 calzada.setAttribute('position',new T.Float32BufferAttribute(puntos,3));
 const via=fs.readFileSync('dist/viaje.js','utf8');
 const suelo=Function('visita10','laneGroups','templo14','onSquare','atCross','ground7',
  via.slice(via.indexOf('function pavimento15'))+';return pavimento15(0,0)')({},
  [{o:new T.Mesh(calzada)}],{},()=>false,()=>false,(x,z)=>1+.06*z);
 const [p,mover,mallas]=montar('persona');
 mover(0,0,0);p.updateMatrixWorld(true);
 const botas=mallas.filter(m=>m.getWorldPosition(new T.Vector3()).y<.12);
 const base=suelo(0,0);
 let error=0;
 for(let j=0;j<120;j++){
  const fase=j/120;
  mover(fase,2*Math.PI*fase,1,0,(x,z)=>suelo(x,z)-base);
  p.updateMatrixWorld(true);
  for(let m of botas){
   const pie=m.getWorldPosition(new T.Vector3());
   if((fase+(pie.x<0?.5:0))%1>=.5)continue;
   const esperada=(pie.x<0?1.14:1.23)+.06*pie.z;
   error=Math.max(error,Math.abs(pie.y+base-.095-esperada))
  }
 }
 console.log('Error máximo de altura bajo el tobillo de apoyo en la prueba de desnivel',error);
 assert(error<.00001&&botas.length===2)
}
{
 const [p,caminar,mallas]=montar('persona');
 const tejidos=mallas.filter(m=>['Chaqueta','Manga','Brazo','Muslo','Pernera'].includes(m.name));
 assert.equal(tejidos.length,9);
 const muestra=f=>{caminar(f,f,1,0,null,.6);return tejidos.map(m=>m.geometry.attributes.position.array.slice())};
 const antes=muestra(0),despues=muestra(2.42),vuelta=muestra(0);
 for(let j=0;j<tejidos.length;j++){
  const delta=antes[j].map((v,i)=>Math.abs(v-despues[j][i]));
  assert(delta.every(Number.isFinite)&&Math.max(...delta)>.0005&&Math.max(...delta)<.041);
  assert.deepEqual(antes[j],vuelta[j])
 }
 console.log('Nueve mallas textiles deformables, sin deriva al volver a la pose de partida')
}
{
 const [p,volar,mallas]=montar('ciguena');
 const mano=mallas.find(m=>m.name==='Ala derecha'),cola=mallas.find(m=>m.name==='Rectrices');
 function estado(modo,t){
  volar(t,0,0,0,null,0,modo);
  return [mano,cola].map(o=>o.geometry.attributes.position.array.slice())
 }
 const planeo=estado('planeo',0);
 assert.deepEqual(planeo,estado('planeo',1.64));
 const giro=estado('giro',.1);
 assert.notDeepEqual(planeo[1],giro[1]);
 assert(Math.abs(p.rotation.z)>.1);
 const batido=estado('batido',1.12);
 assert.notDeepEqual(planeo[0],batido[0]);
 assert.equal(p.rotation.z,0);
 for(const d of [planeo,giro,batido])for(const a of d)assert(a.every(Number.isFinite));
 console.log('Planeo sostenido, maniobra de viraje y batido independientes')
}
{
 const [p,volar,piezas]=montar('ciguena');
 const caja=()=>new T.Box3().setFromObject(p,true);
 volar(0,0,0,0,null,0,'planeo');
 const enVuelo=caja();assert(enVuelo.max.x-enVuelo.min.x>2.1);
 for(let i=0;i<=24;i++){
   volar(i*.05,0,0,0,null,0,'batido',Math.min(1,i*.08),i/24);
   for(const a of piezas)assert(a.geometry.attributes.position.array.every(Number.isFinite));
 }
 volar(1.3,0,0,0,null,0,'posada');p.updateMatrixWorld(true);
 const b=caja(),pies=piezas.map(m=>new T.Box3().setFromObject(m,true)).filter(q=>q.min.y<-.46).sort((a,b)=>a.min.x-b.min.x);
 assert(b.max.x-b.min.x<.34&&b.max.y>.32);
 assert.equal(pies.length,2);
 assert(pies[0].max.x<0&&pies[1].min.x>0);
 for(const pie of pies)assert(Math.abs(.466+pie.min.y)<.003);
 volar(0,0,0,0,null,0,'planeo');assert(caja().equals(enVuelo));
 console.log('Pliegue, ambos apoyos separados y retorno al planeo comprobados')
}

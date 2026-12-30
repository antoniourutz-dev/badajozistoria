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

/* Ejecutar después de preparar.py. Ejes, relieve y GLB del sitio, sin GPU.
   Se aíslan el río y el puente para probar sus reglas. Los detalles singulares
   y las calles texturizadas se comprueban aparte en Chromium. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..','dist'));
globalThis.window=globalThis;globalThis.self=globalThis;
require('../dist/motor.js');
const leer=f=>fs.readFileSync(f,'utf8'), html=leer('index.html'),ciudad=leer('ciudad9.js');
const parte=(f,i,j)=>{const a=f.indexOf(i),b=f.indexOf(j,a);assert(a>=0&&b>a);return f.slice(a,b)};
const core=parte(html,'const grids=', 'let terrain=')+parte(html,'function parseGlb','function mapRoofs')+
 parte(ciudad,'const ruta9=', 'function arrancar9')+parte(ciudad,'function tramo9','function ir9')+
 leer('viaje.js').slice(leer('viaje.js').indexOf('function pavimento15'))+leer('obstaculos20.js')+leer('vuelo19.js');
const ensayo=()=>{
 const datos=f=>JSON.parse(fs.readFileSync('data/'+f+'.json','utf8'));
 const dec=new TextDecoder(),clamp=T.MathUtils.clamp,pi=Math.PI,V=(...a)=>new T.Vector3(...a),scene=new T.Scene();
 const soledad20={},vacio=()=>{},animate=vacio,msg=vacio,windowsUV=vacio,wintex=null;
 const riverLevel=161.17;
 const bz9={ejes:new Map(datos('ribera').roads.map(([id,,,name,p])=>[id,{name,p}]))};
 const $=()=>({}),document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop:vacio}),fillRect:vacio})})};
 const stageBox={classList:{add:vacio,remove:vacio}},visita10={tipo:'ciguena',tiempo:0};
 let agua=false,puente=false,X,Z,yaw,pitch,dist,MON,PLA,GAL,castillito;
 const root=datos('tileset').root,autoKeys=new Set(),active=[],laneGroups=[],templo14={};
 const isWater=()=>agua,atCross=()=>puente,now=()=>true,onSquare=()=>false,ground7=H;
 function cargar(n){
   const b=n.boundingVolume.box;
   if(Math.abs(b[0]-2110)>b[3]+590||Math.abs(b[1]+1490)>b[7]+570)return;
   if(n.content){
     const u=fs.readFileSync('data/'+n.content.uri);
     n.o=parseGlb(u.buffer.slice(u.byteOffset,u.byteOffset+u.length),n);
     active.push(n)
   }
   n.children?.forEach(cargar)
 }
 cargar(root);assert(active.length>2);
 for(const g of grids){const b=fs.readFileSync('data/'+g[5]+'.bin');g.push(new Int16Array(b.buffer,b.byteOffset,b.byteLength/2))}
 const v=vuelo19,pasos=n=>{for(let i=0;i<n;i++)v.paso(0,.05)};
 const iniciar=j=>{
  const r=tramo9(j);situar9(r,Math.min(11,r.L*.16));v.iniciar(r);pasos(2);return v.estado
 };
 for(const [j,[name]] of ruta9.entries()){
   const e=iniciar(j),r=e.r;
   assert(!e.espera);
   v.posar();pasos(110);
   console.log(name,e.fase,e.apoyada?.tipo);
   assert.equal(e.fase,'posada',name);
   assert(Math.abs(e.cota-e.apoyada.y-.466)<.001);
   const p=[X,Z];v.girar(.5);pasos(5);assert.deepEqual([X,Z],p);
   v.posar();
   for(let i=0;i<2000&&e.r&&!e.obstaculo;i++)pasos(1);
   console.log('  avance',e.s.toFixed(1),'de',r.L.toFixed(1),e.obstaculo);
   assert(Number.isFinite(e.cota)&&e.s>=r.L-3.1,name)
 }
 let e=iniciar(0);autoKeys.add('a');pasos(22);autoKeys.clear();assert.equal(e.r,null);
 pasos(80);assert(e.obstaculo);
 const avanceX=X,avanceZ=Z;pasos(20);assert.deepEqual([X,Z],[avanceX,avanceZ]);
 v.regular(50);pasos(100);assert(!e.obstaculo);
 let azotea=false;
 for(let i=0;i<120&&!azotea;i++){
   pasos(1);v.posar();
   if(e.fase==='aterrizando'&&e.apoyada.tipo==='Cubierta'){pasos(250);azotea=e.fase==='posada'}
   else if(e.fase==='aterrizando'){v.posar();pasos(1)}
 }
 assert(azotea);
 agua=true;root.children=[];X=300;Z=300;v.iniciar();pasos(1);v.posar();assert.equal(v.estado.fase,'vuelo');
 puente=true;v.posar();pasos(250);assert.equal(v.estado.fase,'posada');assert.equal(v.estado.apoyada.tipo,'Puente');
 v.salir();assert.equal(v.estado,null);
 console.log('Giro libre, freno, cubierta, agua y puente correctos')
};
Function('T','fs','assert','('+ensayo.toString().replace('const bz9=',()=>core+'\nconst bz9=')+')()')(T,fs,assert);

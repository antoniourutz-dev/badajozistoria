/* Recalcula la oclusión ambiental de los cuatro modelos con Node y el motor de la edición.
   Desde la raíz, tras preparar la web, ejecutar node analisis/iluminar.cjs. */
const fs=require('node:fs'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
globalThis.window=globalThis;globalThis.self=globalThis;
require('../dist/motor.js');
const modelos=Function('pi','V','group','mesh','clamp',
 ['anatomia16','marcha16','material16','modelos15'].map(n=>fs.readFileSync('web/'+n+'.js','utf8')).join('\n')+'\nreturn figuras15;')(Math.PI,(...p)=>new T.Vector3(...p),
 p=>{let a=new T.Group();p.add(a);return a},(p,g,m)=>{let a=new T.Mesh(g,m);p.add(a);return a},T.MathUtils.clamp);
function sombras(k,crear){
 const raiz=new T.Group(),animar=crear(raiz);
 animar(3.2,0,0,0);
 raiz.updateMatrixWorld(true);
 let v=[],indices=[];
 raiz.traverse(o=>{
  if(!o.isMesh)return;
  const g=o.geometry.clone().applyMatrix4(o.matrixWorld);
  const base=v.length/3;
  for(let i of g.index.array)indices.push(i+base);
  v.push(...g.attributes.position.array)
 });
 const n=v.length/3;
 const centro=new T.Box3().setFromObject(raiz,true).getCenter(new T.Vector3);
 let radio=0;
 for(let i=0;i<v.length;i+=3)radio=Math.max(radio,Math.hypot(v[i]-=centro.x,v[i+1]-=centro.y,v[i+2]-=centro.z));
 const W=640,S=(W/2-3)/radio,x=new Float32Array(n),y=x.slice(),z=x.slice(),a=x.slice(),prof=new Float32Array(W*W);
 // Vistas ortográficas distribuidas sobre una esfera de Fibonacci. Se estima la fracción
 // visible de cada vértice, incluso en piezas de doble cara y en superficies abiertas.
 const muestras=128;
 for(let j=0;j<muestras;j++){
  const u=j*2.39996323,b=1-2*(j+.5)/muestras,r=Math.sqrt(1-b*b),c=Math.cos(u),s=Math.sin(u);
  prof.fill(-Infinity);
  for(let i=0;i<n;i++){
   const h=v[3*i]*c+v[3*i+2]*s;
   x[i]=(v[3*i+2]*c-v[3*i]*s)*S+W/2;
   y[i]=(h*b-v[3*i+1]*r)*S+W/2;
   z[i]=(h*r+v[3*i+1]*b)*S
  }
  for(let i=0;i<indices.length;i+=3){
   const f=indices[i],g=indices[i+1],h=indices[i+2],x0=x[f],y0=y[f];
   const p=x[g]-x0,q=x[h]-x0,r=y[g]-y0,s=y[h]-y0,d=p*s-q*r;
   if(Math.abs(d)<.00001)continue;
   const l=Math.ceil(Math.min(x0,x[g],x[h])),m=Math.max(x0,x[g],x[h]);
   const t=Math.ceil(Math.min(y0,y[g],y[h])),e=Math.max(y0,y[g],y[h]);
   for(let Y=t;Y<=e;Y++)for(let X=l;X<=m;X++){
    const a=((X-x0)*s-(Y-y0)*q)/d,b=((Y-y0)*p-(X-x0)*r)/d;
    if(a>=0&&b>=0&&a+b<=1){
     let w=X+W*Y;
     prof[w]=Math.max(prof[w],z[f]+a*(z[g]-z[f])+b*(z[h]-z[f]))
    }
   }
  }
  for(let i=0;i<n;i++){
   let f=prof[Math.round(x[i])+W*Math.round(y[i])]-z[i];
   a[i]+=f<=1.7?1:f>=3?0:(3-f)/1.3
  }
 }
 const suavizar=new Float32Array(n),pesos=new Float32Array(n);
 for(let i=0;i<indices.length;i++){
  const j=indices[i],h=indices[i%3===2?i-2:i+1];
  suavizar[j]+=a[h];pesos[j]++
 }
 const out=Buffer.alloc(n);
 for(let i=0;i<n;i++){
  const media=(a[i]*.72+.28*suavizar[i]/Math.max(1,pesos[i]))*2/muestras;
  out[i]=Math.round(255*Math.min(1,media))
 }
 console.log(k,n,'vértices',indices.length/3,'triángulos');
 return out.toString('base64')
}
const valores=Object.fromEntries(Object.entries(modelos).map(([k,v])=>[k,sombras(k,v)]));
fs.writeFileSync('web/oclusion15.js','// Generado por analisis/iluminar.cjs\nconst oclusion15='+JSON.stringify(valores)+';\n');

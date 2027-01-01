// Coordenadas métricas de la escena actual. Registrar las piezas antes de
// agrupar sus mallas. Los tirantes comparten extremos con el modelo del puente.
const obstaculos20=(()=>{
 const celdas=new Map(),cuenta=Object.create(null),celda=n=>Math.floor(n/12);
 function insertar(o,l,t,r,b){
  cuenta[o.tipo]=(cuenta[o.tipo]||0)+1;
  for(let i=celda(l-2);i<=celda(r+2);i++)for(let j=celda(t-2);j<=celda(b+2);j++){
   const k=i*65536+j;
   if(!celdas.has(k))celdas.set(k,[]);
   celdas.get(k).push(o)
  }
 }
 function barra(tipo,x,y,z,u,v,w,r){
  insertar({tipo,x,y,z,dx:u-x,dy:v-y,dz:w-z,r,h:r,b:r,min:Math.min(y,v)-r,max:Math.max(y,v)+r},
    Math.min(x,u)-r,Math.min(z,w)-r,Math.max(x,u)+r,Math.max(z,w)+r)
 }
 function local(p,tipo,a,b,r){
  p.updateWorldMatrix(true,false);
  const u=V(...a).applyMatrix4(p.matrixWorld),v=V(...b).applyMatrix4(p.matrixWorld);
  barra(tipo,u.x,u.y,u.z,v.x,v.y,v.z,r)
 }
 function copa({x,y,z},{x:r,y:h,z:b}){
  insertar({tipo:'Copa',x,y,z,r,h,b,min:y-h,max:y+h},x-r,z-b,x+r,z+b)
 }
 function vecinos(x,z){return celdas.get(celda(x)*65536+celda(z))}
 // La distancia al segmento se minimiza en el espacio del elipsoide dilatado.
 // El ave se envuelve con un resguardo lateral, incluso en los virajes.
 function choque(x,y,z,radio=1.27,alto=.65){
  const lista=vecinos(x,z);
  if(!lista)return '';
  for(const o of lista){
   if(y-alto>o.max||y+alto<o.min)continue;
   const a=o.r+radio,b=o.h+alto,c=o.b+radio;
   let i=(x-o.x)/a,j=(y-o.y)/b,k=(z-o.z)/c;
   if(o.dx!==undefined){
    const l=o.dx/a,m=o.dy/b,n=o.dz/c;
    const t=Math.max(0,Math.min(1,(i*l+j*m+k*n)/(l*l+m*m+n*n||1)));
    i-=t*l;j-=t*m;k-=t*n
   }
   if(i*i+j*j+k*k<=1)return o.tipo
  }
  return ''
 }
 function despeje(x,z,y,h){
  const lista=vecinos(x,z);
  if(!lista)return '';
  // Descartar en bloque el aire sin obstáculos. La bajada recorre el resto
  // a intervalos menores que el margen del ave, incluso a velocidad máxima.
  let techo=-Infinity;
  for(const o of lista)techo=Math.max(techo,o.max);
  for(let t=Math.min(h,techo+.7);t>=y;t-=.29){
   const tipo=choque(x,t,z,1.34,.73);
   if(tipo)return tipo
  }
  return choque(x,y,z,1.34,.73)
 }
 function peaton(x,z,dx,dz){
  const n=Math.ceil(Math.hypot(dx,dz)/.16);
  let dentro=choque(x,ground7(x,z)+.88,z,.29,.88);
  for(let i=1;i<=n;i++){
   const a=x+i*dx/n,b=z+i*dz/n,t=choque(a,ground7(a,b)+.88,b,.29,.88);
   if(t&&t!==dentro)return true;
   dentro=t
  }
  return false
 }
 return {barra,copa,local,choque,despeje,peaton,cuenta}
})();

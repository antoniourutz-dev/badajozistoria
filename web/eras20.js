// Trayectorias de visita, sin atribuirles un trazado histórico. Coordenadas
// de lectura de historias10 sobre la misma geometría que dibuja el visor.
const eras20=(()=>{
 const activa=()=>visita10.era>=0&&visita10.era<7&&mode==='e'+visita10.era;
 const vueltas=[
  ['La Muela',2380,1020,98],['Batalyaws',2380,1020,127],
  ['La taifa',2396,950,63],['Espantaperros',2455.5,1212,25],
  ['Las dos torres',1746.6,1288.8,24],['El recinto',2130,1430,353],
  ['El mercado',2387,1200,43]
 ];
 function ruta(j){
  const [name,x,z,r]=vueltas[j];
  return {name,s:0,L:2*pi*r,pos(s){
   const t=s/r+.35;
   return [x+r*Math.cos(t),z+r*Math.sin(t)]
  }}
 }
 function comenzar(j,posada=false){
  if(j===7)return vuelo19.calle(0,posada);
  if(!activa()||j!==visita10.era)abrirEra10(j);
  const r=ruta(j);
  [X,Z]=r.pos(0);yaw=pi-.35;
  mostrarEra10();elegir10('ciguena',r,posada);
  if(j>=3){visita10.toma=2;mostrarToma15()}
  if(j<3)msg('Relieve actual. No conocemos la planta completa de esta época.')
 }
 // Interpolación según la diagonal real de PlaneGeometry. No se consultan
 // ni el pavimento, ni los puentes ni la malla de edificios contemporáneos.
 function piso(x,z){
  const g=visita10.plano.geometry,p=g.attributes.position;
  const {widthSegments:n,heightSegments:m}=g.parameters,w=n+1;
  const u=clamp((x-p.getX(0))*n/(p.getX(n)-p.getX(0)),0,n-.00001);
  const v=clamp((z-p.getZ(0))*m/(p.getZ(m*w)-p.getZ(0)),0,m-.00001);
  const i=Math.floor(u),j=Math.floor(v),a=j*w+i,l=u-i,t=v-j;
  const b=p.getY(a+1),c=p.getY(a+w);
  return l+t<=1?(1-l-t)*p.getY(a)+l*b+t*c:
    (l+t-1)*p.getY(a+w+1)+(1-t)*b+(1-l)*c
 }
 // Trama de dibujo a la escala del suelo, sin fingir una ortofoto antigua.
 function grano(){
  const c=document.createElement('canvas');c.width=c.height=512;
  const q=c.getContext('2d'),d=q.createImageData(512,512);
  let seed=898;
  const azar=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const bandas=[4,8,16,32,64,128].map(n=>({n,a:Float32Array.from({length:n*n},azar)}));
  for(let y=0;y<512;y++)for(let x=0;x<512;x++){
   let tono=228+28*azar();
   for(const {n,a} of bandas){
    const u=n*x/512,v=n*y/512,i=u|0,j=v|0,du=u-i,dv=v-j;
    const k=j*n,l=(j+1)%n*n,m=(i+1)%n;
    tono+=(((a[k+i]*(1-du)+a[k+m]*du)*(1-dv)+(a[l+i]*(1-du)+a[l+m]*du)*dv)-.5)*20
   }
   const i=(512*y+x)*4;
   d.data[i]=d.data[i+1]=d.data[i+2]=tono;d.data[i+3]=255
  }
  q.putImageData(d,0,0);
  const t=new T.CanvasTexture(c);
  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(201,162);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  return t
 }
 return {activa,piso,ruta,comenzar,grano}
})();

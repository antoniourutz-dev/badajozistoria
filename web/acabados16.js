// Luz y materiales interpretados. Los contornos, las alturas, la ortofoto y los
// colores del modo de evidencia conservan sus propios datos.
const acabados16=(()=>{
 const tipos=new Map(),tonos=new Map();
 let vegetacion;
 function base(){
  vegetacion=ramaje16();
  materia16.entorno(scene);
  for(const a of [stuc,cream,brickc,whit]){
   if(a)Object.assign(a,materia16.superficie('walls',false,.57))
  }
  for(const a of [roofc,teja8]){
   Object.assign(a,materia16.superficie('teja',true,.56));
   a.color.setRGB(1.47,1.35,1.26)
  }
  Object.assign(iron7,{roughness:.43,metalness:.65});
  Object.assign(glassc,{roughness:.23,metalness:.33});
  Object.assign(con7,materia16.superficie('walls',false,.33));
  Object.assign(stone7,materia16.superficie('baldosa',true,.77));stone7.color.setRGB(1.42,1.38,1.33);
  Object.assign(tile7,materia16.superficie('pav',true,.7));tile7.color.setRGB(1.6,1.57,1.52);
  Object.assign(grit7,materia16.superficie('walls',false,.52));
  Object.assign(road7,materia16.superficie('walls',false,.7));
  for(let m of [stuc,cream,brickc,whit,roofc,teja8,iron7,glassc,con7,stone7,tile7,grit7,road7])m.needsUpdate=true
 }
 function firme(){
  // Los bordes y las marcas de calzada mantienen el color de vértice.
  return new T.MeshStandardMaterial({name:'Pavimento',vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,
    ...materia16.superficie('pav',true,.69),color:new T.Color().setRGB(2.35,2.24,2.18)})
 }
 function renovar(o,activo){
  const u=o.userData;
  if(!u.liso)u.liso=u.wall;
  if(!activo){u.wall=u.liso;o.receiveShadow=false;o.castShadow=false;return}
  if(!u.revoco){
   const g=o.geometry,p=g.attributes.position,n=g.attributes.normal;
   const uv=new Float32Array(p.count*2);
   for(let j=0;j<p.count;j++){
    const a=Math.abs(n.getX(j)),b=Math.abs(n.getY(j)),c=Math.abs(n.getZ(j));
    uv[2*j]=(a>c&&a>b?p.getZ(j):p.getX(j))*.5;
    uv[2*j+1]=(b>a&&b>c?p.getZ(j):p.getY(j))*.5
   }
   g.setAttribute('uv1',new T.BufferAttribute(uv,2));
   u.revoco=new T.MeshStandardMaterial({name:'Revoco',vertexColors:true,map:wintex,side:T.DoubleSide,
    ...materia16.superficie('walls',false,.49,1)})
  }
  u.wall=u.revoco;
  o.receiveShadow=true;o.castShadow=true
 }
 function cubierta(){
  // La fotografía queda como mapa de color. La microrrugosidad es neutra.
  return new T.MeshStandardMaterial({name:'Cubierta con ortofoto',side:T.DoubleSide,...materia16.superficie('walls',false,.23,1)})
 }
 function tipo(col){
  if(cal9.includes(col))return 'fachada';
  if(['#405056','#466064','#435054','#37474b'].includes(col))return 'vidrio';
  if(['#283834','#625848','#50473d'].includes(col))return 'metal';
  if(['#623b29','#394f48','#524137','#774232','#40494d','#976646'].includes(col))return 'madera';
  return 'molduras'
 }
 // El sombreado interior de cada vano se multiplica por el color asignado a su fachada.
 function panel(cristal){
  const lienzo=document.createElement('canvas');lienzo.width=128;lienzo.height=256;
  const q=lienzo.getContext('2d'),d=q.createImageData(128,256);
  for(let j=0;j<256;j++)for(let i=0;i<128;i++){
   const k=4*(j*128+i),u=i/128,v=j/256;
   const bisel=1-.51*Math.exp(-32*Math.min(u,1-u,v*1.6,(1-v)*1.6));
   const suelo=1-.26*v+.14*Math.cos(v*10);
   const tela=Math.pow(Math.abs(2*u-1),2.6)*(.62+.16*Math.sin(80*u+3*v)+.14*Math.sin(168*u));
   const veta=12*Math.sin(127*u+3*Math.sin(v*6+u*5))+7*Math.sin(89*u+v*6)+7*Math.cos(240*u+7*v);
   const a=cristal?(119*suelo+134*tela+12*Math.sin(6*u+10*v))*bisel:(227+veta)*bisel;
   d.data[k]=a;d.data[k+1]=a;d.data[k+2]=a;d.data[k+3]=255
  }
  q.putImageData(d,0,0);
  const t=new T.CanvasTexture(lienzo);t.anisotropy=4;return t
 }
 function acabado(k){
  if(tipos.has(k))return tipos.get(k);
  let opts={roughness:.89};
  if(k==='fachada')opts={...materia16.superficie('walls',true,.58),color:new T.Color().setRGB(1.91,2.04,2.37)};
  if(k==='vidrio')opts={roughness:.18,metalness:.28,map:panel(true),color:new T.Color().setRGB(2.09,2.22,2.44)};
  if(k==='metal')opts={roughness:.44,metalness:.69};
  if(k==='madera')opts={roughness:.64,map:panel(false)};
  let m=new T.MeshStandardMaterial({name:k,...opts});
  tipos.set(k,m);return m
 }
 function sector(list,cerca){
  const grupo=group(scene),porTipo=new Map(),vec=V(),tam=V(),rot=new T.Quaternion(),up=V(0,1,0);
  function caja(x,y,z,w,h,d,c,s,col){
   const k=cerca?tipo(col):'lejos';
   if(!porTipo.has(k))porTipo.set(k,[]);
   if(!tonos.has(col))tonos.set(col,new T.Color(col));
   const matriz=new T.Matrix4().compose(vec.set(x,y,z),rot.setFromAxisAngle(up,-Math.atan2(s,c)),tam.set(w,h,d));
   porTipo.get(k).push([matriz,tonos.get(col)])
  }
  for(let f of list)frente9(f,caja,cerca);
  for(const [k,piezas] of porTipo){
   const cubo=new T.BoxGeometry(1,1,1);
   const g=new T.InstancedMesh(cubo,acabado(k),piezas.length);
   for(let i=0;i<piezas.length;i++){
    const [m,c]=piezas[i];g.setMatrixAt(i,m);g.setColorAt(i,c)
   }
   g.castShadow=cerca&&k!=='vidrio';g.receiveShadow=true;grupo.add(g)
  }
  grupo.dispose=()=>{for(const pieza of grupo.children){pieza.geometry.dispose();pieza.dispose()}};
  return grupo
 }
 function detalleSolar(){
  vegetacion?.();
  const c=sun.shadow.camera,r=walk?48:117;
  if(c.right===r)return;
  Object.assign(c,{left:-r,right:r,top:r,bottom:-r});c.updateProjectionMatrix();lastShadow=''
 }
 return {base,firme,renovar,cubierta,sector,detalleSolar}
})();
// Grupos de hojas y ramas de primer plano. Se reutilizan las posiciones y las
// dimensiones del arbolado ya representado, sin inventariar especies.
function ramaje16(){
 let semilla=32297;
 function azar(){semilla=(Math.imul(1664525,semilla)+1013904223)>>>0;return semilla/4294967296}
 const lienzo=document.createElement('canvas');lienzo.width=lienzo.height=512;
 const q=lienzo.getContext('2d');
 function brote(x,y,angulo,largo,n){
  const u=x+Math.sin(angulo)*largo,v=y-Math.cos(angulo)*largo;
  q.beginPath();q.moveTo(x,y);q.lineTo(u,v);q.lineWidth=.85+1.4*n;q.strokeStyle='#756647';q.stroke();
  if(n>0)for(let s of [-1,0,1])brote(u,v,angulo+s*(.41+azar()*.5)+.22*azar()-.11,largo*(.52+.22*azar()),n-1);
  if(n<2)for(let i=0;i<8;i++){
   const a=angulo+(azar()-.5)*3.6;
   q.save();q.translate(u+(azar()-.5)*52,v+(azar()-.5)*48);q.rotate(a);
   q.beginPath();q.moveTo(0,0);q.quadraticCurveTo(-15,-17,0,-34);q.quadraticCurveTo(16,-17,0,0);
   q.fillStyle=['#a2ad80','#ebf1ae','#c3ce85','#b1c88c','#fcffd4','#e0e8a7'][Math.floor(azar()*6)];q.fill();
   q.restore()
  }
 }
 for(const a of [-.77,0,.76])brote(256,497,a,138,4);
 const tex=new T.CanvasTexture(lienzo);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const pos=[],uv=[],norm=[],ix=[];
 for(let i=0;i<26;i++){
  const a=i*2.39996323,b=i/26*1.77-.79,c=Math.sqrt(1-b*b),k=pos.length/3;
  const eje=V(c*Math.cos(a),b,c*Math.sin(a)),lateral=V(-Math.sin(a),0,Math.cos(a));
  const vertical=V().crossVectors(lateral,eje).multiplyScalar(.64).addScaledVector(eje,.76).normalize();
  const base=eje.clone().multiplyScalar(.51+.23*azar()),r=.92+.36*azar();
  for(let [x,y] of [[-.5,0],[.5,0],[-.5,1],[.5,1]]){
   const punto=base.clone().addScaledVector(lateral,x*r).addScaledVector(vertical,(y-.18)*r*.76);
   pos.push(...punto.toArray());norm.push(...punto.normalize().toArray());uv.push(x+.5,y)
  }
  ix.push(k,k+1,k+3,k+3,k+2,k)
 }
 const g=new T.BufferGeometry();
 for(let [k,d,n]of [['position',pos,3],['normal',norm,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(d,n));
 g.setIndex(ix);
 const m=new T.MeshLambertMaterial({map:tex,alphaTest:.37,side:T.DoubleSide});
 const coronas=new T.InstancedMesh(g,m,384);coronas.name='Ramas próximas';
 coronas.count=0;coronas.receiveShadow=true;coronas.frustumCulled=false;scene.add(coronas);
 const tmp=new T.Matrix4(),tono=new T.Color();
 let anterior='';
 return ()=>{
  const visible=now()&&!ev&&dist<310;
  coronas.visible=visible;
  if(!visible){anterior='';return}
  const x=camera.position.x,z=camera.position.z;
  const t=[Math.floor(x/16),Math.floor(z/16)].join('/');
  if(t===anterior)return;
  anterior=t;
  const lista=[];
  for(const grupo of greenGroups){
   if(Math.hypot(grupo.x-x,grupo.z-z)>750)continue;
   const f=grupo.f;
   for(let j=0;j<f.count;j++){
    f.getMatrixAt(j,tmp);
    let d=Math.hypot(tmp.elements[12]-x,tmp.elements[14]-z);
    if(d<155)lista.push({f,j,d})
   }
  }
  lista.sort((a,b)=>a.d-b.d);coronas.count=Math.min(lista.length,384);
  for(let i=0;i<coronas.count;i++){
   const {f,j}=lista[i];f.getMatrixAt(j,tmp);f.getColorAt(j,tono);
   coronas.setMatrixAt(i,tmp);coronas.setColorAt(i,tono.multiplyScalar(1.43))
  }
  coronas.instanceMatrix.needsUpdate=true;
  if(coronas.instanceColor)coronas.instanceColor.needsUpdate=true
 }
}

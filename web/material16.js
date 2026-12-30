// Materiales locales. Un recurso por textura y espacio de color. La luz también
// se actualiza al terminar una descarga con el paseo o el visor en pausa.
const materia16=(()=>{
 const texturas=new Map(),materiales=new Map();
 let pintar=()=>{if(typeof animate==='function')animate()};
 function mapa(url,color=false,canal=0){
  if(typeof document==='undefined'||typeof Image==='undefined')return null;
  const clave=url+canal;if(texturas.has(clave))return texturas.get(clave);
  const t=new T.TextureLoader().load(url,()=>pintar(),undefined,()=>console.warn('Textura no disponible',url));
  t.channel=canal;t.name=url;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;
  if(color)t.colorSpace=T.SRGBColorSpace;
  texturas.set(clave,t);return t
 }
 function superficie(id,difuso=true,fuerza=.67,canal=0){
  const n=mapa(id+'-16n.webp',false,canal),r=mapa(id+'-16r.webp',false,canal);
  return {...(difuso?{map:mapa(id+'-16d.webp',true)}:{}),normalMap:n,normalScale:new T.Vector2(fuerza,fuerza),roughnessMap:r,aoMap:r,aoMapIntensity:.68,roughness:.98}
 }
 function barbas(){
  const n=128,h=256,d=new Uint8Array(n*h*4);
  for(let j=0;j<h;j++)for(let i=0;i<n;i++){
   const k=(j*n+i)*4,x=i/n-.5,y=j/h;
   const raya=Math.sin(2*Math.PI*(y*62+Math.abs(x)*10+2*x*x+.1*Math.sin(y*131)));
   const v=Math.floor(218+16*raya+18*Math.exp(-1000*x*x));
   d[k]=v;d[k+1]=v;d[k+2]=v;d[k+3]=255
  }
  const m=new T.DataTexture(d,n,h);m.generateMipmaps=true;m.minFilter=T.LinearMipmapLinearFilter;m.magFilter=T.LinearFilter;m.needsUpdate=true;
  return m
 }
 function material(k){
  if(materiales.has(k))return materiales.get(k);
  let o={side:T.DoubleSide,vertexColors:true};
  if(k==='lona'||k==='vaquero'||k==='tejido')Object.assign(o,superficie('tela',false,k==='vaquero'?.68:.43),{sheen:.22,sheenColor:new T.Color('#adbbb3'),sheenRoughness:.76});
  if(k==='cuero'||k==='sombrero')Object.assign(o,superficie('piel',false,k==='cuero'?.66:.41),{roughness:k==='cuero'?.73:.97});
  if(k==='rostro'||k==='mano')Object.assign(o,{roughness:.58,clearcoat:.046,clearcoatRoughness:.61,...(k==='rostro'?{map:mapa('rostro16.webp',true)}:{})});
  if(k==='pluma')Object.assign(o,{map:barbas(),roughness:.62,sheen:.25,sheenColor:new T.Color('#909da6'),sheenRoughness:.47});
  if(k==='esmalte')Object.assign(o,{roughness:.35,metalness:.18,clearcoat:.45,clearcoatRoughness:.33});
  if(k==='ojo')Object.assign(o,{roughness:.35,clearcoat:.65,clearcoatRoughness:.16});
  const m=new T.MeshPhysicalMaterial(o);m.name=k;materiales.set(k,m);return m
 }
 function entorno(s,estudio=false){
  // Cielo claro y rebote cálido de suelo. La dirección del sol se calcula aparte.
  const w=256,h=128,bytes=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=x/w,v=y/h,i=(y*w+x)*4;
   const cielo=v>.5,veladura=Math.exp(-((v-.52)**2)/.018);
   const panel=estudio&&v>.44&&v<.87&&((u>.06&&u<.21)||(u>.62&&u<.72));
   const a=cielo?[.28,.45,.68]:[.27,.20,.14];
   for(let j=0;j<3;j++)bytes[i+j]=Math.round(255*(panel?.98:a[j]+(.78-a[j])*veladura));
   bytes[i+3]=255
  }
  const m=new T.DataTexture(bytes,w,h);m.mapping=T.EquirectangularReflectionMapping;
  m.needsUpdate=true;s.environment=m;s.environmentIntensity=estudio?.37:.25
 }
 return {material,superficie,mapa,entorno,avisar:fn=>pintar=fn}
})();
function escultura16(nombre,p,lado=1){
 const leer=(a,t)=>new t(Uint8Array.from(atob(a),c=>c.charCodeAt(0)).buffer);
 const [v,f]=anatomia16[nombre],xyz=leer(v,Int16Array),caras=leer(f,Uint16Array);
 const puntos=[],uv=[],colores=[],mano=nombre==='mano';
 for(let i=0;i<xyz.length;i+=5){
  const x=xyz[i]/50000,y=xyz[i+1]/50000,z=xyz[i+2]/50000;
  puntos.push(x,y,z);uv.push(xyz[i+3]/30000,xyz[i+4]/30000);
  if(mano)colores.push(.515,.275,.159);
  else{
   const labio=Math.exp(-((Math.abs(x)/.027)**4)-((y-.002)/.011)**2-((z+.11)/.018)**2);
   const barba=clamp((.033+Math.abs(x)*.25-y)*41,0,1)*clamp((-z-.026)*28,0,1)*(1-labio);
   const v=1-barba*(.43+.12*Math.cos(7032*x+433*y));
   colores.push(.98*v,.93*v,.87*v)
  }
 }
 const g=new T.BufferGeometry();
 for(let [k,d,n] of [['position',puntos,3],['uv',uv,2],['color',colores,3]])g.setAttribute(k,new T.Float32BufferAttribute(d,n));
 g.setIndex(new T.BufferAttribute(caras,1));g.computeVertexNormals();
 // Unificar normales duplicadas por las costuras de las islas UV.
 const grupos=new Map(),norm=g.attributes.normal;
 for(let i=0;i<norm.count;i++){
  const llave=xyz.slice(i*5,i*5+3).join();
  if(!grupos.has(llave))grupos.set(llave,[]);
  grupos.get(llave).push(i)
 }
 for(const ids of grupos.values())if(ids.length>1){
  const n=V(0,0,0);
  for(const i of ids)n.add(V().fromBufferAttribute(norm,i));
  n.normalize();for(const i of ids)norm.setXYZ(i,n.x,n.y,n.z)
 }
 const m=mesh(p,g,materia16.material(nombre));m.name=nombre;m.scale.x=lado;return m
}
function capturar16(f,peso){
 const z=((f/(2*pi))%1+1)%1*64,i=Math.floor(z),s=z-i;
 const curva=(k,j)=>{let a=tomas16[k].curvas;return a[i][j]*(1-s)+a[(i+1)%64][j]*s};
 return j=>curva(0,j)*(1-peso)+curva(1,j)*peso
}

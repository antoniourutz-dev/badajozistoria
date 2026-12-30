// Secuencia de luz escénica en hora solar aproximada. No equivale al reloj oficial.
const v8={hora:16.5,dia:110,ciclo:false,vida:false,ultimo:0,luz:'',corte:false,antigua:false,
  transito:[],datos:[],giro:.29,cambio:0,capas:[],escena:null};
function angulo8(h,d){
 const rad=Math.PI/180,lat=38.88*rad,a=(h-12)*15*rad,
 decl=23.44*rad*Math.sin(2*pi*(d-81)/365);
 return V(-Math.cos(decl)*Math.sin(a),Math.sin(lat)*Math.sin(decl)+Math.cos(lat)*Math.cos(decl)*Math.cos(a),
  Math.sin(lat)*Math.cos(decl)*Math.cos(a)-Math.cos(lat)*Math.sin(decl)).normalize()
}
function farolas8(){
 const u=group(scene),c=document.createElement('canvas');c.width=c.height=64;
 const q=c.getContext('2d'),d=q.createRadialGradient(32,32,0,32,32,32);
 for(let [v,k] of [[0,1],[.12,.71],[.32,.23],[.69,.048],[1,0]])d.addColorStop(v,'rgba(255,215,146,'+k+')');
 q.fillStyle=d;q.fillRect(0,0,64,64);let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 const halo=new T.SpriteMaterial({map:tex,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
 const haz=new T.MeshBasicMaterial({map:tex,transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:'#f9a750'});
 const cara=new T.PlaneGeometry(7.5,7.5);cara.rotateX(-pi/2);
 let f=crossDefs[0];
 for(let k=9;k<f.len;k+=23.4)for(let s of [-1,1]){
  if(Math.abs(k-223.5)<=8)continue;
  let [x,z]=f.point(k,3.12*s),b=f.at(k);
  let sp=new T.Sprite(halo);sp.scale.set(3.41,3.41,1);u.add(sp);sp.position.set(x,b+3.9,z);
  let [a,t]=f.point(k,2*s),disk=new T.Mesh(cara,haz);disk.position.set(a,b+.043,t);
  disk.rotation.order='YXZ';disk.rotation.y=-f.angle;disk.rotation.z=k<223.5?.01991:-.01024;u.add(disk)
 }
 v8.halo=halo;v8.haz=haz;v8.lamps=u;
}
function parque8(){
 // Ramas adicionales en los ejemplares cercanos. Se reutilizan las posiciones ya documentadas en la v7.
 const geom=new T.CylinderGeometry(.038,.113,1,5),m=mat('#674e39');
 for(let {g,trunk,leaf} of greenGroups){
  const n=trunk.count,a=new T.InstancedMesh(geom,m,3*n);
  let b=new T.Matrix4(),v=new T.Vector3(),y=V(0,1,0),q=new T.Quaternion(),k=V(1,1,1);
  for(let j=0;j<n;j++){
    trunk.getMatrixAt(j,b);let start=V(0,0,0).setFromMatrixPosition(b);start.y+=.20*b.elements[5];
    for(let i=0;i<3;i++){
     leaf.getMatrixAt(j*4+i+1,b);v.setFromMatrixPosition(b);
     let dir=v.clone().sub(start);let h=dir.length();q.setFromUnitVectors(y,dir.normalize());
     a.setMatrixAt(j*3+i,b.compose(v.lerp(start,.5),q,k.set(1,h,1)))
    }
  }
  a.receiveShadow=true;g.add(a);v8.capas.push([a,leaf,leaf.position.clone()])
 }
}
function coches8(){
 const pneu=mat('#272934'),cristal=mat('#394b58',{roughness:.26}),metal=mat('#bdc6c1'),piloto=mat('#c43621',{emissive:0x9f1004}),faro=mat('#ffeabe',{emissive:0xffedc4});
 const coches=['#c45b42','#e2ded1','#58778b','#8f9e98','#373e4c'].map((col,i)=>{
  let p=group(scene),m=mat(col,{roughness:.4}),len=i==3?4.56:4.17;
  block(p,m,0,.62,0,len,.65,1.79);block(p,cristal,-.17,1.16,0,2.38,.54,1.58);block(p,m,-.17,1.47,0,2.29,.108,1.63);
  for(let t of [-1,1]){
    for(let d of [-1,1]){
       let x=len*.311*d;
       drum(p,pneu,.327,.327,.205,x,.337,t*.84,12).rotation.x=pi/2;
       drum(p,metal,.173,.173,.213,x,.337,t*.84,10).rotation.x=pi/2;
    }
    block(p,m,-.18,1.19,t*.81,.096,.61,.077);block(p,faro,len/2,.72,t*.59,.033,.146,.40);
    block(p,piloto,-len/2,.73,t*.63,.034,.165,.33)
  }
  p.visible=false;return compact(p)
 });
 for(let b of crossDefs.slice(1))for(let j=0;j<12;j++){
  const p=coches[(j*3+b.i)%5].clone();scene.add(p);p.visible=false;
  v8.transito.push({b,p,j})
 }
 v8.faro=faro
}
function luces8(t,x,y,z){
 let dt=v8.ultimo?clamp((t-v8.ultimo)/1000,0,.18):0;v8.ultimo=t;
 let presente=now()&&!ev,activo=presente&&!document.hidden&&!v8.corte;
 if(activo&&v8.ciclo){v8.hora=(v8.hora+dt*.35)%24;reloj8()}
 if(activo&&v8.vida)v8.cambio+=dt;
 let h=presente?v8.hora:13.6,dir=angulo8(h,v8.dia),al=dir.y;
 let k=clamp((al+.17)*4.8,0,1),tarde=clamp(1.0-Math.abs(al-.025)*2.8,0,1),oscuro=(1-k);
 let sunH=al<0?.42:Math.max(al,.09);
 sun.position.set(x+dir.x*126,y+sunH*126,z+dir.z*126);sun.target.position.set(x,y,z);
 sun.intensity=al<0?.27:Math.min(2.46,.36+al*5.6);
 sun.color.set(al<0?'#99b7ff':'#fff4dd').lerp(new T.Color('#ff9d59'),tarde*.92);
 v8.cielo.color.set('#aac4fc').lerp(new T.Color('#f6f7ed'),k);
 v8.cielo.groundColor.set('#555874').lerp(new T.Color('#c7b9ac'),k);
 v8.cielo.intensity=.39+k*1.13;
 scene.environmentIntensity=.04+.245*k;
 scene.fog.color.set('#17294a').lerp(new T.Color('#e6ece8'),k).lerp(new T.Color('#f3a978'),tarde*.73);
 scene.background.copy(scene.fog.color);
 riverSky.material.color.set('#334b80').lerp(new T.Color('#ffffff'),k).lerp(new T.Color('#feb684'),tarde*.73);
 if(riverUniform)riverUniform.tint.value=oscuro;
 glass7.emissive.set('#ffbb5c');glass7.emissiveIntensity=.1+oscuro*1.69;
 v8.faro.emissiveIntensity=.09+oscuro*1.3;
 v8.lamps.visible=presente&&dist<750&&k<.95;
 v8.halo.opacity=oscuro*.89;v8.haz.opacity=oscuro*.73;
 const code=presente+'|'+Math.round(h*12)+'|'+v8.dia;
 if(v8.luz!==code){lastShadow='';riverCheck='';v8.luz=code}
 for(let {p,b,j} of v8.transito){
  let active=presente&&v8.vida&&dist<2200&&Math.hypot(X-b.x,Z-b.z)<1450;
  p.visible=active;if(!active)continue;
  let side=j%2===0?1:-1,offset=((Math.floor(j/2)+.55)*b.len/6+v8.cambio*(side===1?10:9.4))%b.len;
  let l=side===1?offset:b.len-offset,[u,v]=b.point(l,side*(b.w*.25-.75));
  p.visible=l>2.42&&l<b.len-2.42;p.position.set(u,b.at(l)+.008,v);p.rotation.y=-b.angle+(side===1?0:pi)
 }
 if(activo&&(v8.vida||v8.ciclo))animate();
}
function mundo8(t){
 v8.replica.visible=MON.visible&&!v8.antigua&&!ev;
 const dark=now()&&!ev?1-clamp((angulo8(v8.hora,v8.dia).y+.17)*4.8,0,1):0;
 for(let a of active){
  if(!a.o?.visible)continue;
  const u=a.o.userData;
  if(u.wall.isMeshStandardMaterial){u.wall.color.setScalar(1.15);if(u.roof)u.roof.color.setScalar(1.22);continue}
  u.wall.color.setRGB(1-dark*.911,1-dark*.872,1-dark*.767);
  if(u.roof)u.roof.color.setRGB(1-dark*.959,1-dark*.933,1-dark*.875);
 }
 if(wintex&&v8.baseVentana&&(v8.encendido!==(dark>.48))){
   v8.encendido=dark>.48;let q=wintex.image.getContext('2d');q.putImageData(v8.baseVentana,0,0);
   if(v8.encendido){q.fillStyle='#ffcb7b';for(let x of [47,65])for(let y of [37,59])q.fillRect(x,y,16,18)}
   wintex.needsUpdate=true
 }
 for(let [a,leaf,at] of v8.capas){
  a.visible=leaf.visible;
  leaf.position.x=at.x+(now()&&v8.vida&&leaf.visible?Math.sin(v8.cambio*1.3+a.id)*.055:0);
  leaf.castShadow=leaf.visible&&!fastMove&&dist<95;
 }
 if(!now())v8.antigua=false
}
async function preparar8(){
 v8.datos=await json('fases.json');
 v8.replica=replica8();v8.cielo=scene.children.find(n=>n.isHemisphereLight);
 farolas8();coches8();parque8();controles8();
}


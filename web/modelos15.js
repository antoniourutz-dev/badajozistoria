// Figuras de visita. Procedencia en materiales.html. Coordenadas en metros. Se avanza hacia -Z.
// Una malla de color por articulación para limitar los envíos a la GPU.
const figuras15=(()=>{
 const tau=2*pi,sin=Math.sin,cos=Math.cos,abs=Math.abs;
 const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.79});
 const col=new Map();
 function tono(hex){
  if(!col.has(hex))col.set(hex,new T.Color(hex));
  return col.get(hex)
 }
 function pieza(p,x=0,y=0,z=0){
  const g=group(p);g.position.set(x,y,z);
  const pts=[],colors=[],caras=[],costillas=[];
  function superficie(n,m,fn,color,cerrada=false){
   const b=pts.length/3,cols=m+(cerrada?0:1);
   for(let j=0;j<=n;j++)for(let i=0;i<cols;i++){
    const [x,y,z,k=1]=fn(j/n,i/m,j,i);
    const c=tono(typeof color==='function'?color(j/n,i/m,j,i):color);
    costillas.push(i/m,j/n);pts.push(x,y,z);colors.push(c.r*k,c.g*k,c.b*k);
    if(j<n&&i<m){
     let a=b+j*cols+i,d=b+j*cols+(i+1)%cols;
     caras.push(a,a+cols,d,d,a+cols,d+cols)
    }
   }
  }
  // Anillos [cota, semieje, fondo, centro X, centro Z]. Las secciones pueden seguir tres ejes.
  function perfil(c,anillos,n=14,eje='y',potencia=1){
   if(eje==='y'&&anillos.length>=6&&anillos.length<=12&&potencia===1&&n>=16){
    // Interpolar el perfil y conservar el contorno en los puños y dobladillos.
    const filas=[];
    for(let i=0;i<anillos.length-1;i++){
     const a=anillos[Math.max(0,i-1)],b=anillos[i],c=anillos[i+1],d=anillos[Math.min(anillos.length-1,i+2)];
     filas.push(b);
     if(c[0]-b[0]<.012)continue;
     const f=[];
     for(let j=0;j<5;j++){
      const m=((b[j]||0)+(c[j]||0))*.5;
      const r=j?clamp((2*m-(a[j]||0)-(d[j]||0))*.059,-.004,.004):0;
      f.push(j===1||j===2?Math.max(.0005,m+r):m+r)
     }
     filas.push(f)
    }
    filas.push(anillos.at(-1));anillos=filas
   }
   const red=t=>Math.sign(t)*Math.pow(abs(t),potencia);
   superficie(anillos.length-1,n,(u,v,i)=>{
    const [h,a,b,x0=0,z0=0,luz=1]=anillos[i];
    const x=x0+a*red(cos(tau*v)),z=z0+b*red(sin(tau*v));
    const k=luz*(.94+.06*cos(tau*v*2));
    return eje==='y'?[x,h,z,k]:eje==='z'?[x,z,h,k]:[h,x,z,k]
   },c,true)
  }
  function oval(c,x,y,z,w,h,d,n=12){
   superficie(Math.ceil(n*.58),n,(u,v)=>{
    const k=sin(pi*u);
    return [x+w*k*cos(tau*v),y-h*cos(pi*u),z+d*k*sin(tau*v),1-.17*cos(pi*u)]
   },c,true)
  }
  function cinta(c,camino,r,sides=7){
   const vs=camino.map(a=>V(...a)),radios=Array.isArray(r)?r:vs.map(()=>r);
   let eje=null;
   const frames=vs.map((v,j)=>{
    const t=vs[Math.min(j+1,vs.length-1)].clone().sub(vs[Math.max(0,j-1)]).normalize();
    if(!eje)eje=abs(t.y)>.94?V(0,0,1):V(0,1,0);
    const b=t.clone().cross(eje).normalize();eje=b.clone().cross(t).normalize();
    return [eje,b]
   });
   superficie(vs.length-1,sides,(u,v,i)=>{
    const [a,b]=frames[i],r=radios[i];
    return vs[i].clone().addScaledVector(a,r*cos(tau*v)).addScaledVector(b,r*sin(tau*v)).toArray()
   },c,true)
  }
  function estuche(c,x,y,z,a,h,d,q=.009){
   const r=Math.min(a*.36,h*.45,d*.36,q);
   perfil(c,[[y-h/2,0,0,x,z],[y-h/2,a/2-r,d/2-r,x,z,.78],[y-h/2+r,a/2,d/2,x,z],
    [y+h/2-r,a/2,d/2,x,z],[y+h/2,a/2-r,d/2-r,x,z],[y+h/2,0,0,x,z]],12,'y',.26)
  }
  function cerrar(acabado=null){
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(caras);geo.computeVertexNormals();
   if(acabado){
    const uv=[],a=geo.attributes.position,n=geo.attributes.normal;
    const escala=acabado==='cuero'?4.2:acabado==='sombrero'?9:5.7;
    // Proyección en el plano dominante de cada pieza, antes de animarla.
    for(let i=0;i<a.count;i++){
     const x=a.getX(i),y=a.getY(i),z=a.getZ(i);
     uv.push((x+.57*z)*escala,(y-.41*z)*escala)
    }
    geo.setAttribute('uv',new T.Float32BufferAttribute(acabado==='pluma'?costillas:uv,2))
   }
   const m=mesh(g,geo,acabado?materia16.material(acabado):material);return m
  }
  return {g,superficie,perfil,oval,cinta,estuche,cerrar}
 }
 function ave(p){
  const blanco='#fff9eb',perla='#e3ded2',fondo='#c2bfb5',rojo='#ca3624',coral='#f05b32',ala='#222633',tinta='#111620';
  const pecho=pieza(p);
  pecho.perfil(blanco,[[-.273,0,0,0,.002],[-.236,.05,.058,0,.014],[-.176,.076,.085,0,.006],
   [-.067,.096,.092,0,.004],[.035,.095,.085],[.137,.077,.068],[.201,.053,.045,0,.004],[.28,.001,.006]],22,'z');
  // Mechones superpuestos en la unión de las escapulares con el cuello.
  for(let lado of [-1,1])for(let f=0;f<3;f++)for(let j=0;j<8;j++){
   const a=(j+.37*(f%2))/8;
   pecho.superficie(7,4,(u,v)=>{
    const x=(.004+f*.023+a*.012)+(.023+.009*f)*u+.027*(v-.5)*(1-u**6);
    const y=.058+.026*sin(pi*a)+.014*sin(pi*u)+.003*sin(pi*v)-.006*f-.008*u;
    return [lado*x,y,-.171+.238*a+.104*u,.8+.21*sin(pi*v)]
   },(j+f)%3?blanco:perla)
  }
  // Cuello de vuelo extendido. La transición de la garganta al pecho conserva volumen al girar.
  const cabeza=pieza(p,0,.025,-.193);
  cabeza.perfil(blanco,[[-.425,0,0,0,.061],[-.407,.028,.027,0,.059],[-.384,.041,.039,0,.064],
   [-.346,.046,.045,0,.065],[-.31,.04,.039,0,.059],[-.278,.031,.033,0,.05],[-.216,.026,.031,0,.032],
   [-.142,.028,.034,0,.009],[-.072,.039,.045,0,-.004],[.02,.054,.056,0,-.014],[.056,.022,.03,0,-.014]],18,'z');
  cabeza.perfil(coral,[[-.603,.0007,.001,0,.035],[-.56,.004,.006,0,.042],[-.474,.012,.014,0,.053],[-.417,.016,.018,0,.057],[-.391,.02,.02,0,.052]],12,'z');
  for(const s of [-1,1]){
   cabeza.cinta('#7c3023',[[s*.002,.035,-.6],[s*.013,.048,-.47],[s*.018,.054,-.402]],.0011);
   cabeza.oval(tinta,s*.039,.071,-.369,.007,.011,.029);
   cabeza.oval('#8d4936',s*.045,.072,-.379,.004,.006,.007);
   cabeza.oval('#100f15',s*.048,.072,-.38,.003,.004,.005);
   cabeza.oval(blanco,s*.051,.074,-.382,.0013,.0013,.0013,6)
  }
  // El plumaje sigue el eje del pecho en vez de terminar en un corte recto.
  for(let s of [-1,1])for(let i=0;i<5;i++){
   const q=i/4;
   pecho.superficie(8,4,(a,b)=>{
    const x=(q-.3)*.07+.057+.028*sin(a*pi)+(b-.5)*.034*(1-a**3);
    return [s*x,.075-.047*q+.008*sin(pi*b)-.023*a,.008+a*(.23-.05*q),.79+.2*sin(pi*b)]
   },i%2?perla:blanco)
  }
  for(let s of [-1,1]){
   cabeza.oval('#8d3424',.0145*s,.061,-.437,.0018,.0021,.0085,10);
   cabeza.cinta('#4e3332',[[s*.027,.059,-.408],[s*.034,.065,-.401],[s*.039,.071,-.387]],[.002,.003,.004]);
  }
  // Plumas más cortas sobre la nuca y la garganta, separadas del pico y del ojo.
  for(let s of [-1,1])for(let f=0;f<3;f++)for(let j=0;j<12;j++){
   const h=j/12,ancho=.017+.003*f,altura=.031-.011*f-.012*h;
   cabeza.superficie(5,3,(u,v)=>{
    const t=h+.17*u;
    const r=.024+.012*t*t;
    const y=altura+.022*(1-h)*(1-h)-.013*u+.003*sin(pi*v);
    return [s*(r*(.58+.21*f)+ancho*(v-.5)*(1-u**4)),y,-.302+t*.28,.83+.17*sin(pi*v)]
   },(j+f)%3?blanco:perla)
  }
  const cuello=cabeza.cerrar().geometry;
  pecho.cerrar('pluma');
  // Cambiar la postura conservando el cráneo y el pico rígidos.
  const cerv=cuello.attributes.position,nuca=cerv.array.slice();
  cerv.setUsage(T.DynamicDrawUsage);
  cuello.boundingSphere=new T.Sphere(V(0,.15,-.2),.73);
  function levantar(t,u){
   const angulo=-.12+.05*sin(t*.71),c=cos(angulo),s=sin(angulo);
   for(let i=0;i<nuca.length;i+=3){
    const y=nuca[i+1],z=nuca[i+2],a=clamp(-z/.296,0,1);
    // El primer arco nace en el pecho, el segundo devuelve el pico hacia delante.
    const dz=z+.296,dy=y-.053;
    const h=z<-.296?.297+c*dy-s*dz:.297*a+.31*(y-.053*a);
    const d=z<-.296?-.051+s*dy+c*dz:-.051*a-.043*sin(a*tau)+(y-.053*a)*.95;
    cerv.array[i+1]=y+(h-y)*u;
    cerv.array[i+2]=z+(d-z)*u
   }
   cerv.needsUpdate=true;cuello.computeVertexNormals()
  }
  const cola=pieza(p,0,.004,.137);
  for(let i=-6;i<=6;i++){
   const k=i/6;
   cola.superficie(8,4,(a,b)=>[k*(.026+.108*a)+(b-.5)*.043*(1-.45*a**6),
    .022*(1-k*k)-.026*a+.006*sin(b*pi),a*(.234-.025*k*k)-.015*(2*b-1)**2,.76+.24*sin(b*pi)],i%2?perla:blanco)
  }
  const timon=cola.cerrar('pluma'),rectrices=timon.geometry.attributes.position,colaBase=rectrices.array.slice();
  rectrices.setUsage(T.DynamicDrawUsage);timon.name='Rectrices';
  const extremidades=[];
  for(const s of [-1,1]){
   const pata=pieza(p,s*.04,-.045,.106);
   pata.cinta(rojo,[[0,0,0],[-s*.004,-.006,.17],[-s*.009,-.011,.302],[-s*.014,-.02,.428]],[.015,.009,.0068,.0058],10);
   pata.oval('#b73321',-s*.004,-.006,.17,.011,.012,.019,12);
   for(let j=0;j<14;j++){
    const u=j/14;
    pata.oval('#c05437',-s*(.004+.01*u),-.007-.012*u,.19+.22*u,.0076-.002*u,.0078-.002*u,.002,6)
   }
   const caña=pata.cerrar().geometry;
   const dedos=pieza(pata.g,-s*.014,-.02,.426);
   for(let k=-1;k<=1;k++){
    const z=.101-abs(k)*.025,dx=.016*k;
    dedos.cinta(coral,[[0,0,0],[dx*.7,-.012,z*.52],[dx,-.024,z]],[.005,.003,.0019],7);
    dedos.cinta('#5d382a',[[dx,-.024,z],[dx,-.028,z+.007],[dx,-.029,z+.01]],[.0018,.0012,.0002],5)
   }
   dedos.cinta(rojo,[[0,0,0],[0,-.013,-.012],[0,-.02,-.023]],[.0036,.0028,.0008],6);
   const pie=dedos.cerrar().geometry;
   caña.boundingSphere=new T.Sphere(V(0,0,0),.48);
   extremidades.push([s,pata.g,dedos.g,caña,caña.attributes.position.array.slice(),pie,pie.attributes.position.array.slice()])
  }
  const alas=[];
  for(let s of [-1,1]){
   const brazo=pieza(p,s*.037,.025,-.085);
   // Borde de ataque, secundarias solapadas y dos hileras de coberteras.
   brazo.perfil(blanco,[[0,.047,.107,.002,.013],[.12,.049,.097,.012,.001],[.36,.034,.084,.013,-.012],
    [.57,.027,.073,.014,-.041],[.72,.016,.069,.011,-.053],[.79,.003,.014,.006,-.051]],16,'x');
   function pluma(a,b,c,d,w,tono,y,arqueo,k,curva=0){
    const l=Math.hypot(c-a,d-b);
    brazo.superficie(9,4,(u,v)=>{
     const n=(v-.5)*w*(.95+.13*sin(u*pi)-(c-a>.16?.89:.68)*u**11);
     return [a+(c-a)*u+n*(d-b)/l+curva*sin(pi*u),y+arqueo*sin(pi*u)+.004*sin(v*pi)-.006*u*u,
      b+(d-b)*u-n*(c-a)/l,k*(.71+.25*sin(v*pi)+.07*u)]
    },tono)
   }
   for(let j=0;j<20;j++){
    const u=j/19,x=.018+u*.653,z=.039-.056*u;
    pluma(x,z-.07,x+.014+u*.056,.252-.055*u+.027*sin(u*pi)+.002*cos(22*u),.067,j%3===0?ala:tinta,.004+.001*u,.011,1.1)
   }
   // Los extremos distales se separan en dedos y conservan la curvatura al cambiar el batido.
   const puntas=[[.777,.204],[.833,.201],[.9,.188],[.981,.144],[1.046,.089],[1.091,.021],[1.102,-.048],[1.084,-.116],[1.024,-.181],[.939,-.208]];
   puntas.forEach(([x,z],i)=>{
    const t=i/9,a=.572+.092*t,b=.045-.151*t;
    pluma(a,b,x,z,.083-.026*t,i%2?ala:tinta,.012+.001*i,.015,.95+.14*t,-.021);
    brazo.cinta('#3d4250',[[a,.018+.001*i,b],[(a+x)/2-.021,.034+.001*i,(b+z)/2],[a+(x-a)*.91-.006,.019+.001*i,b+(z-b)*.91]],[.0023,.0016,.0006],4)
   });
   for(let fila=0;fila<2;fila++)for(let i=0;i<22;i++){
    const u=i/21,x=.018+.66*u;
    pluma(x,-.039-u*.056,x+.024+.09*u,(fila?.076:.142)-u*.046-.033*u**4,.06,i%3?blanco:perla,.027+fila*.008,.012,1.04-.08*u)
   }
   // La hilera superior varía con la curvatura del borde de ataque.
   for(let j=0;j<19;j++){
    const u=j/18,x=.017+.638*u;
    pluma(x,-.045-.064*u,x+.04+.041*u,.038+.029*sin(pi*u)-.062*u,.061,
      j%4===0?'#f4f0e2':blanco,.048-.012*u,.013,1-.092*u)
   }
   const a=brazo.cerrar('pluma'),g=a.geometry,q=g.attributes.position;
   a.name=s===1?"Ala derecha":"Ala izquierda";brazo.g.scale.x=s;g.boundingSphere=new T.Sphere(V(.47,0,0),1.42);
   const cerrada=q.array.slice();
   // Mantener la trama de cada remera al solaparse sobre el flanco.
   for(let i=0;i<cerrada.length;i+=3){
    const x=cerrada[i],y=cerrada[i+1],z=cerrada[i+2];
    const tramo=clamp(x/1.1,0,1),b=clamp((z+.13+.03*tramo)/.39,0,1);
    const borde=Math.sin(pi*tramo);
    cerrada[i]=.033+.047*b+.018*borde+.45*y-.064*tramo**3;
    cerrada[i+1]=.055+.016*borde-.126*b-.051*tramo+.56*y;
    cerrada[i+2]=-.087+tramo*.51+.118*z+.067*b+.038*sin(tramo*tau)
   }
   q.setUsage(T.DynamicDrawUsage);alas.push({s,g,q,base:q.array.slice(),cerrada})
  }
  // El antebrazo se recoge en el retorno y la mano lo sigue con retraso.
  // Los giros de hombro, codo y muñeca se integran por tramos de longitud constante.
  let ultima=-1;
  return (t,f,v,banco=0,suelo=null,ritmo=0,accion='auto',apoyo=0,recoger=0)=>{
   if(accion==='posada'){apoyo=recoger=1}
   const pie=clamp(apoyo,0,1),pliegue=clamp(recoger,0,1);
   const erguida=pie*(.6+.4*pliegue);
   if(erguida!==ultima){levantar(t,erguida);ultima=erguida}
   const viraje=accion==='giro'?.36*sin(t*1.25+.81):banco;
   const onda=t*12.35+.10*sin(t*2.7),serie=clamp(2.6*sin(t*.831+.38),0,1);
   const batir=accion==='batido'?1:accion==='auto'?serie*serie*(3-2*serie)*(1-.83*abs(viraje)):0;
   const aleteo=sin(onda)*batir*(1-pliegue);
   const retorno=(.5+.5*cos(onda))*batir;
   cabeza.g.rotation.y=.041*sin(t*1.41)-.29*viraje+.36*erguida*sin(t*.81);
   cabeza.g.rotation.x=.014*cos(t*2.08)-.067*aleteo;
   cabeza.g.rotation.z=-.84*viraje;
   if(accion!=='auto')p.rotation.z=viraje;
   for(const [s,pata,dedos,caña,base,garra,original] of extremidades){
    const u=pie;
    const ang=(-.024-.061*aleteo+.019*sin(2*t+s))*(1-u)+1.49*u;
    pata.rotation.set(ang,(-.034*viraje+s*.016*retorno)*(1-u),s*viraje*.07*(1-u));
    // El tarso se adelanta respecto al talón. El pie gira a la vez que se abren los dedos.
    const c=cos(.49*u),sn=sin(.49*u),q=caña.attributes.position;
    if(pata.userData.u!==u){
     pata.userData.u=u;
     for(let i=0;i<base.length;i+=3){
      const y=base[i+1]+.006,z=base[i+2]-.17;
      if(z<0)continue;
      q.array[i]=base[i]+s*.03*u*clamp(z/.256,0,1);
      q.array[i+1]=-.006+c*y-sn*z;q.array[i+2]=.17+sn*y+c*z
     }
     q.needsUpdate=true;caña.computeVertexNormals();
     dedos.position.set(s*(.03*u-.014),-.006-c*.014-sn*.256,.17-sn*.014+c*.256);
     const punta=garra.attributes.position;
     for(let i=0;i<original.length;i+=3){
      punta.array[i]=original[i]*(1+1.87*u);
      punta.array[i+1]=original[i+1]*(1-.29*u)
     }
     punta.needsUpdate=true;garra.computeVertexNormals()
    }
    dedos.rotation.x=(.061+.075*retorno+.025*cos(2*t+s))*(1-u)+(pi-ang)*u;
    dedos.rotation.z=pi*u
   }
   cola.g.rotation.y=-viraje*.52;cola.g.rotation.x=.046+.082*aleteo;
   for(let i=0;i<colaBase.length;i+=3){
    const x=colaBase[i],y=colaBase[i+1],z=colaBase[i+2];
    const apertura=z*(.26*batir+.73*abs(viraje));
    rectrices.setXYZ(i/3,x*(1+apertura),y+viraje*x*.52+.006*sin(onda-.56)*batir*z*4,z-apertura*abs(x))
   }
   rectrices.needsUpdate=true;timon.geometry.computeVertexNormals();
   for(const {s,g,q,base,cerrada} of alas){
    const h=.092+.68*aleteo+s*viraje*.23;
    const c=h-.30*retorno+.087*batir*sin(onda-.68);
    const m=.044+.88*batir*sin(onda-.77)+s*viraje*.27-.13*retorno;
    const ch=cos(h),sh=sin(h),cc=cos(c),sc=sin(c),cm=cos(m),sm=sin(m);
    const plegado=.52*retorno,cp=cos(plegado),sp=sin(plegado);
    const ataque=.24*batir*cos(onda-.53),n=clamp(.035+abs(viraje)*.046,0,.1);
    for(let i=0;i<base.length;i+=3){
     const x=base[i],y=base[i+1],z=base[i+2];
     const brazo=Math.min(x,.275),mano=Math.max(x-.61,0),ante=x-brazo-mano;
     const r=clamp((x-.48)/.25,0,1),v=clamp((x-.18)/.21,0,1);
     const caida=((z+.06)*(.41+.58*r)*ataque+.033*x**5);
     const flex=mano*mano*(.089*batir*sin(onda-1.45)+.31*z*(.6+retorno));
     const alto=sh+(sc-sh)*v+(sm-sc)*r,ancho=ch+(cc-ch)*v+(cm-cc)*r;
     q.array[i]=brazo*ch+ante*cc*cp+mano*cm*cp-y*alto;
     q.array[i+1]=brazo*sh+ante*sc+mano*sm+y*ancho+n*x*(1-x)+caida+flex;
     q.array[i+2]=z+(ante-mano*.46)*sp+.026*viraje*s*x+mano*mano*z*(.39-.68*retorno)
    }
    if(pliegue)for(let i=0;i<base.length;i++)q.array[i]+=(cerrada[i]-q.array[i])*pliegue;
    q.needsUpdate=true;g.computeVertexNormals()
   }
  }
 }
 // Deformación en el espacio de cada prenda. Referencia inmutable para evitar deriva.
 function prenda(obj,nombre,largo,lado=0){
  obj.name=nombre;
  const g=obj.geometry,q=g.attributes.position,base=q.array.slice(),datos=[];
  const torso=nombre==='Chaqueta',inferior=nombre==='Manga'||nombre==='Pernera';
  for(let i=0;i<q.count;i++){
   const x=q.getX(i),y=q.getY(i),z=q.getZ(i),h=clamp((torso?y:-y)/largo,0,1);
   if(torso&&(y>.49||abs(z)>.145||y<.036))continue;
   const dx=x-(nombre==='Brazo'?lado*.045*h:0);
   const r=Math.hypot(dx,z)||1,ang=Math.atan2(dx,z);
   const u=inferior?h:1-h;
   const zona=torso?Math.exp(-((h-.38)**2)/.082):Math.exp(-((u-.17)**2)/.062)+.32*sin(pi*h);
   const borde=Math.min(1,h*12,(1-h)*12);
   const onda=torso?36*h+2.7*sin(ang*3):30*u+1.6*sin(ang*2)+lado*.7;
   datos.push([i*3,dx/r,z/r,h,zona*borde,onda,ang])
  }
  g.boundingSphere=null;g.computeBoundingSphere();g.boundingSphere.radius+=.03;
  q.setUsage(T.DynamicDrawUsage);
  return (fase,impulso,doblez)=>{
   const fuerza=clamp(abs(doblez),0,1.3);
   for(const [i,rx,rz,h,m,w,ang] of datos){
    const faseTela=fase-h*2.4+lado*.42;
    const avance=sin(faseTela)*impulso;
    const frunce=.0036+.006*fuerza+.003*impulso;
    const relieve=m*frunce*(sin(w+.65*avance+.7*doblez)+.29*sin(1.7*w-.56*avance));
    const torsion=m*(torso?.007:.0035)*avance;
    q.array[i]=base[i]+rx*relieve-rz*torsion;
    q.array[i+1]=base[i+1]+m*(.003*cos(w+.28*avance)+.004*impulso*cos(faseTela+ang));
    q.array[i+2]=base[i+2]+rz*relieve+rx*torsion
   }
   q.needsUpdate=true;g.computeVertexNormals()
  }
 }
 function caminante(p){
  const azul='#344f64',costura='#526577',vaquero='#29394b',chaqueta='#167473',sombra='#10454b',
   luz='#248481',piel='#c18b6b',pelo='#352921',trigo='#e1b06d',cuero='#804534',pespunte='#e3b57c',
   lona='#c3542a',coral='#e9743d',crema='#f1e4ce',goma='#292c31',metal='#adbec1',bota='#99482a';
  const pelvis=pieza(p),tronco=pieza(pelvis.g),cabeza=pieza(tronco.g,0,.625,-.019);
  pelvis.perfil(vaquero,[[-.093,.138,.093],[-.061,.177,.12],[.055,.179,.125],[.14,.161,.102]],16);
  pelvis.cerrar('vaquero');
  tronco.perfil(chaqueta,[[.036,.159,.119],[.051,.193,.14],[.084,.2,.145],[.111,.189,.137],
   [.148,.196,.137],[.222,.177,.126],[.33,.195,.136],[.443,.216,.139],[.477,.224,.128],
   [.508,.206,.105],[.541,.135,.09],[.557,.076,.073]],22);
  tronco.perfil(sombra,[[.046,.191,.14],[.071,.201,.147],[.08,.199,.146]],20);
  tronco.cinta('#bbd2bc',[[0,.079,-.144],[0,.188,-.134],[0,.34,-.14],[0,.451,-.141],[0,.522,-.112]],.004);
  tronco.perfil(piel,[[.499,.068,.067],[.565,.069,.069],[.658,.067,.06]],14);
  tronco.perfil('#d99931',[[.51,.112,.094],[.541,.124,.106],[.568,.098,.096],[.593,.09,.079],[.583,.058,.053]],20);
  // Costuras, bolsillos y pliegues bajo las correas.
  for(let s of [-1,1]){
   tronco.cinta('#126160',[[s*.069,.115,-.135],[s*.101,.17,-.117],[s*.135,.218,-.089]],.009);
   tronco.cinta('#45948a',[[s*.061,.115,-.138],[s*.094,.167,-.121],[s*.131,.22,-.094]],.0026);
   tronco.cinta(luz,[[s*.01,.092,-.143],[s*.064,.106,-.133],[s*.152,.11,-.086]],[.001,.005,.002]);
   tronco.cinta(sombra,[[s*.008,.408,-.14],[s*.102,.423,-.122],[s*.161,.443,-.093]],.003);
   tronco.cinta('#f6cb65',[[s*.081,.546,-.082],[s*.055,.536,-.096],[s*.016,.513,-.099]],.006);
  }
  tronco.estuche(metal,0,.49,-.129,.014,.032,.011);
  tronco.perfil('#e2982c',[[.553,.103,.096],[.601,.094,.084],[.612,.083,.073]],22);
  // Capucha doblada y canesú.
  tronco.oval(sombra,0,.498,.087,.166,.081,.099,18);
  tronco.oval(luz,0,.521,.092,.164,.063,.096,18);
  tronco.cinta(chaqueta,[[-.151,.544,.056],[-.092,.543,.133],[0,.49,.185],[.09,.544,.133],[.15,.544,.055]],.014);
  for(let s of [-1,1]){
   const tirante=[[s*.119,.294,.217],[s*.146,.443,.16],[s*.136,.543,.06],[s*.146,.542,-.066],[s*.151,.457,-.118],[s*.154,.296,-.106],[s*.181,.193,-.018],[s*.151,.18,.147]];
   tronco.cinta('#422f2b',tirante,.027,10);
   tronco.estuche(cuero,s*.151,.364,-.131,.056,.091,.022);
   tronco.estuche(metal,s*.151,.36,-.147,.052,.016,.012)
  }
  // Anatomía del rostro y manos modelada en Blender sobre HM08.
  const cara=escultura16('rostro',cabeza.g);
  const ojos=pieza(cabeza.g);
  for(let s of [-1,1]){
   const x=s*.03106,y=.0782,z=-.082;
   ojos.oval('#e0d1be',x,y,z,.0154,.0149,.01563,22);
   ojos.oval('#34221a',x,y,z-.0146,.0063,.0063,.00163,18);
   ojos.oval('#77513a',x,y,z-.015,.0056,.0056,.00155,18);
   ojos.oval('#1b1b19',x,y,z-.0159,.0031,.0031,.001,14);
   ojos.oval('#fbedc9',x-.0016,y+.002,z-.01685,.00094,.00094,.00036,8);
   // La ceja se estrecha en las sienes y descansa sobre el arco superciliar.
   for(let j=0;j<7;j++){
    const alt=j*.00075;
    ojos.cinta(j%3?'#50372a':'#604432',[[s*(.012+j*.00045),.093+alt*.52,-.1104],[s*.022,.095+alt,-.1109],
     [s*.034,.0971+alt,-.1085],[s*.043,.097+alt*.62,-.104],[s*(.053-j*.00025),.092+alt*.4,-.0943]],
     [.00017,.00087,.00077,.00064,.00008],5)
   }
  }
  ojos.cerrar('ojo');
  // Cabello bajo el ala. Construir mechones curvos en torno a las orejas.
  const melena=pieza(cabeza.g);
  melena.oval('#33261f',0,.10,.051,.080,.088,.062,20);
  for(let s of [-1,1]){
   for(let j=0;j<34;j++){
    const u=j/33,a=u*1.94-.39,seguir=a+.17;
    const radio=.075+.003*sin(6*j);
    const q=(ang,y,r=.08)=>[s*r*cos(ang),y,.008+.103*sin(ang)];
    const punta=.043+.014*sin(3.21*a)-.012*u+.004*sin(2.1*j)+.034*Math.exp(-(((a+.035)/.345)**2));
    melena.cinta(['#3a271b','#433126','#5e4532','#332619'][j%4],
     [q(a,.142,.08),q(a+.025,.112,.081),q(seguir,.084,.08),q(seguir+.085,punta,radio-.006)],
     [.004,.006,.0053,.0006],6)
   }
  }
  melena.cerrar();
  cabeza.perfil('#c99654',[[.127,.106,.12],[.142,.106,.123],[.204,.094,.106],[.218,.09,.102],[.228,.062,.073],[.215,.015,.019],[.215,0,0]],48,'y',.93);
  cabeza.perfil(cuero,[[.133,.11,.125],[.162,.106,.12]],48,'y',.93);
  cabeza.superficie(5,38,(u,v)=>{
   const a=tau*v,r=.098+.088*u;
   return [cos(a)*r,.14+u*u*(.016*cos(a*2)+.007*sin(a))-.006*u,sin(a)*(r+.014),.78+.22*u]
  },(u)=>u>.92?'#9b643e':'#dfb77b',true);
  cabeza.estuche('#d9a14d',.107,.149,-.021,.009,.019,.037);
  cabeza.cerrar('sombrero');
  const mochila=pieza(tronco.g,0,.284,.196);
  mochila.estuche(cuero,0,-.008,0,.346,.402,.192,.041);
  mochila.estuche(lona,0,.014,.009,.342,.394,.197,.036);
  mochila.estuche(coral,0,.118,.053,.333,.162,.148,.029);
  mochila.estuche('#913825',0,-.087,.105,.269,.163,.095,.026);
  mochila.estuche(lona,0,-.084,.113,.264,.14,.093,.021);
  mochila.estuche(cuero,0,-.178,.014,.348,.061,.192,.018);
  mochila.cinta(cuero,[[-.059,.184,.01],[-.052,.233,.014],[.044,.233,.014],[.058,.188,.014]],.012);
  mochila.cinta('#de9b5b',[[-.118,-.048,.159],[.119,-.048,.159]],.004);
  for(let s of [-1,1]){
   mochila.estuche(cuero,s*.104,.074,.128,.029,.226,.015);
   mochila.estuche(vaquero,s*.104,.041,.144,.045,.052,.018);
   mochila.estuche('#c0a376',s*.104,.04,.155,.029,.021,.006);
   mochila.estuche(cuero,s*.177,-.065,.024,.059,.162,.128,.015);
   mochila.cinta(pespunte,[[s*.131,-.139,.145],[s*.131,-.032,.145]],.002)
  }
  // Insignia y cantimplora.
  mochila.estuche(trigo,0,.117,.137,.072,.062,.011);
  for(let i=-1;i<2;i++)mochila.estuche(cuero,i*.016,.113,.144,.011,i?.025:.041,.006);
  mochila.perfil('#628e90',[[-.056,.045,.045,.182,.026],[.062,.045,.045,.182,.026],
   [.088,.023,.023,.182,.026],[.104,.022,.022,.182,.026]],16);
  mochila.estuche(metal,.182,.103,.026,.057,.024,.056);
  for(let s of [-1,1]){
   mochila.cinta('#f1c088',[[s*.131,.069,.118],[s*.144,.078,.115],[s*.15,.173,.115]],.0025);
   mochila.cinta(cuero,[[s*.101,.034,.155],[s*.103,-.012,.133],[s*.099,-.023,.132]],.011);
   mochila.oval(metal,s*.106,.064,.155,.0045,.0045,.003);
  }
  mochila.cinta(pespunte,[[-.123,-.056,.162],[-.121,-.132,.159],[-.106,-.14,.161],[.104,-.14,.161],[.122,-.132,.159],[.123,-.056,.162]],.0025);
  mochila.estuche(metal,.078,-.059,.164,.012,.032,.005);
  mochila.cerrar('cuero');const abrigo=prenda(tronco.cerrar('tejido'),'Chaqueta',.51);
  const lados=[];
  for(const s of [-1,1]){
   const brazo=pieza(tronco.g,s*.203,.453,0),ante=pieza(brazo.g,s*.045,-.283,.017);
   brazo.perfil(chaqueta,[[-.329,.046,.048,s*.044,.018],[-.28,.064,.068,s*.045,.015],
    [-.261,.069,.074,s*.047,.013],[-.235,.065,.069,s*.047,.011],[-.156,.076,.08,s*.036],
    [-.095,.079,.084,s*.026],[-.021,.078,.079,s*.009],[.034,.058,.06],[.051,.002,.001]],16);
   brazo.cinta(sombra,[[s*.103,-.244,.017],[s*.11,-.264,.023],[s*.09,-.279,.055]],.004);
   brazo.oval('#115e57',s*.104,-.132,.012,.009,.042,.039);
   brazo.oval('#e8b55e',s*.112,-.132,.012,.004,.03,.028);
   const brazoTela=prenda(brazo.cerrar('tejido'),'Brazo',.312,s);
   ante.perfil(luz,[[-.265,.046,.047],[-.242,.058,.054],[-.219,.053,.056],[-.183,.058,.057],[-.12,.064,.061],[-.063,.075,.069],[-.017,.067,.067],[.023,.051,.056]],16);
   ante.perfil(sombra,[[-.278,.047,.046],[-.243,.056,.054]],16);
   ante.cinta(sombra,[[s*.036,-.205,.039],[s*.055,-.194,.01],[s*.051,-.172,-.021]],[.001,.004,.001]);
   ante.cinta(chaqueta,[[s*.04,-.152,.046],[s*.061,-.136,.01],[s*.058,-.118,-.022]],[.001,.004,.001]);
   const manga=prenda(ante.cerrar('tejido'),'Manga',.262,s);
   escultura16('mano',ante.g,s);
   const muslo=pieza(pelvis.g,s*.095,0,0),tibia=pieza(muslo.g,0,-.415,0),pie=pieza(tibia.g,0,-.41,0);
   muslo.perfil(azul,[[-.452,.064,.061],[-.422,.079,.076,0,-.01],[-.377,.08,.08],
    [-.325,.077,.081],[-.221,.085,.092],[-.098,.097,.113],[.005,.098,.112],[.046,.07,.081]],16);
   muslo.cinta(costura,[[s*.081,-.39,.006],[s*.089,-.235,.012],[s*.103,-.063,.011]],.0034);const pantalon=prenda(muslo.cerrar('vaquero'),'Muslo',.438,s);
   tibia.perfil(azul,[[-.39,.063,.063],[-.357,.071,.068],[-.333,.064,.067],[-.272,.063,.067,0,.006],
    [-.162,.077,.082,0,.016],[-.089,.079,.079,0,.014],[-.046,.077,.072,0,.008],[-.022,.081,.082],[.014,.074,.072]],16);
   tibia.perfil(costura,[[-.384,.068,.07],[-.375,.075,.071],[-.349,.075,.068]],16);
   tibia.cinta(costura,[[s*.066,-.344,.007],[s*.077,-.16,.012],[s*.078,-.054,.015]],.003);
   tibia.cinta(vaquero,[[s*.042,-.303,.055],[s*.023,-.318,.067],[-s*.043,-.336,.049]],[.002,.005,.0015]);
   tibia.cinta(costura,[[s*.034,-.261,.059],[s*.004,-.278,.071],[-s*.028,-.286,.059]],[.001,.004,.002]);
   const pernera=prenda(tibia.cerrar('vaquero'),'Pernera',.39,s);
   pie.perfil(bota,[[-.064,.066,.132,0,-.066],[-.041,.068,.137,0,-.066],[-.014,.063,.127,0,-.066],
    [.005,.061,.086,0,-.03],[.033,.057,.067,0,-.007],[.068,.064,.064],[.073,.052,.05]],18,'y',.73);
   pie.estuche(goma,0,-.081,-.066,.14,.026,.273,.012);
   pie.estuche(crema,0,-.062,-.066,.141,.02,.277,.01);
   pie.estuche(cuero,0,-.02,.06,.053,.096,.014);
   for(let i=0;i<4;i++)pie.cinta(crema,[[-.045,.031-.011*i,-.058-.022*i],[0,.044-.012*i,-.062-.022*i],[.045,.031-.011*i,-.058-.022*i]],.004);
   pie.cerrar('cuero');lados.push({s,b:brazo.g,a:ante.g,m:muslo.g,k:tibia.g,z:pie.g,brazoTela,manga,pantalon,pernera})
  }
  // Marcha con dos segmentos por pierna e inversión analítica de la rodilla.
  // El pie de apoyo retrocede en coordenadas del cuerpo a la velocidad del avance.
  // Una altura por bota. Se resuelve primero el alcance de las dos piernas y
  // después la posición de cada rodilla, manteniendo el pie de apoyo en el firme.
  return (t,f,v,banco=0,muestrear=null,ritmo=0)=>{
   const canal=capturar16(f,clamp(ritmo,0,1));
   const oscilacion=sin(f),balanceo=cos(f),lateral=.022*v*oscilacion;
   let h=.916-v*(.022+.048*balanceo**2)+v*canal(4)*.68,limite=Infinity,media=0;
   for(const lado of lados){
    const u=((f/tau+(lado.s<0?.5:0))%1+1)%1;
    const fase=u<.5?0:sin(tau*(u-.5));
    const j=lado.s>0?5:10;
    const tVuelo=fase*fase;
    const avance=u<.5?4*u-1:cos(tau*(u-.5))*(1-.82*tVuelo)+canal(j+4)*.82*tVuelo;
    const largo=.339*avance*v;
    const nivel=muestrear?clamp(muestrear(lateral+.095*lado.s,largo),-.14,.14):0;
    // Margen de la puntera al rotar la bota durante el despegue.
    const angulo=fase*(.27+.39*cos(tau*(u-.5)))*v;
    const minimo=.206*Math.max(0,sin(angulo))+.095*(cos(angulo)-1);
    const tobillo=.095+Math.max(minimo,(.087+.056*canal(j+3))*fase*v)+nivel;
    limite=Math.min(limite,tobillo+Math.sqrt(.82498**2-largo*largo));
    media+=nivel*.5;
    Object.assign(lado,{tobillo,largo,fase,u})
   }
   h=Math.min(limite,h+media);
   pelvis.g.position.set(lateral,h,0);
   tronco.g.rotation.set(-.038+v*(canal(2)-.018),canal(0)*v*1.47,canal(1)*v);
   cabeza.g.rotation.x=-canal(2)*v+.72*canal(3)*v+.027;
   cabeza.g.rotation.y=-canal(0)*v+.034*sin(.84*t);
   mochila.g.rotation.z=.036*v*oscilacion;
   abrigo(f,v,tronco.g.rotation.y*4);
   for(const {s,b,a,m,k,z,tobillo,largo,fase,u,brazoTela,manga,pantalon,pernera} of lados){
    const dy=h-tobillo;
    const d=Math.min(.82498,Math.hypot(dy,largo));
    const flex=Math.acos(clamp((d*d-.415**2-.41**2)/(2*.415*.41),-1,1));
    m.rotation.x=Math.atan2(-largo,dy)+Math.atan2(.41*sin(flex),.415+.41*cos(flex));
    k.rotation.x=-flex;
    z.rotation.x=flex-m.rotation.x-fase*(.27+.39*cos(tau*(u-.5)))*v;
    const j=s>0?5:10;
    b.rotation.x=-.073+(canal(j)+.073)*v;
    b.rotation.z=s*(.038+v*clamp(.042+.58*canal(j+2),-.013,.133));
    a.rotation.x=.22*(1-v)+v*clamp(canal(j+1)*.86,.13,1.08);
    a.rotation.z=-s*.084;
    const paso=f+(s<0?pi:0);
    brazoTela(paso,v,a.rotation.x);manga(paso-.26,v,a.rotation.x);
    pantalon(paso+pi,v,flex);pernera(paso+pi-.24,v,flex)
   }
  }
 }
 function avion(p){
  const c=pieza(p),h=pieza(p,0,.03,-3.04);
  const rojo='#c1372c',marfil='#fff0ce',tinta='#16354b',carbon='#303239',alu='#c7c7bb',oro='#f5b445',cristal='#3f6879';
  c.perfil((u,v)=>v>.52&&v<.6||v>.89&&v<.98?rojo:v>.6&&v<.9?tinta:marfil,
    [[-3.1,.23,.26],[-2.97,.45,.46],[-2.72,.537,.525],[-2.16,.565,.551],[-1.54,.636,.583],
     [-1.04,.693,.645],[.34,.71,.64],[.83,.674,.614],[1.68,.495,.478,0,.091],[3.58,.22,.262,0,.23],
     [4.27,.119,.162,0,.325],[4.51,.018,.021,0,.375]],32,'z',.82);
  c.perfil(cristal,[[-1.79,.51,.06,0,.382],[-1.19,.587,.471,0,.49],[-.83,.622,.52,0,.5],
    [.24,.614,.521,0,.5],[1.06,.511,.263,0,.492],[1.52,.234,.056,0,.486]],22,'z',.71);
  for(const s of [-1,1]){
   const ala=pieza(p);ala.g.scale.x=s;
   const seccion=(enverg,cuerda,y,z,espesor,color)=>{
    ala.superficie(30,26,(t,v)=>{
     const x=enverg*t,l=1-.12*t-.23*t**14;
     const a=(1-cos(tau*v))*.5;
     const d=espesor*l*(1-.79*t**18);
     return [x,y+.042*x+d*(.16+sin(tau*v)*(.81-.52*a))+.024*sin(a*pi),
       z+.16*t*t+(a-.4)*cuerda*l,v<.5?1:.75]
    },color,true)
   };
   seccion(5.41,1.58,.972,-.53,.152,(u,v)=>u>.92?rojo:u>.861?tinta:u>.81?oro:v>.4&&v<.61?'#e4d8c0':marfil);
   seccion(1.86,.94,.33,3.8,.084,(u,v)=>u>.79?rojo:v>.35&&v<.65?tinta:marfil);
   ala.oval('#303538',.27,.048,-3.015,.113,.087,.031);
   ala.oval('#d8e6d9',.343,-.092,-2.974,.066,.059,.03);
   ala.cinta('#8c9da1',[[.69,.275,-.18],[.689,.18,-.21],[.665,-.166,-.168],[.646,-.214,.427],[.637,.31,.52]],.008);
   ala.cinta(alu,[[.689,.158,.285],[.692,.158,.443]],.018);
   ala.cinta(marfil,[[.47,-.37,-.7],[3.49,1.09,-.91]],.046,9);
   ala.cinta(alu,[[.56,-.27,.41],[2.66,1.07,-.83]],.029);
   ala.cinta(marfil,[[.493,.35,-1.84],[.543,.97,-1.071],[.547,1.021,.312],[.442,.51,1.23]],.044,10);
   ala.cinta(marfil,[[.653,.294,-.19],[.59,.979,-.23]],.039);
   ala.cinta(tinta,[[.594,.355,-1.63],[.69,.303,-.19],[.559,.302,1.096]],.043);
   ala.cinta(marfil,[[.328,-.324,.056],[.94,-1.143,.168]],[.082,.054],9);
   ala.cinta(carbon,[[.96,-1.17,.155],[1.16,-1.17,.155]],.068);
   ala.perfil(carbon,[[.955,.171,.171,-1.17,.155],[.98,.239,.239,-1.17,.155],[1.132,.239,.239,-1.17,.155],[1.168,.171,.171,-1.17,.155]],18,'x');
   ala.oval(alu,1.149,-1.17,.155,.05,.14,.14);
   ala.oval(s>0?'#62d1b3':'#ff6039',5.39,1.208,-.484,.045,.047,.094);
   ala.cinta('#9e9c94',[[2.86,1.128,.128],[4.9,1.219,.133]],.012);
   ala.cerrar('esmalte')
  }
  c.perfil((u)=>u>.825?rojo:u>.64?oro:u>.5?tinta:rojo,
   [[.224,.096,.762,0,3.628],[.519,.094,.642,0,3.79],[.889,.083,.498,0,3.98],
    [1.124,.077,.481,0,4.061],[1.296,.063,.421,0,4.131],[1.59,.048,.347,0,4.199],[1.886,.024,.288,0,4.26],[1.922,0,0,0,4.26]],18,'y',.68);
  c.cinta(alu,[[0,-.33,-2.39],[0,-1.192,-2.38]],.059);
  c.oval(carbon,0,-1.212,-2.36,.097,.192,.192);
  c.cinta(carbon,[[0,.61,1.19],[0,1.48,1.47]],.012);
  c.oval(rojo,0,1.935,4.104,.052,.041,.067);c.cerrar('esmalte');
  h.perfil(u=>u<.1||u>.89?oro:carbon,
   [[-1.176,.031,.013],[-1.104,.074,.021],[-.77,.092,.032],[-.36,.061,.036],[0,.044,.036],[.36,.061,.036],[.77,.092,.032],[1.104,.074,.021],[1.176,.031,.013]],10);
  h.oval(rojo,0,0,-.088,.248,.251,.347,18);h.cerrar();
  return t=>{h.g.rotation.z=t*34}
 }
 function globo(p){
  const casquete=pieza(p),cesta=pieza(p,0,-4.85,0),llama=pieza(p,0,-3.19,0);
  const colores=['#173b4a','#216065','#ecab46','#bf4927','#f7dfac','#f9ebce'],cable='#4a3728',laton='#cd8845',oscuro='#302e2c';
  const n=24;
  function punto(a,t,u){
   const b=.278+t*(pi-.278),y=6.9-9.38*cos(b),ang=(a+u)*tau/n;
   const r=7.36*sin(b)*(1-.234*cos(b))*(1+.032*sin(u*pi));
   return [sin(ang)*r,y,cos(ang)*r,.78+.22*sin(pi*u)]
  }
  for(let j=0;j<n;j++){
   casquete.superficie(36,8,(u,v)=>punto(j,u,v),(t,v,k)=>{
    if(k<4||k>31)return colores[j%2?0:1];
    if(k===5||k===30)return colores[2];
    let h=Math.abs((k-18)+(j%2?1:-1)*.86);
    if(h<2)return colores[0];
    if(h<4)return colores[2];
    return colores[[3,3,4,5,1,1,4,2][j%8]]
   });
   casquete.cinta('#785744',Array.from({length:25},(_,i)=>punto(j,i/24,0).slice(0,3)),.012,4);
   const a=j*tau/n;
   cesta.cinta(cable,[[Math.sign(sin(a+.01))*1.12,-.2,Math.sign(cos(a+.01))*.86],
    [1.34*sin(a),1.81,1.34*cos(a)],[1.59*sin(a),2.72,1.59*cos(a)]],.018)
  }
  casquete.perfil('#a83523',[[-2.272,1.34,1.34],[-2.006,1.59,1.59],[-1.67,1.78,1.78]],32);casquete.cerrar('lona');
  cesta.estuche(cable,0,-1.52,0,2.45,.12,1.92,.06);
  for(let s of [-1,1]){
   cesta.estuche('#805434',0,-.92,s*.91,2.48,1.25,.079);
   cesta.estuche('#704628',s*1.193,-.92,0,.08,1.25,1.86);
   cesta.estuche(oscuro,0,-.23,s*.947,2.57,.14,.133,.045);
   cesta.estuche(oscuro,s*1.22,-.23,0,.145,.14,1.94,.045);
   cesta.cinta('#8c613b',[[1.27*s,-.6,.295],[1.35*s,-.65,.21],[1.37*s,-.65,-.21],[1.27*s,-.6,-.295]],.026)
  }
  for(let i=0;i<15;i++)cesta.perfil(i%2?laton:'#b67139',[[-1.56+i*.089,1.242,.959],[-1.52+i*.089,1.274,.985],[-1.478+i*.089,1.242,.959]],48,'y',.16);

  for(let s of [-1,1])for(let t of [-1,1]){
   cesta.cinta(cable,[[1.17*s,-1.55,.911*t],[1.17*s,-.22,.911*t],[.679*s,1.394,.53*t]],.052);
   cesta.cinta(cable,[[.646*s,-1.55,.99*t],[.646*s,-.24,.99*t]],.043);
   cesta.cinta(oscuro,[[.692*s,1.39,.54*t],[-.69*s,1.39,.54*t]],.047)
  }
  for(let s of [-1,1])cesta.estuche(oscuro,.31*s,1.43,0,.43,.43,.63);
  for(let s of [-1,1]){
   cesta.cinta(oscuro,[[s*.676,1.38,-.54],[s*.676,1.38,.54]],.049);
   cesta.cinta(laton,[[s*.643,1.38,.32],[s*.744,.878,.44],[s*1.095,-.17,.77]],.032);
   for(let i=0;i<4;i++)cesta.perfil('#887461',[[1.425+.055*i,.265,.321,.315*s,0],[1.453+.055*i,.265,.321,.315*s,0]],16)
  }
  cesta.cerrar('cuero');
  for(let s of [-1,1]){
   llama.perfil(t=>t<.14?'#6d9cff':t<.38?'#ffed86':t<.75?'#ffbd38':'#ff7829',
    [[0,.146,.14,.293*s],[.159,.169,.149,.27*s],[.37,.185,.135,.22*s],[.6,.134,.099,.179*s],[.84,.045,.072,.149*s],[1.21,.002,.001,.108*s]],18)
  }
  const fuego=llama.cerrar();fuego.material=material.clone();fuego.material.emissive.set('#fc6b13');fuego.material.emissiveIntensity=.33;
  return t=>{llama.g.scale.y=.74+.25*sin(t*8)+.11*sin(t*22);cesta.g.rotation.z=.028*sin(t*1.04)}
 }
 const tipos={persona:caminante,ciguena:ave,avioneta:avion,globo};
 function iluminar(k,p){
  const actualizar=tipos[k](p);
  if(typeof oclusion15==='undefined')return actualizar;
  let j=0;
  const a=atob(oclusion15[k]);
  p.traverse(o=>{
   if(!o.isMesh)return;
   const c=o.geometry.attributes.color;
   for(let i=0;i<c.count;i++){
    const v=a.charCodeAt(j++)/255;
    const luz=o.name==='rostro'?.70+.41*v:k==='persona'?.42+.9*v:k==='ciguena'?.67+.44*v:.55+.56*v;
    c.setXYZ(i,c.getX(i)*luz,c.getY(i)*luz,c.getZ(i)*luz)
   }
  });
  if(j!==a.length)throw Error('Recalcular la oclusión de '+k);
  return actualizar
 }
 return Object.fromEntries(Object.keys(tipos).map(k=>[k,p=>iluminar(k,p)]))
})();

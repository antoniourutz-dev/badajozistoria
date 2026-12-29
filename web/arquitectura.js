// ATARAL D313_34, _37, _42, _44 y _46. Interpretación propia en metros.
// Se conserva separado lo inferido al dibujar de lo acotado en la memoria.
const arquitectura8={ladoNucleo:3.05,sala:1.85,adarve:14.5,terraza:21.15,radio:5.45,espesor:1.40};
function remate8(root,m,ocre){
 // Coronación plana, con borde de ladrillo. Se retira el remate piramidal anterior.
 block(root,m,0,29.61,0,3.54,.12,3.54);
 for(let i=0;i<4;i++){let p=group(root);p.rotation.y=i*pi/2;
 block(p,m,0,29.71,1.72,3.54,.16,.13);
 for(let j=-5;j<=5;j++)block(p,ocre,j*.324,29.04,1.78,.116,.13,.142)}
 const r=group(root);r.name='azotea';
 for(let i=0;i<8;i++){
   let f=group(r);f.rotation.y=i*pi/4;
   for(let j=1;j<=7;j++){
    let z=1.96+j*.30,l=z*Math.tan(pi/8);
    block(f,m,0,21.279,z,2*l,.012,.018);
   }
   for(let j=-3;j<=3;j++){
    let o=block(f,m,j*.313,21.28,3.17,.017,.013,2.38);o.rotation.y=j*.096;
   }
 }
}
function replica8(){
 const p=group(scene),bronce=mat('#82613b',{metalness:.26,roughness:.5}),hierro=mat('#413531');
 p.position.set(2455.5,H(2455.5,1212),1212);p.rotation.y=.112;
 let profile=[[.21,28.01],[.41,27.94],[.49,27.78],[.51,27.45],[.56,27.20],[.628,27.04],[.74,26.92],[.75,26.82],[.66,26.82],[.54,27.01],[.39,27.60],[.22,27.85]];
 mesh(p,new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),40),bronce);
 for(let [r,y] of [[.498,27.72],[.524,27.40],[.63,27.04],[.739,26.91]])mesh(p,new T.TorusGeometry(r,.018,6,40),bronce,0,y,0).rotation.x=pi/2;
 block(p,hierro,0,28.16,0,2.94,.26,.33);
 drum(p,hierro,.052,.059,1.39,0,27.31,0,10);bead(p,hierro,0,26.65,0,.117);
 return compact(p);
}
// Sección explicativa, aislada de la ciudad y sin reclamar una restitución de las bóvedas.
function corte8(){
 const p=group(scene),tierra=mat('#b36840'),fondo=mat('#763a2d'),cal=mat('#ecd6ae'),corte=mat('#f2b579'),metal=mat('#714629');
 const {radio:R,terraza:H,adarve:A,ladoNucleo:s,sala,espesor}=arquitectura8;
 const ap=R*Math.cos(pi/8),inner=ap-espesor;
 function mitad(low,high,ext,r0,m){
   let a=new T.Shape();
   const xy=(r,i)=>[Math.cos(i*pi/8)*r,Math.sin(i*pi/8)*r];
   a.moveTo(ext*Math.cos(pi/8),0);
   for(let i=1;i<8;i+=2)a.lineTo(...xy(ext,i));
   a.lineTo(-ext*Math.cos(pi/8),0);
   if(r0>0){a.lineTo(-r0*Math.cos(pi/8),0);for(let i=7;i>0;i-=2)a.lineTo(...xy(r0,i));a.lineTo(r0*Math.cos(pi/8),0)}
   a.closePath();
   let g=new T.ExtrudeGeometry(a,{depth:high-low,bevelEnabled:false});g.rotateX(-pi/2);mesh(p,g,m,0,low,0)
 }
 block(p,tierra,0,.35,-2.5,10,.70,5);
 mitad(.7,A,R,0,tierra);mitad(A,H,R,inner/Math.cos(pi/8),cal);
 for(let alt of [A,A+(H-A)/2]){
   let alto=(H-A)/2;
   mitad(alt+alto-.22,alt+alto,R,0,corte);
   for(let j of [-1,1]){
     block(p,tierra,j*(s+sala)/4,alt+alto/2,-s/4,(s-sala)/2,alto,s/2);
     let w=inner-s/2,xx=j*(s/2+w/2);
     arch(p,cal,xx,alt,-.16,w,alto-.16,.32,w-.11,alto-.35);
     block(p,fondo,j*inner,alt+1.31,-.87,.05,1,.2);
   }
   block(p,cal,0,alt+alto/2,-(s+sala)/4,sala,alto,(s-sala)/2);
   arch(p,corte,0,alt,-.12,sala+.02,alto-.1,.22,sala,alto-.41);
 }
 for(let i=0;i<7;i++)block(p,metal,-ap-1.6+i*.43,13.1+i*.217,-.68,.46,.13,1.36);
 block(p,tierra,0,H+1.1,-.77,3.05,2.2,1.53);
 for(let i of [-1,1])block(p,tierra,i*1.32,25.9,-.72,.42,5.51,1.42);
 arch(p,tierra,0,23.33,-.74,3.06,5.81,1.47,1.83,5.28);
 block(p,corte,0,29.32,-.81,3.54,.36,1.62);
 for(let i of [-1,1])for(let n=0;n<3;n++)block(p,tierra,i*(2.5+n*.93),H+.89,-.42,.58,1.78,.84);
 return compact(p)
}
function tejas8(root,x,y,z,width,depth,rot,along=false){
 // Relieve próximo del faldón. El paso es gráfico.
 const p=group(root);p.position.set(x,y,z);
 if(along){p.rotation.z=rot}else p.rotation.x=rot;
 let n=Math.max(2,Math.round(width/.265));
 for(let j=0;j<n;j++){
    let a=(j+.5-n/2)*width/n;
    let o=drum(p,j%4?roofc:teja8,.071,.089,depth,along?0:a,.118,along?a:0,6);
    if(along)o.rotation.z=pi/2;else o.rotation.x=pi/2;
 }
}
const teja8=mat('#cd8159');
function galeria8(m,oscuro){
 // Proporciones en el plano D313_42. Longitud total y fondo de la v7, aún provisionales.
 const cortes=[0,139,254,362,463,598,743],a=cortes.map(v=>(v/743-.5)*23.9);
 for(let i=0;i<6;i++){
   let w=a[i+1]-a[i],x=(a[i]+a[i+1])/2;
   arch(m,cream,x,0,0,w,5.41,.63,w-.44,4.92);
   for(let j of [-1,1])block(m,stuc,x+j*(w/2-.11),2.71,.03,.20,.16,.76);
 }
 for(let j=-2;j<=2;j++){
   let x=j*4.74;
   block(m,oscuro,x,-3.39,.24,1.63,3.28,.18);
   for(let k=-3;k<=3;k++)block(m,gray,x+k*.21,-3.38,.36,.045,3.4,.079)
 }
}
function carpinteria8(m,x,idx){
 let wood=idx%3===0?opening:darkc;
 for(let side of [-1,1]){
  let xx=x+.38*side;
  block(m,wood,xx,1.4,-2.59,.73,2.74,.07);
  block(m,glassc,xx,1.83,-2.541,.61,1.56,.03);
  for(let n=0;n<3;n++)block(m,gray,xx,1.23+n*.48,-2.519,.64,.035,.038);
  block(m,stuc,xx,.48,-2.551,.55,.59,.02);
  block(m,wood,xx,.48,-2.518,.46,.50,.048);
  block(m,iron7,x+.077*side,1.08,-2.464,.038,.27,.078);
 }
 block(m,stuc,x,.033,-2.5,1.75,.084,.64);
}


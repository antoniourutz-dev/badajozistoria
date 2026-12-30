'use strict';
const el=id=>document.getElementById(id);
const capas=Array.from(document.querySelectorAll('.pieza'));
const botones=Array.from(document.querySelectorAll('.selector a'));
const svg=el('corte');
let seleccion=1,aislar=false;
// Coordenadas para la lectura, en unidades de pantalla. Orden relativo, sin escala métrica.
const norte=[
 [0,1,1,8,7,10,9,10],[0,.66,44,51,48,53,47,45],[0,.66,78,86,86,78,81,76],
 [0,.66,113,116,112,119,114,116],[0,.66,140,144,141,139,145,143],
 [0,.66,176,174,178,171,181,176],[0,.66,219,218,214,220,218,209],
 [0,.66,244,249,245,251,245,252],[0,.66,261,265,267,276,283,290]
];
const este=[
 [0,1,1,2,-1,-5,-9,-12],[0,1,44,46,43,36,32,28],[0,1,78,80,74,71,68,60],
 [0,.76,113,110,111,113,104,97],[0,.76,140,149,137,142,128,119],
 [0,.61,176,179,164,162,159,153],[0,.42,219,216,215,215,210,212],
 [0,.42,244,250,247,247,241,239]
];
const tintes=['#bf7848','#c3985d','#ddbd7b','#9d482e','#d69e68','#baa166','#856450','#b99171'];
function nivel(linea,d){
 const u=Math.min(1,d/linea[1])*(linea.length-3),i=Math.min(Math.floor(u),linea.length-4);
 return linea[i+2]+(u-i)*(linea[i+3]-linea[i+2])
}
function escena(){
 const rad=Number(el('giro').value)*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad);
 const k=Math.min(380,460/(c+s)),ox=270+(c-s)*k/2;
 const f=(v)=>Math.round(v*10)/10;
 let dibujo='<defs><pattern id="tierra" width="53" height="43" patternUnits="userSpaceOnUse">';
 let semilla=163;
 function azar(){semilla=(semilla*16807)%2147483647;return semilla/2147483647}
 for(let i=0;i<42;i++){
  dibujo+='<ellipse cx="'+f(azar()*53)+'" cy="'+f(azar()*43)+'" rx="'+f(.4+azar()*2.2)+'" ry="'+f(.2+azar()*1.1)+'" fill="'+(i%3?'#3d2316':'#fffad9')+'" opacity="'+f(.15+azar()*.33)+'"/>'
 }
 dibujo+='</pattern></defs>';
 function lado(datos,dx,dz,etiqueta,rot){
  if(Math.abs(dx)<4)return;
  const pos=(u,y)=>[f(ox+u*dx),f(36+u*dz+y)];
  const eje=pos(.52,nivel(datos[0],.52)-14);
  if(Math.abs(dx)>100)dibujo+='<text x="'+eje[0]+'" y="'+eje[1]+'" text-anchor="middle" fill="#d2dfc6" font-weight="bold" letter-spacing="3" font-size="13" transform="rotate('+rot+' '+eje.join(' ')+')">'+etiqueta+'</text>';
  for(let n=datos.length-1;n>0;n--){
   const superior=datos[n-1],inferior=datos[n],ancho=inferior[1],activo=n===seleccion;
   const puntos=[];
   for(let j=0;j<=14;j++)puntos.push(pos(ancho*j/14,nivel(superior,ancho*j/14)));
   for(let j=14;j>=0;j--)puntos.push(pos(ancho*j/14,nivel(inferior,ancho*j/14)));
   const d='M'+puntos.join('L')+'Z';
   dibujo+='<g data-capa="'+n+'" opacity="'+(aislar&&!activo ? .065 : 1)+'"><path class="capaf" d="'+d+'" fill="'+(activo?'#ffcd78':tintes[n-1])+'" stroke="'+(activo?'#ffefc0':'#382e22')+'" stroke-width="'+(activo?2:1)+'"/>';
   if(dx>0)dibujo+='<path d="'+d+'" fill="#411607" opacity=".21"/>';
   dibujo+='<path d="'+d+'" fill="url(#tierra)"/>';
   const u=ancho*.77,pt=pos(u,(nivel(inferior,u)+nivel(superior,u))/2);
   if(Math.abs(dx*ancho)>54&&(dx<0||c<.31)){
    dibujo+='<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="11.8" fill="'+(activo?'#fff9e6':'#34291f')+'"/><text x="'+pt[0]+'" y="'+(pt[1]+4.8)+'" text-anchor="middle" fill="'+(activo?'#772c0d':'#fff8df')+'" font-size="14" font-weight="bold">'+n+'</text>'
   }
   dibujo+='</g>'
  }
 }
 lado(norte,-c*k,s*84,'NORTE',-Math.atan2(s*84,c*k)*180/Math.PI);
 lado(este,s*k,c*84,'ESTE',Math.atan2(c*84,s*k)*180/Math.PI);
 if(seleccion===8&&c<.18)dibujo+='<text x="270" y="350" fill="#fff9de" font-size="16" text-anchor="middle">La capa 8 se aprecia en el perfil norte</text>';
 svg.innerHTML=dibujo;
 el('local').textContent='Capa '+seleccion+' de 8';
}
function actualizar(){
 if(location.hash==='#criterio'&&el('criterio').open)return;
 const m=location.hash.match(/^#capa([1-8])$/);
 seleccion=m?Number(m[1]):1;
 capas.forEach((v,i)=>{v.hidden=i+1!==seleccion});
 botones.forEach((a,i)=>{if(i+1===seleccion)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')});
 el('anterior').disabled=seleccion===1;el('siguiente').disabled=seleccion===8;
 if(seleccion===8&&Number(el('giro').value)>68)el('giro').value=35;
 escena()
}
function elegir(n){
 if(n<1||n>8)return;
 history.pushState(null,'','#capa'+n);actualizar()
}
botones.forEach((a,i)=>a.onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();elegir(i+1)}});
el('anterior').onclick=()=>elegir(seleccion-1);
el('siguiente').onclick=()=>elegir(seleccion+1);
el('solo').onclick=()=>{aislar=!aislar;el('solo').setAttribute('aria-pressed',String(aislar));el('solo').textContent=aislar?'Ver conjunto':'Aislar capa';escena()};
el('giro').oninput=escena;
let arrastre;
svg.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 svg.setPointerCapture(e.pointerId);
 arrastre={x:e.clientX,g:Number(el('giro').value),n:Number(e.target.closest('[data-capa]')?.dataset.capa),movido:false}
};
svg.onpointermove=e=>{
 if(!arrastre||!e.isPrimary)return;
 const d=e.clientX-arrastre.x;
 if(Math.abs(d)<5&&!arrastre.movido)return;
 arrastre.movido=true;el('giro').value=Math.round(arrastre.g-d*104/svg.clientWidth);escena()
};
svg.onpointerup=e=>{
 if(!arrastre||!e.isPrimary)return;
 if(!arrastre.movido&&arrastre.n)elegir(arrastre.n);
 arrastre=null
};
svg.onpointercancel=()=>{arrastre=null};
window.addEventListener('popstate',actualizar);
window.addEventListener('hashchange',()=>{if(location.hash==='#criterio')el('criterio').open=true;else actualizar()});
el('criterio').addEventListener('toggle',()=>{if(el('criterio').open)el('criterio').scrollIntoView({block:'nearest'})});
document.querySelector('a[href="#criterio"]').addEventListener('click',()=>{el('criterio').open=true});
if(location.hash==='#criterio')el('criterio').open=true;
actualizar();
if(location.hash.startsWith('#capa')){
 if(matchMedia('(max-width:820px)').matches)requestAnimationFrame(()=>document.querySelector('.mesa').scrollIntoView({block:'start'}));
 else window.scrollTo(0,0)
}

/* Distancia, alas, descenso rápido y cruce de celdas, sin GPU. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const motor=fs.readFileSync(path.join(__dirname,'../dist/obstaculos20.js'),'utf8');
const o=Function('ground7',motor+';return obstaculos20')(()=>0);
o.barra('Tirante',-90,81,12,70,1,12,.11);
for(let x=-90;x<=70;x+=.5){
 const y=81-(x+90)/2;
 assert.equal(o.choque(x,y,12),'Tirante');
 assert.equal(o.choque(x,y,13.21),'Tirante');
 assert.equal(o.choque(x,y,13.52),'');
 assert.equal(o.despeje(x,.0+12,.466,120),'Tirante')
}
assert.equal(o.despeje(-80,12,.466,40),'');
assert.equal(o.choque(-10,36,12),'');
o.copa({x:0,y:8,z:-.05},{x:3,y:4,z:3});
o.barra('Tronco',0,0,-.05,0,6,-.05,.26);
assert.equal(o.choque(-3,7,-.05),'Copa');
assert.equal(o.choque(0,2,0),'Tronco');
assert.equal(o.choque(2.4,1.9,0),'');
assert.equal(o.despeje(2.4,0,.466,9),'Copa');
assert.equal(o.peaton(3,0,-5,0),true);
assert.equal(o.peaton(3,1,-5,0),false);
o.barra('Banco',6,.48,5,7.53,.48,5,.3);
o.barra('Farola',12,0,2,12,6,2,.2);
assert.equal(o.peaton(3,5,6,0),true);
assert.equal(o.peaton(0,2,19,0),true);
assert.equal(o.choque(11.9,3,2),'Farola');
assert.equal(o.choque(12.1,3,2),'Farola');
assert.equal(o.choque(12.1,8,2),'');
assert.equal(o.choque(6.6,.47,5),'Banco');
assert.equal(o.choque(6.6,2,5),'');
console.log('Tirante, descenso, copas, troncos, banco, farola y márgenes comprobados')

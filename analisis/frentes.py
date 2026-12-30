"""Ejes de OSM y contornos catastrales simplificados. Solo candidatos para representación. Requiere ejecutar preparar.py antes."""
import json,gzip,math
from pathlib import Path
import shapely as sh
import numpy as np
from cruzar import cuerpos,RAIZ
from collections import Counter

roads=json.loads((RAIZ/'dist/data/ribera.json').read_text())['roads']
segments=[];ways=[]
for sid,k,w,name,points in roads:
    for a,b in zip(points,points[1:]):
        if math.dist(a,b)<.45:continue
        ways.append((sid,k,w,name))
        segments.append(sh.LineString([a,b]))
red=sh.STRtree(segments)
caras=[];huellas=[]
for c,r in cuerpos():
    if not (-420<c['esteDm']/10<3850 and -100<c['surDm']/10<3300):continue
    i=c['clave']
    poly=sh.Polygon(r[0],r[1:])
    if not poly.is_valid:poly=sh.make_valid(poly)
    huellas.append(poly)
    if c['metodo'] in [2,3,4,5] or (60296<=i<=60329) or c['plantas']>12:continue
    p=r[0]
    for (x,z),(a,b) in zip(p,np.roll(p,-1,axis=0)):
        length=math.hypot(a-x,b-z)
        if length<1.6 or length>65:continue
        caras.append([x,z,a,b,c['cotaDm']+c['altoDm'],c['plantas'],i,c['edificio'],len(huellas)-1])
ciudad=sh.STRtree(huellas)
cara=np.array(caras)
mx=(cara[:,0]+cara[:,2])/2;mz=(cara[:,1]+cara[:,3])/2
ii,jj=red.query_nearest(sh.points(mx,mz),max_distance=16,all_matches=False)
out=[];aceptados=set()
for k,index in zip(ii,jj):
    if k in aceptados:continue
    x,z,a,b,top,f,i,ed,p=caras[k];sid,t,w,name=ways[index]
    ln=segments[index];pt=sh.Point(mx[k],mz[k])
    q=ln.interpolate(ln.project(pt))
    dx,dz=q.x-pt.x,q.y-pt.y
    d=math.hypot(dx,dz);l=math.hypot(a-x,b-z)
    if d>max(6,w*.5+4) or d<1.1 or abs((a-x)*dx+(b-z)*dz)>.57*l*d:continue
    # El eje X local sigue la pared, y el Z positivo mira hacia la vía.
    if dx*(z-b)+dz*(a-x)<0:x,a=a,x;z,b=b,z
    u=(z-b)/l;v=(a-x)/l
    if len(ciudad.query(sh.LineString([(pt.x+.19*u,pt.y+.19*v),q]),predicate='intersects')):continue
    if any(len(ciudad.query(sh.Point(x+r*(a-x)+.32*u,z+r*(b-z)+.32*v),predicate='intersects')) for r in [.17,.83]):continue
    out.append([round(x*10),round(z*10),round(a*10),round(b*10),top,f,i,ed,t,sid])
    aceptados.add(k)
print('Frentes orientativos',len(out),'edificios',len(set(r[7] for r in out)),Counter(r[-1] for r in out).most_common(10),flush=True)
for sid in [688208095,96634753,96634404,96634523,685807083,609254624,688208094,1222649331]:
    camino=sh.LineString(next(rr[4] for rr in roads if rr[0]==sid))
    print(sid,round(camino.length,1),'intersecciones',len(ciudad.query(camino.buffer(.38),predicate='intersects')),'frentes',sum(r[-1]==sid for r in out))
(RAIZ/'analisis/frentes.json.gz').write_bytes(gzip.compress(json.dumps(out,separators=(',',':')).encode(),mtime=0))

"""Superficie de San Juan en su contorno real. SHAPELY >=2.1, rasterio, numpy, pyproj.
Primero python3 preparar.py. Después python3 analisis/catedral.py ciudad.tif
El TIFF es el mismo que usa cruzar.py. El resultado se distribuye precalculado.
"""
from cruzar import cuerpos, SHA, RAIZ, FUENTE
import sys,json,hashlib,rasterio,shapely
from pyproj import Transformer
import numpy as np
from pathlib import Path
from shapely import Polygon,box

def calcular(archivo):
    assert hashlib.sha256(Path(archivo).read_bytes()).hexdigest()==SHA
    c,r=next((m,r) for m,r in cuerpos() if m['clave']==58239)
    assert c['edificio']==14297 and len(r)==2
    origen=r[0][18]
    u=r[0][19]-origen
    assert np.allclose(origen,[2225.3,1520.5]) and np.allclose(u,[21.6,27.5])
    u/=np.linalg.norm(u)
    ejes=np.array([u,[u[1],-u[0]]])
    a,b=[(v-origen)@ejes.T for v in r]
    p=Polygon(a,[b])
    assert p.is_valid
    ida=Transformer.from_crs(25829,25830,always_xy=True)
    vuelta=Transformer.from_crs(25830,25829,always_xy=True)
    E,N=ida.transform(r[0][:,0]+673852,4306756-r[0][:,1])
    with rasterio.open(archivo) as ds:
        assert ds.crs.to_epsg()==3042
        ventana=rasterio.windows.from_bounds(min(E)-5,min(N)-5,max(E)+5,max(N)+5,ds.transform).round_offsets().round_lengths()
        z=ds.read(1,window=ventana).ravel()
        j,i=np.indices((ventana.height,ventana.width)).reshape(2,-1)
        x,y=ds.window_transform(ventana)*(i+.5,j+.5)
    X,Y=vuelta.transform(x,y)
    pts=(np.column_stack([X-673852,4306756-Y])-origen)@ejes.T
    dentro=shapely.contains_xy(p,*pts.T)
    margen=shapely.distance(p.boundary,shapely.points(pts))>=1.25
    zona=(pts[:,0]<=11)&(pts[:,1]<=10.8)
    usar=dentro&margen&~zona&(z>=8)&(z<=20)
    # La torre se excluye del ajuste. Los límites son criterios de representación del tejado.
    muestras=pts[usar]
    alturas=z[usar].astype('float64')
    def predecir(xy,quitar=None):
        d2=np.sum((muestras-xy)**2,axis=1)
        if quitar is not None:d2[quitar]=np.inf
        idx=np.argsort(d2)[:4]
        return np.average(alturas[idx],weights=1/np.maximum(d2[idx],.001)),float(np.sqrt(d2[idx[0]]))
    errores=[abs(h-predecir(pt,i)[0]) for i,(pt,h) in enumerate(zip(muestras,alturas))]
    idx={};nodos=[];caras=[];bordes=[];distancias=[]
    def indice(xy):
        k=tuple(np.round(xy,5))
        if k not in idx:
            h,d=predecir(xy)
            distancias.append(d)
            idx[k]=len(nodos)
            nodos.append([round(xy[0],3),round(xy[1],3),round(h,2)])
        return idx[k]
    casco=p.difference(box(-1,-1,10.96,10.76))
    area=0
    for i in range(-1,27):
        for j in range(-1,29):
            corte=shapely.intersection(casco,box(3*i,3*j,3*i+3,3*j+3),grid_size=.00001)
            if corte.area<1e-6:continue
            for tri in shapely.constrained_delaunay_triangles(corte).geoms:
                caras.append([indice(q) for q in list(tri.exterior.coords)[:-1]])
                area+=tri.area
            for linea in shapely.get_parts(shapely.intersection(casco.boundary,box(3*i,3*j,3*i+3,3*j+3),grid_size=.00001)):
                puntos=list(linea.coords)
                for q,v in zip(puntos,puntos[1:]):
                    par=sorted([indice(q),indice(v)])
                    if par not in bordes:bordes.append(par)
    assert abs(casco.area-area)<.01
    # Control de continuidad, incluidas las aristas del patio.
    from collections import Counter
    lados=Counter(tuple(sorted((a,b))) for t in caras for a,b in zip(t,t[1:]+t[:1]))
    assert max(lados.values())==2 and {k for k,v in lados.items() if v==1}==set(map(tuple,bordes))
    torre=dentro&zona&(z>0)
    halo=(~dentro)&(z>=20)&(shapely.distance(box(0,0,11,10.8),shapely.points(pts))<=4)
    resumen=dict(huella=58239,area=round(p.area,2),fuera=int(sum(halo)),picoExterior=int(max(z[halo])),celdas=int(sum(dentro)),positivas=int(sum(dentro&(z>0))),tejado=len(muestras),
                 torre=int(sum(torre)),maxTorre=int(max(z[torre])),interioresTorre=int(sum(torre&margen)),maxInterior=int(max(z[torre&margen])),
                 ema=round(float(np.mean(errores)),2),p90=round(float(np.percentile(errores,90)),2),maxDist=round(max(distancias),2))
    print(resumen,len(nodos),len(caras))
    return dict(resumen=resumen,origen=origen.tolist(),techo=nodos,caras=caras,bordes=bordes,
                medidas=[[round(u,2),round(d,2),int(h),int(s)] for (u,d),h,s,ok in zip(pts,z,usar,dentro) if ok and h>0],
                fuera=[[round(u,2),round(d,2),int(h)] for (u,d),h in zip(pts[halo],z[halo])],wcs=FUENTE,sha256=SHA)
if __name__=='__main__':
    (RAIZ/'web'/'cotas14.json').write_text(json.dumps(calcular(sys.argv[1]),separators=(',',':'))+'\n','utf-8')

"""Cruce reproducible sobre el GLB original. Requiere numpy, pyproj, shapely 2 y rasterio.
python3 analisis/cruzar.py /ruta/ciudad.tif /ruta/salida.json.gz
"""
from pathlib import Path
import numpy as np
from pyproj import Transformer
import shapely
from shapely import Polygon
import json,sys,struct,gzip,hashlib,rasterio
from collections import Counter

RAIZ=Path(__file__).resolve().parents[1]
FUENTE='https://wcs-mds.idee.es/mds?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=mdsn_e025&SUBSET=x(153000,159000)&SUBSET=y(4307000,4313500)&FORMAT=image/tiff'
SHA='3e98360cd00115f67f19a2c9b3f68aa67e60bea38dd012686e28b956b4d4cdfe'
def cuerpos():
    for path in sorted((RAIZ/'dist/data/teselas').glob('*.glb')):
        b=path.read_bytes()
        n=struct.unpack_from('<I',b,12)[0]
        g=json.loads(b[20:20+n])
        def arr(i,kind='<i4'):
            v=g['bufferViews'][i]
            return np.frombuffer(b,dtype=kind,count=v['byteLength']//4,offset=n+28+v['byteOffset'])
        meta=g['extensions']['EXT_structural_metadata']['propertyTables'][0]
        campos={k:arr(o['values']) for k,o in meta['properties'].items()}
        p=arr(0,'<f4').reshape(-1,3)
        f=arr(2,'<f4')
        limites=np.r_[0,np.flatnonzero(np.diff(f))+1,len(f)]
        for j,(a,b) in enumerate(zip(limites,limites[1:])):
            assert f[a]==j and (b-a)%5==0
            caras=p[a+(b-a)//5:b].reshape(-1,4,3)
            puntos=caras[:,0,::2].astype(float).round(1)
            if not (-1100<puntos[0,0]<5800 and -1200<puntos[0,1]<6000):continue
            cortes=np.flatnonzero((caras[:-1,1,::2]!=caras[1:,0,::2]).any(axis=1))+1
            r=np.split(puntos,cortes) if len(cortes) else [puntos]
            yield {k:int(v[j]) for k,v in campos.items()},r
def evaluar(archivo):
    assert hashlib.sha256(Path(archivo).read_bytes()).hexdigest()==SHA, 'Ha cambiado la fuente. Revisar la entrega.'
    with rasterio.open(archivo) as ds:
        assert ds.crs.to_epsg()==3042
        a=ds.read(1);m=ds.transform
    # Ejes métricos E,N del TIFF (huso 30). Se conservan las celdas independientes, sin interpolar.
    trans=Transformer.from_crs(25829,25830,always_xy=True)
    vuelta=Transformer.from_crs(25830,25829,always_xy=True)
    datos={};central=set();edificios={};previos={}
    for c,r in cuerpos():
        i=c['clave']; k=0 if c['metodo']==6 else c['metodo']; piso=c['plantas']
        x=c['esteDm']/10; z=c['surDm']/10
        es_centro=1480<=x<=2780 and 885<=z<=1900
        if es_centro: central.add(i)
        xx,yy=trans.transform(r[0][:,0]+673852,4306756-r[0][:,1])
        u=(xx-m.c)/m.a; v=(yy-m.f)/m.e
        if min(u)<0 or min(v)<0 or max(u)>=a.shape[1] or max(v)>=a.shape[0]:
            assert not es_centro
            continue
        edificios[i]=c['edificio'];previos[i]=k
        poly=Polygon(r[0],r[1:])
        if not poly.is_valid:poly=shapely.make_valid(poly)
        j0,j1=int(min(u)),int(max(u))+1
        k0,k1=int(min(v)),int(max(v))+1
        j=np.arange(j0,j1)+.5;l=np.arange(k0,k1)+.5
        xs,ys=np.meshgrid(m.a*j+m.c,m.e*l+m.f)
        X,N=vuelta.transform(xs.ravel().tolist(),ys.ravel().tolist())
        X=np.array(X)-673852; Z=4306756-np.array(N)
        inside=shapely.contains_xy(poly,X,Z)
        inner=inside & (shapely.distance(poly.boundary,shapely.points(X,Z))>=1.25)
        h=a[k0:k1,j0:j1].ravel()
        mask=inner&(h>0)
        vals=h[mask].astype('float64')
        n=int(inside.sum()); d=int(inner.sum()); t=len(vals)
        med=0;iqr=0;plane=[]
        if t:
            q1,med,q3=np.percentile(vals,[25,50,75]);iqr=round(10*(q3-q1))
        if k>=2 or 60296<=i<=60329:code=5
        elif k==1:code=4
        elif d<3:code=1
        elif t<3 or t<.7*d:code=2
        elif iqr>20 or not 1.95<=med/piso<=4.85 or med<2.5:code=3
        else:
            code=0
            # Solo se propone un faldón si predice también las muestras dejadas fuera.
            if t>=10 and 1<=np.ptp(vals)<=5 and np.ptp(vals)>1:
                P=np.column_stack([X[mask]-x,Z[mask]-z,np.ones(t)])
                if np.linalg.cond(P)<45:
                    coeff=np.linalg.lstsq(P,vals,rcond=None)[0]
                    slope=np.linalg.norm(coeff[:2])
                    if .085<=slope<=.60:
                        fit=P@coeff
                        leverage=np.sum(np.linalg.qr(P)[0]**2,axis=1)
                        rmse=np.sqrt(np.mean(((fit-vals)/np.maximum(.00001,1-leverage))**2))
                        extremos=(r[0]-[x,z])@coeff[:2]+coeff[2]
                        if (rmse<=.55 and rmse<=.68*np.std(vals) and min(extremos)>=max(2.3,min(vals)-1.0)
                            and max(extremos)<=max(vals)+1.0 and abs(coeff[2]-med)<1.5):
                            plane=[round(coeff[0]*1000),round(coeff[1]*1000),round(coeff[2]*10),round(rmse*100)]
        datos[i]=[code,n,d,t,round(med*10),iqr]+plane
    return datos,central,edificios,previos

if __name__=='__main__':
    data,central,bld,prev=evaluar(sys.argv[1])
    for scope in [central,data]:
        print(len(scope),'edificios',len(set(bld[i] for i in scope)),Counter(data[i][0] for i in scope),
              'con plano',sum(len(data[i])>6 for i in scope),'válidos',sum(data[i][3]>0 for i in scope),
              'sondeo',sum(prev[i]==1 for i in scope),'nuevos edificios con apoyo',len(set(bld[i] for i in scope if data[i][0]==0 or prev[i]==1)))
    out=json.dumps(data,sort_keys=True,separators=(',',':')).encode()
    Path(sys.argv[2]).write_bytes(gzip.compress(out,compresslevel=9,mtime=0))

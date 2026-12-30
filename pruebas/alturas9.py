"""Contraste independiente de la salida GLB, el plano central y la tabla de alturas."""
from collections import Counter
import csv,json,struct
from pathlib import Path
import numpy as np

ruta=Path(__file__).resolve().parents[1]/'dist/data'
with (ruta/'casco.csv').open(encoding='utf-8-sig',newline='') as f:
    filas=list(csv.DictReader(f,delimiter=';'))
centro={int(r['cuerpo']):r for r in filas}
assert len(centro)==len(filas)==6028
assert len({r['edificio'] for r in filas})==1879
assert len({r['edificio'] for r in filas if r['metodo'] in ('malla','sondeo')})==1322
total=Counter(r['metodo'] for r in filas)
assert total['malla']==1419 and total['sondeo']==382 and total['plantas']==4222
assert sum(int(r['inclinada']) for r in filas)==10
malla,dudas=json.loads((ruta/'malla.json').read_text())
assert len(malla)==53005 and len(dudas)==12
assert sum(r[0]==0 for r in malla.values())==10817
assert sum(len(r)>6 and r[0]==0 for r in malla.values())==80
frentes=json.loads((ruta/'frentes.json').read_text())
assert len(frentes)==7968 and len({r[7] for r in frentes})==4714
claves=set()
teselas=set()
def revisar(nodo):
    caja=nodo['boundingVolume']['box']
    limites=caja[2]-caja[11],caja[2]+caja[11]
    for hijo in nodo.get('children',[]):
        inferior,superior=revisar(hijo)
        assert limites[0]-.0001<=inferior<=superior<=limites[1]+.0001
    if 'content' not in nodo:return limites
    archivo=ruta/nodo['content']['uri']
    teselas.add(archivo)
    b=archivo.read_bytes()
    magic,version,size,n=struct.unpack_from('<4sIII',b)
    assert magic==b'glTF' and version==2 and size==len(b)
    doc=json.loads(b[20:20+n])
    def ver(i,t='<i4'):
        a=doc['bufferViews'][i]
        return np.frombuffer(b,dtype=t,count=a['byteLength']//4,offset=n+28+a['byteOffset'])
    xyz=ver(0,'<f4').reshape(-1,3)
    assert np.isfinite(xyz).all()
    assert limites[0]<=xyz[:,1].min()<=xyz[:,1].max()<=limites[1]
    campos=doc['extensions']['EXT_structural_metadata']['propertyTables'][0]['properties']
    f={k:ver(v['values']) for k,v in campos.items()}
    for j,c in enumerate(f['clave']):
        assert c not in claves
        claves.add(c)
        r=malla.get(str(c))
        if f['metodo'][j]==6:
            assert r[0]==0 and r[3]>=3 and r[3]>=.7*r[2] and str(c) not in dudas
            assert f['altoDm'][j]==(r[8] if len(r)>6 else r[4])
        else:
            assert not r or r[0]!=0
        if c in centro:
            a=centro[c]
            assert a['contraste']==dudas.get(str(c),'')
            assert int(a['edificio'])==f['edificio'][j]
            assert abs(float(a['altura_3D_m'])*10-f['altoDm'][j])<.001
            assert a['metodo']==['plantas','sondeo','torre','Galera','torreón','puerta','malla'][f['metodo'][j]]
    return limites
revisar(json.loads((ruta/'tileset.json').read_text())['root'])
assert len(teselas)==344 and len(claves)==86629 and centro.keys()<=claves
print('Teselas',len(teselas),'partes',len(claves),'métodos del sector central',total)

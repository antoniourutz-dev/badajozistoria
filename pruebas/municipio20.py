"""Reproduce el cruce editorial a partir del PDF municipal original.
Uso desde la raíz después de preparar.py, con pdftotext en PATH.
python3 pruebas/municipio20.py /ruta/al/callejero_2020.pdf
"""
import sys,json,re,unicodedata,hashlib,subprocess
from pathlib import Path
from collections import defaultdict

def normal(nombre):
    n=''.join(c for c in unicodedata.normalize("NFD",nombre.replace("Ñ","%"))
              if not unicodedata.combining(c)).replace("%","Ñ")
    return " ".join(re.sub(r'[^A-Z0-9Ñ]',' ',n).split())

def clave(n):
    m=re.match(r'(.+?) ?\(([^()]+)\)$',n)
    return (normal(m[1].strip()),normal(m[2])) if m else (normal(n),'')

def sin_articulos(k):
    t,p=k
    return (' '.join(x for x in t.split() if x not in ['DE','LA','LAS','DEL','EL','LOS']),p)

def extraer(ruta):
    if hashlib.sha256(ruta.read_bytes()).hexdigest()!='5a087ba26caeca2b2d0758c593687df07cdf1aeca911eae281095018d41a9b71':
        raise ValueError('Ha cambiado el documento. Revisar la edición, columnas y paginación.')
    paginas=subprocess.check_output(['pdftotext','-layout',str(ruta),'-']).decode().split('\f')
    p=[]
    for i,page in enumerate(paginas[:48]):
        assert page.strip().split()[-1]==str(163+i)
        for l in page.splitlines():
            m=re.match(r'\s*(\d{3,5})\s+[0-9SC]+\s+([A-ZÑ]{2})\s+(.*)',l)
            if not m:continue
            u=re.split('  +',m[3])
            assert len(u)<=2
            n=m[2]+' '+u[0]+(' ('+u[1]+')' if len(u)>1 else '')
            p.append((n,m[1],i+1))
    assert len(p)==1565
    return p

def verificar(p):
    raiz=Path(__file__).resolve().parents[1]
    datos=json.loads((raiz/'dist/data/calles.json').read_text('utf-8'))
    llaves=[clave(d[-1]) for d in datos]
    def indice(k):
        a,b=defaultdict(list),defaultdict(list)
        for i,n in enumerate(llaves):a[k(n)].append(i)
        for i,(n,co,pp) in enumerate(p):b[k(clave(n))].append(i)
        return {v[0]:b[t][0] for t,v in a.items() if len(v)==len(b[t])==1}
    exactas=indice(lambda a:a)
    aproximadas=indice(sin_articulos)
    filas=[]
    for i,h in sorted((aproximadas|exactas).items()):
        filas.append((i,p[h][1],p[h][2],int(i not in exactas)))
    assert len({f[1] for f in filas})==len(filas)
    resultado=''.join(f'{i} {k} {p} {a}\n' for i,k,p,a in filas)
    assert resultado==(raiz/'editorial/municipio20.txt').read_text('utf-8')
    print(len(exactas),'coincidencias normalizadas,',len(filas)-len(exactas),'con omisiones, códigos y páginas correctos')

if __name__=='__main__':verificar(extraer(Path(sys.argv[1])))

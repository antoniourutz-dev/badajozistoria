"""Verifica relaciones y enlaces locales de la edición ya compilada. Sin red."""
from pathlib import Path
from html.parser import HTMLParser
import re,json
from urllib.parse import urlparse
from collections import Counter
root=Path(__file__).resolve().parents[1]/'dist'
def leer(p):
    return json.loads((root/'data'/p).read_text('utf-8'))
datos=leer('fichas.json')
lugares=leer('lugares.json')
class Documento(HTMLParser):
    def __init__(self,nombre):
        super().__init__()
        self.ids=set()
        self.links=[]
        self.nombre=nombre
        html=(root/nombre).read_text('utf-8')
        assert '{{totalFichas}}' not in html
        self.feed(html)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:
            assert a['id'] not in self.ids,(self.nombre,a['id'])
            self.ids.add(a['id'])
        if 'href' in a:self.links.append(a['href'])
docs={p:Documento(p) for p in ['calle-a-calle.html','cronica.html','historia.html','lugares.html','subsuelo.html','catedral.html','data/lecturas.html']}
ids={v['id'] for v in lugares}
assert ids<=docs['lugares.html'].ids and len(ids)==len(lugares)
assert set(datos)<=docs['historia.html'].ids
assert {k for v in lugares for k in v['fichas']}==set(datos)
for k,v in datos.items():
    assert sorted(v['lugares'])==sorted(x['id'] for x in lugares if k in x['fichas'])
    assert len(v['fuentes'])==len(v['accesos'])
    assert all(len(s)==3 and s[1].startswith('https://') and s[0] and s[2] for s in v['fuentes'])
    assert all(x is None or x[1].startswith('https://') for x in v['accesos'])
for pagina,d in docs.items():
    if pagina.startswith('data/'):continue
    for target in d.links:
        url=urlparse(target)
        if url.scheme:
            assert url.scheme=='https'
            continue
        if url.path=='/':
            if url.query.startswith('lugar='):
                assert any(v['visor']==target for v in lugares),target
            continue
        doc=url.path or pagina
        assert (root/doc).is_file(),(pagina,target)
        if url.fragment:
            assert doc in docs and url.fragment in docs[doc].ids,(pagina,target)
codigo=(root/'historias10.js').read_text('utf-8')
rutas=json.JSONDecoder().raw_decode(codigo.split('const rutas13=')[1])[0]
assert set(rutas)==ids
escenas=json.JSONDecoder().raw_decode(codigo.split('const escenas18=')[1])[0]
assert len(escenas)==32 and escenas.keys()<=docs['cronica.html'].ids
assert len([a for a in docs['lugares.html'].links if a.startswith('cronica.html#')])==len(ids)
for v in lugares:
    titulo,punto=rutas[v['id']]
    assert titulo==v['lugar']
    if not punto:
        assert not v['visor']
        continue
    assert re.fullmatch(r'[pr](?:[0-9]|1[0-2])|b0|c[0-2]',punto)
    assert v['visor']=='/?lugar='+v['id']
print(len(lugares),'lugares,',len(datos),'fichas,',sum(bool(v['visor']) for v in lugares),'entradas al visor')
print(Counter(v['grado'] for v in datos.values()))
print('Enlaces, referencias y destinos locales OK')

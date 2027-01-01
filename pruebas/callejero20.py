"""Integridad del cruce y navegación del callejero en escritorio y móvil."""
import functools,http.server,threading,json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]/'dist'
def datos(n):return json.loads((base/'data'/(n+'.json')).read_text('utf-8'))
r=datos('callejero')['entradas']
fr=datos('frentes')
m=datos('frentes20')
claves={t['id'] for t in r}
assert len(claves)==len(r)==1640
assert sum('codigo' in a for a in r)==1592
assert sum('sanidad' in a for a in r)==87
assert sum(len(a.get('lozano',[])) for a in r)==79
assert sum('municipal' in a for a in r)==848
assert sum(len(a.get('placas',[])) for a in r)==51
assert len(m)==458
assert len({i for g in m.values() for i,*_ in g})==7866
relatos=(base/'calle-a-calle.html').read_text('utf-8')
for a in r:
    assert set(a.get('ver',[]))<=claves
    for slug,t in a.get('cuentos',[]):assert 'id="'+slug+'"' in relatos and t
    g=m.get(a['id'],[])
    assert a.get('frentes',0)==len(g)
    assert a.get('casas',0)==len({p[1] for p in g})
    for i,b,x,z,w in g:
        f=fr[i]
        assert b==f[7] and w>0
        assert .98<=((x-(f[0]+f[2])/20)**2+(z-(f[1]+f[3])/20)**2)**.5<=12.02
class Servidor(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Servidor,directory=str(base)))
threading.Thread(target=s.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(s.server_port)+'/callejero.html'
with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
    errores=[]
    p=br.new_page()
    p.set_default_timeout(10000)
    p.on('pageerror',lambda e:errores.append(str(e)))
    for ancho in [1280,390,320]:
        p.set_viewport_size(dict(width=ancho,height=871))
        p.goto(url)
        p.wait_for_selector('#ficha a[href="/?soledad=13"]')
        p.evaluate('document.fonts.ready')
        if os.getenv('CAPTURAS'):p.screenshot(path=os.path.join(os.getenv('CAPTURAS'),'indice'+str(ancho)+'.jpg'))
        for term,esperado in [('San Onofre','Menacho'),('sal vieja','Sepúlveda'),('pozo','Menacho'),('campo de San Francisco','Minayo'),('calle san juan','Calle San Juan'),('bÁrzenas','Afligidos'),('Rastro','Calle San Juan'),('Tenerías','Encarnación')]:
            p.fill('#q',term)
            assert esperado in p.inner_text('#resultados'),(term,p.inner_text('#resultados'))
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),ancho
        p.fill('#q','enestaciudadnohaytalrotulo')
        assert p.inner_text('h2')=='Sin coincidencias'
        p.fill('#q','')
        p.select_option('#filtro','pendiente')
        assert 'Pendiente de investigación' in p.inner_text('#ficha')
        p.click('#siguiente')
        p.locator('#resultados a').first.click()
        sel=p.inner_text('h2')
        p.reload()
        p.wait_for_selector('#ficha h2')
        assert p.inner_text('h2')==sel
        p.goto(url+'?id=755')
        p.wait_for_selector('#ficha a[href*="frente=0"]')
        assert '#page=169' in p.content() and '#page=340' in p.content()
        print('Índice, fuentes, navegación, filtros, búsqueda y enlaces',ancho)
    assert not errores,errores
    br.close()

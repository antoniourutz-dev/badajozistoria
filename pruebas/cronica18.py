"""Prueba la lectura, el buscador y las fuentes con Chromium, con y sin JavaScript."""
import os, json, threading, functools, http.server
from pathlib import Path
from playwright.sync_api import sync_playwright

base=Path(__file__).resolve().parents[1]/'dist'
datos=json.loads((base/'data/fichas.json').read_text('utf-8'))
assert len(datos)>=178 and len(datos['T5']['fuentes'])>=3

class Local(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass

remoto=os.environ.get('BASE')
if remoto:
    url=remoto.rstrip('/')+'/'
else:
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory=str(base)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url='http://127.0.0.1:'+str(server.server_port)+'/'
url+='cronica.html'

with sync_playwright() as pw:
    opciones={}
    if remoto and os.getenv('HTTPS_PROXY'):opciones['proxy']={'server':os.environ['HTTPS_PROXY']}
    br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--disable-dev-shm-usage'],**opciones)
    pg=br.new_page(viewport={'width':1360,'height':860})
    pg.set_default_timeout(50000 if remoto else 7000)
    errors=[]
    pg.on('pageerror',lambda error: errors.append(str(error)))
    ev=pg.evaluate
    def visitar(destino=''):
        pg.goto(url+destino)
        pg.wait_for_function("document.fonts.status==='loaded' && document.body.classList.contains('activo')")
        pg.wait_for_timeout(100)
    visitar()
    assert pg.locator('article').count()==8
    assert pg.locator('.escena').count()==32
    assert pg.locator('.pendiente').count()==1 and '1936' in pg.locator('.pendiente').inner_text()
    assert pg.locator('.tradicion').count()>=1
    assert pg.locator('.escena p').count()==pg.locator('.escena p .ref').count()==130
    assert ev("Array.from(document.querySelectorAll('figure img')).every(i=>i.alt&&i.hasAttribute('width')&&i.hasAttribute('height'))")
    assert ev("""[...document.querySelectorAll('a[href^="#"]')].every(a=>document.getElementById(a.hash.slice(1)))""")
    assert ev("""[...document.querySelectorAll('.ref')].every(a=>a.dataset.fichas.split(' ').every(k=>
       document.getElementById('nota-'+k)?.content.querySelector('li a[href^="https://"]')))""")
    notas=ev("""[...document.querySelectorAll('template')].map(t=>[t.id.slice(5),t.content.querySelectorAll('li a').length])""")
    assert len(notas)==143 and all(len(datos[k]['fuentes'])==n for k,n in notas)
    assert set(k for k in datos if k.startswith('V'))<=set(dict(notas))
    pg.click('.empezar')
    pg.wait_for_selector('body.leyendo')
    pg.click('[data-menu]')
    assert pg.locator('#lista a').count()==32
    pg.fill('#q','nombreausentezz')
    assert pg.locator('#lista a').count()==0
    pg.fill('#q','Puerta de Palmas')
    assert pg.locator('#lista a').count()>0
    pg.fill('#q','Felisa')
    entrada=pg.locator('#lista a').filter(has_text='Se llamaba Felisa').first
    ident=entrada.get_attribute('href')
    entrada.click()
    pg.wait_for_selector('.escena p:target')
    assert pg.url.endswith(ident)
    pg.click(ident+' a')
    pg.wait_for_selector('#ficha[open]')
    assert 'V24' in pg.locator('#dossier').inner_text()
    assert '5638' in pg.locator('#dossier').inner_text()
    pg.keyboard.press('Escape')
    assert pg.url.endswith(ident) and ev("document.activeElement.matches('p:target a')")
    pg.locator('#letra').click()
    assert pg.locator('#letra').get_attribute('aria-pressed')=='true'
    assert 95<pg.locator(ident).bounding_box()['y']<150
    pg.context.grant_permissions(['clipboard-write','clipboard-read'])
    pg.click('#guardar')
    pg.wait_for_function("document.getElementById('guardar').textContent==='Copiado'||document.querySelector('#dossier input')")
    enlace=ev("document.querySelector('#dossier input')?.value || navigator.clipboard.readText()")
    assert enlace==url+ident,(enlace,ident)
    if pg.locator('#ficha[open]').count():pg.keyboard.press('Escape')
    pg.go_back()
    pg.wait_for_function("location.hash==='#la-muela'")
    print('Ocho capítulos, 32 escenas, 130 referencias, 143 fichas, búsqueda, copia y navegación correctas',flush=True)
    for w in [768,390,320]:
        pg.set_viewport_size(dict(width=w,height=810))
        for destino in ['#principio','#sagrajas','#trigo','#san-juan','#cerro-de-reyes','#regreso']:
            visitar(destino)
            assert ev('document.documentElement.scrollWidth')==w,(destino,w)
            if destino!='#principio':
                assert 97<pg.locator(destino).bounding_box()['y']<150,(destino,w)
        pg.click('[data-menu]')
        pg.fill('#q','gevora')
        pg.locator('#lista a').first.click()
        pg.click('p:target a')
        assert ev("document.querySelector('#ficha').scrollWidth<=document.querySelector('#ficha').clientWidth")
        pg.click('#ficha button')
    ev("window.scrollTo(0,document.documentElement.scrollHeight)")
    pg.wait_for_function("document.getElementById('porcentaje').textContent==='100 %'")
    assert not errors,errors
    simple=br.new_page(java_script_enabled=False,viewport={'width':390,'height':830})
    simple.goto(url)
    assert simple.locator('#indice').is_visible()
    simple.locator('#indice a[href="#trigo"]').click()
    assert simple.url.endswith('#trigo') and simple.locator('#trigo .ref').first.get_attribute('href').startswith('historia.html#')
    if not remoto:
        # El buscador y la navegación literaria también funcionan sin cargar la malla.
        pg.set_viewport_size(dict(width=1250,height=820))
        pg.set_default_timeout(40000)
        pg.goto(url.removesuffix('cronica.html')+'?motor=gl',wait_until='domcontentloaded')
        pg.wait_for_function("DB.filter(r=>r[4]===-12).length>=178")
        assert ev("DB.filter(r=>r[4]===-16).length")==32
        assert ev("DB.filter(r=>r[4]===-14).length")==len(json.loads((base/"data/lugares.json").read_text("utf-8")))
        assert ev("cronica18.every(k=>escenas18[k])")
        assert ev("Object.keys(escenas18).every(k=>DB.some(a=>a[4]===-16 && a[6]===k))")
        assert pg.locator('header a[href="cronica.html"]').count()==1
        pg.fill('#query','Felisa')
        pg.locator('#answers button').filter(has_text='El título de Felisa').click()
        pg.wait_for_url(url+'#felisa')
        assert not errors,errors
        print('Visor de la ciudad y buscador global enlazados con la crónica')
    br.close()
    print('Sin desbordamiento en 768, 390 y 320 px. Índice y referencias disponibles sin JavaScript.')
if not remoto:server.shutdown()

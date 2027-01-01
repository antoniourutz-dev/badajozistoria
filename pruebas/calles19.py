"""Prueba de lectura, citas y búsqueda en Calle a calle con y sin JavaScript."""
from pathlib import Path
import os,json,threading,functools,http.server
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]/'dist'
datos=json.loads((base/'data/fichas.json').read_text('utf-8'))

class Local(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass

servidor=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory=str(base)))
threading.Thread(target=servidor.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(servidor.server_port)+'/calle-a-calle.html'
with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--disable-dev-shm-usage'])
    pg=br.new_page(viewport={'width':1360,'height':920})
    errores=[]
    pg.on('pageerror',lambda e:errores.append(str(e)))
    pg.set_default_timeout(12000)
    ev=pg.evaluate
    def foto(nombre):
        if os.getenv('CAPTURAS'):pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/(nombre+'.jpg')),quality=90)
    def activo(slug):
        assert pg.locator('article:visible').count()==1
        assert pg.locator('article:visible').get_attribute('id')==slug
        assert pg.locator('#indice [aria-current]').get_attribute('href')=='#'+slug
    pg.goto(url)
    pg.wait_for_function('document.fonts.status==="loaded"')
    activo('muela')
    assert ev("document.querySelectorAll('article').length===42")
    assert ev("Array.from(document.querySelectorAll('.texto p')).every(p=>p.querySelector('.ref'))")
    claves=ev("Array.from(new Set(Array.from(document.querySelectorAll('a.ref'),r=>r.dataset.k)))")
    assert {k for k in datos if k.startswith('K')}<=set(claves)
    for k in claves:
        assert ev("""k=>document.getElementById('nota-'+k).content.querySelector('p').textContent""",k)==datos[k]['texto']
    foto('libro')
    pg.locator('.atajos a').first.click()
    activo('plaza-alta')
    pg.locator('#plaza-alta .ref').first.click()
    assert pg.locator('#ficha').is_visible() and 'Archivo de la Diputación' in pg.locator('#ficha').inner_text()
    pg.keyboard.press('Escape')
    pg.fill('#q','  puerta DE   PALMAS ')
    activo('palmas')
    pg.locator('#limpiar').click()
    for i in range(1,9):
        pg.select_option('#era',str(i))
        assert pg.locator('#indice a:visible').count()>=2
        assert ev("Array.from(document.querySelectorAll('#indice a:not([hidden])')).every(a=>a.dataset.era===document.getElementById('era').value)")
    pg.locator('#limpiar').click()
    for b in pg.locator('.temas button').all():
        b.click()
        assert pg.locator('#indice a:visible').count()>0
        assert ev("Array.from(document.querySelectorAll('#indice a:not([hidden])')).every(a=>a.dataset.temas.includes(document.querySelector('.temas [aria-pressed=true]').textContent))")
    pg.locator('#limpiar').click()
    pg.fill('#q','colera')
    assert pg.locator('#indice a:visible').count()>=2
    pg.locator('#siguiente').click()
    assert 'q=colera' in pg.url
    pg.reload()
    assert pg.locator('#q').input_value()=='colera'
    pg.fill('#q','nuncaaparece')
    assert pg.locator('#vacio').is_visible() and pg.locator('article:visible').count()==0
    pg.locator('#todo').click()
    pg.goto(url+'#san-juan')
    activo('san-juan')
    assert 'D19-03' in ev("document.getElementById('nota-K25').content.textContent")
    assert pg.locator('#san-juan a[href*="vuelo=ciguena"]').count()==1
    pg.locator('#anterior').click();activo('felisa')
    pg.go_back();activo('san-juan')
    for w in [900,768,390,320]:
        pg.set_viewport_size(dict(width=w,height=810))
        pg.evaluate("window.scrollTo(0,0)")
        assert ev('document.documentElement.scrollWidth')==w
        assert ev("document.querySelector('#destino').offsetWidth>0")==(w<=720)
        if w==390:foto('libro390')
        if w<=720:
            pg.select_option('#destino','soledad')
            activo('soledad')
            if w==390:foto('leer390')
            pg.select_option('#destino','san-agustin')
            pg.locator('#san-agustin .ref').first.click()
            assert 'p. impresa 204' in pg.locator('#ficha').inner_text()
            pg.keyboard.press('Escape')
            assert ev("""()=>{for(const r of document.querySelectorAll('article')){
                r.hidden=false;if(document.documentElement.scrollWidth>innerWidth)return r.id;
                r.hidden=r.id!=='san-agustin'}return 'ok'}""")=='ok'
    simple=br.new_page(java_script_enabled=False,viewport={'width':320,'height':780})
    simple.goto(url+'#san-juan')
    assert simple.locator('article:visible').count()==42
    assert simple.locator('#san-juan a.ref').first.get_attribute('href')=='historia.html#K25'
    assert simple.evaluate('document.documentElement.scrollWidth===320')
    assert not errores,errores
    print('42 lecturas,',len(claves),'fichas, 8 eras, 8 temas, móvil, historial y lectura sin JavaScript OK')
    br.close()
servidor.shutdown()

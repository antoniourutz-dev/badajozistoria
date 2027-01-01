"""Prueba de interfaz. Requiere Playwright para Python y Chromium."""
import json,os,sys,threading,functools,http.server
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
total=len(json.loads((base/'dist/data/fichas.json').read_text('utf-8')))
assert total>=145
class Local(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory=str(base/'dist')))
threading.Thread(target=server.serve_forever,daemon=True).start()
args=sys.argv[1:]
url=Path(args[0]).resolve().as_uri() if args else 'http://127.0.0.1:'+str(server.server_port)+'/'
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 pg=br.new_page(viewport={'width':1140,'height':801})
 pg.set_default_timeout(100000)
 errors=[]
 pg.on('pageerror',lambda e: (errors.append(e),print('ERROR',e,e.stack[:405])))
 pg.on('console',lambda m:print(m.type,m.text[:290]) if m.type in ['error','warning'] else None)
 pg.goto(url+'historia.html')
 ev=pg.evaluate
 pg.wait_for_function('document.fonts.status==="loaded" && document.querySelector(".torre img").naturalWidth>0')
 def foto(n):
    if os.getenv('CAPTURAS'): pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/(n+'.jpg')),quality=85)
 assert ev(f"pruebas.length==={total} && new Set(pruebas.map(p=>p.id)).size==={total}")
 assert ev("pruebas.every(p=>p.querySelector('ol a').href.startsWith('https://'))")
 assert ev("Array.from(document.querySelectorAll('a.cita')).every(a=>el(a.hash.slice(1))?.classList.contains('prueba'))")
 assert ev("Array.from(document.querySelectorAll('article .relato p:not(.abierto)')).every(p=>!!p.querySelector('.cita'))")
 assert ev("Array.from(document.querySelectorAll('figure')).every(f=>!!f.querySelector('figcaption .by'))")
 assert ev("Array.from(document.querySelectorAll('a[href^=\"#\"]')).every(a=>el(a.hash.slice(1)))")
 print('Fuentes OK')
 foto('portada11')
 pg.locator('a[href="#era1"]').first.click()
 pg.locator('a.cita[href="#A1"]').first.click()
 assert pg.get_by_role('dialog').is_visible()
 assert 'mármol' in pg.locator('#tit').inner_text()
 pg.keyboard.press('Escape')
 for n in [390,320]:
    pg.set_viewport_size(dict(width=n,height=790))
    pg.evaluate('window.scrollTo(0,0)')
    assert ev('document.documentElement.scrollWidth')==n
    foto('hist'+str(n))
 pg.locator('#buscar').fill('Puerta de Palmas')
 assert pg.locator('#M33').is_visible()
 pg.locator('#grado').select_option('Debatido')
 assert not pg.locator('#M33').is_visible()
 pg.locator('#limpiar').click()
 assert len(pg.locator('.prueba:visible').all())==total
 pg.locator('a[data-filtro="1"]').click()
 assert pg.locator('#A1').is_visible() and not pg.locator('#B1').is_visible()
 pg.goto(url+'historia.html#M09')
 pg.wait_for_function("el('M09').open")
 assert '936' in pg.locator('#M09').inner_text()
 pg.goto(url+'historia.html#M30')
 pg.wait_for_function("el('M30').open")
 assert pg.locator('#M30 ol li').count()==4
 print('Control de anclas y filtros OK')
 pg.goto(url+'subsuelo.html')
 pg.wait_for_function('document.fonts.status==="loaded" && document.querySelectorAll("[data-capa]").length===15')
 pg.set_viewport_size(dict(width=1260,height=886))
 foto('subsuelo12')
 assert pg.locator('.pieza:visible').count()==1
 assert pg.locator('#anterior').is_disabled()
 for i in range(1,9):
    pg.locator('.selector a').nth(i-1).click()
    assert pg.locator('#capa'+str(i)).is_visible()
    assert pg.url.endswith('#capa'+str(i))
    assert pg.locator('.pieza:visible a').first.get_attribute('href')=='historia.html#U0'+str(i)
 assert pg.locator('#siguiente').is_disabled()
 pg.locator('#anterior').click()
 assert pg.locator('#capa7').is_visible()
 pg.locator('#solo').click()
 assert pg.locator('#solo').get_attribute('aria-pressed')=='true'
 pg.locator('#giro').focus()
 pg.keyboard.press('End')
 assert pg.locator('[data-capa]').count()==7
 pg.keyboard.press('Home')
 assert pg.locator('[data-capa]').count()==8
 pg.goto(url+'subsuelo.html#capa5')
 pg.reload()
 assert pg.locator('#capa5').is_visible()
 foto('vasar12')
 pg.locator('[data-capa="4"] circle').first.click()
 assert pg.locator('#capa4').is_visible()
 pg.go_back()
 assert pg.locator('#capa5').is_visible()
 for n in (390,320):
    pg.set_viewport_size(dict(width=n,height=825))
    pg.evaluate('window.scrollTo(0,0)')
    assert ev('document.documentElement.scrollWidth')==n
    foto('perfil'+str(n))
 pg.locator('#capa5 a[href="historia.html#U10"]').click()
 pg.wait_for_function("el('U10')?.open")
 assert 'D12-01' in pg.locator('#U10').inner_text()
 pg.locator('#U10 a[href="subsuelo.html#capa5"]').click()
 assert pg.locator('#capa5').is_visible()
 print('Perfiles, navegación, teclado, fichas y móvil OK')
 pg.goto(url+'lugares.html')
 pg.wait_for_function('document.fonts.status==="loaded" && document.body.classList.contains("activo")')
 assert ev('lugares.length')==len(json.loads((base/'dist/data/lugares.json').read_text('utf-8')))>=39
 assert pg.locator('article:visible').count()==1
 pg.set_viewport_size(dict(width=1250,height=860))
 foto('lugares13')
 pg.fill('#q','Puerta de Palmas')
 assert pg.locator('#palmas').is_visible()
 assert 'palmas' in pg.url
 pg.fill('#q','crátera')
 assert pg.locator('#muela').is_visible()
 pg.locator('#borrar').click()
 for z in ['raya','fortaleza','casco','barrios','entorno']:
    pg.locator('#z').select_option(z)
    assert ev("Array.from(document.querySelectorAll('.opcion:not([hidden])')).every(x=>x.dataset.zona===el('z').value)")
    assert pg.locator('article:visible').count()==1
 pg.fill('#q','Otra ciudad')
 assert pg.locator('article:visible').count()==0
 pg.locator('#borrar').click()
 for w in [390,320]:
    pg.set_viewport_size(dict(width=w,height=835))
    pg.locator('#destino').select_option('espantaperros')
    assert pg.locator('#espantaperros').is_visible()
    assert ev('document.documentElement.scrollWidth')==w
    foto('indice'+str(w))
 pg.locator('#espantaperros .fila').first.click()
 pg.wait_for_function("document.getElementById('C1')?.open")
 pg.goto(url+'historia.html#M09')
 pg.wait_for_function("el('M09').open")
 assert 'Dialnet' in pg.locator('#M09').inner_text()
 pg.context.grant_permissions(['clipboard-write','clipboard-read'])
 pg.locator('#M09 button[data-copiar]').click()
 pg.wait_for_function("el('M09').querySelector('textarea')||el('M09').innerText.includes('copiadas')")
 referencia=ev("el('M09').querySelector('textarea')?.value || navigator.clipboard.readText()")
 assert all(k in referencia for k in ['#M09','Bruno Franco','pp. 79','90406.pdf'])
 print('Índice por zonas y referencias copiables OK')
 assert not errors
 br.close()

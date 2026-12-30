"""Prueba de interfaz. Requiere Playwright para Python y Chromium."""
import os,sys,threading,functools,http.server
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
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
 assert ev("pruebas.length===100 && new Set(pruebas.map(p=>p.id)).size===100")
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
 assert len(pg.locator('.prueba:visible').all())==100
 pg.locator('a[data-filtro="1"]').click()
 assert pg.locator('#A1').is_visible() and not pg.locator('#B1').is_visible()
 pg.goto(url+'historia.html#M09')
 pg.wait_for_function("el('M09').open")
 assert '936' in pg.locator('#M09').inner_text()
 pg.goto(url+'historia.html#M30')
 pg.wait_for_function("el('M30').open")
 assert pg.locator('#M30 ol a').count()==4
 print('Control de anclas y filtros OK')
 assert not errors
 br.close()

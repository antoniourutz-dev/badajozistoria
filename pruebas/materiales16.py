"""Comprueba los 18 mapas del taller, los enlaces locales y la vista estrecha."""
import functools,http.server,os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]/'dist'
class Local(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory=str(base)))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--disable-dev-shm-usage'])
    pg=br.new_page()
    errores=[]
    pg.on('pageerror',lambda e:errores.append(e))
    pg.on('response',lambda r:errores.append(r.url) if r.status>=400 else None)
    pg.goto('http://127.0.0.1:'+str(server.server_port)+'/materiales.html')
    pg.evaluate('document.fonts.ready')
    for href in pg.locator('a').evaluate_all("aa=>aa.map(a=>a.getAttribute('href'))"):
        if not href.startswith('https://'):
            assert (base/href.split('?')[0].split('#')[0]).exists(),href
    for w in [320,390,800,1280]:
        pg.set_viewport_size(dict(width=w,height=880))
        for m in 'dnr':
            pg.click('[data-m="'+m+'"]')
            assert pg.locator('button[aria-pressed=true]').count()==1
            pg.evaluate('Promise.all(Array.from(document.images,img=>img.decode()))')
            assert pg.evaluate('Array.from(document.images,img=>img.naturalWidth)')==[768,512,512,512,384,384]
            assert pg.evaluate("m=>[...document.images].every(img=>img.src.endsWith('-16'+m+'.webp'))",m)
            assert pg.evaluate("document.documentElement.scrollWidth<=innerWidth")
        pg.click('[data-m=d]')
        if os.getenv('CAPTURAS') and w in [390,1280]:
            pg.evaluate('scrollTo(0,0)')
            pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/('taller'+str(w)+'.jpg')),quality=91)
    assert not errores,errores
    print('Taller, enlaces, 18 mapas y anchos 320 a 1280 OK')
    br.close()
server.shutdown()

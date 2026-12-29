"""Abre las trece hojas redistribuibles del atlas. Requiere Chromium y Playwright."""
from pathlib import Path
import os,threading,functools,http.server
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
class Local(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
servidor=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory=str(base/'dist')))
threading.Thread(target=servidor.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage'])
 pg=br.new_page(viewport={'width':1140,'height':801})
 errores=[]
 pg.on('pageerror',lambda e: (errores.append(e),print('ERROR',e)))
 pg.on('response',lambda r:errores.append(r.status) if r.status>=400 else None)
 pg.goto('http://127.0.0.1:'+str(servidor.server_port)+'/atlas.html')
 pg.set_default_timeout(12000)
 ks=pg.evaluate('keys')
 print(ks)
 assert not set(['da','ed','se'])&set(ks)
 assert len(ks)==13
 for k in ks:
    pg.locator('#d'+k).click();pg.wait_for_function('ready')
    print(k,pg.evaluate('img(A).naturalWidth'))
    assert pg.evaluate('img(A).naturalWidth>0')
 pg.click('#d1812');pg.click('#comp');pg.wait_for_function('ready')
 assert pg.evaluate("duo&&keys.includes(A)&&keys.includes(B)")
 pg.fill('#query','Puerta de Palmas')
 assert 'Puerta de Palmas' in pg.locator('#answers').inner_text()
 for name in ['casco','paseo']:
    pg.goto('http://127.0.0.1:'+str(servidor.server_port)+'/'+name+'.html')
    print(name,pg.title())
 assert not errores,errores
 print('FIN OK')
 br.close()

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
 pg.goto(url+'casco.html?cuerpo=52678')
 assert 'C9-05' in pg.locator('#info').inner_text()
 assert pg.evaluate('counts.reduce((a,b)=>a+b)')==6028
 print('Leyenda',pg.evaluate('counts'))
 pg.goto(url+'?motor=gl&calle=san-juan')
 ev=pg.evaluate
 def esperar():
    pg.wait_for_function('readyView && !frame && !inflight && !loadnum && !queue.length && rendered>1',timeout=130000)
 def foto(et):
    if os.getenv('CAPTURAS'):pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/(et+'.jpg')),quality=87)
 esperar()
 for j in range(5):
    if j:ev('ir9('+str(j)+')')
    esperar()
    print(ev('[bz9.tramo.name, nearWay(),bz9.grupos.size, Math.round(bz9.tramo.L),failed]'))
    assert ev('walk && bz9.grupos.size>0 && !failed.length && nearWay().includes(bz9.tramo.name)')
    foto('pie'+str(j))
    ev('andar9()')
    pg.wait_for_function('bz9.tramo.s>12')
    ev('parar9()')
 ev('alternar9()');esperar();assert ev('!bz9.grupos.size')
 ev("alternar9();epoch('b')");esperar();assert ev('!bz9.grupos.size && !bz9.sombra.visible')
 ev("puente(0,1)");esperar();foto('puente9')
 pg.goto(url+'?motor=gl&cuerpo=50240')
 esperar()
 assert ev('choice.clave===50240 && choice.metodo===6 && !failed.length')
 assert 'inclinado' in pg.locator('body').inner_text()
 foto('tejado9')
 assert not errors
 print('FIN OK')
 br.close()

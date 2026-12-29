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
 pg.goto(url+'?motor=gl')
 ev=pg.evaluate
 pg.wait_for_timeout(1200)
 print(ev('[typeof v8,document.getElementById("carga").textContent]'))
 def wait():
    pg.wait_for_function('readyView && !frame && !inflight && !loadnum && !queue.length && rendered>1',timeout=132000)
 def shot(tag):
    print(tag,ev('[api, mode,failed,Math.round(performance.now()),document.documentElement.scrollWidth]'))
    if os.getenv('CAPTURAS'):
        pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/(tag+'.jpg')),quality=89)
 wait();shot('entrada')
 pg.click('#luz8');pg.click('button[onclick="tiempo8(22)"]');wait();shot('noche')
 assert ev('v8.lamps.visible && v8.hora===22')
 pg.click('#fin8');ev("puente(0,1)");wait();shot('paseo')
 ev("tiempo8(16);tema8(0)");wait();shot('torre')
 assert ev('v8.replica.visible')
 cp=ev('camera.position.toArray()')
 pg.click('[data-bell="1"]');wait();assert not ev('v8.replica.visible')
 assert ev('camera.position.toArray()')==cp
 ev("seccion8()");wait();shot('seccion')
 ev("tema8(1)");wait();shot('galera')
 ev("tema8(3);squareWalk()");wait();shot('plaza')
 ev("captura8()")
 pg.locator('#fotos8').set_input_files([str(base/'dist/data/exterior.jpg')]*2)
 pg.wait_for_function('document.getElementById("diag8").innerText.includes("Duplicadas")')
 print('fotos',ev('$("diag8").innerText')[:140])
 ev("puente(3,1);$('vida8').click()")
 pg.wait_for_function('v8.transito.some(q=>q.p.visible)&&v8.cambio>0')
 print('coches',ev('v8.transito.filter(q=>q.p.visible).length'))
 ev("epoch('b')");wait()
 assert ev("!v8.transito.some(q=>q.p.visible)&&!v8.ciclo&&!v8.vida&&!MON.visible")
 ev("epoch('today');puente(0);$('play8').click()")
 pg.wait_for_function("v8.hora>16.001")
 ev("$('play8').click()");wait()
 for n in (390,320):
    pg.set_viewport_size(dict(width=n,height=797));ev("if($('panel8').hidden)$('luz8').click()")
    wait();shot('ancho'+str(n));assert ev('document.documentElement.scrollWidth')==n
    ev("$('fin8').click()")
 pg.fill('#query','Puerta de Palmas');assert 'Puerta de Palmas' in pg.locator('#answers').inner_text()
 print(ev('[v8.datos.length,muestreo.length,failed.length]'))
 assert ev('v8.datos.length===8 && muestreo.length===569&&!failed.length')
 assert not errors
 print('FIN OK')
 br.close()

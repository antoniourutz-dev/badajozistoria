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
 ev=pg.evaluate
 def foto(t):
    if os.getenv('CAPTURAS'): pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/(t+'.jpg')),quality=86)
 pg.goto(url+'catedral.html')
 pg.wait_for_function('document.fonts.status==="loaded" && !!document.querySelector("#mapa circle")')
 assert ev('datos.medidas.length===553 && datos.medidas.filter(x=>x[3]).length===467')
 assert ev('datos.fuera.length===3 && datos.fuera.find(a=>a[2]===39)[1]===-2.58')
 assert pg.locator('#mapa polygon').count()==952
 assert pg.locator('#mapa circle').count()==556
 for i in range(1,28):
    assert pg.locator(f'a[href="historia.html#N{i:02d}"]').count(),i
 pg.locator('#lampara').scroll_into_view_if_needed()
 pg.wait_for_function('document.querySelector("figure img").naturalWidth===960')
 foto('lector14')
 pg.locator('#zoom').click()
 assert '39 m' in pg.locator('#leyenda').inner_text()
 assert pg.locator('#mapa circle').count()<90
 pg.locator('#celdas').click()
 assert pg.locator('#mapa circle').count()==0
 pg.locator('#detalle').click()
 assert pg.locator('#mapa circle').count()>20
 for n in [390,320]:
    pg.set_viewport_size(dict(width=n,height=780))
    pg.evaluate('window.scrollTo(0,0)')
    assert ev('document.documentElement.scrollWidth')==n
    foto('torre14-'+str(n))
 pg.locator('a[href="historia.html#N01"]').first.click()
 pg.wait_for_function("document.getElementById('N01')?.open")
 assert 'D14-01' in pg.locator('#N01').inner_text()
 print('Plano, discrepancia, referencias y móvil OK')
 pg.set_viewport_size(dict(width=1070,height=735))
 pg.goto(url+'?motor=gl&lugar=catedral')
 pg.wait_for_function('readyView && rendered>=2 && inflight===0 && loadnum===0 && !queue.length',timeout=200000)
 assert ev("templo14.torre.visible&&templo14.base.visible&&!templo14.marcas.visible&&$('paper').textContent.includes('D14-01')")
 assert ev("!failed.length && templo14.torre.children.length<22")
 def cota():
    return ev('new T.Box3().setFromObject(templo14.torre).max.y-H(...sanJuan14.origen)')
 assert abs(cota()-41)<.001
 foto('plaza14')
 pg.locator('#cota40').click()
 assert abs(cota()-40)<.001 and pg.locator('#cota40').get_attribute('aria-pressed')=='true'
 ev('ir14(1)')
 pg.wait_for_function('walk && !frame')
 foto('pie14')
 ev('ir14(2)')
 pg.wait_for_function('!walk && !frame')
 assert abs(cota()-40)<.001
 foto('campanas14')
 ev('ir14(3);puntos14()')
 pg.wait_for_function('templo14.marcas.visible && !frame')
 assert ev('templo14.marcas.children.reduce((s,m)=>s+m.count,0)===556')
 ev("abrirEra10(0)")
 pg.wait_for_function("!templo14.torre.visible && !templo14.marcas.visible && !templo14.suelo.visible")
 ev("jumpTo(4);ev=true;state()")
 pg.wait_for_function("ev && !templo14.base.visible")
 ev("ev=false;state()")
 pg.wait_for_function("!ev && templo14.base.visible")
 pg.fill('#query','Puerta del Perdón')
 assert '3D · Catedral' in pg.locator('#answers').inner_text()
 pg.locator('#answers button').filter(has_text='3D · Catedral').first.click()
 ev("ir14(1);elegir10('persona')")
 pg.wait_for_function("walk && visita10.tipo==='persona' && visita10.modelos.persona.p.visible")
 for slug,j in [('minayo',6),('descalzas',5)]:
    ev(f"verLugar13('{slug}')")
    assert ev(f"bz9.tramo.j==={j}&&walk&&bz9.tramo.L>40&&$('paper').querySelector('a[href=\"lugares.html#{slug}\"]')!==null")
 assert not errors
 print('Cuatro perspectivas, cambio 40/41 m, mediciones, búsqueda, paseo y separación temporal OK')
 br.close()

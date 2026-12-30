"""Verifica los residuos sin OpenCV y prueba las selecciones de la página."""
from pathlib import Path
import json,os,math,statistics,functools,threading,http.server
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]/'dist'
d=json.loads((base/'nube17.json').read_text())
assert len(d['pares'])==1857 and d['n']==len(d['observaciones'])==2189
assert d['control']==len(d['erroresReserva'])==438 and d['p90']>d['mediana']>0
assert d['mediana']==round(statistics.median(d['erroresReserva']),3)
assert d['p90']==round(statistics.quantiles(d['erroresReserva'],n=10,method='inclusive')[8],3)
for x,y,z,i,k,j,e,r,a,b,c,h in d['pares']:
    assert 0<=e<=2 and j in [0,2] and abs([z,x][int(j/2)])<=.55
    def error(n,u,v):
        m=d['proyecciones'][int(n)]
        pu,pv,t=[sum(a*b for a,b in zip(row,[x,y,z,1])) for row in m]
        assert t>0
        return math.hypot(pu/t-u,pv/t-v)*d['anchoTrabajo']/d['ajustes'][int(n)][0]
    assert abs(max(error(i,a,b),error(k,c,h))-e)<.001
print('Triangulaciones y residuos comprobados')
class Local(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory=str(base)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_port)+'/'
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--disable-dev-shm-usage'])
 pg=br.new_page()
 errores=[]
 pg.on('pageerror',lambda e:errores.append(e))
 pg.on('response',lambda r:errores.append(r.url) if r.status>=400 else None)
 pg.goto(url+'plaza.html')
 pg.wait_for_function("datos && fotos.every(a=>a.naturalWidth>0) && document.fonts.status==='loaded'")
 for w in [1240,390,320]:
    pg.set_viewport_size(dict(width=w,height=810))
    for k in [0,1,2,3]:
        pg.click('[data-v="'+str(k)+'"]')
        if k<2:pg.check('#puntos')
        if k==3:
            pg.uncheck('#test')
            assert '1857' in pg.inner_text('#pie')
            pg.check('#test')
            pg.locator('#rot').press('ArrowRight')
            assert '1857' not in pg.inner_text('#pie')
            pg.uncheck('#test')
        assert pg.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert pg.evaluate("ctx.getImageData(0,0,l.width,l.height).data.some(x=>x>0)")
        if os.getenv('CAPTURAS') and w!=320 and k in [0,3]:
            pg.evaluate('scrollTo(0,0)')
            pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/('panel'+str(w)+'-'+str(k)+'.jpg')),quality=95)
 pg.goto(url+'plaza.html#nube')
 pg.wait_for_function('vista===3')
 assert not errores,errores
 print('Tres alzados, reserva, giro de la nube y pantallas de 320 a 1240 OK')
 br.close()
server.shutdown()

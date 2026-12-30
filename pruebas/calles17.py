"""Revisa alzados, navegación y datos del paseo."""
from pathlib import Path
import functools,http.server,os,threading
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
class Local(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory=str(base/'dist')))
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_port)+'/'
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 pg=br.new_page(viewport={'width':1140,'height':801},device_scale_factor=float(os.getenv('ESCALA','1')))
 pg.set_default_timeout(280000)
 errors=[]
 def err(e):errors.append(e);print(str(e)[:530])
 pg.on('pageerror',err)
 pg.on('response',lambda r:err((r.url,r.status)) if r.status>=400 else None)
 pg.on('console',lambda m:err(m.text) if m.type=='error' else None)
 pg.goto(url+'?motor=gl&calle=san-juan&edificio=13709')
 ev=pg.evaluate
 def esperar():
    pg.wait_for_function("readyView && !frame && !inflight && !loadnum && !queue.length && rendered>1")
    assert ev('!failed.length')
    assert not errors
 def foto(k):
    if os.getenv('CAPTURAS'):pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/(k+'.jpg')),quality=95)
 esperar()
 pg.wait_for_selector('#vuelos17')
 assert ev("$('dato17').textContent.includes('56305') && $('paper').innerText.includes('13709')")
 datos=ev("""Array.from({length:5},(_,j)=>{
   const m=frentes17(j),r=tramo9(j);
   if(m.length!==new Set(m.map(x=>x.edificio)).size)throw Error('Edificio duplicado');
   for(const [i,t] of m.entries()){
    if(!bz9.destinos[t.clave]||!Number.isFinite(t.ancho)||t.ancho<=0||t.s<0||t.s>r.L||i>0&&m[i-1].s>t.s)throw Error('Parada sin validar '+t.clave)
   }
   return m.length
 })""")
 print(datos)
 assert datos==[39,21,37,13,4]
 foto('san-juan')
 ev('document.querySelector("button[aria-label*=siguiente]").click()')
 esperar()
 pg.wait_for_selector('#vuelos17')
 assert ev("$('frente17').value==='9'")
 ev("$('vuelos17').click()")
 esperar()
 assert ev("choice && !walk && $('paper').innerText.includes('catastral')")
 ev('visitaPlaza17(0)')
 esperar()
 pg.wait_for_function("PLA.children.filter(o=>o.material.name.includes('Fotoalzado')&&o.material.map.image?.width).length===6")
 foto('casas')
 ev('visitaPlaza17(3)')
 esperar()
 foto('rincon')
 ev("ev=true;state()");esperar();assert ev("!PLA.visible")
 ev("ev=false;abrirEra10(1)");esperar();assert ev("!PLA.visible")
 print('Alzados, calles, cotejo por vuelos, evidencia y separación de época OK')
 br.close()

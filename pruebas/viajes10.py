"""Prueba de interfaz. Requiere Playwright para Python y Chromium."""
import json,os,sys,threading,functools,http.server
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
total=len(json.loads((base/'dist/data/fichas.json').read_text('utf-8')))
n_lugares=len(json.loads((base/'dist/data/lugares.json').read_text('utf-8')))
assert total>=178 and n_lugares>=39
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
 pg.goto(url+'?motor=gl&calle=san-juan&persona=3')
 ev=pg.evaluate
 def esperar():
    pg.wait_for_function('readyView && !frame && !inflight && !loadnum && !queue.length && rendered>1',timeout=150000)
 def foto(et):
    if os.getenv('CAPTURAS'): pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/(et+'.jpg')),quality=82)
 esperar()
 print(ev('[visita10.tipo,walk,X,Z]'))
 assert ev("visita10.tipo==='persona' && visita10.modelos.persona.p.visible")
 foto('persona')
 for i in range(4):
    ev("$('camara15').click()")
    assert ev('visita10.toma')==(i+1)%4
    if i==0:
       esperar()
       foto('paseante')

 ev("$('persona10').click()")
 pg.wait_for_function('bz9.tramo.s>12')
 ev("$('persona10').click()")
 assert ev("!bz9.auto && visita10.tipo==='persona'")
 for k in ['avioneta','ciguena','globo']:
    ev("puente(0);yaw=-2.52;elegir10('"+k+"')")
    pg.wait_for_function("visita10.tiempo>.055")
    ev("pausar10()")
    esperar()
    print(ev('[visita10.tipo,visita10.pausa,X,Z]'))
    assert ev("visita10.modelos[visita10.tipo].p.visible && !$('mandos10').hidden && visita10.pausa")
    assert ev("getComputedStyle($('pausa10')).color!==getComputedStyle($('pausa10')).backgroundColor")
    assert ev("$('tools7').hidden && !$('cross').hidden")
    foto(k)
    if k=='ciguena':
       ev("$('camara15').click()")
       esperar()
       foto('ciguena-lateral')

    ev("salir10()")
 for j in range(8):
    ev("abrirEra10("+str(j)+")")
    esperar()
    print(ev("[visita10.era,mode,visita10.plano?.visible]"))
    assert ev("visita10.era==="+str(j)+" && (visita10.era===7?!visita10.plano.visible:visita10.plano.visible&&visita10.erario[visita10.era].visible)")
    if j in [1,3,5]:foto("era"+str(j+1))
 ev("$('walks').click()")
 assert ev("$('explora10').open && $('vistas10').querySelectorAll('button').length===26")
 assert ev("biblioteca10.every(a=>a[9].startsWith('https://') && a[7] && a[3])")
 foto('historias')
 ev("relato10(1)")
 ev("leer10('asedio')")
 pg.wait_for_function("$('readbook').open && $('readbook').querySelector('iframe').contentDocument?.getElementById('asedio')")
 print('Lecturas OK')
 assert ev("tiempos10.every(a=>$('readbook').querySelector('iframe').contentDocument.getElementById(a[2]))")
 ev("$('readbook').close()")
 for nombre in ['La Puerta de la Traición','Rafael Menacho','Luis de Morales','La Sirena Negra','La batalla del Gévora','Sagrajas o Zallaqa']:
    pg.fill('#query',nombre)
    assert nombre in pg.locator('#answers').inner_text(),nombre
 ev("for(let i=0;i<biblioteca10.length;i++){relato10(i);if(!$('paper').querySelector('a.link'))throw Error('Falta el enlace '+i)}")
 assert ev("cerca10(1893,1325).includes('Godoy')")
 ev("$('book').click()")
 assert ev("$('explora10').open && $('vistas10').querySelectorAll('.grid10 button').length===8")
 ev("cerrarMenu10();abrirEra10(5);elegir10('globo');pausar10()")
 esperar()
 assert ev("visita10.defensa.visible && !water.visible && !PLA.visible && active.every(n=>!n.o.visible)")
 for n in (390,320):
    pg.set_viewport_size(dict(width=n,height=797))
    ev('animate()')
    esperar()
    assert ev("document.documentElement.scrollWidth")==n
    assert ev("$('mandos10').getBoundingClientRect().right<$('cross').getBoundingClientRect().left")
    foto('pantalla'+str(n))
 assert ev("!failed.length")
 print('Historias, vuelos históricos y móvil OK')
 if not args:
    pg.wait_for_function(f"DB.filter(a=>a[4]===-12).length==={total}")
    assert ev("DB.filter(a=>a[4]===-13).length===8")
    ev("salir10();menu10(1)")
    assert pg.locator('#vistas10 a.enlace11[href="cronica.html"]').count()==1
    assert pg.locator('#vistas10 a.enlace11[href="historia.html"]').count()==1
    ev("cerrarMenu10()")
    assert ev('DB.filter(a=>a[4]===-14).length')==n_lugares
    assert ev('DB.filter(a=>a[4]===-16).length')==32
    pg.fill('#query','Felisa')
    assert 'El título de Felisa' in pg.locator('#answers').inner_text()
    assert ev('Object.values(rutas13).filter(a=>a[1]).length===16')
    ev("verLugar13('espantaperros')")
    assert ev("!!$('paper').querySelector('a[href=\"lugares.html#espantaperros\"]')")
    ev("verLugar13('trinidad')")
    assert ev("!!$('paper').querySelector('a[href=\"lugares.html#trinidad\"]')")
    ev("verLugar13('puente')")
    assert ev("!!$('paper').querySelector('a[href=\"lugares.html#puente\"]')")
    pg.fill('#query','Madre de Dios número 19')
    assert 'M01' in pg.locator('#answers').inner_text()
    pg.locator('#answers button').filter(has_text='Ficha M01').first.click()
    pg.wait_for_function("document.getElementById('M01')?.open")
    print('Buscador 3D y lectura OK')
 assert not errors
 print('FIN OK')
 br.close()

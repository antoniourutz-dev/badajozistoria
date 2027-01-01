"""Prueba de la calle real cargada en Chromium. Avanza el reloj sin depender de la velocidad de la GPU."""
import os,threading,functools,http.server
from pathlib import Path
from playwright.sync_api import sync_playwright

base=Path(__file__).resolve().parents[1]/'dist'
class Local(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass

servidor=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory=str(base)))
threading.Thread(target=servidor.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(servidor.server_port)+'/'
with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,
        args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    pg=br.new_page(viewport={'width':1020,'height':703},device_scale_factor=.8)
    pg.set_default_timeout(240000)
    errores=[]
    pg.on('pageerror',lambda e:errores.append(str(e)))
    pg.goto(url+'?motor=gl&vuelo=ciguena&calle=san-juan&posada=1',wait_until='domcontentloaded')
    ev=pg.evaluate
    pg.wait_for_function('readyView && vuelo19.estado && !vuelo19.estado.espera && !queue.length && !inflight')
    ev('for(let i=0;i<120;i++)vuelo19.paso(0,.04);animate()')
    pg.wait_for_function("!frame && vuelo19.estado.fase==='posada'")
    assert ev("vuelo19.estado.apoyada.tipo==='Suelo' && $('posar19').textContent==='Despegar'")
    assert ev("!!$('paper').querySelector('.volar19').offsetWidth && !$('andar9').offsetWidth")
    assert ev("visita10.modelos.ciguena.p.visible && !failed.length")
    assert ev("!!$('paper').querySelector('a[href=\"calle-a-calle.html#san-juan\"]')")
    assert ev("DB.filter(r=>r[4]===-17).length===42")
    print('Apoyo en la malla de San Juan, mandos, enlace y buscador correctos')
    if os.getenv('CAPTURAS'):pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/'apoyo19.jpg'),quality=92)
    observados=ev("""()=>{
      const v=vuelo19,e=v.estado,prev=[X,Z],fases=[];
      const avanzar=n=>{for(let i=0;i<n;i++)v.paso(0,.04);fases.push(e.fase)};
      $('posar19').click();avanzar(4);avanzar(50);
      if(Math.hypot(X-prev[0],Z-prev[1])<2)throw Error('No avanzó');
      autoKeys.add('a');avanzar(5);autoKeys.clear();
      if(e.r)throw Error('Sigue en guiado');
      tecla10('p',true);avanzar(145);tecla10('p',true);avanzar(59);
      pausar10();return fases
    }""")
    print(observados)
    assert observados==['despegando','vuelo','vuelo','posada','vuelo']
    pg.wait_for_function("!frame")
    for w in [390,320]:
        pg.set_viewport_size(dict(width=w,height=760))
        assert ev("""()=>{const r=$('mandos10').getBoundingClientRect(),c=$('cross').getBoundingClientRect();
         return r.x>=0 && r.right<=innerWidth && (r.right<=c.x||r.bottom<=c.y)}""")
    assert ev("salir10();!vuelo19.estado && $('vuelo19').hidden && !$('stage').classList.contains('ave19')")
    assert not errores,errores
    print('Despegue, giro libre, tecla P, vista móvil y salida correctos')
    br.close()
servidor.shutdown()

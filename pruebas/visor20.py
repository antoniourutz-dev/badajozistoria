"""Prueba del visor con datos de producción, en servidor local.
Por defecto renderiza. SIN_RASTER=1 reserva la GPU para las pruebas visuales
separadas y conserva escena, cámara, transformaciones, controles y teselas.
"""
import os,threading,functools,http.server
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]/'dist'
class Local(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory=str(base)))
threading.Thread(target=s.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(s.server_port)+'/'
with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,
        args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    pg=br.new_page(viewport={'width':1100,'height':750},device_scale_factor=.87)
    pg.set_default_timeout(192000)
    errores=[]
    pg.on('pageerror',lambda e: (errores.append(str(e)),print('ERROR',e)))
    if os.getenv('SIN_RASTER'):
        original=(base/'index.html').read_text('utf-8')
        pg.route(url+'?motor=gl*',lambda route:route.fulfill(content_type='text/html',body=original.replace('mirror7(t);viewer.render(scene,camera)','scene.updateMatrixWorld(true)')))
    pg.goto(url+'?motor=gl&via=755&frente=23',wait_until='domcontentloaded')
    ev=pg.evaluate
    def estable():
        pg.wait_for_function('readyView && rendered>1 && !frame && !queue.length && !inflight')
        assert not errores,errores
    def foto(nombre):
        if os.getenv('CAPTURAS'):pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/(nombre+'.jpg')),quality=84)
    estable()
    pg.wait_for_selector('#vuelos17')
    assert ev("$('frente20').value==='23' && $('paper').innerText.includes('Menacho')")
    pg.click('button:has-text("Ver alzado completo")')
    pg.wait_for_selector('#alzado20[open]')
    assert ev("$('dibujo20').width===1450 && $('resumen20').textContent.includes('12277')")
    foto('alzado')
    pg.click('#adelante20')
    pg.wait_for_function("$('nombre20').textContent.includes('25 de 58')")
    pg.click('#situar20')
    pg.wait_for_function("$('frente20').value==='24'")
    assert 'frente=24' in pg.url
    pg.wait_for_function("DB.some(a=>a[4]===-18&&a[6]==='755')")
    for term,t in [('Puerta de Palmas','Palmas'),('San Onofre','Menacho'),('Las Tres Campanas','Tres Campanas')]:
        pg.fill('#query',term)
        assert t in pg.inner_text('#answers'),pg.inner_text('#answers')
    pg.press('#query','Escape')
    for n in (2,13):
        ev(f"soledad20.visitar({n})")
        estable();foto('soledad'+str(n))
        assert ev("soledad20.grupo.visible && $('paper').innerText.includes('Soledad')")
        ev(f'soledad20.visitar({n},2)')
        estable();foto('altura'+str(n))
        assert ev("""()=>{
          const ray=new T.Raycaster();
          ray.setFromCamera({x:0,y:0},camera);ray.near=camera.near;
          const objetos=[soledad20.grupo,...active.filter(n=>n.o.visible).map(n=>n.o)];
          const hit=ray.intersectObjects(objetos,true)[0];
          return hit&&hit.object.parent===soledad20.grupo&&Math.abs(hit.distance-dist)<2.1
        }"""),n
        ev("alternar9()")
        estable()
        assert ev("!soledad20.grupo")
        ev("alternar9()")
    print('Calles, visor, búsqueda y alzados de la Soledad')
    counts=ev("obstaculos20.cuenta")
    assert counts['Tirante']==32 and counts['Banco']==328 and counts['Tronco']==3866
    assert ev("""()=>{
        const br=crossDefs[3],y=br.at(138),o=obstaculos20;
        for(let lado of [-1,1])for(let i=1;i<=16;i++){
          const r=i/16,f=lado>0?116:132;
          const [x,z]=br.point(138+lado*(2.04+14+r*(f-14))/2);
          if(o.choque(x,y+(58+r*11+.34)/2,z,.05,.05)!=='Tirante')return false
        }
        let [x,z]=br.point(10);
        if(o.choque(x,y+3,z)!=='Farola')return false;
        [x,z]=br.point(31,br.w/2-.11);
        return o.choque(x,y+1.1,z)==='Pretil'
    }""")
    print('Tirantes, farola y pretil en las coordenadas del Puente Real',counts)
    for j in [3,0,1,2,4,5,6]:
        ev("""j=>{abrirEra10(j);eras20.comenzar(j);vuelo19.paso(0,.05);pausar10()}""",j)
        estable()
        if j==3:foto('bajo20')
        assert ev("""()=>{
          const v=visita10,j=v.era;
          if(!vuelo19.activo()||soledad20.grupo||!v.plano.visible||v.altura>10||active.some(n=>n.o.visible))return false;
          if(j<3&&v.erario[j].visible || j>=3&&!v.erario[j].visible)return false;
          const a=v.plano.geometry.attributes.position;
          for(let i=0;i<a.count;i+=2893)
           if(Math.abs(eras20.piso(a.getX(i),a.getZ(i))-a.getY(i))>.003)return false;
          return true
        }"""),j
        obs=ev("""()=>{
          pausar10();
          const v=vuelo19,e=v.estado;
          for(let i=0;i<640 && e.r;i++)v.paso(0,.05);
          if(!Number.isFinite(e.cota)||e.s<80||e.espera)throw Error('Vuelo sin avance');
          if(e.r)v.girar(.07);
          if(e.r)throw Error('Fallo al dejar el circuito');
          v.posar();
          for(let i=0;i<180;i++)v.paso(0,.05);
          const apoyo=e.fase;
          if(apoyo==='posada'){v.posar();for(let i=0;i<100;i++)v.paso(0,.05)}
          pausar10();return [visita10.era,e.s,apoyo,e.fase]
        }""")
        print('Era, distancia, apoyo y vuelo',obs)
        assert obs[-1]=='vuelo'
    ev('abrirEra10(7);eras20.comenzar(7,true)')
    pg.wait_for_function("now() && vuelo19.estado && !vuelo19.estado.espera && !queue.length && !inflight")
    ev('for(let i=0;i<150;i++)vuelo19.paso(0,.05)')
    assert ev("vuelo19.estado.fase==='posada' && !visita10.plano.visible")
    assert not errores,errores
    print('Vuelta a la maqueta de hoy y apoyo en San Juan')
    br.close()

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
 pg.set_viewport_size(dict(width=1050,height=748))
 pg.goto(url+'catedral.html')
 pg.set_content('<body style="margin:0"></body>')
 pg.add_script_tag(url=url+'motor.js')
 pg.add_script_tag(content="""
 const pi=Math.PI,group=p=>{let g=new T.Group;p.add(g);return g},V=(...v)=>new T.Vector3(...v),clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
 const mesh=(p,g,m)=>{let o=new T.Mesh(g,m);p.add(o);return o};
 const scene=new T.Scene(),v=new GL({antialias:true,preserveDrawingBuffer:true}),camera=new T.PerspectiveCamera(36,1,.01,200);
 scene.background=new T.Color('#ded8c8');document.body.appendChild(v.domElement);v.setSize(1050,748);
 const l=new T.DirectionalLight('#fff8e9',2.4);l.position.set(1,1.3,1);scene.add(l,new T.HemisphereLight('#fdf7eb','#d8c6b6',1.8));
 let modelo;""")
 pg.add_script_tag(url=url+'modelos15.js')
 pg.add_script_tag(content="""
 const figuras={};
 function comprobar(k){
  if(modelo)modelo.p.visible=false;
  const p=group(scene),animar=figuras15[k](p);
  modelo={p,animar};figuras[k]=modelo;
  const [dis,y]=({persona:[3.7,.91],globo:[42,4],avioneta:[19,0],ciguena:[3.97,0]})[k];
  let max=0;
  v.setScissorTest(true);
  for(let i=0;i<4;i++){
   const ang=[.02,1.15,2.52,3.38][i],elev=k==='ciguena'?[.59,.32,.5,1.37][i]:k==='avioneta'?.51:k==='globo'?.18:.17;
   let a=i%2*525,b=i<2?374:0;
   v.setViewport(a,b,525,374);v.setScissor(a,b,525,374);
   const d=dis*Math.cos(elev);
   camera.aspect=525/374;camera.updateProjectionMatrix();camera.position.set(d*Math.sin(ang),y+dis*Math.sin(elev),d*Math.cos(ang));camera.lookAt(0,y,0);
   animar([.06,1.09,1.43,3.23][i],i*1.95,i?1:0,.05);
   v.render(scene,camera);max=Math.max(max,v.info.render.triangles);
   p.traverse(o=>{if(o.isMesh){
    const g=o.geometry;
    if(!g.attributes.position.array.every(Number.isFinite)||!g.attributes.normal.array.every(Number.isFinite))throw Error('Datos inválidos');
    if(g.index.array.some(n=>n>=g.attributes.position.count))throw Error('Triángulos fuera de la malla')
   }});
  }
  return [max,v.info.render.calls]
 }
 """)
 for k in ['persona','ciguena','avioneta','globo']:
    n,c=pg.evaluate('comprobar',k)
    print(k,n,'triángulos',c,'envíos')
    assert 1800<n<40000 and c<20
    if os.getenv('CAPTURAS'): pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/(k+'15.jpg')),quality=95)
 assert not errors
 # Prueba del selector, sin depender de la velocidad de representación por software.
 pg.emulate_media(reduced_motion='reduce')
 pg.goto(url+'figuras.html#ciguena')
 pg.wait_for_selector('#encuadre canvas')
 ev=pg.evaluate
 assert pg.locator('#reproducir').inner_text()=='Continuar'
 def foto(k):
    if os.getenv('CAPTURAS'):
        pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/('visor-'+k+'.jpg')),quality=95)
 for i,k in enumerate(['ciguena','persona','avioneta','globo']):
    pg.locator('button[data-id='+k+']').click()
    pg.wait_for_selector('button[data-id='+k+'][aria-pressed=true]')
    assert pg.locator('#entrar').get_attribute('href')=='./?'+('calle=san-juan&persona=3' if k=='persona' else 'vuelo='+k)
    pg.wait_for_function('document.fonts.status==="loaded"')
    foto(k)
    pg.locator('#foco').click()
    assert pg.locator('#foco').get_attribute('aria-pressed')=='true'
    if k=='ciguena':
        assert pg.locator('#vuelo17').is_visible()
        for modo in ('planeo','batido','giro','posada','auto'):
            pg.locator('#patron17').select_option(modo)
            pg.evaluate('new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)))')
    else:
        assert pg.locator('#vuelo17').is_hidden()
    if k=='persona':
        assert pg.locator('#captura').is_visible()
        pg.locator('#marcha').select_option('1')
        pg.wait_for_function("performance.getEntriesByName(location.origin+'/rostro16.webp').length===1")
        assert ev("tomas16.length===2 && tomas16.every(t=>t.curvas.length===64)")
    else:
        assert pg.locator('#captura').is_hidden()
    foto(k+'-cerca')
    pg.locator('#encuadre').press('ArrowRight')
    pg.locator('#mas').click()
    pg.locator('#menos').click()
    pg.locator('#volver').click()
    assert pg.locator('#foco').get_attribute('aria-pressed')=='false'
 pg.locator('#velocidad').select_option('.2')
 pg.locator('#reproducir').click()
 assert 'En movimiento' in pg.locator('#numero').text_content()
 pg.locator('#reproducir').click()
 for w in [390,320,785,960,1420]:
    pg.set_viewport_size(dict(width=w,height=810))
    pg.locator('button[data-id=ciguena]').click()
    pg.wait_for_selector('button[data-id=ciguena][aria-pressed=true]')
    assert ev('document.documentElement.scrollWidth')==w
    foto(str(w))
 assert not errors
 print('Visor, detalle, pausa, destinos y cinco anchuras OK')
 br.close()

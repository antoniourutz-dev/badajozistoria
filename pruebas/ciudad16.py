"""Verifica los materiales de la escena, cámara, ortofoto y modo de evidencia."""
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
 pg.goto(url+'?motor=gl&calle=san-juan&persona=3')
 ev=pg.evaluate
 def esperar():
    pg.wait_for_function("readyView && !frame && !inflight && !loadnum && !queue.length && rendered>1")
    assert ev('!failed.length')
    assert not errors
 def foto(k):
    if os.getenv('CAPTURAS'):pg.screenshot(path=str(Path(os.getenv('CAPTURAS'))/(k+'.jpg')),quality=95)
 esperar()
 print(ev("[visita10.tipo,walk,X,Z,bz9.grupos.size,visita10.firme.caras.length,active.length]"))
 assert ev("visita10.tipo==='persona' && visita10.modelos.persona.p.visible && visita10.firme.caras.length>0")
 assert ev("laneGroups.some(b=>b.o.material.normalMap?.image?.width) && !!scene.environment")
 assert ev("active.some(n=>n.o.visible&&n.o.userData.wall.isMeshStandardMaterial&&n.o.geometry.attributes.uv1)")
 assert ev("Array.from(bz9.grupos.values()).some(g=>g.children.some(o=>o.material.name==='vidrio'&&o.material.metalness>0))")
 assert ev("stone7.normalMap.image.width && roofc.roughnessMap.image.width")
 assert ev("laneGroups.some(b=>b.o.visible && b.o.material.name==='Enlosado')")
 foto('juan')
 ev("visita10.toma=3;mostrarToma15();animate()")
 esperar()
 foto('frente')
 ev("puente(0);yaw=-2.52;elegir10('ciguena')")
 pg.wait_for_function("visita10.tiempo>.055")
 ev("pausar10()")
 esperar()
 assert ev("visita10.pausa && visita10.modelos.ciguena.p.visible")
 print(ev("[water.visible,visita10.tipo,active.filter(n=>n.o.visible&&n.o.userData.roof?.isMeshStandardMaterial).length]"))
 assert ev("water.visible && active.some(n=>n.o.visible&&n.o.userData.roof?.isMeshStandardMaterial)")
 print(ev("[scene.getObjectByName('Ramas próximas').count,riverUniform.haciaSol.value.length(),viewer.info.render.calls]"))
 assert ev("scene.getObjectByName('Ramas próximas').count>0 && riverUniform.haciaSol.value.length()>.99")
 foto('ciguena')
 ev("salir10();ev=true;state()")
 esperar()
 assert ev("active.every(n=>!n.o.visible||(!n.o.userData.wall.isMeshStandardMaterial&&!n.o.userData.roof)) && !bz9.grupos.size")
 ev("ev=false;abrirEra10(1)")
 esperar()
 assert ev("active.every(n=>!n.o.visible) && !water.visible && visita10.erario[1].visible")
 print('Marcha, materiales, cubiertas, vuelo, evidencia y separación histórica OK')
 br.close()

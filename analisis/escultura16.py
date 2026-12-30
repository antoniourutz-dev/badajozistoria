from pathlib import Path
import numpy as np
from collections import defaultdict
def geometria(d):
    piezas=defaultdict(list)
    pts=[];uv=[]
    for l in (d/'hm').read_text().splitlines():
        p=l.split()
        if not p:continue
        if p[0]=='v':pts.append(list(map(float,p[1:])))
        elif p[0]=='vt':uv.append(list(map(float,p[1:])))
        elif p[0]=='g':nombre=p[1]
        elif p[0]=='f':piezas[nombre].append([tuple(int(v)-1 for v in q.split('/')[:2]) for q in p[1:]])
    xyz=np.array(pts)
    for nombre,peso in [('man.target',.78),('adult.target',.22)]:
        data=np.loadtxt(d/nombre)
        xyz[data[:,0].astype(int)]+=data[:,1:]*peso
    return xyz,np.array(uv),piezas
def centro(g):return xyz[np.unique(np.array(piezas[g])[:,:,0])].mean(0)

# Blender 4.3 en modo de fondo. Solo se extraen la cabeza y una mano.
import bpy, hashlib, base64, json, sys
fuentes=Path(sys.argv[-1])
for nombre,huella in [
 ('hm','8e761e6624b8f54536409135d1636da63b32486a90d4897f84e121d144f6fb4c'),
 ('man.target','70e228ba7164737dae664454394536fc5935fa48d333c1a97d77e2dc6eacc5f5'),
 ('adult.target','b0d2b1d58cba0358af59833740e70229265f7da1c20a11240f4123b7192cfd6d')]:
    assert hashlib.sha256((fuentes/nombre).read_bytes()).hexdigest()==huella
xyz,uv,piezas=geometria(fuentes)
def normal(v):return v/np.linalg.norm(v)
def forma(nombre):
    fs=np.array(piezas['body'])
    mano=nombre=='mano'
    if mano:
        origen=centro('joint-l-hand')
        dedos=centro('joint-l-finger-3-1')
        abajo=normal(dedos-origen)
        frente=centro('joint-l-finger-2-1')-centro('joint-l-finger-5-1')
        eje=normal(np.cross(abajo,frente))
        frente=normal(np.cross(eje,abajo))
        # Orientar el pulgar hacia delante y relajar las dos falanges distales.
        X,Y,Z=((xyz-origen)@np.column_stack([eje,-abajo,-frente])).T*.094
        sel=(xyz[fs[:,:,0],0].mean(1)>4.4)&(Y[fs[:,:,0]].mean(1)<.035)
        X-=np.maximum(0,-Y-.079)**2*4.3
        X-=np.maximum(0,-Y-.121)**2*2.7
        Y+=np.maximum(0,-Y-.096)**2*2.5
        Y-=.251
    else:
        sel=xyz[fs[:,:,0],1].mean(1)>6.81
        X,Y,Z=(xyz-[0,7.40,.51]).T*np.array([[-.106],[.106],[-.106]])
        def pincel(x,y,z,a,b,c):return np.exp(-((np.abs(X)-x)/a)**2-((Y-y)/b)**2-((Z-z)/c)**2)
        # Ajustes locales sobre pómulos, barbilla, puente nasal, comisuras y cejas.
        Z-=.0026*pincel(.042,.055,-.09,.018,.017,.024)
        Z-=.0028*pincel(.0,-.015,-.09,.035,.021,.027)
        Z-=.0022*pincel(.006,.057,-.116,.01,.022,.03)
        X*=1+.044*pincel(.051,.008,-.055,.03,.021,.047)
        Y+=.0032*pincel(.024,.002,-.103,.012,.014,.025)
        Y+=.0019*pincel(.037,.099,-.10,.018,.011,.02)
        X*=1-.063*pincel(.08,.043,.01,.021,.029,.03)
    fs=fs[sel];pos=np.column_stack((X,Y,Z))
    indices,inverso=np.unique(fs[:,:,0].ravel(),return_inverse=True)
    caras=inverso.reshape((-1,4))
    m=bpy.data.meshes.new(nombre)
    m.from_pydata(pos[indices].tolist(),[],caras.tolist());m.update()
    obj=bpy.data.objects.new(nombre,m);bpy.context.collection.objects.link(obj)
    bpy.context.view_layer.objects.active=obj
    # Relajar uniones con suavizado laplaciano suave, conservando el contorno.
    mod=obj.modifiers.new('Acabado del modelado','SMOOTH')
    mod.factor=.15 if mano else .095
    mod.iterations=2
    bpy.ops.object.modifier_apply(modifier=mod.name)
    m=obj.data
    m.calc_loop_triangles()
    tabla={};verts=[];tris=[]
    for tri in m.loop_triangles:
        for i in tri.loops:
            l=m.loops[i]
            k=l.vertex_index
            t=fs[i//4,i%4,1]
            assert k==caras.ravel()[i]
            u,v=uv[t]
            u=(u*2048-1280)/768
            v=(v*2048-272)/1456
            if mano or not (0<u<1 and 0<v<1):
                u,v=.20,.37
                t=-1
            if (k,t) not in tabla:
                tabla[k,t]=len(verts)
                a=m.vertices[k]
                verts.append([*np.rint(np.array(a.co)*50000),round(u*30000),round(v*30000)])
            tris.append(tabla[k,t])
    assert np.abs(verts).max()<=32767 and len(verts)<65535
    print(nombre,len(verts),len(tris)//3,np.min(verts,axis=0)[:3]/50000,np.max(verts,axis=0)[:3]/50000)
    def codificar(arr,tipo):return base64.b64encode(np.array(arr,dtype=tipo).tobytes()).decode()
    return [codificar(verts,'<i2'),codificar(tris,'<u2')]
resultado={t:forma(t) for t in ['rostro','mano']}
(Path(__file__).resolve().parents[1]/'web'/'anatomia16.js').write_text('// MakeHuman HM08 CC0 y trabajo propio. Generado en Blender.\nconst anatomia16='+json.dumps(resultado,separators=(',',':'))+';\n',encoding='utf-8')

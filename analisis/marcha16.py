"""Lectura de BVH y retargeting de la marcha CMU 02_01 al caminante de Badajozistoria."""
import hashlib, json, sys
from pathlib import Path
import numpy as np
from scipy.spatial.transform import Rotation
from scipy.signal import find_peaks
from scipy.ndimage import gaussian_filter1d

def leer(archivo):
    # La conversión de cgspeed ordena los canales de giro de este sujeto en Z, Y, X.
    jerarquia, datos=archivo.read_text().split('MOTION')
    lineas=datos.strip().splitlines()
    v=np.loadtxt(lineas[2:])
    assert len(v)==int(lineas[0].split(':')[1]) and abs(float(lineas[1].split(':')[1])*120-1)<.00001
    pila=[]; pos={}; rot={}; i=0
    for linea in jerarquia.splitlines():
        p=linea.split()
        if not p:continue
        if p[0] in ('JOINT','ROOT','End'):nombre=p[1]
        elif p[0]=='{':pila.append(nombre)
        elif p[0]=='}':pila.pop()
        elif p[0]=='OFFSET':des=np.array(p[1:],float)
        elif p[0]=='CHANNELS':
            if int(p[1])==6:i+=3
            assert p[-3:]==['Zrotation','Yrotation','Xrotation']
            r=Rotation.from_euler('ZYX',v[:,i:i+3],degrees=True);i+=3
            if len(pila)>1:
                padre=pila[-2]
                pos[nombre]=pos[padre]+rot[padre].apply(des)
                rot[nombre]=rot[padre]*r
            else:
                pos[nombre]=v[:,:3]
                rot[nombre]=r
    assert i==v.shape[1]
    return pos

def curvas(p):
    def relativo(a,b):return p[b]-p[a]
    def angulo(a,b):
        x,y,z=relativo(a,b).T
        return np.arctan2(z,-y)
    x,y,z=relativo('RightArm','LeftArm').T
    # Rumbo local hacia -Z. La izquierda del intérprete corresponde a X negativo.
    giro=np.arctan2(-z,x)
    x,y,z=relativo('LowerBack','Neck').T
    q=dict(torsion=giro, balance=np.arctan2(x,y),inclina=-np.arctan2(z,y),
           cabeza=-np.arctan2(*relativo('Neck','Head')[:,[2,1]].T))
    for k,j in [('Right','d'),('Left','i')]:
        u=angulo(k+'Arm',k+'ForeArm');b=angulo(k+'ForeArm',k+'Hand')
        q['brazo'+j]=u
        q['codo'+j]=b-u
        q['abre'+j]=np.arctan2(relativo(k+'Arm',k+'ForeArm')[:,0]*(1 if j=='i' else -1),-relativo(k+'Arm',k+'ForeArm')[:,1])
        q['pie'+j]=relativo(k+'UpLeg',k+'Foot')[:,2]
        q['alto'+j]=p[k+'Foot'][:,1]
    q['altura']=p['Hips'][:,1]
    return q

CLIPS=[
    ('02_01',68,201,'cf56db43157acc3d200b3d4215523f54d354a8926bea67e1f6c8031bd335ba7e'),
    ('02_02',69,186,'569a1dcb5dba169249761fe32c9fc1e5fed5e75db43bd50576a514e57d1ca7a1')
]
def generar(d):
    res=[]
    for nombre,a,b,sha in CLIPS:
        ruta=d/(nombre+'.bvh')
        if hashlib.sha256(ruta.read_bytes()).hexdigest()!=sha:raise ValueError(ruta)
        q=curvas(leer(ruta))
        picos=find_peaks(q['pied'],distance=80)[0]
        assert a in picos and b in picos
        # Dos apoyos derechos consecutivos. Se quita la deriva de cada canal antes de cerrar el ciclo.
        n=64
        def filtrar(k):
            f=gaussian_filter1d(q[k],1.6)[a:b+1]
            y=f-np.linspace(0,f[-1]-f[0],len(f))
            return gaussian_filter1d(np.interp(np.arange(n)*(b-a)/n,np.arange(len(y)),y),.85,mode='wrap')
        def centrar(k):
            y=filtrar(k);return y-np.mean(y)
        canales=[centrar(k) for k in ('torsion','balance','inclina','cabeza')]
        canales.append(centrar('altura')*.053)
        for lado in ('d','i'):
            canales.extend([filtrar(k+lado) for k in ('brazo','codo','abre')])
            v=filtrar('alto'+lado)
            canales.append((v-v.min())/np.ptp(v))
            z=filtrar('pie'+lado)
            canales.append(1-2*(z-z.min())/np.ptp(z))
        datos=np.stack(canales,axis=1)
        assert np.isfinite(datos).all()
        res.append(dict(toma=nombre,desde=a,hasta=b,duracion=(b-a)/120,curvas=datos.round(5).tolist()))
    return 'const tomas16='+json.dumps(res,separators=(',',':'))+';\n'
if __name__=='__main__':
    (Path(__file__).resolve().parents[1]/'web'/'marcha16.js').write_text(generar(Path(sys.argv[1])),encoding='utf-8')

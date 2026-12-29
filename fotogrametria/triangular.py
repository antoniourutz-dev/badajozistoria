"""Intersección de rayos con cámaras calibradas. Los datos no se envían a ningún servicio.
Requiere numpy. Uso: python triangular.py entrada.json > control.json
Coordenadas métricas de los centros en un marco común. Rotaciones de mundo a cámara.
K para píxeles sin distorsión. +Z frontal, +X derecha, +Y abajo.
"""
import json,sys
import numpy as np

def matriz(a,forma):
    m=np.asarray(a,dtype=float)
    if m.shape!=forma or not np.isfinite(m).all():raise ValueError('Matriz incorrecta')
    return m

def interseccion(camaras,observaciones):
    if len(observaciones)<2:raise ValueError('Se necesitan al menos dos estaciones')
    datos=[]
    for codigo,uv in observaciones.items():
        c=camaras[codigo]
        if not c.get('derechos') or not c.get('origen') or c.get('sin_distorsion') is not True:
            raise ValueError('Faltan procedencia, derechos o corrección óptica en '+codigo)
        R=matriz(c['R'],(3,3))
        K=matriz(c['K'],(3,3))
        if not np.allclose(R.T@R,np.eye(3),atol=1e-6) or np.linalg.det(R)<.9999:
            raise ValueError('Orientación inválida')
        if K[0,0]<=0 or K[1,1]<=0 or not np.allclose(K[2],[0,0,1]):
            raise ValueError('Calibración inválida')
        uv=matriz(uv,(2,))
        d=R.T@np.linalg.solve(K,np.r_[uv,1.])
        datos.append((codigo,matriz(c['centro'],(3,)),d/np.linalg.norm(d),K@R,uv))
    origen=datos[0][1]
    aa=[];bb=[]
    for _,c,d,_,_ in datos:
        M=np.eye(3)-np.outer(d,d)
        aa.append(M)
        bb.append(M@(c-origen))
    local,_,rango,sv=np.linalg.lstsq(np.vstack(aa),np.concatenate(bb),rcond=None)
    if rango!=3 or sv[-1]/sv[0]<1e-6:raise ValueError('No se puede determinar la profundidad')
    xyz=local+origen
    errores={}
    for cod,c,_,P,uv in datos:
        y=P@(xyz-c)
        if y[2]<=0:raise ValueError('Punto detrás de la cámara')
        errores[cod]=float(np.linalg.norm(y[:2]/y[2]-uv))
    ang=max(np.degrees(np.arccos(np.clip(abs(a[2]@b[2]),0,1))) for a in datos for b in datos)
    return dict(posicion_m=xyz.tolist(),angulo_max_grados=float(ang),residuos_px=errores,
                estado='pendiente de control externo')

def revisar(doc):
    if not doc.get('marco') or not doc.get('referencia_vertical'):raise ValueError('Falta el sistema de referencia')
    resultados={}
    for nombre,p in doc['puntos'].items():
        try:
            r=interseccion(doc['camaras'],p['pixeles'])
            if 'control_independiente_m' in p:
                r['distancia_control_m']=float(np.linalg.norm(matriz(p['control_independiente_m'],(3,))-r['posicion_m']))
            resultados[nombre]=r
        except (ValueError,KeyError,np.linalg.LinAlgError) as e:
            resultados[nombre]={'estado':'descartado','motivo':str(e)}
    return dict(marco=doc['marco'],referencia_vertical=doc['referencia_vertical'],puntos=resultados)

if __name__=='__main__':
    with open(sys.argv[1],encoding='utf-8') as f:
        print(json.dumps(revisar(json.load(f)),ensure_ascii=False,indent=2,allow_nan=False))

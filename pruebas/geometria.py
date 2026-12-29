from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'fotogrametria'))
from triangular import revisar

def camara(x):
    return {'centro':[x,0,0],'K':[[900,0,600],[0,900,400],[0,0,1]],'R':[[1,0,0],[0,1,0],[0,0,1]],
            'origen':'simulación de prueba','derechos':'sin imagen','sin_distorsion':True}
ensayo={'marco':'local sintético, sin enlace con la ciudad','referencia_vertical':'eje de ensayo',
 'camaras':{'a':camara(-1),'b':camara(1),'c':camara(0)},
 'puntos':{'valido':{'pixeles':{'a':[690,400],'b':[510,400],'c':[600,400]},'control_independiente_m':[0,0,10]},
           'paralelo':{'pixeles':{'a':[690,400],'b':[690,400]}},
           'invertido':{'pixeles':{'a':[510,400],'b':[690,400]}},
           'solo':{'pixeles':{'c':[0,400]}}}}
r=revisar(ensayo)['puntos']
assert r['valido']['distancia_control_m']<1e-8
assert max(r['valido']['residuos_px'].values())<1e-8
assert all(r[n]['estado']=='descartado' for n in ('paralelo','invertido','solo'))
print('Prueba sintética correcta. Ningún punto incorporado a la ciudad.')

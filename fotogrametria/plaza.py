"""Restitución proyectiva de los cuerpos altos de las Casas Coloradas.
Uso desde la raíz del proyecto con OpenCV 5.1, SciPy y NumPy
python3 fotogrametria/plaza.py /carpeta/de/tomas /carpeta/de/salida
Véanse licencias y alcance en el registro v17.
"""
import numpy as np, cv2 as cv
from scipy.optimize import least_squares
from pathlib import Path
import itertools,json,hashlib,sys
cv.setNumThreads(1)
# Sistema auxiliar para contrastar la proyección, sin escala topográfica.
# x hacia la izquierda del testero, y hacia abajo, z hacia el lateral derecho.
# DD 31 y DD 35 fijan los planos de referencia. No se estiman intrínsecos físicos.
HUELLAS={'DD31.jpg': 'f436f23b12fdf02f2a659844495908abebe37d1ecb1bf705973165fb7515dd1c', 'DD35.jpg': '2039113160938c516c556ee635dcf31dbb26b6dc097ea146d0ad8426b54e49eb', 'DD49.jpg': '22b203daf13f69ca1ca8064ad7a9eb5c38717a496ae8e1664fa31cbcaa3a3006', 'DD50.jpg': '8ac2a453e391b0abb50a1eba0d14d443d76291cfb339e963eb893e6fa02948f4'}
W,L,H=26.35,29.24,7.23
def proyector(a,b,c,centro,lateral):
 P=np.zeros((3,4));P[:,3]=a,b,1;P[1,1]=(c-b)/H
 for i,(x,y,z,m) in enumerate([centro,lateral]):
  P[:,2*i]=(np.array([x,y,1])*(c-b)/(z-y)-P[:,3])/m
 return P
def inv(P,j,px,py):
 p=np.linalg.inv(P[:,[j,1,3]])@[px,py,1]
 return p[:2]/p[2]
A=proyector(1506,80,462,(20,44,450,W),(2095,-117,420,10.15))
B=proyector(25,63,375,(-557,72,493,15.32),(1432,102,536,L))
C=proyector(825,519,839,(280,199,771,7.63),(1326,212,768,10.15))
P0=np.array([A,B,C])
ids=[31,35,50,49];datos=[[3900,1589,1276],[2360,837,310],[1570,0,0],[1360,0,110]]
def leer(k):
 f=ENTRADA/('DD%d.jpg'%ids[k])
 if hashlib.sha256(f.read_bytes()).hexdigest()!=HUELLAS[f.name]:raise ValueError(f)
 img=cv.imread(str(f))
 w,x,y=datos[k];r=img.shape[1]/w
 return img,np.array([[r,0,r*x],[0,r,r*y],[0,0,1.]])
def alzado(img,mat,P,j,r):
 n=[W,0,L][j];anch=int(round(n*r));alto=int(round(H*r))
 # En los dos paños, el origen vertical parte de la cornisa y el horizontal de la esquina.
 M=mat@P[:,[j,1,3]]@np.diag([1/r,1/r,1])
 Q=cv.warpPerspective(img,M,(anch,alto),flags=cv.WARP_INVERSE_MAP|cv.INTER_LINEAR)
 d=cv.warpPerspective(np.ones(img.shape[:2],np.uint8),M,(anch,alto),flags=cv.WARP_INVERSE_MAP|cv.INTER_NEAREST)
 return Q,cv.erode(d,np.ones((25,25),np.uint8))
def extraer(r=58):
 fichas={}
 for i in range(3):
  img,mat=leer(i)
  for j in [0,2]:
   al,d=alzado(img,mat,P0[i],j,r)
   if j==2:d[:,int(18*r):]=0
   des=cv.SIFT_create(contrastThreshold=.027)
   k,t=des.detectAndCompute(cv.cvtColor(al,cv.COLOR_BGR2GRAY),d)
   a=np.array([p.pt for p in k])/r
   fichas[i,j]=(a,np.sqrt(t/(t.sum(axis=1,keepdims=True)+1e-6)))
 tabla=[]
 for (i,k),j in itertools.product(itertools.combinations(range(3),2),[0,2]):
  a,t=fichas[i,j];b,u=fichas[k,j]
  matches=cv.BFMatcher().match(t,u);rev=cv.BFMatcher().match(u,t)
  usada=set()
  for m in sorted(matches,key=lambda s:s.distance):
   if rev[m.trainIdx].trainIdx!=m.queryIdx or m.distance>.55:continue
   v,w=a[m.queryIdx],b[m.trainIdx];cell=tuple((v*10).astype(int))
   if np.linalg.norm(v-w)>.64 or cell in usada:continue
   usada.add(cell)
   def pix(i,v):
    p=P0[i][:,[j,1,3]]@[*v,1];return list(p[:2]/p[2])
   tabla.append([i,k,j,*pix(i,v),*pix(k,w)])
 return np.array(tabla)
def dist(P,M):
 e=[]
 for l in range(2):
  d=np.zeros((len(M),2))
  for i in range(3):
   for j in [0,2]:
    mask=(M[:,l]==i)&(M[:,2]==j)
    u=np.c_[M[mask,3+l*2:5+l*2],np.ones(mask.sum())]@np.linalg.inv(P[i][:,[j,1,3]]).T
    d[mask]=u[:,:2]/u[:,2:]
  e.append(d)
 return e[0]-e[1]
def ajustar(M):
 # Horizontales de referencia con verticales corregidas en la publicación.
 escala=np.array([[.9,0,1.3,4],[.65,.45,.65,4],[.0007,0,.0013,0]])
 escala=np.broadcast_to(escala,P0.shape).copy();escala[0,:,[0,1,3]]=0;escala[1,:,[1,2,3]]=0
 def generar(x):return P0+escala*x.reshape(P0.shape)
 x=np.zeros(P0.size)
 train=(np.arange(len(M))%5)!=0
 for it in range(4):
  mask=train&(np.linalg.norm(dist(generar(x),M),axis=1)<[.65,.25,.13,.075][it])
  data=M[mask]
  def fun(v):return np.r_[(dist(generar(v),data)/.026).ravel(),v*2]
  x=least_squares(fun,x,loss='soft_l1',ftol=1e-6,max_nfev=40).x
  print(it,len(data),np.percentile(np.linalg.norm(dist(generar(x),M),axis=1),[20,50,75,90]),flush=True)
 return generar(x)
def proyectar(P,X):
 q=P@np.r_[X,1];return q[:2]/q[2]
def triangular(P,M):
 ret=[]
 for h,(i,k,j,*px) in enumerate(M):
  i,k,j=map(int,[i,k,j]);a,b=P[i],P[k];u,v=np.array(px).reshape(2,2)
  p=cv.triangulatePoints(a,b,u[:,None],v[:,None]).flatten();xyz=p[:3]/p[3]
  if any((p@np.r_[xyz,1])[2]<.06 for p in [a,b]):continue
  err=np.linalg.norm(np.r_[proyectar(a,xyz)-u,proyectar(b,xyz)-v].reshape(2,2),axis=1)
  if not np.isfinite(xyz).all():continue
  err*=np.array([2360/datos[n][0] for n in (i,k)])
  ret.append([*xyz,i,k,j,max(err),h%5==0,*px])
 return np.array(ret)
def mosaico(P,out):
 # Texturas de los paramentos. Se retienen los huecos sin documentar fuera de las piezas.
 r=96
 base,mat=leer(0)
 f,_=alzado(base,mat,P[0],0,r)
 alto,ancho=f.shape[:2]
 # Registro local DD31 a DD50 para la zona oculta por la farola de la plaza.
 # La matriz utiliza coordenadas de las copias de trabajo identificadas en datos.
 h=np.array([[-14.3627398,-.0307159905,11648.9452],[-8.16640309,-10.7613196,6995.74668],[-.0087003251,-.000148929691,1.]])
 del base
 otra,t=leer(2)
 q,ok=alzado(otra,t@h,P[0],0,r)
 u,v=np.meshgrid(np.arange(ancho)/r,np.arange(alto)/r)
 mascara=(u>5.47)&(u<7.98)&(v>3.64)&(ok>0)
 # En el mismo plano se toma la segunda observación y se iguala su ganancia fotométrica.
 zona=(u>4)&(u<8)&(v<3.6)&(v>.5)
 gain=np.percentile(f[zona],82,axis=0)/np.maximum(1,np.percentile(q[zona],82,axis=0))
 a=cv.GaussianBlur(mascara.astype('float32'),(9,9),2)[:,:,None]
 f=np.clip(f*(1-a)+q*gain*a,0,255).astype('uint8')
 del otra,q
 lateral,t=leer(1)
 b,_=alzado(lateral,t,P[1],2,r)
 del lateral
 # DD49, arranque del paño claro. Apoyo en las dos líneas de cornisa.
 muro,t=leer(3)
 w=995
 matriz=cv.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,alto],[0,alto]]),np.float32([[81,78],[666,346],[666,631],[74,567]]))
 blanco=cv.warpPerspective(muro,t@matriz,(w,alto),flags=cv.WARP_INVERSE_MAP|cv.INTER_LINEAR)
 for i,o in enumerate([f[:,::-1],b,blanco]):
  # El remate escalonado se recorta en la malla. Excluimos el fondo ajeno al edificio.
  if i==1:
   o[:round(82*alto/354),round(1006*o.shape[1]/1433):]=0
   o[:round(247*alto/354),round(1077*o.shape[1]/1433):]=0
  assert cv.imwrite(str(out/('plaza17-%d.webp'%i)),o,[cv.IMWRITE_WEBP_QUALITY,91])
def resolver(P,M):
 R=triangular(P,M)
 c=R[R[:,7]>0];v=R[(R[:,6]<=2)&(np.abs(np.where(R[:,5]==0,R[:,2],R[:,0]))<=.55)]
 def lista(x):return np.round(x,6).tolist()
 return dict(dd=ids[:3],sistema='Relativo a la esquina, sin escala absoluta',anchoTrabajo=2360,
  proyecciones=P.round(12).tolist(),ajustes=datos[:3],n=len(M),control=len(c),
  columnasCandidatos=['fotoA','fotoB','plano','uA','vA','uB','vB'],erroresReserva=lista(c[:,6]),
  mediana=float(np.median(c[:,6]).round(3)),p90=float(np.percentile(c[:,6],90).round(3)),
  columnas=['x','y','z','fotoA','fotoB','plano','residuoMax','reserva','uA','vA','uB','vB'],
  pares=lista(v),observaciones=lista(M))
if __name__=='__main__':
 ENTRADA=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
 M=extraer()
 P=ajustar(M)
 datos3d=resolver(P,M)
 print(len(datos3d['pares']),datos3d['control'],datos3d['mediana'],datos3d['p90'])
 (out/'nube17.json').write_text(json.dumps(datos3d,separators=(',',':'),ensure_ascii=False)+'\n')
 mosaico(P,out)

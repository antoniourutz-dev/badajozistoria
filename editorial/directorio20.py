"""Catálogo de vías y menciones. Las asociaciones históricas se revisan a mano.
Los índices de los frentes solo enlazan geometría ya presente en los GLB.
"""
from pathlib import Path
import math, json, struct, hashlib
from collections import defaultdict

aqui=Path(__file__).parent

def filas(nombre):
    for l in (aqui/nombre).read_text('utf-8').splitlines():
        if l.strip() and not l.startswith('#'):
            yield l.split('|')

def vias_glb(d):
    vias={}
    for archivo in d.rglob('*.glb'):
        raw=archivo.read_bytes()
        n=struct.unpack_from('<I',raw,12)[0]
        doc=json.loads(raw[20:20+n])
        if 'EXT_structural_metadata' not in doc.get('extensions',{}):
            continue
        def columna(k):
            p=doc['extensions']['EXT_structural_metadata']['propertyTables'][0]['properties']
            v=doc['bufferViews'][p[k]['values']]
            return struct.unpack_from('<%di'%(v['byteLength']//4),raw,n+28+v['byteOffset'])
        vias.update(zip(columna('clave'),columna('via')))
    return vias

def geometria(d,reg):
    leer=lambda n:json.loads((d/(n+'.json')).read_text('utf-8'))
    malla=leer('malla')[0]
    vias=vias_glb(d)
    ejes={i:(nombre,pts) for i,_,_,nombre,pts in leer('ribera')['roads']}
    # La misma interpolación bilineal y las mismas exclusiones que en el motor.
    grillas=[]
    for a,b,w,h,r,k in [(0,0,4096,3072,4,'centro'),(-6144,-4608,16384,12288,16,'city'),(-16384,-33792,57344,73728,64,'global')]:
        grillas.append((a,b,w,h,r,memoryview((d/(k+'.bin')).read_bytes()).cast('h')))
    def terreno(x,z):
        for a,b,w,h,r,datos in grillas:
            if a<=x<a+w and b<=z<b+h:
                n=w//r
                p=min(n-1.001,max(0,(x-a)/r-.5))
                q=min(h/r-1.001,max(0,(z-b)/r-.5))
                i=int(p)+int(q)*n
                u,v=p%1,q%1
                return ((datos[i]*(1-u)+datos[i+1]*u)*(1-v)+(datos[i+n]*(1-u)+datos[i+n+1]*u)*v)*.1
        raise ValueError('Fuera de la maqueta')
    grupos=defaultdict(list)
    for i,(a,b,c,e,t,_,clave,edificio,_,way) in enumerate(leer('frentes')):
        if clave==58239 or len(malla.get(str(clave),[]))>6:
            continue
        via=vias.get(clave,-1)
        if via<0 or way not in ejes:
            continue
        x,z=(a+c)/20,(b+e)/20
        l=math.hypot(c-a,e-b)
        u=(x-2426.3)*math.cos(.542)+(z-1217.2)*math.sin(.542)
        v=-(x-2426.3)*math.sin(.542)+(z-1217.2)*math.cos(.542)
        if not 2.35<=t/10-terreno(x,z)<=42 or (-70.8<u<1.8 and -1.8<v<28.15):
            continue
        nombre,p=ejes[way]
        mejor=144
        for (x1,z1),(x2,z2) in zip(p,p[1:]):
            dx,dz=x2-x1,z2-z1
            q=min(1,max(0,((x-x1)*dx+(z-z1)*dz)/(dx*dx+dz*dz or 1)))
            xx,zz=x1+q*dx,z1+q*dz
            dist=(x-xx)**2+(z-zz)**2
            if dist<mejor:
                mejor=dist
                pie=(xx,zz)
        if not 1<=mejor<144:
            continue
        # Mirada exterior. Rechazar medianeras dirigidas de espaldas al eje.
        nx,nz=pie[0]-x,pie[1]-z
        if ((b-e)*nx+(c-a)*nz)<l*math.sqrt(mejor)*.55:
            continue
        grupos[via].append([i,edificio,round(pie[0],2),round(pie[1],2),round(l/10,1)])
    total=0
    for via,lista in grupos.items():
        lista.sort(key=lambda f:(f[2],f[3],f[0]))
        reg[str(via)]['frentes']=len(lista)
        reg[str(via)]['casas']=len({f[1] for f in lista})
        total+=len(lista)
    print(f'{total} frentes en {len(grupos)} entradas con punto de observación')
    return grupos

# Breves lecturas a partir de las dos fichas enlazadas en cada entrada.
lecturas={
 '84':'Empieza por Sanabria y acaba en el Puerto. Entre ambos aparecen Bárzenas, Berdello y Pedro de Mendoza. ¿Cinco calles? Lozano distribuye esos nombres por cinco tramos de Afligidos. En el reparto sanitario basta una palabra para toda la entrada.',
 '165':'Quien busque las Ollerías tiene dos pistas en el mismo libro. En Arco Agüero, Lozano las coloca al principio. Más allá vienen Cementerio, Besana y dos tramos del Olivo. Unas páginas después vuelve a citar Ollerías en San Gabriel.',
 '755':'En el cuarto distrito una aclaración entre paréntesis conserva el Pozo. El cuadro de Lozano añade San Onofre y reserva el Chaparral para el extremo de la calle. Aunque conozcamos los tres nombres, todavía falta trazar sus límites.',
 '382':'Si una escritura sitúa la casa en Dosma, ¿hacia dónde ir? Lozano coloca ese nombre junto a Doctor Lobato y advierte que en su tiempo lo lleva otra calle. En el reparto sanitario ya figuran por separado, en barrios distintos del cuarto distrito.',
 '392':'Una dirección que dice Dosma necesita fecha. Lozano asocia esta entrada con los Peinados y, en otra línea, recoge Dosma entre los nombres de Doctor Lobato. El apéndice sanitario separa ambas calles.',
 '415':'Aguadores, zurradores, tenerías. El nombre de Encarnación esconde un pequeño vocabulario de oficios. Solo en el caso de las tenerías concreta Lozano la posición dentro de la calle. Hay que buscar en la parte baja.',
 '1468':'En el cuadro de nombres, el Campo de San Francisco conduce a Minayo. En el apéndice de sanidad, Minayo y la plaza de San Francisco son dos entradas distintas. Incluso pertenecen a barrios distintos del mismo distrito.',
 '1017':'A mitad de la búsqueda aparece el rastro. Lozano reserva para el segundo tramo de San Juan la mención de las Carnicerías y el Rastro. El apéndice de las ordenanzas permite situar San Juan en su distrito, pero no dibujar la línea entre tramos.',
 '167':'El apéndice sanitario recuerda la Sal. Lozano precisa «nueva» y deja en otra entrada la sal vieja. Para seguir esa segunda pista hay que abrir la calle de Sepúlveda.',
 '1044':'En la página de Sepúlveda aparece la sal vieja. Tres páginas antes, al hablar de Arias Montano, Lozano había mencionado la nueva. Con una sola palabra de diferencia, la búsqueda cambia de calle.',
 '1425':'El apéndice sanitario sitúa la Plaza Alta en el primer distrito. Para reencontrarla en el cuadro de Lozano hay que pasar las páginas buscando a un rey. Bajo Alfonso IX reaparecen la Plaza Alta y la del Concejo.',
 '1488':'¿Cómo podía reunir una plaza el nombre de un santo y el de una cárcel? Lozano los empareja en su cuadro y vuelve a citar San José entre los nombres que habían perdurado. La equivalencia por sí sola no fecha el cambio.',
 '242':'En la lista del segundo distrito se lee Álamo. En el cuadro de Lozano aparece Pedro del Álamo y se acota la pista al primer tramo. Quedan por delante Gonzalo de León, la Parra y los Remedios viejos.',
 '787':'En el primer distrito figura Zapatería, en singular. Al buscar a Moreno Zancudo en el cuadro aparece Zapaterías. Hay una pista para seguir en los padrones. Queda por precisar qué parte de la calle cubría cada denominación.',
 '1129':'La lista del cuarto distrito ya recoge Vasco Núñez. En el cuadro posterior, bajo esas mismas palabras, Lozano anota Cabios. Que el libro sea posterior no implica que ese nombre también lo sea.'
}

def generar(out,datos,marca):
    d=out/'data'
    visor=(out/'index.html').read_text('utf-8')
    st=json.JSONDecoder().raw_decode(visor.split('const ST=')[1])[0]
    catastral=json.loads((d/'calles.json').read_text('utf-8'))
    assert [a[1:] for a in st]==[a[1:] for a in catastral]
    # Impedir que una reordenación de las vías desplace la historia a otro sitio.
    assert hashlib.sha256('\n'.join(c[4] for c in st).encode()).hexdigest()=='d13a20b859b9c5ea998545ffdbb85c09f3fdf3c470e0184b098aa49647d6f91d'
    reg={str(i):dict(id=str(i),n=n,codigo=r,total=t) for i,(n,x,z,t,r) in enumerate(st)}
    for k,p,n,a in filas('rotulos20.txt'):
        r=reg.setdefault(k,dict(id=k,n=n))
        r.setdefault('lozano',[]).append([p,n,a])
    for p,distrito,barrio,linea in filas('distritos20.txt'):
        for par in linea.split(';'):
            k,n=par.split(' ',1)
            r=reg.setdefault(k,dict(id=k,n=n))
            assert 'sanidad' not in r
            r['sanidad']=[p,distrito,barrio,n]
    # Los códigos remiten a la edición de 2020, nunca a tarifas vigentes.
    for fila in (aqui/'municipio20.txt').read_text('utf-8').splitlines():
        k,numero,pagina,articulos=fila.split()
        reg[k]['municipal']=[numero,int(pagina),int(articulos)]
    reg['paseo']=dict(id='paseo',n='Paseo de San Francisco')
    for k,i,n,fichero in filas('placas20.txt'):
        reg[k].setdefault('placas',[]).append([int(i),n,fichero])
    for k,entrada in reg.items():
        if k.isdigit() and k not in ('1425','790') and entrada.get('lozano'):
            entrada['n']=entrada['lozano'][0][1]
    for k,n in [('349','Calle Concepción Arenal'),('399','Calle Duque de San Germán'),('1496','Plaza de la Soledad'),
                ('622','Calle José Terrón'),('1443','Plaza de España'),('1490','Plaza de Santa Ana'),
                ('1486','Plaza de San Francisco'),('839','Calle Obispo San Juan de Ribera'),('980','Ronda del Pilar')]:
        reg[k]['n']=n
    for k,v in lecturas.items():
        reg[k]['texto']=v
    for a,b in [('382','392'),('167','1044'),('1468','1486'),('165','1007'),('787','zapateria'),
                ('montesino','780'),('1028','santana'),('soledad','1496'),
                ('constitucion','plazajuan'),('1425','constitucion'),('vicente','1417'),
                ('andres','1433'),('corregidores','1069'),('alameda','38'),('cansado','736'),
                ('mesones','1024'),('doblados','pablo'),('moraleja','937'),('magdalena','1136'),('larga','454'),
                ('paseo','1486'),('norte','818'),('937','1161'),('272','601'),('255','980'),('790','389'),('501','1460'),('480','557'),('349','concepcion'),('constitucion','1443'),('plazavieja','1475'),('rio','601'),('nueva','359'),('padres','montesino'),('matadero','357')]:
        for i,j in [(a,b),(b,a)]:
            reg[i].setdefault('ver',[]).append(j)
    for k,t in {
      '790':'D20-01 · El cuadro imprime Muñoz Torreros. En el apéndice y en Catastro se lee Muñoz Torrero. La coincidencia de Gobernador apoya la relación. Falta acotar el tramo.',
      'montesino':'D20-02 · El cuadro usa Montesino en singular. Montesinos es la forma del índice actual. Falta comprobar la continuidad en padrones.',
      '780':'D20-02 · El cuadro de Lozano emplea Montesino. La concordancia queda abierta.',
      '1129':'D20-03 · Lozano escribe Cabios. La lectura de Cavios y otras variantes se conserva en K32. No se asigna una grafía única.',
      '787':'D20-04 · La diferencia entre Zapatería y Zapaterías requiere contraste con la delimitación de los tramos.',
      '245':'El facsímil imprime «Cácerez». Se conserva esa grafía.',
      '1024':'La forma catastral está abreviada. El vínculo con el nombre completo es probable.',
      'constitucion':'No se vincula por homonimia a la Plaza Constitución del índice actual.',
      'pablo':'La coincidencia con una calle de Valdebótoa no identifica la calle del cuadro.',
      '1161':'D20-07 · La galería asocia Moraleja con Zurbarán y también con Ramón Albarrán. Lozano registra Moraleja bajo esta última. Faltan los límites de los tramos.',
      '937':'D20-07 · Dos fotos de la galería municipal sitúan Moraleja bajo rótulos diferentes. Véase también Zurbarán.',
      '389':'D20-08 · Lozano vincula Gobernador viejo con Donoso Cortés. Una placa de la galería lo hace con Muñoz Torrero.',
      '272':'D20-09 · La placa empareja Río con Cardenal Carvajal. Lozano recoge Río bajo Joaquín Sama. Quedan por localizar ambos tramos.',
      '601':'D20-09 · Contrastar con la placa de Cardenal Carvajal antes de equiparar los trazados.',
      '255':'D20-10 · El Peso de los Cerdos figura en Calado en el cuadro y junto a Ronda del Pilar en la galería municipal. Falta precisar qué espacio designaba.',
      '980':'D20-10 · Véase también Calado en el cuadro de nombres.',
      '1496':'D20-05 · La autoría de Las Tres Campanas depende de la fase que se esté estudiando. D20-06 · Queda abierta la atribución de la casa del número 13.'
    }.items():
        reg[k]['nota']=t
    relatos={}
    for l in (aqui/'calles19.txt').read_text('utf-8').splitlines():
        if l.startswith('# '):
            v=l[2:].split('|')
            relatos[v[0]]=v[5]
    reg['790']['nota']+=' D20-08 · La placa dice Gobernador Viejo. El cuadro lo llama nuevo y sitúa el viejo en Donoso Cortés.'
    reg['392']['texto']+=' La placa del Picadero aporta una tercera pista.'
    reg['1161']['texto']='Busca el mismo azulejo en dos fachadas distintas. La palabra Moraleja aparece tanto bajo Zurbarán como bajo Ramón Albarrán. En otra imagen, el rótulo de Zurbarán comparte pared con Lagares, el nombre que recuerda el reparto sanitario.'
    reg['790']['texto']='¿Gobernador viejo o nuevo? En una de las esquinas de Muñoz Torrero se lee viejo. El cuadro de Lozano dice nuevo. El apéndice sanitario se limita a Gobernador. La pista más precisa está en otro azulejo de la misma calle, el que dice Braguetilla.'
    reg['1069']['texto']='En una foto, debajo de Soto Mancera se lee Bodegas. En otra aparece Corregidores. Los dos nombres ya compartían una línea del cuadro de Lozano.'
    reg['480']['texto']='Dos placas, una calle. La Aduana aparece en la lista sanitaria y en el cuadro de Lozano. La Portería de Santa Catalina asoma en la segunda fotografía de Francisco Pizarro. En el cuadro hay que buscarla también bajo Hernán Cortés.'
    for k,rel in {
      '1017':'san-juan carnicerias','755':'menacho','1496':'soledad','787':'moreno-zancudo',
      '1129':'vasco-nunez rotulos','167':'sal','1425':'plaza-alta','242':'sandoval','785':'penas',
      '1460':'descalzas','1468':'minayo','265':'campillo','245':'campillo','780':'montesinos',
      '1115':'penas','1485':'san-agustin','1028':'comedor','penas':'penas','rio':'calle-rio comedor',
      'estacion':'estacion','1486':'menacho','agustin':'san-agustin','922':'puerta-nueva'
    }.items():
        reg[k]['cuentos']=[[i,relatos[i]] for i in rel.split()]
    for k,ruta in zip('1017 787 755 780 1129 1460 1468'.split(),
                      'san-juan moreno-zancudo menacho montesinos vasco-nunez descalzas minayo'.split()):
        reg[k]['ruta']=ruta
    reg['1496']['edificios']=[2,13]
    grupos=geometria(d,reg)
    definiciones={
        'lozano':datos['N19']['fuentes'][0][:2],
        'sanidad':datos['K22']['fuentes'][0][:2],
        'placas':'https://turismo.aytobadajoz.es/2020/12/10/completada-la-instalacion-de-las-placas-con-los-nombres-historicos-de-las-calles-de-badajoz/',
        'municipal':'https://www.aytobadajoz.es/files/archivos/ayto/2020_03/callejero_2020.pdf',
        'ad':'https://www.catastro.hacienda.gob.es/INSPIRE/Addresses/06/06900-BADAJOZ/A.ES.SDGC.AD.06900.zip'
    }
    compacto=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
    (d/'frentes20.json').write_text(compacto(grupos),'utf-8')
    (d/'callejero.json').write_text(compacto(dict(fuentes=definiciones,entradas=list(reg.values()))),'utf-8')
    nombres=[[k,r['n'],' '.join([r.get('sanidad',[''])[-1]]+[' '.join(a[1:]) for a in r.get('lozano',[])]+[a[1] for a in r.get('placas',[])])]
             for k,r in reg.items() if 'lozano' in r or 'sanidad' in r or 'placas' in r]
    (d/'indice-nombres.json').write_text(compacto(nombres),'utf-8')
    print(len(st),'entradas actuales,',len(nombres),'con mención o ficha histórica separada')
    p=out/'callejero.html'
    p.write_text(p.read_text('utf-8').replace('{{marca}}',marca),'utf-8')

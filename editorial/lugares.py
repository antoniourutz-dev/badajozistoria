"""Índice temático. Los identificadores de escena no sustituyen coordenadas de archivo."""
from html import escape as e
import json
zonas={'raya':'La Raya y el río','fortaleza':'La fortaleza','casco':'El casco','barrios':'Los barrios','entorno':'Fuera del núcleo urbano'}
# slug, zona, título, pregunta, evidencias en orden de lectura, parada previa del visor.
lugares=[
 ('plaza-alta','casco','Plaza Alta','¿Adónde fue a parar el mercado que ocupaba el centro de la plaza?','M38 M39 M40 V26 V29 K16 K17 K19','p5'),
 ('espantaperros','fortaleza','Torre de Espantaperros','¿Qué oía la ciudad cuando sonaba la campana y qué fue del bronce?','C1 C2 C3 C4 C5 C6 C7 C8 C9','p0'),
 ('palmas','raya','Puerta de Palmas','¿Qué fecha se lee hacia el río y qué permite fechar?','M33 M34 M35 V26 K28','p10'),
 ('puente','raya','Puente de Palmas','¿Qué vieron los vecinos desde las azoteas cuando el agua alcanzó el puente?','M35 M36 R1 R2 R3 R4 M41','b0'),
 ('muela','fortaleza','Cerro de la Muela','¿Dónde se interrumpe el rastro de las primeras ocupaciones?','A2 A3 A4 A5 A8 U12 U13 U14 U15 V01','p8'),
 ('carros','fortaleza','Puerta de Carros','¿Cómo se reconocen una habitación de la Edad del Hierro y un hogar de época romana?','U00 U01 U02 U03 U04 U05 U09 U10 U06 U07 U08 U11 A5',''),
 ('capitel','fortaleza','Puerta del Capitel','¿Qué se aprovechó de las piedras de otra época?','A1 A8 C10',''),
 ('galera','fortaleza','La Galera y el Metido','¿Se puede reconocer una obra del siglo X en las tapias que vemos?','M06 M07 M08 M14','p6'),
 ('hospital','fortaleza','Antiguo Hospital Militar','¿Qué sabemos de la mezquita bajo el hospital?','B8 M18','p9'),
 ('san-cristobal','raya','Cerro de San Cristóbal','¿Qué habría cambiado si Ibn Marwan hubiera elegido la otra orilla?','B1 B2 B3 B4 B5 B6 B7','p11'),
 ('batalyaws','fortaleza','La Alcazaba de Batalyaws','¿Qué nombres quedan entre la entrega de la ciudad y el gobierno de los aftasíes?','B5 M06 M08 B9 M09 M10 M11 T1 T2 T3 T4 T5 M12 M13 V02 V03 V04 V05 V06 V07 V08 V09 V10 V11','r2'),
 ('asedio','fortaleza','El recinto alto en 1169','¿Era lo mismo entrar en la ciudad que tomar la Alcazaba?','E1 E2 E3 E4 E5 E6 M37 M16 V10 V11','r3'),
 ('coracha','fortaleza','La Coracha y la Puerta de la Traición','¿Cómo llegaron a asociarse distintas traiciones con una puerta?','M15 M37 E3','r8'),
 ('castillo','fortaleza','Santa María del Castillo','¿Qué diferencia hay entre la sede provisional del cabildo y una catedral?','M16 M17 M18 M21 M22',''),
 ('catedral','casco','Catedral de San Juan Bautista','¿Por qué tuvo que volver el cabildo al Castillo después de la boda real?','M17 M18 M20 M21 M22 F4 M23 M24 M25 M28 N01 N02 N03 N04 N05 N06 N07 N08 N09 N10 N11 N12 N13 N14 N15 N16 N17 N18','c0'),
 ('descalzas','casco','Plaza de López de Ayala y las Descalzas','¿Cómo acabó una comunidad de religiosas en la casa destinada a hospital?','N18 N20 N21 N22 N27 N24 N25 N26 N13 N14 N16 K22','c1'),
 ('minayo','casco','Plaza de Minayo y San Sebastián','¿Qué quedó en el Campo de San Francisco cuando se marcharon las religiosas?','N19 N20 N22 N23 N25 N26 K21','c2'),
 ('madre-de-dios','casco','Calle Madre de Dios','¿Qué nos dicen los hallazgos del número 19 sobre el uso de la ladera?','M01 A5',''),
 ('santa-catalina','casco','Convento de Santa Catalina','¿Cómo se repartió la antigua manzana del convento?','M43',''),
 ('santiago','fortaleza','Baluarte de Santiago','¿Qué se puede saber de la ribera por el polen conservado bajo el aparcamiento?','U16 U17 V18 V19',''),
 ('trinidad','fortaleza','La brecha de la Trinidad','¿Quiénes encabezaron el asalto en este sector en abril de 1812?','M26 V16 V19 V21','r10'),
 ('murallas','fortaleza','Murallas y fosos','¿Qué distinguía la protección de la Alcazaba de la cesión de las fortificaciones?','C9 M27 M44 V14 V15 V16 V18 V19',''),
 ('caya','raya','El Caya y la frontera','¿Qué tuvieron en común una discusión sobre las Molucas y el intercambio de las princesas?','M19 F1 F2 F3 F4 G1 G2 G3 G4 V17 V22',''),
 ('guadiana','raya','Guadiana','¿Cómo podía comprobarse el estado de la otra orilla durante la riada de 1876?','A2 R1 R2 R3 R4 U17 V32','b0'),
 ('estacion','barrios','Barrio de la Estación','¿Cómo se relacionan el puente, el tren y la expansión de la ciudad?','M41 V22 K23',''),
 ('san-roque','barrios','San Roque y Las Moreras','¿Qué diferencia marcó el relieve entre estos barrios?','M42 V15 K28',''),
 ('cerro-reyes','barrios','Cerro de Reyes','¿Qué ocurrió en noviembre de 1997 y por qué cambiaron los recuentos?','M29 M30 M31 M32',''),
 ('gevora','barrios','Gévora','¿Por qué unas calles tenían bancos y otras abrevaderos en el proyecto?','I1 I2 I3 I4 I5',''),
 ('consejo','casco','El concejo y los mercados','¿Qué podía hacer un vecino si el molinero le dejaba esperando?','V12 V13',''),
 ('san-juan','casco','Calle de San Juan','¿Quién vivía en la ciudad cuando se abrieron las brechas en abril de 1812?','V20 V21 V26 K22 K24 K25 K26',''),
 ('santa-lucia','casco','Calle Santa Lucía','¿Qué le discutía Godoy a sus biógrafos?','V31 V17',''),
 ('pajaritos','raya','Ermita de los Pajaritos','¿Qué relación tuvo Luis de Morales con la ermita?','M23 V30',''),
 ('calle-rio','casco','Calle del Río y Santa Ana','¿En qué tienda se pagaba por una ración de comida?','V23 K07 K20',''),
 ('san-aton','casco','Seminario de San Atón','¿Por qué se pidió a las familias que matricularan a sus hijos antes de la orden de creación del Instituto?','V33',''),
 ('instituto','casco','El Instituto y la Normal de Maestras','¿Qué hizo Felisa con su título de bachiller?','V24 V25 M43 V33',''),
 ('campus','barrios','Campus de Badajoz','¿Cómo pudo haber Facultad de Ciencias antes de la creación de la Universidad de Extremadura?','V27 M40',''),
 ('ayuntamiento','casco','Ayuntamiento de Badajoz','¿Qué reclamaban unos jóvenes con caretas en 1979?','V28 V12 K15 K18 K24',''),
 ('campillo','casco','El Campillo','¿Qué nueva conexión con la Plaza Alta describía el Ayuntamiento en 2026?','V29 K19',''),
 ('cocosa','entorno','Villa romana de La Cocosa','¿Cómo se vaciaba la piscina y en qué sala estaba el mosaico del tritón?','A6 A7 A9 M02 M03 M04 M05',''),
 ('montesinos','casco','Calle Montesinos','¿En qué se parecen un aparcamiento y un vertedero de alfarero?','K01','p12'),
 ('boticas','casco','Las boticas de Badajoz','¿Cuánto tiempo pasaba un aprendiz en casa del boticario?','K02 K03 K24',''),
 ('sandoval','casco','Esquina de Sandoval y Bravo Murillo','¿Qué hacía un pregonero junto a la botica?','K04 K05 K20',''),
 ('carnicerias','casco','Carnicerías y Ollerías','¿Cómo se reconocía una casa en las escrituras?','K06 K05',''),
 ('vasco-nunez','casco','Calle Vasco Núñez','¿De qué tramo de la calle hablan las listas de 1812?','K08 K32 K21 K33',''),
 ('puerta-nueva','casco','Calle de Puerta Nueva','¿Qué sabemos de los heridos del 17 y el 18?','K09 V21',''),
 ('arias-montano','casco','Calle de la Sal y Arias Montano','¿En qué documentos se puede seguir el cambio de nombre?','K10 K22 K27',''),
 ('san-agustin','casco','Barrio de San Agustín','¿Por qué pedía el Boletín una plazoleta en 1835?','K11 K12 K14 K20',''),
 ('hospitales','entorno','Hospitales provisionales extramuros','¿Qué sabemos de la familia de Ignacio Ordóñez durante el cólera?','K13 K12',''),
 ('penas','casco','Calles de las Peñas y Morales','¿Qué familias hubo que rescatar en 1876?','R1 R4',''),
 ('moreno-zancudo','casco','Moreno Zancudo y Concepción','¿Por qué calles bajó el comercio desde la Plaza Alta?','V26 K19',''),
 ('menacho','casco','Menacho y San Francisco','¿Qué se podía comprar en el lugar del cuartel?','K21 K29',''),
 ('soledad','casco','Plaza de la Soledad y Duque de San Germán','¿Qué fue de la juguetería Las Tres Campanas?','K30 V26 K31',''),
]
lecturas={'carros':'capa1','muela':'fragmento','santiago':'polen','batalyaws':'hueco','guadiana':'polen','murallas':'bateria'}
# El mismo lugar admite distintas escenas, sin atribuirles fecha o ubicación parcelaria.
puntos={'p4':'plaza-alta','p2':'plaza-alta','p3':'plaza-alta','p7':'guadiana','r5':'guadiana'}
codigos={'90406.pdf':6161191,'RV09864.pdf':8985166,'96553.pdf':6770049,'reex_2024.pdf':10014276,'00106547.pdf':7578831,'00128369.pdf':9679205,'00106588.pdf':7578834,'10439933.pdf':10439933,'85497.pdf':5728528,'RV10685.pdf':267802}
def alternativa(url):
    n=url.split('#')[0].split('/')[-1]
    if n in codigos:
        return ('Registro en Dialnet','https://dialnet.unirioja.es/servlet/articulo?codigo='+str(codigos[n]))
    if '21415_21415.pdf' in n:
        return ('Otra ruta del repositorio de la UAM','https://repositorio.uam.es/bitstreams/b6709dec-73ac-4193-9d46-cf505b62fb31/download')
    if n=='descripcion-arqueologica':
        return ('Declaración y descripción en el BOE','https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-7119')
    return None

def catalogo(datos):
    indices={k:[] for k in datos}
    rutas={};inverso=dict(puntos)
    for slug,z,titulo,pregunta,ids,escena in lugares:
        assert z in zonas and slug not in rutas
        rutas[slug]=[titulo,escena]
        for k in ids.split():
            assert k in indices and (slug,titulo) not in indices[k],(slug,k)
            indices[k].append((slug,titulo))
        if escena:inverso.setdefault(escena,slug)
    assert all(indices.values()),[k for k,v in indices.items() if not v]
    assert set(inverso.values())<=rutas.keys()
    return indices,rutas,inverso

# La escena más útil para el paseo a veces difiere de la primera cita de su ficha.
paradas={'plaza-alta':'la-otra-orilla','espantaperros':'una-campana','puente':'la-barquilla','estacion':'el-tren',
         'carros':'la-muela','san-cristobal':'batalyaws','asedio':'el-rey','coracha':'el-rey',
         'castillo':'dos-alfonsos','santiago':'trigo','caya':'el-caya','guadiana':'la-barquilla',
         'gevora':'gevora','consejo':'la-raya','trinidad':'san-juan','batalyaws':'batalyaws'}

paradas.update({'montesinos':'taifa','boticas':'plaza-fuerte','sandoval':'la-linea','carnicerias':'la-linea',
                'vasco-nunez':'san-juan','arias-montano':'san-juan','san-agustin':'la-estacion','hospitales':'la-estacion',
                'penas':'la-barquilla','menacho':'la-otra-orilla'})

def generar(out,datos,marca,citados,por_zona):
    indices,rutas,inverso=catalogo(datos)
    botones='';articulos=''
    def enlace(k):
        v=datos[k]
        texto=' · '.join([v['fecha'] or 'Era '+str(v['era']),v['grado']])
        return f'<a class="fila" href="historia.html#{k}"><b>{k}</b><span><small>{e(texto)}</small>{e(v["titulo"])}</span><em aria-hidden="true">→</em></a>'
    for slug,z,titulo,pregunta,ids,escena in lugares:
        claves=ids.split()
        botones+=f'<a class="opcion" data-zona="{z}" href="#{slug}"><span>{e(titulo)}</span><b>{len(claves)}</b></a>'
        clave=' '.join(k+' '+datos[k]['texto'] for k in claves)
        acciones=''
        if escena:
            acciones+=f'<a class="boton" href="/?lugar={slug}">Visitar en el visor ↗</a>'
        for vinculo,tit in por_zona.get(slug,[]):
            acciones+=f'<a href="calle-a-calle.html#{vinculo}">{tit} ↗</a>'
        escena_libro=paradas.get(slug) or next((citados[k] for k in claves if k in citados),None)
        if escena_libro:
            acciones+=f'<a href="cronica.html#{escena_libro}">Leer la escena de la crónica ↗</a>'
        if slug in lecturas:
            acciones+=f'<a href="subsuelo.html#{lecturas[slug]}">Abrir el subsuelo ↗</a>'
        if slug in ['descalzas','minayo']:
            acciones+='<a href="catedral.html#mudanza">Leer la mudanza de las Descalzas ↗</a>'
        if slug=='catedral':
            acciones+='<a href="catedral.html">Leer la historia del edificio ↗</a>'
        if slug=='gevora':
            acciones+='<a href="data/lecturas.html#gevora">Comparar los vuelos ↗</a>'
        if slug=='caya':
            acciones+='<a href="data/lecturas.html#princesas">Leer el intercambio ↗</a>'
        articulos+=f'''<article id="{slug}" data-texto="{e(clave)}"><div class="meta">{zonas[z]} &nbsp; / &nbsp; {len(claves)} {'ficha' if len(claves)==1 else 'fichas'}</div><h2>{e(titulo)}</h2>
<p class="pregunta">{e(pregunta)}</p><div class="acciones">{acciones}</div>{''.join(map(enlace,claves))}</article>'''
    ruta=out/'lugares.html'
    s=ruta.read_text('utf-8')
    zonas_html=''.join(f'<option value="{k}">{z}</option>' for k,z in zonas.items())
    for k,v in dict(marca=marca,total=str(len(lugares)),zonas=zonas_html,botones=botones,articulos=articulos).items():
        assert '{{'+k+'}}' in s
        s=s.replace('{{'+k+'}}',v)
    assert '{{' not in s
    ruta.write_text(s,'utf-8')
    d=out/'data'
    lista=[dict(id=k,zona=zonas[z],lugar=t,pregunta=p,fichas=ids.split(),visor='/?lugar='+k if escena else '') for k,z,t,p,ids,escena in lugares]
    (d/'lugares.json').write_text(json.dumps(lista,ensure_ascii=False,indent=2),'utf-8')
    visor=out/'historias10.js'
    js=visor.read_text('utf-8')
    for clave,obj in [('rutas13',rutas),('origen13',inverso)]:
        token='/*'+clave+'*/{}'
        assert token in js
        js=js.replace(token,json.dumps(obj,ensure_ascii=False))
    visor.write_text(js,'utf-8')
    return indices

"""Genera una lectura estática, un índice auditable de evidencias y rutas profundas hacia el visor."""
from html import escape as e,unescape
from pathlib import Path
import base64,json,re
from .fuentes11 import nuevas
from . import subsuelo,lugares,fuentes18,cronica18,fuentes19,calles19,directorio20
from .capitulos11 import capitulos

def limpio(t):
    return unescape(re.sub('<[^>]+>','',t)).strip()

def fichas(s):
    datos={}
    for k,r in re.findall('<details class="proof" id="(.+?)">(.*?)</details>',s,re.S):
        links=re.findall('<a [^>]+href="([^"]*)"[^>]*>(.*?)<svg.*?</a><small>(.*?)</small>',r,re.S)
        assert len(links)==r.count('<li>') and r.count('<p>')==1
        g=limpio(re.search('<span class="tag [^"]*">(.*?)</span>',r)[1])
        grado,_,nota=g.partition(' · ')
        t=limpio(re.search('<b>(.*?)</b>',r)[1])
        texto=limpio(re.search('<p>(.*?)</p>',r)[1])
        datos[k]=dict(era=dict(A=1,B=2,T=3,E=4,F=5,G=6,R=7,I=8,C=4)[k[0]],fecha='',titulo=t,texto=texto,grado=grado,nota=nota,
                      fuentes=[[limpio(nombre),unescape(url),limpio(detalle)] for url,nombre,detalle in links])
    assert len(datos)==56 and not datos.keys() & nuevas.keys()
    datos.update(nuevas)
    fuentes18.revisar(datos)
    for k,r in datos.items():
        assert r['texto'] and r['titulo'] and r['fuentes'] and all(url.startswith('https://') and nombre and sitio for nombre,url,sitio in r['fuentes']),k
        assert r['grado'] in ['Documentado','Probable','Debatido','Leyenda','Tradición']
    return datos

def ilustraciones(s,d):
    fotos={}
    for name,r in re.findall('<figure class="pic (.+?)">(.+?)</figure>',s,re.S):
        if name in fotos or name not in ['torre','puerta','rio','sab','muro','molu','troca','puente','gev56']:continue
        ext,contenido,alt=re.search('<img src="data:image/(jpeg|png);base64,([^"]+)" alt="([^"]+)"',r).groups()
        ruta='lectura-'+name+'.'+ext
        (d/ruta).write_bytes(base64.b64decode(contenido,validate=True))
        pie=re.search('<figcaption>(.*?)</figcaption>',r,re.S)[1]
        assert 'class="by"' in pie and not re.search('script|onclick|javascript:',pie,re.I)
        fotos[name]=(ruta,alt,pie)
    assert len(fotos)==9
    return fotos

def generar(out):
    d=out/'data'
    libro=d/'lecturas.html'
    s=libro.read_text(encoding='utf-8')
    s=s.replace('El intervalo 930–1022 queda pendiente de desarrollo editorial.', 'Para 930–1022 quedan noticias aisladas. La vida cotidiana y la secuencia completa siguen abiertas.')
    s=s.replace('Falta documentar el paso del gobierno marwaní a la taifa. El recorrido salta de la entrega de la ciudad a la muerte de Sabur.', 'Se han localizado una salida militar de 936 y un nombramiento de 973. <a href="../historia.html#M09" target="_top">Consultar los indicios del siglo X</a>. La secuencia sigue incompleta.')
    libro.write_text(s,encoding='utf-8')
    datos=fichas(s)
    fotos=ilustraciones(s,d)
    escribir=lambda nombre,dato:(d/nombre).write_text(json.dumps(dato,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
    indices,rutas,_=lugares.catalogo(datos)
    for k,r in datos.items():
        r['lugares']=[slug for slug,_ in indices[k]]
        r['accesos']=[lugares.alternativa(u) for _,u,_ in r['fuentes']]
    escribir('fichas.json',datos)
    escribir('indice-relatos.json',[[k,r['titulo'],r['fecha'],r['texto']] for k,r in datos.items()])
    # Los tipos y el emblema proceden del propio visor. Se conservan las licencias.
    visor=(out/'index.html').read_text(encoding='utf-8')
    ini=visor.index('@font-face')
    tipos=visor[ini:visor.index('*{box-sizing:border-box}',ini)]
    (d/'tipos.css').write_text(tipos,encoding='utf-8')
    marca=re.search('<div class="brand">(<svg.*?</svg>)',visor)[1]
    cronica,citados=cronica18.generar(out,datos,fotos,marca)
    subsuelo.generar(out,datos,marca)
    calles,por_zona=calles19.generar(out,datos,fotos,marca,rutas)
    lugares.generar(out,datos,marca,citados,por_zona)
    directorio20.generar(out,datos,marca)
    for pagina,testigo,valor in [('catedral14.js','/*cotas14*/{}',(out/'cotas14.json').read_text('utf-8').strip()),('catedral.html','{{marca}}',marca)]:
        p=out/pagina
        t=p.read_text('utf-8')
        assert t.count(testigo)==1
        p.write_text(t.replace(testigo,valor),'utf-8')
    for pagina in ['index.html','historias10.js']:
        p=out/pagina
        plantilla=p.read_text('utf-8')
        assert '{{totalFichas}}' in plantilla
        p.write_text(plantilla.replace('{{totalFichas}}',str(len(datos))),'utf-8')
    def nota(k):
        assert k in datos,k
        return f'<a class="cita" href="#{k}" aria-label="Consultar {k}. {e(datos[k]["titulo"])}">{k}</a>'
    def fig(name,hero=False):
        ruta,alt,pie=fotos[name]
        pie=re.sub(r'<a class="cite".*?href="#(\w+)".*?</a>',lambda m:nota(m[1]),pie)
        carga='fetchpriority="high"' if hero else 'loading="lazy"'
        return f'<figure class="{name}"><a href="data/{ruta}" aria-label="Ampliar la imagen" target="_blank" rel="noopener"><img src="data/{ruta}" alt="{alt}" {carga}></a><figcaption>{pie}</figcaption></figure>'
    nav=[];partes=[];lista=[];opciones=[]
    leidas=set()
    for j,(nombre,periodo,idlibro,titulo,escenas) in enumerate(capitulos,1):
        assert f'<article id="{idlibro}"' in s
        nav.append(f'<a href="#era{j}"><b>0{j}</b> {e(nombre)}</a>')
        opciones.append(f'<option value="{j}">{j} · {e(nombre)}</option>')
        texto=''
        for linea,ids in escenas:
            if not ids:
                texto+=f'<h3>{e(linea)}</h3>' if '1936' not in linea else f'<p class="abierto">{e(linea)}</p>'
                continue
            claves=ids.split()
            leidas.update(claves)
            texto+='<p>'+e(linea)+' '+''.join(map(nota,claves))+'</p>'
        foto=fig(['puerta','rio','sab','muro','molu','troca','puente','gev56'][j-1])
        enlaces={1:('capa1','Excavar Puerta de Carros'),3:('polen','El paisaje en el polen'),4:('capa1','El suelo almohade'),6:('bateria','Los restos de 1811'),8:('polen','La excavación del aparcamiento')}
        excavar=f'<a href="subsuelo.html#{enlaces[j][0]}">{enlaces[j][1]} ↗</a>' if j in enlaces else ''
        if j==5:excavar+='<a href="catedral.html">Una obra de siglos ↗</a>'
        partes.append(f'''<article id="era{j}"><div class="parada"><div class="meta">0{j} &nbsp; / &nbsp; {e(periodo)}</div>
          <div class="lugar">{e(nombre)}</div><h2>{e(titulo)}</h2>{foto}</div>
          <div class="relato">{texto}<div class="acciones">{excavar}<a class="boton" href="cronica.html#{cronica[j-1]}">Leer el capítulo completo</a><a href="data/lecturas.html#{idlibro}" data-libro="{idlibro}">Relato del cuaderno ↗</a><a href="/?era={j}">Ver escena 3D ↗</a>
          <a href="#fuentes" data-filtro="{j}">Fichas de la era</a></div></div></article>''')
    assert len(partes)==8
    for k,r in sorted(datos.items(),key=lambda z:z[1]['era']):
        meta=' · '.join(filter(None,[r['fecha'],r['grado'],r['nota']]))
        fuentes=''
        for (obra,url,localizador),acceso in zip(r['fuentes'],r['accesos']):
            segundo=f'<a class="secundario" href="{e(acceso[1])}" target="_blank" rel="noopener noreferrer">{e(acceso[0])} ↗</a>' if acceso else ''
            fuentes+=f'<li><a href="{e(url)}" target="_blank" rel="noopener noreferrer">{e(obra)} ↗</a><small>{e(localizador)}</small>{segundo}</li>'
        visitar=''.join(f'<a href="lugares.html#{slug}">{e(titulo)} ↗</a>' for slug,titulo in indices[k])
        if any(rutas[slug][1] for slug,_ in indices[k]):
            destino=next(slug for slug,_ in indices[k] if rutas[slug][1])
            visitar+=f'<a href="/?lugar={destino}">Zona de lectura en el visor ↗</a>'
        j=r['era']
        enlace='alcazaba' if k.startswith('C') else capitulos[j-1][2]
        origen='Guía de la Alcazaba' if k.startswith('C') else 'Era '+str(j)
        volver=''
        if k.startswith('N'):
            n=int(k[1:])
            volver='<a href="catedral.html#mudanza">La mudanza de las Descalzas ↗</a>' if n>=19 else ('<a href="catedral.html#lampara">La lámpara del Congreso ↗</a>' if n>=13 else '<a href="catedral.html">Leer la historia de la Catedral ↗</a>')
        if k.startswith('U'):
            numero=int(k[1:])
            punto='capa'+str(max(1,numero)) if numero<=8 else ('capa5' if numero<=10 else 'capa2' if numero==11 else 'fragmento' if numero==12 else 'hueco' if numero==13 else 'bateria' if numero<=15 else 'polen')
            volver=f'<a href="subsuelo.html#{punto}">Abrir en el subsuelo ↗</a>'
        if k in calles:
            volver=f'<a href="calle-a-calle.html#{calles[k]}">Leer en Calle a calle ↗</a>'+volver
        if k in citados:
            volver=f'<a href="cronica.html#{citados[k]}">Leer la escena de la crónica ↗</a>'+volver
        lista.append(f'''<details class="prueba" id="{k}" data-era="{j}" data-grado="{e(r['grado'])}">
        <summary><b>{k}</b><span><small>{e(meta)}</small>{e(r['titulo'])}</span></summary>
        <div class="detalle"><p>{e(r['texto'])}</p><ol>{fuentes}</ol><button class="copiar13" type="button" data-copiar="{k}">Copiar referencias</button>
        <div class="acciones">{visitar}{volver}<a href="#era{j}">Volver a la era {j}</a><a href="data/lecturas.html#{enlace}">{origen} · cuaderno ↗</a></div></div></details>''')
    html=(out/'historia.html').read_text(encoding='utf-8')
    for key,v in dict(marca=marca,total=str(len(datos)),intro=fig('torre',True),nav=''.join(nav),opciones=''.join(opciones),capitulos=''.join(partes),fichas=''.join(lista)).items():
        assert '{{'+key+'}}' in html
        html=html.replace('{{'+key+'}}',v)
    assert '{{' not in html
    (out/'historia.html').write_text(html,encoding='utf-8')
    print(len(datos),'fichas con fuente,',len(leidas),'citadas en la lectura breve')

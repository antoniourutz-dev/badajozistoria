"""Genera un libro continuo. HTML sin dependencias, enlaces estables y notas al margen."""
from html import escape as e
from pathlib import Path
import math, json
import re
from .capitulos11 import capitulos

# Las fechas de la crónica indican el periodo narrado, incluido el puente califal.
fechas=['Antes de 875','875–930','930–1094','1094–1230','1230–1640',
        '1640–1812','Siglo XIX–1936','Desde 1936']
complementos=[
    ('subsuelo.html#capa5','Explorar la excavación'),
    ('lugares.html#san-cristobal','La orilla de San Cristóbal'),
    ('subsuelo.html#polen','La huella del polen'),
    ('lugares.html#coracha','Seguir la tradición de la puerta'),
    ('catedral.html','Entrar en San Juan'),
    ('catedral.html#mudanza','Seguir a las Descalzas'),
    ('?calle=san-juan','Pasear por San Juan en 3D'),
    ('?plaza=0','Volver a la Plaza Alta en 3D')]

def leer(datos):
    partes=[]
    ids=set()
    n=0
    for raw in Path(__file__).with_name('cronica18.txt').read_text('utf-8').splitlines():
        if not raw.strip():continue
        if raw.startswith('#'):
            tipo,resto=raw.split(' ',1)
            slug,t,*f=resto.split('|')
            assert slug not in ids and re.fullmatch('[a-z-]+',slug),slug
            ids.add(slug)
            if tipo=='#':
                assert len(f)==1
                partes.append(dict(id=slug,titulo=t,foto=f[0],escenas=[],palabras=0))
            else:assert tipo=='##' and not f
            escenas=partes[-1]['escenas']
            escenas.append([slug,t,[]])
            continue
        if raw.startswith('?'):
            assert raw.startswith('?Agosto de 1936|') and len(partes)==8
            escenas[-1][2].append((0,'',*raw[1:].split('|')))
            continue
        if raw.startswith('!'):
            ks,tipo,t=raw[1:].split('|')
            assert any(datos[k]['grado'] in ('Leyenda','Tradición') for k in ks.split())
        else:
            ks,t=raw.split('|')
            tipo=''
        assert t and ks.split() and all(k in datos for k in ks.split()),ks
        n+=1
        partes[-1]['palabras']+=len(t.split())
        escenas[-1][2].append((n,ks,tipo,t))
    assert len(partes)==8
    return partes

def figura(fotos,clave):
    ruta,alt,pie=fotos[clave]
    ancho,alto={'torre':(1000,578),'puerta':(500,830),'rio':(1000,410),'sab':(2684,3000),
                'muro':(1000,504),'molu':(1104,693),'troca':(943,531),'puente':(1920,1440),
                'gev56':(1000,750)}[clave]
    pie=re.sub(r'<a class="cite".*?href="#(\w+)".*?</a>',lambda m:f'<a href="historia.html#{m[1]}">{m[1]}</a> ',pie)
    alta='fetchpriority="high"' if clave=='torre' else 'loading="lazy"'
    return f'''<figure class="{clave}">
      <a class="ampliar" href="data/{ruta}" target="_blank" rel="noopener" aria-label="Ampliar imagen. {e(alt)}">
      <img src="data/{ruta}" alt="{e(alt)}" width="{ancho}" height="{alto}" {alta}><span aria-hidden="true">⤢</span></a>
      <figcaption>{pie}</figcaption></figure>'''

def nota(k,v):
    obra=''.join(f'<li><a href="{e(url)}" target="_blank" rel="noopener noreferrer">{e(autor)} ↗</a><small>{e(local)}</small></li>'
                for autor,url,local in v['fuentes'])
    meta=' · '.join(filter(None,[k,v['grado'],v['fecha'],v['nota']]))
    return f'''<template id="nota-{k}"><section class="prueba">
      <small>{e(meta)}</small><h3>{e(v["titulo"])}</h3><p>{e(v["texto"])}</p><ol>{obra}</ol>
      <a class="en-fichero" href="historia.html#{k}">Ver ficha {k} y copiar referencias ↗</a>
      </section></template>'''

def generar(out,datos,fotos,marca):
    partes=leer(datos)
    indice=[]; articulos=[]; citados={}; parrafos=0
    def enlace(escena):
        return f'<a href="#{escena[0]}">{e(escena[1])}</a>'
    for i,cap in enumerate(partes):
        num=f'{i+1:02d}'
        slug=cap['id']
        titulo=e(cap['titulo'])
        era=e(capitulos[i][0])
        duracion=math.ceil(cap['palabras']/210)
        escenas=cap['escenas']
        indice.append(f'''<li><a href="#{slug}"><b>{num}</b><span><small>{fechas[i]} · {duracion} min</small>{titulo}</span></a>
            <div>{''.join(map(enlace,escenas[1:]))}</div></li>''')
        texto=''
        for j,(ancla,t,bloques) in enumerate(escenas):
            texto+=f'<section class="escena" data-nombre="{e(t)}"' + ('>' if not j else f' id="{ancla}"><h3>{e(t)}</h3>')
            for n,ks,aviso,cuerpo in bloques:
                if not n:
                    texto+=f'<aside class="pendiente"><b>{e(aviso)}</b>{e(cuerpo)}</aside>'
                    continue
                parrafos+=1
                for k in ks.split():citados.setdefault(k,ancla)
                ref=f'<a class="ref" href="historia.html#{ks.split()[0]}" data-fichas="{ks}" aria-label="Fuentes del párrafo {n}" title="Ver las fuentes"><sup>{n}</sup></a>'
                if aviso:texto+=f'<aside class="tradicion"><b>{e(aviso)}</b>'
                texto+=f'<p id="parrafo-{n}">{e(cuerpo)}&#8288;{ref}</p>'
                if aviso:texto+='</aside>'
            texto+='</section>'
        ruta,accion=complementos[i]
        if ruta.startswith('?'):ruta='/'+ruta
        siguiente=(f'<a class="adelante" href="#{partes[i+1]["id"]}"><small>Capítulo {i+2} de 8</small>{e(partes[i+1]["titulo"])}<span aria-hidden="true">↓</span></a>'
                   if i<7 else '<div class="fin">Fin del recorrido</div>')
        lateral=''.join(map(enlace,escenas))
        articulos.append(f'''<article id="{slug}" aria-labelledby="tit-{slug}" data-num="{num}">
          <div class="rotulo"><div class="cap"><b>{num}</b><span>{era}<br>{fechas[i]} · {duracion} min</span></div>
          <h2 id="tit-{slug}">{titulo}</h2></div>
          <div class="margen"><div>{figura(fotos,cap['foto'])}
            <nav aria-label="Escenas del capítulo {num}">{lateral}</nav></div></div>
          <div class="texto">{texto}
          <div class="visitas"><a href="{ruta}">{accion} ↗</a><a href="/?era={i+1}">Ver la era en 3D ↗</a>
          <a href="data/lecturas.html#{capitulos[i][2]}">Relato del cuaderno ↗</a></div>
          {siguiente}</div></article>''')
    assert set(k for k in datos if k.startswith('V'))<=citados.keys()
    visor=out/'historias10.js'
    js=visor.read_text('utf-8')
    recorridos={a:t for c in partes for a,t,_ in c['escenas']}
    assert js.count('/*escenas18*/{}')==1 and js.count('/*cronica18*/[]')==1
    js=js.replace('/*escenas18*/{}',json.dumps(recorridos,ensure_ascii=False))
    js=js.replace('/*cronica18*/[]',json.dumps([c['id'] for c in partes]))
    visor.write_text(js,'utf-8')
    total=sum(c['palabras'] for c in partes)
    plantilla=out/'cronica.html'
    html=plantilla.read_text('utf-8')
    for k,v in dict(marca=marca,portada=figura(fotos,'torre'),articulos=''.join(articulos),
                    indice=''.join(indice),notas=''.join(nota(k,datos[k]) for k in citados),
                    fichas=len(citados),total=len(datos),tiempo=math.ceil(total/210)).items():
        assert '{{'+k+'}}' in html,k
        html=html.replace('{{'+k+'}}',str(v))
    assert '{{' not in html
    plantilla.write_text(html,'utf-8')
    print(f'Crónica, {total} palabras, {sum(len(x["escenas"]) for x in partes)} escenas, {parrafos} párrafos con {len(citados)} fichas')
    return [c['id'] for c in partes],citados

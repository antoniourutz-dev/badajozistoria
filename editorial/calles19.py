"""Une las lecturas con sus pruebas, calles y accesos al visor. Sin geocodificar textos."""
from pathlib import Path
from html import escape as e
import re,json
from .cronica18 import figura,nota
from .capitulos11 import capitulos

temas='Familias Casas Oficios Mercados Epidemias Comercios Batallas Leyendas'.split()
vuelos='san-juan moreno-zancudo menacho montesinos vasco-nunez descalzas minayo'.split()

def leer(datos):
    relatos={}
    for raw in Path(__file__).with_name('calles19.txt').read_text('utf-8').splitlines():
        if not raw.strip():continue
        if raw.startswith('# '):
            slug,era,zona,calle,fecha,titulo,etiquetas,escena,*modo=raw[2:].split('|')
            assert slug not in relatos and re.fullmatch('[a-z-]+',slug)
            assert 1<=int(era)<=8 and set(etiquetas.split())<=set(temas)
            assert not modo or len(modo)==1 and modo[0] in vuelos
            relato=relatos[slug]=dict(era=int(era),zona=zona,calle=calle,fecha=fecha,titulo=titulo,
                    temas=etiquetas.split(),escena=escena,vuelo=modo[0] if modo else '',texto=[])
        else:
            ids,t=raw.split('|')
            assert ids.split() and t and set(ids.split())<=datos.keys(),raw
            relato['texto'].append((ids.split(),t))
    assert {v['era'] for v in relatos.values()}==set(range(1,9))
    assert set(vuelos)=={v['vuelo'] for v in relatos.values() if v['vuelo']}
    assert all(len(v['texto'])>=3 for v in relatos.values())
    return relatos

def generar(out,datos,fotos,marca,rutas):
    piezas=leer(datos)
    indice=[];buscador={};parrafos=[];citadas={};por_zona={};palabras=0
    for i,(slug,v) in enumerate(piezas.items(),1):
        barrio,vuelo,era=v['zona'],v['vuelo'],v['era']
        calle,tit,fecha=map(e,[v['calle'],v['titulo'],v['fecha']])
        por_zona.setdefault(barrio,[]).append((slug,tit))
        buscador[slug]=[v['calle'],v['titulo'],v['fecha'],' '.join(v['temas'])]
        indice.append(f'<a href="#{slug}" data-era="{era}" data-temas="{" ".join(v["temas"])}"><b>{i:02}</b><span>{calle}<small>{tit}</small></span></a>')
        texto='';refs={}
        for claves,t in v['texto']:
            llamadas=''
            for k in claves:
                r=datos[k];refs[k]=r;citadas.setdefault(k,slug)
                evidencia=r['grado'] if r['grado']!='Documentado' else ''
                nombre=(evidencia+' · ' if evidencia else '')+k
                llamadas+=f' <a class="ref" href="historia.html#{k}" data-k="{k}" aria-label="{e(nombre)}. {e(r["titulo"])}">{e(nombre)}</a>'
            palabras+=len(t.split())
            texto+=f'<p>{e(t)}{llamadas}</p>'
        fuentes=''.join(f'<a href="historia.html#{k}" class="ref-ficha" data-k="{k}"><b>{k}</b> {e(r["titulo"])} · {e(r["grado"])} ↗</a>' for k,r in refs.items())
        ver=''
        if vuelo:
            ver=f'<a class="verde" href="/?vuelo=ciguena&amp;calle={vuelo}">Volar por aquí ↗</a><a href="/?calle={vuelo}&amp;persona=3">Recorrer a pie ↗</a>'
        elif rutas[barrio][1]:
            ver=f'<a href="/?lugar={barrio}">Ver el entorno en 3D ↗</a>'
        enlaces=f'{ver}<a href="lugares.html#{barrio}">Archivo del lugar</a><a href="cronica.html#{v["escena"]}">Seguir en la crónica</a>'
        parrafos.append(f'''<article tabindex="-1" id="{slug}">
        <div class="rotulo"><span>Era {era} · {fecha}</span><b>{i:02} / {len(piezas)}</b></div>
        <h2>{tit}</h2><div class="sitio">{calle}</div>
        <div class="texto">{texto}</div>
        <nav class="caminos" aria-label="Explorar {calle}">{enlaces}</nav>
        <details><summary>Pruebas y procedencia ({len(refs)})</summary>{fuentes}</details>
        </article>''')
    assert all(k in citadas for k in datos if k.startswith('K'))
    notas=''.join(nota(k,datos[k]) for k in citadas)
    eras=''.join(f'<option value="{i}">{i} · {e(c[0])}</option>' for i,c in enumerate(capitulos,1))
    filtros=''.join(f'<button type="button" aria-pressed="false">{x}</button>' for x in temas)
    p=out/'calle-a-calle.html';s=p.read_text('utf-8')
    for k,t in dict(marca=marca,portada=figura(fotos,'torre'),cuenta=str(len(piezas)),indice=''.join(indice),notas=notas,
                    relatos=''.join(parrafos),eras=eras,temas=filtros).items():
        assert '{{'+k+'}}' in s,k
        s=s.replace('{{'+k+'}}',t)
    assert '{{' not in s
    p.write_text(s,'utf-8')
    js=out/'historias10.js'
    js.write_text(js.read_text('utf-8').replace('/*calles19*/{}',json.dumps(buscador,ensure_ascii=False)),'utf-8')
    print(f'Calle a calle, {len(piezas)} relatos, {palabras} palabras, {len(citadas)} fichas citadas')
    return citadas,por_zona

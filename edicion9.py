"""Aplicación de la malla de edificación. Los ficheros fuente de fondos/ se conservan."""
from pathlib import Path
import gzip, json, struct, csv, hashlib

ROOT=Path(__file__).resolve().parent
def compacto(datos):
    return json.dumps(datos,separators=(',',':'),ensure_ascii=False)

def aplicar_glb(path,modelos):
    b=bytearray(path.read_bytes())
    n=struct.unpack_from('<I',b,12)[0]
    doc=json.loads(b[20:20+n])
    base=n+28
    def vista(i,t='i'):
        v=doc['bufferViews'][i]
        ini=base+v['byteOffset']
        return memoryview(b)[ini:ini+v['byteLength']].cast(t)
    meta=doc['extensions']['EXT_structural_metadata']['propertyTables'][0]
    f={k:vista(v['values']) for k,v in meta['properties'].items()}
    p=vista(0,'f');ids=vista(2,'f')
    cambiar={}
    for j,i in enumerate(f['clave']):
        if i not in modelos:continue
        row=modelos[i]
        if row[0]!=0:continue
        assert f['metodo'][j]==0
        h=row[8] if len(row)>6 else row[4]
        cambiar[j]=((f['cotaDm'][j]+f['altoDm'][j])/10,
                    (f['cotaDm'][j]+h)/10, f['esteDm'][j]/10,f['surDm'][j]/10,
                    row[6]/1000 if len(row)>6 else 0,row[7]/1000 if len(row)>6 else 0)
        f['metodo'][j]=6
        f['altoDm'][j]=h
    a=doc['accessors'][0]
    if cambiar:
        for i,j in enumerate(ids):
            if j not in cambiar:continue
            viejo,nuevo,x,z,u,v=cambiar[j];k=i*3
            if abs(p[k+1]-viejo)<.001:
                p[k+1]=nuevo+u*(p[k]-x)+v*(p[k+2]-z)
            else:
                p[k+1]=min(p[k+1],nuevo-2.6)
        a['max'][1]=max(p[1::3]);a['min'][1]=min(p[1::3])
        raw=compacto(doc).encode()
        raw+=b' '*(-len(raw)%4)
        salida=bytearray(b[:20])+raw+b[20+n:]
        struct.pack_into('<II',salida,8,len(salida),len(raw))
        path.write_bytes(salida)
    return a['min'][1],a['max'][1],len(cambiar)

def teselas(d,malla):
    path=d/'tileset.json'
    t=json.loads(path.read_text())
    def recorrer(node):
        rangos=[recorrer(hijo) for hijo in node.get('children',[])]
        if 'content' in node:
            rangos.append(aplicar_glb(d/node['content']['uri'],malla))
        bajo=min(a for a,b,n in rangos);alto=max(b for a,b,n in rangos)
        box=node['boundingVolume']['box']
        box[2]=(alto+bajo)/2;box[11]=(alto-bajo)/2+.05
        return bajo,alto,sum(n for a,b,n in rangos)
    total=recorrer(t['root'])[2]
    assert total==sum(r[0]==0 for r in malla.values())
    t['asset']['tilesetVersion']='BZ9'
    path.write_text(compacto(t))
    return total

def generar(out):
    d=out/'data'
    archivo=ROOT/'analisis/altura.json.gz'
    assert hashlib.sha256(archivo.read_bytes()).hexdigest()=='a11d4a175e4a49c78a18ffe194a0eeb8fa68d78f43af385ab213bc8ab60822ab'
    datos={int(k):v for k,v in json.loads(gzip.decompress(archivo.read_bytes())).items()}
    lecturas=json.loads((d/'sondeos.json').read_text())
    contrastes={}
    for i,x,z,v,url in lecturas:
        r=datos.get(i)
        if i in (61969,61970,45045,45046,45047) or not v or not r or r[3]<3:continue
        if abs(v*10-r[4])>30:
            contrastes[i]=[v,url]
            if r[0]==0:r[0]=6
    conflictos={i:'C9-'+str(n).zfill(2) for n,i in enumerate(sorted(contrastes),1)}
    assert len(conflictos)==12
    total=teselas(d,datos)
    (d/'malla.json').write_text(compacto([datos,conflictos]))
    plano=out/'casco.html'
    html=plano.read_text()
    pos=html.index('const data=')+len('const data=')
    sec,fin=json.JSONDecoder().raw_decode(html[pos:])
    central={}
    for c in sec['c']:
        i=c[0];r=datos[i];central[i]=r
        if r[0]==0:
            assert c[6]==0
            c[6]=6;c[5]=r[8] if len(r)>6 else r[4]
    assert len(central)==6028
    sec['malla']=central;sec['contrastes']=conflictos
    html=html[:pos]+compacto(sec)+html[pos+fin:]
    def editar(a,b):
        nonlocal html
        if html.count(a)!=1:raise ValueError(a)
        html=html.replace(a,b)
    editar("labels=['Por plantas','Muestra aplicada','Caso singular','Sondeo sin aplicar']",
           "labels=['Por plantas','Sondeo previo','Caso singular','Contraste abierto','Malla IGN']")
    editar("'#bc4b39']","'#bc4b39','#297e96']")
    editar("counts=[0,0,0,0]","counts=[0,0,0,0,0]")
    editar('let cl=t===1?1:t>1?2:probe.has(id)?3:0;', 'let cl=data.contrastes[id]?3:t===6?4:t===1?1:t>1?2:0;')
    editar('i<4;i++){let b=document.createElement','i<labels.length;i++){let b=document.createElement')
    editar('El rojo identifica sondeos descartados o sin lectura.', 'El rojo señala diferencias superiores a 3 m entre la malla y un sondeo previo.')
    editar('382 de 6.028</strong> cuerpos usan una altura apoyada en una consulta puntual. Hay otros cinco con tratamiento específico. El resto se estima por plantas.',
           '6.028 huellas examinadas</strong> · 1.419 alturas nuevas de la malla LiDAR y 382 sondeos previos aplicados. Cinco volúmenes singulares y 4.222 estimaciones por plantas. Los casos en rojo se cuentan aparte en la leyenda, dentro de su método en este resumen.')
    editar('Las alturas documentales y provisionales se explican en el registro v7.',
           'Las alturas de la malla proceden de la clase edificación del IGN, con paso nominal de 2,5 m. Se descartan centros a menos de 1,25 m del borde, incluidos patios. <a href="data/casco.csv" download>Descargar las 6.028 fichas</a> · <a href="metodo.html">Criterios y discrepancias</a>.')
    editar("['Con altura por sondeo',g[3]],['Por plantas',g[4]]","['Con apoyo LiDAR en la ventana',gr.get(q.b).filter(it=>it.t===1||it.t===6).length]")
    editar('El recuento de la tabla abarca el edificio completo.','Los apoyos LiDAR se cuentan dentro de la ventana.')
    editar("'Enlace provisional entre los torreones.'][q.t]","'Enlace provisional entre los torreones.','Altura derivada de celdas interiores de la malla de edificación del IGN.'][q.t]")
    editar("E('road').textContent=q.name", """E('road').textContent=q.name
 const r=data.malla[q.id],s=data.contrastes[q.id];
 E('pin').insertAdjacentHTML('beforebegin','<p><a href="index.html?cuerpo='+q.id+'">Ver en 3D ↗</a> · <a href="metodo.html">Método</a></p><p>'+r[3]+' valores positivos en '+r[2]+' celdas interiores. '+(r[3]?'Mediana '+txt(r[4]/10)+' m. ':'')+(s?'<b>'+s+' · Contraste abierto.</b> ':'')+['Malla aplicada.','Huella estrecha o pocas celdas.','Cobertura insuficiente.','Dispersión o altura por planta fuera de criterio.','Se conserva la consulta puntual.','Sector con tratamiento propio.','Malla sin aplicar por discrepancia.'][r[0]]+(r.length>6?' Plano inclinado interpretativo.':'')+'</p>')""")
    editar('onresize=resize;resize();fit()',"""onresize=resize;resize();fit()
const destino=byId.get(Number(new URLSearchParams(location.search).get('cuerpo')));if(destino)pick(destino)""")
    plano.write_text(html)
    with (d/'casco.csv').open('w',encoding='utf-8-sig',newline='') as f:
        csvout=csv.writer(f,delimiter=';')
        csvout.writerow('cuerpo;edificio;altura_3D_m;metodo;centros;interiores;positivos;mediana_m;RIQ_m;estado_malla;inclinada;contraste'.split(';'))
        for i,b,_,_,_,h,t,*_ in sec['c']:
            r=central[i]
            csvout.writerow([i,b,h/10,['plantas','sondeo','torre','Galera','torreón','puerta','malla'][t],*r[1:4],r[4]/10 if r[3] else '',r[5]/10 if r[3] else '',r[0],int(len(r)>6),conflictos.get(i,'')])
    print(f'Malla IGN contrastada en {len(datos)} partes. {total} aplicadas.')
    origen=ROOT/'analisis/frentes.json.gz'
    assert hashlib.sha256(origen.read_bytes()).hexdigest()=='e331a5faaa198c86d55a78072e031149bf97a784555950694ce98b2f0ba5a325'
    (d/'frentes.json').write_bytes(gzip.decompress(origen.read_bytes()))
    (d/'destinos.json').write_text(compacto({c[0]:c[7:9] for c in sec['c']}))
    from html import escape
    metodo=out/'metodo.html'
    filas=[]
    for i,codigo in conflictos.items():
        v,url=contrastes[i]
        a=f'{v:g}'.replace('.',',')
        b=f'{datos[i][4]/10:g}'.replace('.',',')
        filas.append(f'<tr><td>{codigo}</td><td><a href="casco.html?cuerpo={i}">{i}</a></td><td><a href="{escape(url)}">{a}</a></td><td>{b}</td></tr>')
    metodo.write_text(metodo.read_text().replace('<!--contrastes-->','\n'.join(filas)))

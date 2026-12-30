"""Crea una copia estática en dist. Python 3.9 o posterior, sin dependencias."""
from pathlib import Path
import hashlib,io,zipfile,json,shutil,sys,webbrowser,http.server,functools
ROOT=Path(__file__).resolve().parent

def adaptar_edicion_web(out):
    """Adapta los rótulos de las copias autónomas después de verificar los originales."""
    marca = 'Badajoz<i>istoria</i>'
    inicio = (marca, f'<a href="index.html" aria-label="Volver a la ciudad 3D" '
              f'title="Volver a la ciudad 3D" style="text-decoration:none">{marca}</a>')
    cambios = {
        'data/lecturas.html': [
            ('<span class="draft">Borrador privado</span>',
             '<span class="draft">En investigación</span>'),
            ('<span>Ocho eras · Sin publicar</span>', '<span>Ocho eras · Badajozistoria</span>'),
        ],
        'casco.html': [inicio],
        'paseo.html': [
            inicio,
            ('La galería funciona sin conexión. El archivo Guadiana 3D permite moverse libremente.',
             'Para moverte libremente, vuelve a la <a href="index.html">ciudad 3D</a>.'),
        ],
        'atlas.html': [
            ('Los mapas se abren sin conexión.', 'Las imágenes se incluyen en el atlas.'),
        ],
    }
    for ruta, ajustes in cambios.items():
        archivo = out / ruta
        html = archivo.read_text(encoding='utf-8')
        for original, nuevo in ajustes:
            if html.count(original) != 1:
                raise ValueError(f'Revisar rótulo en {ruta}: {original}')
            html = html.replace(original, nuevo, 1)
        archivo.write_text(html, encoding='utf-8')

def preparar():
    out=ROOT/'dist'
    out.mkdir(exist_ok=True)
    fuentes=ROOT/'fondos'
    rutas=json.loads((fuentes/'indice.json').read_text('utf-8'))
    restantes=set(rutas)
    for nombre in sorted({p.name.partition('.zip')[0] for p in fuentes.glob('*.zip*')}):
        trozos=sorted(fuentes.glob(nombre+'.zip*'))
        with zipfile.ZipFile(io.BytesIO(b''.join(p.read_bytes() for p in trozos))) as z:
            for f in z.namelist():
                destino=(out/f).resolve()
                if out.resolve() not in destino.parents or f not in restantes:
                    raise ValueError(f'Ruta inesperada o duplicada {f}')
                b=z.read(f)
                if [len(b),hashlib.sha256(b).hexdigest()]!=rutas[f]:
                    raise ValueError(f'Error de integridad en {f}')
                destino.parent.mkdir(parents=True,exist_ok=True)
                destino.write_bytes(b)
                restantes.remove(f)
    if restantes:raise ValueError('Faltan recursos '+str(sorted(restantes)))
    for f in (ROOT/'web').iterdir():
        if f.is_file():shutil.copyfile(f,out/f.name)
    shutil.copyfile(ROOT/'editorial'/'fases.json',out/'data'/'fases.json')
    figuras=out/'modelos15.js'
    partes=[out/n for n in ('anatomia16.js','marcha16.js','material16.js','oclusion15.js')]
    figuras.write_bytes(b'\n'.join([f.read_bytes() for f in partes]+[figuras.read_bytes()]))
    for f in partes:f.unlink()
    adaptar_edicion_web(out)
    from edicion9 import generar
    generar(out)
    from editorial.libro11 import generar as historia
    historia(out)
    print(f'{len(rutas)} recursos comprobados y visor preparado en {out}',flush=True)
    return out
if __name__=='__main__':
    out=preparar()
    if '--servir' in sys.argv:
        with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(out))) as servidor:
            url=f'http://127.0.0.1:{servidor.server_port}/'
            print(url,flush=True)
            webbrowser.open(url)
            try:servidor.serve_forever()
            except KeyboardInterrupt:pass

"""Crea una copia estática en dist. Python 3.9 o posterior, sin dependencias."""
from pathlib import Path
import hashlib,io,zipfile,json,shutil,sys,webbrowser,http.server,functools
ROOT=Path(__file__).resolve().parent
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

"""Escribe SQL de carga del editor a partir de las tablas de documentación o del ZIP de trabajo."""
import zipfile,csv,io,json,sys
from pathlib import Path
def crea(archivo,dirsql):
    out=Path(dirsql)
    out.mkdir(exist_ok=True,parents=True)
    z=None if Path(archivo).is_dir() else zipfile.ZipFile(archivo)
    def lee(nombre):
        b=z.read('control/'+nombre+'.csv') if z else (Path(archivo)/(nombre+'.csv')).read_bytes()
        return list(csv.reader(io.StringIO(b.decode('utf-8-sig')),delimiter=';'))[1:]
    def num(x):return float(x.replace(',','.')) if x else None
    def env(l):
        return json.dumps(l,ensure_ascii=False,separators=(',',':')).replace("'","''")
    c=lee('censo-por-edificio')
    assert len(c)==23369 and sum(int(row[3]) for row in c)==86629
    datos=[[int(row[i]) for i in [0,3,6,8,9,10]] for row in c]
    for j in range(0,len(datos),3000):
        s="""insert into badajozistoria.edificios select 'BZ7',(q->>0)::int,(q->>1)::int,(q->>2)::int,(q->>3)::int,(q->>4)::int,(q->>5)::int from jsonb_array_elements('%s'::jsonb) q on conflict do nothing;"""%env(datos[j:j+3000])
        (out/('censo%02d.sql'%(j//3000))).write_text(s,encoding='utf-8')
    muestra=[[int(i),'edificio',int(k),num(x),num(y),num(t),uso,url] for i,k,x,y,t,uso,url in lee('alturas-IGN')]+[[int(i),'muralla',None,num(x),num(y),num(t),'Contraste',url] for i,x,y,t,url in lee('sondeos-muralla')]
    assert len(muestra)==641 and sum(q[5]!=None for q in muestra)==573
    for j in range(0,len(muestra),180):
        s="""insert into badajozistoria.muestras select 'BZ7',(q->>0)::int,q->>1,(q->>2)::int,(q->>3)::numeric,(q->>4)::numeric,(q->>5)::numeric,q->>6,q->>7 from jsonb_array_elements('%s'::jsonb) q on conflict do nothing;"""%env(muestra[j:j+180])
        (out/('muestras%02d.sql'%(j//180))).write_text(s,encoding='utf-8')
    fichas=json.loads(Path(__file__).with_name('fases.json').read_text('utf-8'))
    s="""insert into badajozistoria.fases(id,version,edificio,cuerpo,lugar,periodo,evidencia,afirmacion,publicacion,url,discrepancia) select id,'BZ7',edificio,cuerpo,lugar,periodo,evidencia,afirmacion,publicacion,url,discrepancia from jsonb_populate_recordset(null::badajozistoria.fases,'%s'::jsonb) on conflict do nothing;"""%env(fichas)
    (out/'fases.sql').write_text(s,encoding='utf-8')
if __name__=='__main__':crea(sys.argv[1],sys.argv[2])

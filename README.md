# Badajozistoria

Recorre Badajoz desde el Guadiana hasta la Plaza Alta y compara el paisaje con sus documentos históricos. Edición de investigación v8, en castellano.

## Abrir la ciudad

Con Python 3.9 o posterior, ejecuta desde la raíz del proyecto

```sh
python3 preparar.py --servir
```

En Windows se puede usar `py preparar.py --servir`. La preparación verifica los tamaños y las huellas SHA-256 de los recursos, genera `dist/` y abre un servidor en el propio ordenador. Para detenerlo pulsa Ctrl+C. El navegador necesita WebGL 2 o WebGPU para el 3D. Si hace falta, añade `?motor=gl` al final de la URL. Los enlaces a fuentes externas requieren conexión. Los datos del visor se leen en local, sin credenciales.

### Un primer recorrido

1. En Puente de Palmas pulsa **Cruzar a pie**. Arrastra para mirar, usa las flechas o W A S D para caminar y prueba **Paseo automático**.
2. En **Luz y visitas** elige **Noche**. Para ver tráfico simulado activa **Tráfico y brisa** y entra en **Puente Real**. La hora solar es orientativa.
3. En **Espantaperros**, alterna el hueco representado en 2003 y la réplica de 2021. Solo cambia la campana. Abre el corte de la torre y mueve el control de giro.
4. Abre **La Galera**, **Puerta de Palmas** y **Casas Coloradas**. En la plaza puedes comprobar una serie propia de fotos sin enviarlas a ningún servidor.
5. Pulsa una parte de edificio genérico en el visor y elige **Comparar vuelos**. La fecha catastral por sí sola no acredita una fase constructiva.

El menú **Luz y visitas** incluye enlaces a tres visores de estudio.

| Ruta en el servidor local | Contenido |
| --- | --- |
| / | Ciudad 3D, lector de ocho eras, historias y fuentes |
| /atlas.html | Trece vistas y referencias de las tres hojas de reproducción restringida |
| /casco.html | Estado de las alturas de 6.028 partes de edificios en el sector central |
| /paseo.html | Doce paradas ilustradas y comparación del Guadiana entre 1956–57 y PNOA MA |

## Datos y fuentes

- [Registro de la v8](documentacion/registro-v8.md) y [antecedentes](documentacion/historial.md). Las discrepancias permanecen abiertas.
- [Censo por edificio](documentacion/censo-por-edificio.csv), [consultas de edificios](documentacion/alturas-IGN.csv) y [consultas de muralla](documentacion/sondeos-muralla.csv). Para las tablas se utiliza UTF-8 y separador de punto y coma.
- [Fases de estudio](editorial/fases.json). El esquema privado para seguimiento editorial es independiente del visor. La aplicación no incorpora secretos y no necesita conectarse a una base de datos. El script de carga genera ficheros SQL a partir de las tablas con `python3 editorial/exportar.py documentacion privado/importacion`. No ejecuta SQL ni modifica la base.
- [Procedencia y condiciones de uso](documentacion/creditos.md). El contenido de terceros conserva sus licencias.

## Desarrollo y comprobación

`web/` incluye el visor, el atlas y los módulos de arquitectura, ambiente y visita. Los archivos ZIP de `fondos/` contienen recursos de ejecución. Los fragmentos .000, .001 y siguientes se concatenan automáticamente. El índice contiene el tamaño y el hash de cada fichero una vez extraído. Las 344 teselas glTF se leen por zonas. Con `python3 preparar.py` se genera la salida estática sin lanzar servidor. La preparación solo necesita la biblioteca estándar.

Para repetir los ensayos, utiliza un entorno con NumPy y Playwright para Python más Chromium. Puede indicarse la ruta del ejecutable con la variable `CHROMIUM`.

```sh
python3 preparar.py
python3 pruebas/geometria.py
python3 pruebas/atlas.py
python3 pruebas/recorrido.py
```

`fotogrametria/triangular.py` permite contrastar puntos con observaciones ya calibradas. [Protocolo y alcance](fotogrametria/README.md).

El proyecto se distribuye para estudio. La publicación del repositorio no activa alojamiento web. La sección de 1936 permanece sin desarrollar.

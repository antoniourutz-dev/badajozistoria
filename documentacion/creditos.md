# Créditos y alcance de reutilización

## Edición v17

[Restitución parcial de la Plaza Alta, atribuciones y límites](../documentacion/registro-v17.md). La serie de Diego Delso de 2020 se amplía con DD 31 y DD 35. Las fotografías, sus derivados, la adaptación de los frentes y la nube de puntos se ofrecen con atribución a Diego Delso, delso.photo, y Badajozistoria bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). El registro mantiene abierto H71.

## Antecedentes


El repositorio contiene materiales con licencias distintas. La disponibilidad del código no amplía los derechos de los documentos históricos. Las fichas del lector y del atlas identifican las piezas y remiten a sus condiciones.

- Cartografía y vuelos, © IGN/CNIG y PNOA, [CC BY 4.0 scne.es](https://www.scne.es/). Se han recortado y remuestreado vistas para el terreno. [Mapa LiDAR](https://pnoa.ign.es/pnoa-lidar/mapa-lidar), consultas de superficie y mosaicos con tres escalas. El vuelo de 1945–46 lleva su atribución específica a CICTEX, Junta de Extremadura, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Servicios IDEEX](https://www.ideextremadura.com/).
- © Dirección General del Catastro. Información transformada a partir de las series de [edificios](https://www.catastro.hacienda.gob.es/INSPIRE/Buildings/06/06900-BADAJOZ/A.ES.SDGC.BU.06900.zip) y [direcciones](https://www.catastro.hacienda.gob.es/INSPIRE/Addresses/06/06900-BADAJOZ/A.ES.SDGC.AD.06900.zip), municipio 06900. Se simplifican geometrías y se calculan volúmenes y asociaciones internas. Esta representación carece de valor registral.
- © [Colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright/es). Vías, hidrografía, mobiliario, arbolado y trazados defensivos. Las bases derivadas se distribuyen con [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), dentro de fondos/orillas.zip. La preparación extrae data/ribera.json y data/cerco.json. Consultas de origen en hojas.csv.
- Diego Delso, [DD 49](https://commons.wikimedia.org/wiki/File%3ACasas_Coloradas%2C_Plaza_Alta%2C_Badajoz%2C_Espa%C3%B1a%2C_2020-07-22%2C_DD_49.jpg) y [DD 50](https://commons.wikimedia.org/wiki/File%3ACasas_Coloradas%2C_Plaza_Alta%2C_Badajoz%2C_Espa%C3%B1a%2C_2020-07-22%2C_DD_50.jpg), delso.photo, 22 de julio de 2020, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Zarateman, fachada exterior](https://commons.wikimedia.org/wiki/File%3ABadajoz_-_Casas_Coloradas_de_la_Plaza_Alta%2C_fachada_exterior.jpg), CC0. El lector conserva los autores y las licencias por imagen.
- En la cartoteca, la copia de 1812 procede de Wikimedia Commons, Royal Collection Trust RCIN 735173. La ficha de Defensa publicada por SITEX identifica su hoja como CC0. Los recortes IGN se acreditan de manera independiente. Las tres imágenes de consulta restringida no se incluyen.
- ATARAL, Real Academia de Bellas Artes de San Fernando, dirección de A. Almagro. Los modelos interpretan las proporciones publicadas por A. Martínez Rubio. La documentación de la v8 enlaza los dibujos originales.
- Motor [Three.js](https://threejs.org/), [licencia MIT](three-LICENSE.txt). Las fuentes incrustadas llevan sus avisos de licencia en los HTML.

Las capturas del paseo proceden del modelo previo y del comparador. Para los cambios en La Galera y Espantaperros prevalece el visor 3D de la v8.

## Edición v16

La [ficha de materiales y movimiento](https://badajozistoria.vercel.app/materiales.html) permite inspeccionar tres mapas de cada material. Las rutas y huellas SHA-256 de las entradas empleadas en el taller están en el [manifiesto](../analisis/recursos16.json). Las conversiones se hicieron fuera del despliegue. Los modelos del visor, las curvas adaptadas y las texturas WebP se sirven desde el propio proyecto.

### Marcha

Los datos humanos provienen de [CMU Graphics Lab Motion Capture Database](https://mocap.cs.cmu.edu/), con financiación de NSF, subvención 0196217. Los BVH son de la [copia de las conversiones de cgspeed](https://github.com/una-dinosauria/cmu-mocap/tree/master/data/002). Se utilizaron las secuencias 02_01 y 02_02 del sujeto 02. La ciudad virtual no es el lugar de captura. Se distribuye una adaptación al personaje. Los archivos BVH de origen quedan fuera del repositorio.

[Procesado de la marcha](../analisis/marcha16.py). Se leen las posiciones articulares a 120 Hz, se extrae una zancada entre los índices 68 y 201 y otra entre 69 y 186 y se filtran 15 canales. El visor interpola 64 muestras por ciclo. La rotación del tronco, cabeza, hombros, codos y el avance y elevación de cada pie se adaptan al esqueleto. La longitud del paso responde a la distancia recorrida. La cinemática inversa resuelve el contacto con el firme. Las pruebas sobre plano y pendiente son sintéticas y no certifican cada acera. La cigüeña y los vehículos se animan por procedimientos propios.

### Anatomía

[MakeHuman Community](https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md), modelo HM08 y [paquete de recursos de sistema CC0](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html). Data Collection AB, Joel Palmius y Jonas Hauquier, con modificadores de Manuel Bastioni. Para la escultura se transforma la base con un 78 % del modificador joven y un 22 % del de mayor edad. Se ajustan pómulos, contorno mandibular, mentón, puente nasal, comisuras y cejas. En Blender se suavizan las superficies de cabeza y mano, se triangulan y se cuantizan vértices y coordenadas de textura. Se reutiliza la mano por simetría. Para el rostro se recorta una región de 768 por 1456 píxeles. La figura es un visitante ficticio, sin atribución histórica o biográfica.

### Materiales

Las seis superficies de [Poly Haven](https://polyhaven.com/es/license) se utilizan con [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Canales de origen en 1K, con color en sRGB y datos físicos en espacio lineal. La textura ARM almacena oclusión, rugosidad y metalicidad respectivamente en los canales rojo, verde y azul. Se utilizan los dos primeros y se define la metalicidad por pieza.

| Recurso de origen | Autor | Lado WebP en píxeles | Aplicación |
|---|---|---:|---|
| [Cobblestone Pavement](https://polyhaven.com/a/cobblestone_pavement) | Charlotte Baglioni | 768 | Pavimentos |
| [Cobblestone Floor 05](https://polyhaven.com/a/cobblestone_floor_05) | Rob Tuytel | 512 | Enlosados y piedra del puente |
| [Plastered Wall](https://polyhaven.com/a/plastered_wall) | Amal Kumar | 512 | Fachadas y relieve fino |
| [Clay Roof Tiles](https://polyhaven.com/a/clay_roof_tiles) | Amal Kumar | 512 | Cubiertas recreadas |
| [Denim Fabric](https://polyhaven.com/a/denim_fabric) | Rob Tuytel | 384 | Prendas y lona con el tinte del modelo |
| [Brown Leather](https://polyhaven.com/a/brown_leather) | Rob Tuytel | 384 | Accesorios con el tinte del modelo |

Los detalles de fachadas, las franjas de pavimento junto a los ejes peatonales, la madera, vidrios, hojas y los destellos del agua son interpretación visual. El acabado de proximidad conserva la ortofoto como mapa de color en las cubiertas cartográficas. Las posiciones de los árboles proceden de las capas ya representadas. Se añaden hasta 384 grupos de ramas próximos, sin inferir especies. El modo de evidencia retira los materiales cercanos de la edificación. Los reflejos solares calculados sobre las ondas se destinan al agua de la ruta WebGL. WebGPU mantiene su ruta de agua propia.

### Regeneración opcional

Para reconstruir los derivados, coloca cada entrada del manifiesto con el nombre indicado en un directorio de trabajo externo. Extrae de assets.zip la entrada señalada por el fragmento de piel.png con ese nombre local. Verifica las huellas antes de procesar. Se utilizó Blender 4.3.2, Python con NumPy y SciPy, ImageMagick 7 y Node. Desde la raíz del proyecto, con DATOS definido como ruta absoluta a ese directorio, ejecuta en este orden

```sh
blender -t 2 -b --factory-startup --python-exit-code 1 --python analisis/escultura16.py -- "$DATOS"
python3 analisis/marcha16.py "$DATOS"
bash analisis/texturas16.sh "$DATOS"
python3 preparar.py
node analisis/iluminar.cjs
python3 preparar.py
node pruebas/movimiento.cjs
```

La compilación de producción utiliza únicamente Python y los derivados versionados.

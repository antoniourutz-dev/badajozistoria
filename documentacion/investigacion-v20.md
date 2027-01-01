# Los nombres de la ciudad y la visita en 3D

1 de enero de 2027 · [Callejero](https://badajozistoria.vercel.app/callejero.html) · [Cuaderno anterior y huecos H1–H126](investigacion-v19.md)

## Cómo leer las cifras

| Unidad | Recuento | Alcance |
| --- | ---: | --- |
| Entradas en la copia de direcciones | 1.592 | Término municipal. Incluye diseminados y urbanizaciones. Una entrada puede agrupar muchas direcciones. |
| Códigos municipales enlazados | 848 | 732 coincidencias únicas tras normalizar los nombres, 116 más tras omitir artículos o preposiciones. Se conserva el poblado cuando figura en la denominación. |
| Entradas actuales con menciones de época o placa histórica | 80 | Vínculos editoriales probables. Una ficha acredita la mención. La extensión del tramo puede cambiar. |
| Entradas de lectura separada | 48 | Se mantienen incluso cuando hay un homónimo actual que podría inducir a error. |
| Entradas actuales pendientes de historia en este índice | 1.512 | Estar en el listado municipal de 2020 no cuenta como disponer de historia propia. |
| Entradas con acceso al inspector de fachadas | 458 | 7.866 segmentos de 4.671 identificadores internos de edificio. No equivalen a otros tantos portales ni a otros tantos alzados medidos. |

## Fuentes consultadas

- **Ordenanzas de 1892**. Cecilio J. Venegas Fito, *Boticas y boticarios en Badajoz y provincia*, Universidad de Sevilla, [pp. 335–337](https://idus.us.es/server/api/core/bitstreams/6a977f30-cab8-4de1-b2b5-cac619412917/content#page=339). Leído el apéndice sanitario que reproduce la tesis. Se registran 87 menciones, incluidas las dos áreas del sexto distrito. La tesis cita la edición de 1894. El impreso original sigue pendiente en H123.
- **1930**. Tirso Lozano Rubio, *De historia de Badajoz*, tomo segundo, [pp. 281–287](https://cdiex.es/storage/files/2023_11/SpqRjFfaPUMyDclJHJvWFCthbxVbxCFv12YNRaRn.pdf#page=165), edición facsimilar de Fundación CB. Se recogen 79 entradas y menciones del cuadro en 77 fichas. Se han resumido asociaciones y regularizado mayúsculas y presentación. Los ordinales remiten a tramos. La secuencia de la lista no fija una sucesión de acuerdos municipales.
- **2020**. Ayuntamiento de Badajoz, Servicios Fiscales, [listado de vías](https://www.aytobadajoz.es/files/archivos/ayto/2020_03/callejero_2020.pdf), pp. 163–210. Se examinaron las 1.565 líneas con código. Se enlaza la página por código, sin reproducir el listado ni utilizar las categorías para inferir hechos económicos. El control [municipio20.py](../pruebas/municipio20.py) verifica el PDF, página, poblado, tipo de vía y unicidad de la correspondencia.
- **2020**. [Concejalía de Turismo y Patrimonio Histórico, 10 de diciembre](https://turismo.aytobadajoz.es/2020/12/10/completada-la-instalacion-de-las-placas-con-los-nombres-historicos-de-las-calles-de-badajoz/). Se abrieron las 53 imágenes de la galería. Las entradas 19 y 40 son el mismo archivo y también lo son 42 y 44. Quedan 51 fotografías distintas en 45 fichas. El Ayuntamiento comunica 52 placas. Los recuentos se refieren a unidades diferentes. La galería acredita las parejas de rótulos visibles en la intervención. Para la lectura de la calle a mediados del XIX falta comprobar directamente el ejemplar de Coello utilizado.
- **Direcciones y geometría**. Dirección General del Catastro, [AD 06900](https://www.catastro.hacienda.gob.es/INSPIRE/Addresses/06/06900-BADAJOZ/A.ES.SDGC.AD.06900.zip) y [BU 06900](https://www.catastro.hacienda.gob.es/INSPIRE/Buildings/06/06900-BADAJOZ/A.ES.SDGC.BU.06900.zip). Consulta específica de las direcciones 2 y 13 de la vía 268 y de los contornos de las partes edificadas correspondientes. El visor usa coordenadas locales transformadas y las teselas de la ciudad. Los recorridos parten de ejes de [© OpenStreetMap y colaboradores, ODbL 1.0](https://www.openstreetmap.org/copyright). [Datos derivados de vías](https://badajozistoria.vercel.app/data/ribera.json) y [puntos de observación derivados](https://badajozistoria.vercel.app/data/frentes20.json). Alturas y método por cuerpo en [el estudio del casco](https://badajozistoria.vercel.app/casco.html).

Las menciones se consultan en [distritos](../editorial/distritos20.txt), [equivalencias](../editorial/rotulos20.txt), [placas](../editorial/placas20.txt) y [concordancias municipales](../editorial/municipio20.txt). La versión para lectura relaciona cada registro con la página o fotografía utilizada. Solo las referencias y las lecturas editoriales se incorporan a la aplicación. Las fotos y los facsímiles permanecen en su sitio de origen, sin licencia de reproducción presupuesta.

## Registro de discrepancias abierto

| Clave | Qué dicen las fuentes | Qué no se ha resuelto |
| --- | --- | --- |
| D20-01 | Lozano, pp. 285–286, imprime Muñoz Torreros. Venegas, p. 337, y la dirección actual usan Torrero. | Alcance de la variante del impreso. |
| D20-02 | Montesino en Lozano, p. 285. Montesinos en Catastro y en la foto municipal 49. En las dos referencias históricas se lee Padres. | La equivalencia de tramos y las fechas. |
| D20-03 | Cabios en Lozano, p. 286, y en la foto 28. Cavios en la relación de Bances, según la edición de 1983 citada en [K32](https://badajozistoria.vercel.app/historia.html#K32). | Se mantienen las dos grafías. |
| D20-04 | Zapatería en Venegas, p. 336, y foto 20. Zapaterías en Lozano, p. 285. | Extensión y cronología. |
| D20-05 · D19-05 | El [COADE](https://www.coade.org/noticias/ciclo-in-situ-visita-guiada-a-la-rehabilitacion-del-edificio-de-las-3-campanas-23-01-2024/) separa el proyecto de Ventura Vaca y la reconstrucción bajo Francisco Franco Pineda y Adel Pinna. La [reseña del hotel](https://hotel3campanas.com/historia/) asocia la creación a estos dos últimos. Habela, pp. 105–107, trata el encargo de Vaca. | Atribución de cada fase hasta consultar los expedientes. El año administrativo 1914 de la maqueta tampoco resuelve D19-04. |
| D20-06 | Habela, pp. 402–404, propone a Ventura Vaca para el 13 por analogías ornamentales. | Atribución hipotética. No se ha consultado un plano firmado. |
| D20-07 | Fotos 6 y 23 de la galería. Moraleja figura junto a Zurbarán y Ramón Albarrán. Lozano, p. 286, la sitúa bajo la segunda. | Diferentes tramos, cambios de nombre o colocación de la placa. |
| D20-08 | La foto 19 rotula Gobernador Viejo junto a Muñoz Torrero. Lozano, pp. 284–286, asocia el viejo con Donoso Cortés y el nuevo con Muñoz Torreros. Venegas, p. 337, recoge Gobernador sin calificativo. | Posibles cambios de referencia. |
| D20-09 | Foto 46, Río junto a Cardenal Carvajal. Lozano, p. 285, vincula Río con Joaquín Sama. | Tramos y fechas de uso. |
| D20-10 | El Peso de los Cerdos figura en Calado en Lozano, p. 283. En la foto 16 se ve junto a Ronda del Pilar. | Si era punto, tramo o ambas cosas en tiempos distintos. |

## Dos frentes de la plaza de la Soledad

**Documentado en fotografía.** Emiliana Habela Vaca, *Los gloriosos Vaca*, libro segundo, Fundación CB, 2025. En [Las Tres Campanas](https://cdiex.es/storage/files/2025_06/l3vtKGA2ksnFRdIhGemzvs4nP3bHdoxfyzxp95NB.pdf#page=105), pp. 105–107, figs. 215–226, se observan cuerpo central, miradores laterales, balcón curvo, reloj y dos cúpulas. En [Soledad, 13](https://cdiex.es/storage/files/2025_06/l3vtKGA2ksnFRdIhGemzvs4nP3bHdoxfyzxp95NB.pdf#page=402), pp. 402–404, figs. 900–916, se ven mirador lateral, rejas con motivos radiales, balcones y coronación. Se ha interpretado el diseño sin incorporar fotografías a la textura. Se desconocen los derechos para republicarlas. La referencia visual corresponde a esas vistas, sin asignar a todos los elementos una fecha de obra.

| Cuerpo principal | Apoyo en planta | Referencia vertical de la maqueta |
| --- | --- | --- |
| 54687 · número 2 | Línea simplificada entre (2115,35 / 1315,45) y (2121,96 / 1308,11) | Base a 179 m y 12,4 m estimados por plantas. Los remates se modelan aparte. |
| 54527 · número 13 | Línea entre (2135,83 / 1311,61) y (2132,21 / 1317,47) | Base a 179,9 m y 15 m de malla IGN. |

**Interpretación.** Las coordenadas usan el origen local del visor. Las alturas de pisos, los materiales, las tallas simplificadas, los colores y las dimensiones de los salientes se han ajustado visualmente. El reloj no data la escena. El botón de alzado recorta provisionalmente el primer plano para que el edificio de enfrente permita la lectura. Los demás alzados del inspector se proyectan a partir de la geometría de serie generada sobre cada segmento, con una cuadrícula métrica. La coincidencia con una ventana, balcón o negocio real queda por verificar.

## Vuelo y colisiones

El índice espacial se alimenta al construir el mobiliario y los puentes. Tiene 3.866 troncos con cuatro elipsoides de copa por ejemplar, 164 bancos representados por dos volúmenes cada uno, farolas, pretiles, garitas, pilonos y los 32 tirantes de la maqueta del Puente Real. Incluye vegetación recreada. Los totales son del modelo. El paso a pie comprueba el movimiento horizontal y se puede desactivar en la guía. El vuelo incluye avance, variación de cota, línea de cámara y espacio de aterrizaje. Las cubiertas se toman de la malla visible. Se usa una envolvente de seguridad aproximada y no se simula la deformación de las ramas.

El recorrido de cada escena histórica parte de los lugares de lectura. Se interpola la altura en los triángulos del terreno que se muestran en pantalla. El río y el relieve son actuales. En las primeras tres escenas, sin planta reconstruida, se recorre el terreno y se ocultan los marcadores al bajar. En las siguientes se consulta el elemento interpretado visible. No se importan calles, apoyos ni colisiones de la ciudad contemporánea. La avioneta y el globo mantienen su recorrido panorámico.

## Registro vivo de consulta

| Clave | Archivo o institución y referencia | Pendiente o bloqueo |
| --- | --- | --- |
| H127 | Archivo Municipal de Badajoz, acuerdos de rotulación, padrones y expedientes del callejero. Archivo Catedralicio, contadurías y censos citados por Lozano, pp. 281–282. | Sin signaturas individualizadas. Cotejar las tablas originales y distinguir tramos. Se mantiene H123. |
| H128 | Turismo y Patrimonio Histórico del Ayuntamiento. Proyecto de cerámicas de 2020 y plano de Coello de 1855 citado en la noticia. | Falta la relación de emplazamientos, el expediente de colocación y la identificación del ejemplar exacto de trabajo. Sin signatura comunicada en la noticia. |
| H129 | Archivo Municipal, obras particulares, plaza de la Soledad 2 y 13. H125 y referencias de Habela, pp. 105–108 y 402–404. | Sin planos originales firmados ni signatura de licencia verificada. Levantamientos de fachadas y control de escala pendientes. |
| H130 | Ayuntamiento, Servicios Fiscales, listado de 2020 cotejado con AD 06900. | Restan 744 entradas de Catastro sin enlace automático al listado. Se precisan equivalencias municipales para abreviaturas, poblados, bajas y altas. No se dan por inexistentes. |
| H131 | Modelo urbano. Inventarios de servicios, mobiliario y tendidos aéreos. | Sin conjunto tridimensional municipal identificado para cables urbanos, vuelos de balcones y otros elementos. Faltan geometría, altura, fecha y permiso de uso. No se han dibujado cables sin respaldo. |

Se mantienen los límites del cuaderno anterior. No se ha desarrollado el contenido reservado de agosto de 1936.

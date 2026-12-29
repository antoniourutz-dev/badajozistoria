> Archivo de investigación hasta la versión 7. Las menciones a documentos internos se conservan sin sus enlaces privados. Las referencias a copias locales, disponibilidad y distribución describen las condiciones de cada edición anterior. Para la versión actual consúltese el registro v8.

# Badajozistoria · Del casco al Guadiana

**Registro de investigación v7 · 29 de diciembre de 2026 · Copia de trabajo**

En el primer tramo del Puente de Palmas, la pregunta más difícil es la más sencilla. ¿Cuál es el primer arco? Desde la orilla basta con señalar el primero que asoma. Pero si se sigue la lectura de Alberto González Rodríguez, antes de llegar al agua ya habríamos pasado sobre otros dos. Bajo el camino que conduce al puente estaría también una parte de su historia.

Esta versión se puede recorrer, desmontar y contrastar. El relato anterior sigue la interpretación de González Rodríguez, pp. 240–241. D53 explica por qué seguimos contando. La v6 y sus antecedentes se conservan debajo como registro de trabajo. Los resultados nuevos prevalecen para la v7. Siguen abiertos los asuntos anteriores que aquí no se hayan resuelto expresamente.

## 1. Tres maneras de recorrer el mismo lugar

- **Paseo Guadiana** reúne doce paradas tomadas del visor mediante trece imágenes. En «Dos vuelos» la división arrastrable mantiene el punto de vista al comparar 1956–57 y PNOA MA. Al desplegar la ficha de la puerta se pueden pulsar los 15 puntos de su planta y consultar el servicio original. Son vistas fijas del modelo con una comparación interactiva.
- **Guadiana 3D** permite desplazarse. Abre «Río», elige un puente y entra en el tablero. Prueba «Paseo automático» en Palmas, mira a ambos lados y regresa a «Volar». «Recorrido» encadena el río con el casco. Arrastra para mirar en «A pie» y usa W A S D, las flechas o los mandos de pantalla. «Ondas» anima el agua en la vía gráfica compatible. La dinámica de reflejos se reduce al moverse. Abre la ficha de un cuerpo de edificio y pulsa «Comparar vuelos». En el área con documentos aparecen hasta siete recortes de 140 × 140 m. Se centran en la media de vértices del contorno, que puede quedar fuera de una planta cóncava. Sin cobertura se indica la carencia.
- **Casco** muestra las partes de los inmuebles y el método usado para dar altura a cada una. Pulsa «Puerta de Palmas», alterna «Mapa LiDAR», «1956–57» y «PNOA MA» y, si conviene, activa la superposición de las huellas actuales. Las capas de imagen abren sin esas huellas para evitar atribuir la edificación presente a un vuelo histórico. Vuelve con «Ver sector». La búsqueda admite nombre de vía o número interno. El texto bajo la ficha distingue el edificio completo de las partes del rectángulo.

Los tres HTML se descargan y abren en un navegador de escritorio. Los enlaces a organismos requieren conexión. El visor completo requiere aceleración gráfica y memoria para un archivo de aproximadamente 178 MB. Para una carga por zonas, el ZIP incluye un servidor local de Python. No hay publicación, gasto, alta de servicios ni cambio en el repositorio.

## 2. Cobertura cuantificada

La unidad de trabajo es el cuerpo construido, una parte de la planta catastral con un número de pisos. Un mismo inmueble puede reunir muchos cuerpos. El identificador de edificio agrupa estas partes en la versión local. No es una referencia registral ni identifica titulares.

| Indicador | v6 | v7 |
|---|---:|---:|
| Edificios internos modelados | 23.369 | 23.369 |
| Cuerpos con geometría | 86.629 | 86.629 |
| Consultas puntuales sobre cuerpos | 104 | 569 |
| Consultas numéricas | 98 | 511 |
| Cuerpos distintos consultados | 92 | 545 |
| Alturas asignadas por muestra | 77 | 423 |
| Cuerpos con tratamiento singular en tesela | 2 | 5 |
| Alturas por plantas | 86.550 | 86.201 |

Se han añadido 465 consultas a cubiertas y 72 al trazado de la muralla. Las primeras aportaron 413 cifras y las segundas 62. Hay 641 consultas acumuladas a estas dos categorías con 573 valores numéricos. La serie de cubiertas contiene 569 combinaciones de tesela y píxel distintas. Una misma superficie puede ocupar varias celdas y el remuestreo no garantiza observaciones independientes.

La asignación por sondeo sube en 346 cuerpos. En el conjunto de la ciudad y los núcleos incluidos, 450 edificios tienen alguna consulta, 408 tienen al menos un número y 372 incorporan una o más alturas por muestra. En 22.995 edificios todas las alturas de la base de teselas siguen estimadas por plantas. Dos edificios agrupan las cinco excepciones. En las vistas próximas los modelos detallados sustituyen también partes de la plaza. No se ha certificado ningún levantamiento métrico integral nuevo.

### Ventana de trabajo del casco

La ventana rectangular abarca 1.300 × 1.015 m. Se incluye un cuerpo si la media de sus vértices exteriores está dentro de E 675332–676632, N 4304856–4305871 en ETRS89 / UTM 29 N, EPSG:25829. Es una selección técnica. No delimita el conjunto histórico protegido. No se interpreta el porcentaje como cobertura de superficie, de fachadas ni del término municipal.

| Clase en el plano | Cuerpos | Cómo se interpreta |
|---|---:|---|
| Verde | 382 | Se usó un valor puntual del servicio del IGN para el cuerpo. |
| Azul | 5 | Tratamiento individual en las teselas, con distinta solidez de la evidencia. |
| Rojo | 105 | Consulta sin dato o valor apartado por los controles. Se representa por plantas. |
| Ocre | 5.536 | Estimación sin consulta de cubierta. |
| Total | 6.028 | 1.879 identificadores de edificio. 516 consultas sobre 492 partes. |

En esta ventana, el 6,34 % de los cuerpos tiene una altura por sondeo y 5.641 siguen calculados por plantas. Se priorizaron cubiertas con área de al menos 56 m² y un punto a 3 m o más del borde. Se distribuyeron en cuadrados de 64 m y se añadieron puntos específicos en la puerta. La selección de candidatos empleó el primer vértice, mientras que el recuento final utiliza la media de vértices. Quedan infrarrepresentadas cubiertas estrechas, patios y plantas irregulares. El siguiente control tiene que incluir precisamente esos casos.

### Qué aporta cada fuente

- [IGN · descripción del mapa LiDAR](https://pnoa.ign.es/pnoa-lidar/mapa-lidar) y [servicio WMTS](https://wmts-mapa-lidar.idee.es/lidar?REQUEST=GetCapabilities&SERVICE=WMTS). El mapa de la primera cobertura deriva de una superficie de edificación y vegetación de 2,5 m. Se descargaron las 248 imágenes solicitadas en tres escalas, 80 a nivel 16, 80 a nivel 14 y 88 a nivel 12. La recepción de una tesela no garantiza datos útiles en cada píxel, especialmente en los bordes. Los manifiestos del ZIP enumeran solicitudes y fallos. El mapa de color no es una nube de retornos clasificados.
- Se usó GetFeatureInfo a nivel 17 para las cifras. Regla editorial de selección para las partes ordinarias de edificio, altura de al menos 2,2 m y cociente entre 1,65 y 5,20 m por planta. Si no pasa, se conservan 3,10 m por planta. Estos umbrales son heurísticos. Faltan una nube LAZ clasificada, un terreno de referencia compatible, perfiles de cubierta, cornisa y cumbrera y controles independientes. No se declara precisión centimétrica ni error vertical medido. Las cifras de décimas expresan la resolución de almacenamiento.
- [Dirección General del Catastro](https://www.catastro.hacienda.gob.es/webinspire/index.html), BU y AD 06900. Se usan resultados transformados, simplificados y vinculados al modelo. El identificador técnico, la dirección asociada y la fecha administrativa no acreditan el nombre, las etapas constructivas ni la entrada concreta. Las exclusiones y la procedencia de la base figuran en v6.
- [PNOA MA](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&REQUEST=GetCapabilities), [fototeca de vuelos](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&REQUEST=GetCapabilities) y MDT de IGN/CNIG. Doce hojas adicionales de 1.024 × 768 m, píxel solicitado de 0,25 m, refuerzan la lectura al acercarse. La resolución de salida no acredita la precisión planimétrica de las esquinas. Las siete vistas comparables corresponden a 1945–46, 1956–57, 1981–86, 1997–98, 2005, 2022 y PNOA MA, que puede repetir material anterior. Se conserva la atribución particular de 1945–46 a CICTEX, Junta de Extremadura. Los límites de fecha y ajuste heredados están en los registros previos.
- El plano y la comparación mantienen un marco común. El error local entre vuelos queda sin cuantificar por falta de puntos independientes. Sobre el relieve actual se puede estudiar la evidencia gráfica de cada momento. Un año de Catastro compatible solo permite formular una hipótesis de permanencia.

## 3. Ficha piloto de edificio · Puerta de Palmas

**Edificio 10800 · Cuerpos 45045, 45046 y 45047 · Vía asociada en Catastro, plaza de los Reyes Católicos.**

Al acercarse por el puente, una fecha de la fachada parece resolver la edad de la puerta. Después, los medallones vuelven a abrir la pregunta. Para entender lo que vemos hay que separar el momento al que alude la inscripción, la labra del edificio y las intervenciones que cambiaron la piel de los torreones.

| Afirmación | Evidencia y fuente | Tratamiento |
|---|---|---|
| La cara del río lleva una inscripción alusiva a 1551. | Documentado en la [ficha municipal](https://www.aytobadajoz.es/es/ayto/monumentos/puerta-de-palmas). | D56. No se data toda la obra con esa inscripción. |
| La década 1517–1527 encajaría mejor con el escudo y los medallones. | Probable según [González Rodríguez, pp. 22–23](https://cdiex.es/storage/files/2024_01/Vxw6ifarlvOU77NoQDc6LAShbmAPEd2zZAb6CUzB.pdf). Considera otras identificaciones y cronologías, entre ellas 1504 y 1504–1516. | Interpretación abierta. La figuración y las fases no se restituyen sin control iconográfico. |
| En 1906 se dispuso la escalera metálica de caracol del torreón occidental. | Documentado en la monografía, pies de las fotografías de pp. 52–53. | El interior queda sin modelar. |
| La restauración de 1997, dirigida por Luis Monfort Vives, renovó el revestimiento exterior y zonas interiores. | Documentado en la monografía, pp. 70–74. | El acabado que vemos ha tenido varias vidas. Pendiente el expediente municipal completo. |
| Catastro registra 1890 en los tres cuerpos. | Documentado como atributo de BU 06900. | Se ignora qué fase representa. El año se mantiene en un campo separado. |

La fuente arquitectónica da 16 m incluidos los remates y 16 almenas en cada torreón, pp. 47–48. Se adoptó la altura publicada para la silueta. Se usaron 9 m provisionales para la unión central. Los centros y la orientación se apoyan en la planta transformada. La luz del arco, la decoración, los espesores y el perfil vertical quedan pendientes de medición. La monografía se cita por autor, título, páginas y depósito legal BA-044-2019. No se reproducen sus fotografías.

| Elemento | Lecturas en metros, en orden de consulta | Uso |
|---|---|---|
| Torreón occidental | 11,8 / 13 / 11,8 / 11,8 / sin dato | Contraste |
| Cuerpo central | 9 / 8,8 / sin dato / 9 / 11,3 | Apoyo provisional |
| Torreón oriental | 12,9 / 12,8 / 12,9 / 12,2 / 12,9 | Contraste |

No se promedian las elevaciones. La terraza, el borde y la almena pueden devolver cifras distintas. Para resolver la diferencia hay que identificar la superficie de cada retorno y comparar con cota de arranque, sección y coronación referidas al mismo punto. La planta del paseo permite abrir la consulta original punto por punto.

## 4. Cuatro puentes · qué se sabe y qué se aproxima

El trazado se orienta a partir de PNOA MA. Las dimensiones de referencia proceden de Máximo Cruz Sagredo y Mercedes López García, [IPEX, Inventario de Puentes de Extremadura, tomo Badajoz](https://www.academia.edu/42777538/IPEX_Inventario_de_Puentes_de_Extremadura_Tomo_Badajoz), fichas 015B01 a 015B04. La lectura por fases de Palmas usa también [Alberto González Rodríguez, Badajoz cara al Guadiana. La Puerta y el Puente de Palmas (1332–2018)](https://cdiex.es/storage/files/2024_01/Vxw6ifarlvOU77NoQDc6LAShbmAPEd2zZAb6CUzB.pdf), pp. 236–247. Las páginas municipales se enlazan en cada fila. Evidencia documental en las publicaciones. Geometría interpretativa en pantalla.

| Cruce | Referencia | Lectura incorporada |
|---|---|---|
| [Autonomía](https://www.aytobadajoz.es/es/ayto/monumentos/puente-de-la-autonomia) | 015B01, pp. 53–54 | 1990. Cinco vanos. 281 × 20,5 m. Ensanchamientos y soportes esquemáticos. |
| [Palmas](https://www.aytobadajoz.es/es/ayto/monumentos/puente-de-palmas) | 015B02, pp. 55–56 | 585 m de referencia. Se han representado treinta huecos. En la lectura del autor, el duodécimo tiene 24 m de luz. Hubo siete reconstrucciones ligadas a la riada de 1876. |
| [Universidad](https://www.aytobadajoz.es/es/ayto/monumentos/puente-de-la-universidad) | 015B03, pp. 57–58 | Obra concluida en 1960. 586,5 × 19 m. Once bóvedas centrales y cinco a cada extremo. |
| [Real](https://www.aytobadajoz.es/es/ayto/monumentos/puente-real) | 015B04, pp. 59–60 | Inaugurado en 1994. 452 × 23 m. Pilono de 81,20 m según inventario, reproducido de manera aproximada. Los anclajes y el número de cables requieren comprobación. |

Se han separado los tableros del relieve para mantener la cámara sobre el paso. La altura de los ojos se define a 1,74 m del tablero. Los perfiles de rasante, las luces parciales, los estribos, los pretiles, la sillería, la iluminación y las juntas son aproximaciones escénicas. El modo a pie no certifica transitabilidad real, seguridad vial, accesos, barreras físicas ni rutas autorizadas para peatones. Las corrientes y reflejos no son una simulación hidráulica. En los vuelos anteriores se ocultan los añadidos contemporáneos. Falta restituir los puentes para cada fecha.

### Discrepancias nuevas y anteriores que les afectan

| Código | Versiones abiertas | Decisión de dibujo y comprobación pendiente |
|---|---|---|
| D09 | Los orígenes del puente siguen abiertos en los documentos 15 y 23. | No se fija fecha fundacional del puente. |
| D53 | El Ayuntamiento señala 32 ojos actuales. IPEX y González Rodríguez cuentan 30 visibles. La monografía atribuye el cambio a rellenos junto a la puerta y contiene también una mención a tres en el pasaje que debe cotejarse, pp. 240–241. | Treinta en la vista actual. Comprobar numeración por fases, ortofotos y alzado con el inventario de fábrica. |
| D54 | IPEX recoge 13 óculos proyectados. La monografía describe 14. | Pueden corresponder a proyecto y ejecución. Se ha evitado perforar el modelo con una distribución sin comprobar. |
| D55 | IPEX recoge 9,5 m de ancho. González Rodríguez, p. 236 y siguientes, describe una anchura original algo mayor de 6,5 m, una ampliación de 3 m en 1909 y su retirada en 2002. | La maqueta emplea un parámetro de 6,65 m. Es un supuesto gráfico. Falta medir la misma sección y distinguir anchura total y útil. |
| D56 | Puerta de Palmas. Inscripción de 1551 documentada por la ficha municipal. La tradición de fechar con ella la construcción se discute en González Rodríguez, pp. 22–23, que propone 1517–1527. | No se atribuye al Ayuntamiento una afirmación que no figura en su ficha. La construcción, la inscripción y el atributo catastral de 1890 siguen separados. |

## 5. Qué da forma a las orillas

El corredor de trabajo abarca E 673340–677436 y N 4304452–4306756. Su dimensión es 4.096 × 2.304 m. Se utilizó la [relación 3184397 de OpenStreetMap](https://www.openstreetmap.org/relation/3184397) y se comprobó visualmente el encaje con PNOA. Se reservan los siete contornos interiores del polígono principal sin atribuirles topónimos. La repetición de fotografías en distintas fechas podría revelar riberas cambiantes. No se aplica el contorno contemporáneo al pasado.

- El nivel de agua de 161,17 m es un ajuste gráfico referido a la malla. No procede de una estación de aforo. El agua refleja el entorno en WebGL 2 dentro de los límites de cámara y rendimiento. Se simplifica con movimiento rápido o en otros modos.
- Los 4.256 segmentos de vías, senderos y ciclovías producen unos 290,31 km al sumar los tramos gráficos. Los cortes, selecciones y solapes impiden usar esta cifra como longitud del viario urbano. Se estiman anchos donde faltan. Persisten intersecciones, rasantes, bordillos y contactos con el terreno por revisar.
- Se muestran 3.866 copas, de las cuales 2.269 parten de posiciones cartografiadas y 1.597 de manchas verdes de ortofoto. Los máximos de esas manchas estiman masas vegetales. No identifican especie, individuo ni edad. Los tamaños, copas y troncos se generan para el paisaje. Hay 164 bancos representados. El mobiliario añadido sobre los puentes es escénico.
- En la muralla, 34 líneas de partida se convierten en 1.390 tramos gráficos. Se conservan con cautela, incluido el trazado 96592131. Los 72 puntos de contraste de la Alcazaba incorporan 62 cifras y 10 ausencias. Ninguna se ha asignado automáticamente a la altura de la muralla. Las elevaciones tipo de 4,4 y 1,22 m, y los espesores de 2,34 y 1,07 m según grupo son sustitutos gráficos. Se puede desactivar esta capa en la guía.
- Los edificios corrientes conservan cubiertas planas y fachadas genéricas. La ortofoto proyectada sobre el techo no aporta la forma de sus faldones. La posición del sol, los colores y los acabados pertenecen a la puesta en escena. La calidad visual todavía dista de una captura fotogramétrica a nivel de calle.

**Derechos.** © IGN/CNIG y PNOA, CC BY 4.0 [scne.es](https://www.scne.es/), con las excepciones documentadas por campaña. © [Colaboradores de OpenStreetMap, ODbL 1.0](https://www.openstreetmap.org/copyright/es). Las bases derivadas de OSM están disponibles en ciudad/data/ribera.json y cerco.json con esa licencia. Las localizaciones de las consultas cartográficas se suministran en control/fuentes. Las fotografías históricas, los derechos y las restricciones del fondo anterior se mantienen pieza por pieza. Las postales son capturas del visor. Las imágenes de los libros y planos consultados no se incorporan como texturas.

## 6. Registro de huecos y decisiones pendientes

| Código | Fondo o serie, localizador | Estado y bloqueo |
|---|---|---|
| H57 y H63 | [Centro de Descargas CNIG, MDSnE](https://centrodedescargas.cnig.es/CentroDescargas/buscadorCatalogo.do?codFamilia=MDSNE), PNOA LiDAR, hoja 0775 | Tres peticiones del catálogo devolvieron HTTP 503. Identificación del fichero y pasada LAZ exactos pendiente. La consulta puntual y el mosaico se han explotado parcialmente. Falta la nube y la clasificación. |
| H64 | [IGN, WFS de hidrografía](https://servicios.idee.es/wfs-inspire/hidrografia?service=WFS&request=GetCapabilities), hy-p:Watercourse, recorte del corredor | Se consultaron las capacidades. Tres solicitudes de entidades fallaron con HTTP 503. En uso el contorno OSM contrastado visualmente. Faltan geometría oficial, secciones y datación de cada tramo. |
| H65 | Fondos de obras de los cuatro puentes y Puerta de Palmas. IPEX 015B01–04 consultado. Expedientes municipales y de las administraciones titulares, signaturas por localizar | Faltan alzados acotados, perfiles, estados finales de obra, restauraciones, cotejo de D53–56 y permiso de uso pieza a pieza. Incluye la intervención de Luis Monfort Vives en 1997. |
| H66 | Ayuntamiento, Plan Director de Fortificaciones, sector A. ATARAL D313_31–46, relación con H30. Inventarios viario y de arbolado, signaturas pendientes | No constan en el modelo secciones de toda la muralla, inventario completo de ejemplares, ejes medidos ni un levantamiento de aceras y pasos. Parte de las láminas sigue pendiente. |
| H67 | Archivo Municipal y AHP de Badajoz, obras, licencias, planos, fotografías y protocolos. Índice de partida BU y AD 06900 | Pendiente cruzar calle, nomenclátor histórico, cambios de número y solar, identificar signatura, consultar documento y verificar reproducción para cada edificio. La asociación por vía nunca cierra una identificación. |
| H68 | Campaña de campo de la puerta, puentes y entorno del río. En relación con H61 y H62 | No se dispone de una serie calibrada de vistas con escala y permiso, coordenadas de control y comprobaciones independientes. Faltan pruebas de dispositivos físicos y una campaña de rendimiento reproducible. |

Las signaturas no identificadas se dejan expresamente sin asignar. No se han enviado solicitudes externas ni se han adquirido licencias. Se mantienen los huecos de los registros anteriores, incluidas las restricciones de agosto de 1936. No se ha desarrollado esa ficha. No se da por cerrado ningún frente con fuentes pendientes.

## 7. Control de calidad y material de revisión

Se probaron la apertura directa del HTML 3D y la carga por servidor local en Chromium 158, Linux, gráficos por software. El HTML se abrió en WebGL 2 y recorrió los cuatro puentes, la puerta, la panorámica, la plaza y la capa LiDAR. Al forzar WebGPU se registró un fallo de la instancia de prueba. La aplicación retomó la escena en WebGL 2 y terminó el recorrido sin recursos fallidos. Queda por probar WebGPU sostenido en dispositivos reales. La carga inicial en este entorno ha tardado del orden de decenas de segundos. No hay un resultado de fluidez certificado para esta versión.

- Se revisaron las posiciones de 411 mallas al arrancar, sin coordenadas no finitas. Se corrigieron la alineación de las barras y los tirantes del Puente Real y el recálculo de las normales del terreno al ampliar la vista de la Alcazaba. La comprobación de continuidad de los cuatro tableros muestrea la geometría programada. No compara las cotas con una medición de campo.
- Se conservó posición y orientación al cambiar entre 14 vistas en el punto de ensayo. Se cargaron los siete recortes de un cuerpo de muestra, los tres niveles LiDAR y búsquedas con espacios. Se verificó el ancho de las barras a 320, 390, 760 y 1.060 px. En la galería y el plano se comprobaron 320, 390 y 1.320 px. Las emulaciones no certifican un móvil físico.
- 344 teselas, 86.629 claves de cuerpo sin duplicados, 23.369 edificios y 1.376.269 triángulos de las teselas de edificios. El validador 3D Tiles da cero errores, cero advertencias y 344 avisos informativos. El soporte de metadatos del validador es parcial. El recuento por identificador se contrastó también por lectura de las tablas binarias. No hay certificación de interoperabilidad completa.
- En el ZIP, control/censo-por-edificio.csv agrupa una fila por edificio. control/edificios.csv tiene una fila por cuerpo. control/alturas-IGN.csv y control/sondeos-muralla.csv relacionan objetivos y consultas. Las coordenadas de objetivo son las solicitadas, sujetas al tamaño del píxel devuelto. Las tablas incluyen posiciones técnicas sin titulares. Los controles, las exclusiones y la lista de integridad están en la misma carpeta.

**Siguiente comprobación decisiva.** Recuperar la nube clasificada y las secciones de la puerta. Medir suelo, terraza y remates en el mismo sistema, contrastar en puntos reservados y registrar los errores con sus unidades. Repetir la verificación en una manzana de cubiertas estrechas. Solo entonces decidir si el método de ajuste puede aplicarse al resto del casco. Cada estado histórico necesita su propio testimonio fechado.

---

## Anexo histórico · Registro v6 y antecedentes

# Badajozistoria · Cuaderno de la ciudad en 3D

**Registro vivo v6 · 29 de diciembre de 2026 · Copia de trabajo**

La primera parte documenta las nuevas pruebas. El registro v5 y sus antecedentes se conservan íntegros al final. Las notas nuevas prevalecen para esta versión. Los originales de Drive siguen intactos. Este material es privado. No se ha creado un repositorio ni se ha desplegado ningún entorno.

## Una prueba para hacer en la plaza

Entra en la Plaza Alta. La primera vista mira a las Casas Coloradas. Abre las dos fotografías junto al relato y compara las líneas de los balcones con la maqueta. Cambia en «Historias» al Mercado de San José. La cámara se eleva. Con «1956–57 ↔ Hoy» se ve lo que impedía mirar de un extremo a otro de la plaza. La estructura del mercado es una restitución aproximada. La controversia sobre cuándo abrió sigue en D49.

Pulsa «Recorrido» para recorrer el sector de la torre y La Galera desde el aire. En «A pie» se puede mirar arrastrando y caminar con las flechas, W A S D o los mandos en pantalla. El botón de la casa devuelve a la plaza. Para comprobar qué se sabe, abre «Evidencia» y selecciona un volumen. Las cuatro piezas de detalle se explican por conjunto. Una ventana o una baldosa de la maqueta no tienen la consideración de hallazgo.

## 1. Los seis trabajos y sus límites

| Línea | Resultado comprobable | Qué falta |
|---|---|---|
| 1 · Alturas | 104 consultas puntuales al servicio del IGN en 92 cuerpos. Se obtuvieron 98 valores numéricos. Se asignaron 77 alturas por muestra en la base de teselas. | Nube de puntos clasificada y control independiente por cubierta. La cifra de consultas incluye ensayos sobre dos monumentos. |
| 2 · Modelo de detalle | Maqueta de la Plaza Alta, Casas Coloradas, torre de Espantaperros y alzado lateral de La Galera. El mercado aparece en dos campañas históricas. | Levantamiento tridimensional, comprobación de alturas y caras posteriores, alzados de cada época y planos de los jardines. |
| 3 · Carga por zonas | 344 teselas glTF binarias en un árbol 3D Tiles 1.1 con metadatos. El ZIP pide recursos locales bajo demanda. | Reducir tráfico, memoria y coste de la panorámica. Contrastar la integración con otros lectores y la transformación a coordenadas terrestres absolutas. |
| 4 · Gráficos | Se prueba WebGPU cuando hay adaptador. Hay una vía de recuperación WebGL 2 que recrea también las texturas del sector. | WebGPU sostenido, tiempos en GPU físicas, iOS y Android. Sigue abierto el ensayo de rendimiento. |
| 5 · Captura | Dos vistas fechadas de la plaza y una foto del exterior. Ensayo de correspondencias entre las dos primeras. | No hay una secuencia multivista calibrada, poses, escala ni cobertura de las caras ocultas. La reconstrucción por gaussianas sigue pendiente. |
| 6 · Mismo encuadre | Comprobados los doce estados del eje temporal y la ortofoto actual desde el mismo encuadre del mercado. | El pasado se representa según la fuente disponible. El visor no contiene doce ciudades completas restituidas. |

## 2. Cobertura de la ciudad y del término

| Control | Resultado de esta copia |
|---|---|
| Referencia de edificios | Dirección General del Catastro, INSPIRE BU, 06900. 23.450 registros de edificio en la descarga consultada. |
| Edificios representados | 23.369 identificadores con al menos un volumen en la base. Se incluyen núcleos fuera del casco. Un registro catastral puede agrupar cuerpos de distinta altura. |
| Exclusiones por edificio | 73 con cero plantas sobre rasante en todas sus partes. Otros 8 con una planta y huella de menos de 3 m². Se conservan en el CSV de exclusiones del ZIP. |
| Geometría generada | 86.629 cuerpos catastrales, 1.376.274 triángulos. Aparte van el terreno, el mercado y los detalles. La v5 se limitaba a 36.000 cuerpos. |
| Alturas de teselas | 86.550 estimadas a 3,10 m por planta, 77 derivadas de una muestra del IGN y dos tratamientos particulares de contexto. |
| Direcciones | 30.479 puntos, 1.592 rótulos de vía o paraje. Se asoció una vía a 83.083 cuerpos. Quedan 3.546 sin vía asociada. |
| Fechas | 42 cuerpos sin año. Otros 2.023 tienen 1900. Se excluyen ambos grupos de la hipótesis histórica, sin resolver el significado de 1900 caso a caso. |

[Catastro · Edificios y partes de edificio](https://www.catastro.hacienda.gob.es/INSPIRE/Buildings/06/06900-BADAJOZ/A.ES.SDGC.BU.06900.zip) · [Catastro · Direcciones](https://www.catastro.hacienda.gob.es/INSPIRE/Addresses/06/06900-BADAJOZ/A.ES.SDGC.AD.06900.zip)

Se han usado geometrías transformadas. Las partes con plantas sobre rasante se han saneado, simplificado con tolerancia de 0,22 m y redondeado a 0,10 m. El filtro de 3 m² se aplica a cada componente. Estos parámetros de dibujo no son errores de levantamiento. El conjunto no certifica que estén todas las construcciones reales, puentes, murallas, pasos cubiertos, patios, portales y obras recientes. La altura de un edificio rural, una nave o una iglesia deducida por plantas puede desviarse considerablemente.

Se selecciona una dirección del inmueble por proximidad al interior de cada componente. Para el buscador se elige un punto de la vía próximo a la mediana de sus direcciones. Puede caer dentro de una parcela. Los textos de origen abreviados o truncados se conservan en el campo de procedencia. Una vía actual tampoco demuestra la antigüedad de su nombre. Las 13 paradas con relato, las 21 opciones de vuelo y las 1.592 entradas del buscador tienen funciones distintas.

### Terreno, imagen y coordenadas

El visor trabaja en metros, ETRS89 / UTM 29 N, EPSG:25829. En el motor E = 673852 + X y N = 4306756 − Z. Y es la cota procedente del terreno. El árbol de teselas usa un espacio local con ejes este, norte y arriba tras la rotación glTF. No hay matriz ECEF de uso universal. Falta validar la referencia vertical con puntos independientes antes de mezclar cotas con otro sistema.

| Extensión rectangular | Malla remuestreada | Uso |
|---|---|---|
| 57.344 × 73.728 m | 64 m | Contexto general del término y alrededores |
| 16.384 × 12.288 m | 16 m | Ciudad y entorno |
| 4.096 × 3.072 m | 4 m | Centro y área del atlas |

El producto de partida es MDT05 o MDT25, según ámbito. Remuestrear a 4 m no aumenta la resolución original. La malla de pantalla se simplifica de nuevo con la distancia. La plaza emplea una plataforma gráfica local a fin de evitar que la ortofoto atraviese el pavimento dibujado. Hay desplazamientos verticales de dibujo entre superficies para evitar parpadeos. En bordes sin datos puede aparecer terreno a cota cero. Las cotas del punto de apoyo de los 86.629 cuerpos son positivas en esta extracción.

El PNOA MA se proyecta en vertical sobre terreno y cubiertas planas disponibles. El sector piloto solicita una imagen a 0,25 m por píxel. Ocho recortes de 1.280 m de lado a 2.048 píxeles dan 0,625 m por píxel de salida. Son Avenida de Elvas, Gévora, Sagrajas, Valdebótoa, Villafranco, Balboa, Alvarado y Novelda del Guadiana. Estos pasos de salida no equivalen a precisión posicional. Sombras, copas de árboles y desplazamientos de paralaje pueden alcanzar los tejados. Se puede desactivar la proyección en «Guía». En «Evidencia» queda oculta en las cubiertas.

**Solicitudes de origen.** IGN/CNIG y PNOA MA, CC BY 4.0 scne.es. Vuelo 1945–46, CICTEX, Junta de Extremadura. Licencias y condiciones particulares en las fichas del registro y del visor.

[IGN · Terreno de contexto MDT25](https://servicios.idee.es/wcs-inspire/mdt?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=Elevacion25830_25&SUBSET=x%28134400,196650%29&SUBSET=y%284269800,4347350%29&FORMAT=image/tiff) · [IGN · Terreno urbano MDT05](https://servicios.idee.es/wcs-inspire/mdt?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=Elevacion25830_5&SUBSET=x%28146755,164035%29&SUBSET=y%284304040,4317500%29&FORMAT=image/tiff) · [IGN · Terreno central MDT05](https://servicios.idee.es/wcs-inspire/mdt?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=Elevacion25830_5&SUBSET=x%28152970,158270%29&SUBSET=y%284308800,4313100%29&FORMAT=image/tiff) · [IGN · PNOA MA · Entorno](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=657468,4266820,714812,4340548&WIDTH=3136&HEIGHT=4032&FORMAT=image/jpeg) · [IGN · PNOA MA · Área urbana](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=667708,4299076,684092,4311364&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg) · [IGN · PNOA MA · Plaza Alta](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=676084,4305404,676468,4305724&WIDTH=1536&HEIGHT=1280&FORMAT=image/jpeg)

[Avenida de Elvas](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=671363,4304970,672643,4306250&WIDTH=2048&HEIGHT=2048&FORMAT=image/jpeg) · [Gévora](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=677967,4309189,679247,4310469&WIDTH=2048&HEIGHT=2048&FORMAT=image/jpeg) · [Sagrajas](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=681080,4309685,682360,4310965&WIDTH=2048&HEIGHT=2048&FORMAT=image/jpeg) · [Valdebótoa](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=679365,4314727,680645,4316007&WIDTH=2048&HEIGHT=2048&FORMAT=image/jpeg) · [Villafranco](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=684939,4305338,686219,4306618&WIDTH=2048&HEIGHT=2048&FORMAT=image/jpeg) · [Balboa](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=688517,4307782,689797,4309062&WIDTH=2048&HEIGHT=2048&FORMAT=image/jpeg) · [Alvarado](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=691129,4297081,692409,4298361&WIDTH=2048&HEIGHT=2048&FORMAT=image/jpeg) · [Novelda del Guadiana](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=687013,4311411,688293,4312691&WIDTH=2048&HEIGHT=2048&FORMAT=image/jpeg)

[1941](https://www.ign.es/wms/primera-edicion-mtn?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=MTN50&STYLES=&CRS=EPSG:25829&BBOX=667708,4299076,684092,4311364&WIDTH=3072&HEIGHT=2304&FORMAT=image/jpeg) · [1945–46](https://mapas.ideex.es/CICTEX/ortoVuelo1945?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=RasterOrtofotosVuelo1945&STYLES=&CRS=EPSG:25829&BBOX=667708,4299076,684092,4311364&WIDTH=3072&HEIGHT=2304&FORMAT=image/jpeg) · [1956–57](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=AMS_1956-1957&STYLES=&CRS=EPSG:25829&BBOX=667708,4299076,684092,4311364&WIDTH=3072&HEIGHT=2304&FORMAT=image/jpeg) · [1981–86](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=Nacional_1981-1986&STYLES=&CRS=EPSG:25829&BBOX=667708,4299076,684092,4311364&WIDTH=3072&HEIGHT=2304&FORMAT=image/jpeg) · [1997–98](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OLISTAT&STYLES=&CRS=EPSG:25829&BBOX=667708,4299076,684092,4311364&WIDTH=3072&HEIGHT=2304&FORMAT=image/jpeg) · [2005](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=PNOA2005&STYLES=&CRS=EPSG:25829&BBOX=667708,4299076,684092,4311364&WIDTH=3072&HEIGHT=2304&FORMAT=image/jpeg) · [2022](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=PNOA2022&STYLES=&CRS=EPSG:25829&BBOX=667708,4299076,684092,4311364&WIDTH=3072&HEIGHT=2304&FORMAT=image/jpeg)

## 3. Tres controles del piloto

### Espantaperros · BZ 01

**Documentado en la fuente.** El [Ayuntamiento, Torre de la Atalaya](https://www.aytobadajoz.es/es/ayto/monumentos/torre-de-la-atalaya) da 30 m de altura. La [ficha de ATARAL](https://www.ataral.es/inventario.php?id=torre-albarrana-de-espantaperros), la [planta D313_31](https://www.ataral.es/pdf/D313_31.pdf) y la [sección D313_44](https://www.ataral.es/pdf/D313_44.pdf) permiten distinguir las cotas del cuerpo y de la terraza, a 21,15 m. La ficha de la torre en v5 conserva las atribuciones y D07, D34 y D35.

**Observado en la malla.** Las siete consultas sobre la torre dan 23,7 · 20,4 · 21,8 · 14,0 · 25,2 · 25,0 · 21,8 m. Cada valor tiene coordenadas y enlace a la consulta. Ninguno mide por sí mismo la altura total. Una celda del modelo y una cota del alzado pueden referirse a partes distintas de la torre. No se ha calculado un promedio.

### La Galera · BZ 07

**Documentado e interpretado.** Se ha tomado como referencia visual el alzado de [A. Martínez Rubio, ATARAL, D313_42](https://www.ataral.es/pdf/D313_42.pdf). Se interpretan la arquería, el encuentro con el adarve, la cubierta y los vanos inferiores. El jardín no se reconstruye. Sigue abierto H58.

**Observado en la malla.** Siete consultas en el entorno arrojan 11,2 · 7,3 · 8,7 · 9,6 · 6,2 · 9,8 · 10,9 m. En la silueta lejana se ha usado la cuarta lectura como referencia provisional. No fija cornisa ni altura máxima. En la vista próxima se usa el modelo interpretativo.

### Plaza Alta y Casas Coloradas · BZ 06

**Documentado en fotografía.** [Diego Delso, DD 49](https://commons.wikimedia.org/wiki/File%3ACasas_Coloradas%2C_Plaza_Alta%2C_Badajoz%2C_Espa%C3%B1a%2C_2020-07-22%2C_DD_49.jpg) y [DD 50](https://commons.wikimedia.org/wiki/File%3ACasas_Coloradas%2C_Plaza_Alta%2C_Badajoz%2C_Espa%C3%B1a%2C_2020-07-22%2C_DD_50.jpg), delso.photo, 22 de julio de 2020, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Zarateman, exterior, 16 de septiembre de 2024](https://commons.wikimedia.org/wiki/File%3ABadajoz_-_Casas_Coloradas_de_la_Plaza_Alta%2C_fachada_exterior.jpg), CC0. Los originales fotográficos se consultan por separado. El dibujo de la fachada, sus soportales, balcones, materiales y pavimento es una interpretación propia.

**Ensayo fotográfico.** Para el cálculo se ha limitado el ancho a 1.500 píxeles. SIFT con 6.500 rasgos por imagen y filtro de razón 0,72 produjo 123 correspondencias candidatas. Seis fueron compatibles con una homografía de 3 píxeles y 34 con una geometría epipolar estimada con MAGSAC a 1,5 píxeles. Ninguno de esos recuentos acredita precisión métrica. Los motivos repetidos de la fachada pueden causar emparejamientos falsos. No hay datos suficientes para restituir la envolvente completa ni para entrenar y validar un modelo de gaussianas de ese recorrido.

## 4. Cómo leer la altura

El [WMTS del IGN · EL.GridCoverageDSM](https://wmts-mapa-lidar.idee.es/lidar?REQUEST=GetCapabilities&SERVICE=WMTS) declara primera cobertura PNOA LiDAR, malla de 2,5 m, vegetación y edificación. Los puntos se consultaron mediante GetFeatureInfo a nivel 17 de GoogleMapsCompatible. Se conservan la coordenada objetivo, el píxel solicitado y el valor devuelto. Las coordenadas de la consulta no equivalen al centro de una medición topográfica.

Se obtuvieron 98 respuestas numéricas en 104 consultas. Se separaron 14 de la torre y La Galera. Para los demás cuerpos, el filtro provisional exige al menos 2,2 m y una razón de 1,65 a 5,20 m por planta. Pasaron 77 y se descartaron siete con lectura. Las seis sin valor permanecen vacías. Es una comprobación de coherencia interna, sin validación independiente. No se han calculado errores de altura de la ciudad a partir de estas muestras.

En vista cercana, los cuerpos 61969 y 61970 y los del intervalo 60296–60329 ceden el sitio a los modelos de detalle. Las 77 asignaciones se cuentan en la base íntegra, incluidas las piezas que se sustituyen visualmente de cerca. En las zonas sustituidas la trazabilidad es por conjunto. Los identificadores son internos a esta extracción y la numeración deberá conciliarse con la siguiente versión.

## 5. Qué se puede ver al viajar en el tiempo

| Fecha o campaña | Qué muestra | Qué queda abierto |
|---|---|---|
| 875 y siglo XI | Relieve de hoy con sectores para leer las fuentes. «Vista de conjunto» centra los rótulos. | No hay planta urbana coetánea verificada. Sin calles, murallas ni edificios inventados. Sigue abierto el intervalo 930–1022. |
| 1824 | Plano de Dautheville ajustado al centro. | Control relativo de v5 con error cuadrático medio de 29,50 m en dos puntos. Máximo de 40,83 m. |
| 1873 | Documento sobre el terreno actual. | Control relativo de v5 con 13,91 m en cuatro puntos. Máximo de 15,98 m. |
| 1941, 1945–46, 1956–57 | Documento y campañas aéreas. En los dos vuelos se incorpora el mercado interpretado. | Expedientes de obra, apertura y traslado, D49–D51. |
| 1981–86, 1997–98, 2005 y 2022 | Imágenes de las campañas con extensión urbana adicional. | Fechas de cada fotograma y errores locales independientes. |
| Hoy y Ortofoto | Base catastral extruida y opción de imagen sola. | El Catastro y cada fotografía pueden tener fechas de actualización diferentes. |

Desde 1941, «Huellas compatibles» ensaya la presencia de volúmenes actuales cuyo edificio tiene año catastral entre 1901 y el último año de la campaña. Se activa a petición y se marca como hipótesis. No prueba la forma antigua, una fecha de inauguración ni la pervivencia de cada parte. Puede omitir elementos demolidos y ofrecer formas anacrónicas. No se han rellenado las épocas sin alzado. Las fuentes y los derechos de cada documento aparecen en «Fuentes» y en el inventario v5. El atlas documental conserva además sus vistas sin encaje suficiente para el visor.

## 6. Pruebas y estado de la entrega

**Integridad de las teselas.** La versión 0.6.1 de 3d-tiles-validator da cero errores, cero advertencias y 344 avisos informativos. El validador avisa de que no valida por sí mismo EXT_structural_metadata y EXT_mesh_features. Una comprobación independiente leyó las tablas binarias, contrastó los identificadores de los tres vértices de cada triángulo y comprobó los 86.629 cuerpos frente a la extracción transformada. Se cotejaron edificio, plantas, año y vía. El control es de integridad interna. No demuestra concordancia topográfica con el edificio real ni compatibilidad universal con otros visores.

**Prueba de navegación.** Chromium 158 en Linux, gráficos por software, sin un teléfono conectado. En el encuadre del mercado se comprobó la igualdad de posición y orientación de la cámara, el centro, la distancia y el modo de paseo al pasar por los doce estados y por Ortofoto. También se ensayaron la hipótesis de huellas, la búsqueda «Puerta de Palmas», otros cuatro nombres, los siete núcleos del selector fuera del casco, el vuelo general, la ficha de un cuerpo, las consultas de la torre, el lector de las ocho eras, una fotografía original y el cambio de motor conservando la vista de 1873. Los controles de cabecera y el eje temporal no desbordaron el ancho de 320, 390, 780 y 1.140 píxeles en la comprobación de escritorio. Las lecturas de tiempos de cambio que guarda el ZIP son tiempos del test automático. No son una garantía de presentación en pantalla.

**Prueba gráfica.** Al forzar WebGPU con SwiftShader se perdió el dispositivo y se registraron errores de la instancia. Se comprobó que la escena volvía a dibujarse en WebGL 2, incluidas las texturas. Al detectar un adaptador de respaldo, el visor da prioridad a WebGL 2. Falta confirmar estabilidad en WebGPU físico y comprobar Safari y Android sin emulación.

**Rendimiento exploratorio.** Dos ejecuciones locales de un minuto en Chromium con WebGL 2 y SwiftShader. Ventana de 1.250 × 856. Se activó el mismo recorrido y se volvió a iniciar al acabar la primera vuelta. Se contó la cadencia de las llamadas del navegador durante la animación. La medición incluye cambios de vista y lecturas de datos. No hay cinco repeticiones ni un dispositivo físico de referencia.

| Medida | Inicial | Tras el ajuste |
|---|---:|---:|
| Tiempo de prueba | 60,02 s | 60,21 s |
| Fotogramas registrados | 197 | 356 |
| Cadencia media aproximada | 3,28 fps | 5,91 fps |
| Mediana entre fotogramas | 185 ms | 135,7 ms |
| Percentil 95 | 804,5 ms | 453,9 ms |
| Recursos de datos adicionales leídos en la ruta | 43,10 MB | 32,54 MB |
| Fallos de lectura de recursos | 0 | 0 |

El cambio limita el terreno dibujado, reutiliza sombras y adapta resolución y detalle durante el movimiento si el tiempo entre fotogramas aumenta. Recupera la resolución de reposo al parar. En la segunda ejecución la primera tesela visible se detectó a los 3,05 s desde el inicio del motor, con unos 10,15 MB de recursos HTTP registrados al estabilizar la escena sin contar el documento inicial. No es el tiempo completo desde la apertura del archivo. **Los objetivos de 1,5 s, 2 MB y 50 fps no se han acreditado.** En el HTML autónomo se descarga el archivo entero. En el paquete por teselas se piden datos locales según la vista. Los resultados del equipo de prueba no predicen la velocidad de una GPU dedicada.

**Archivos de control del ZIP.** El CSV de edificios contiene una fila por cuerpo y el enlace entre edificio, tesela e índice local. Las coordenadas de la media de vértices no son necesariamente interiores. El CSV de alturas conserva las 104 consultas y su uso. El de exclusiones guarda los casos fuera del modelo. El inventario proporciona tamaño y suma de comprobación de cada archivo. Los ensayos de navegador quedan como registros técnicos de las dos copias. Los nombres de archivo y mensajes del motor se conservan en su forma original.

## 7. Huecos que siguen abiertos

| Ref. | Institución, referencia o material | Obstáculo y control pendiente |
|---|---|---|
| H30 · D34 | ATARAL, D313_31–46 y Plan Director municipal, sector A | Se ha cotejado el alzado lateral. Faltan concordancia de los extremos del lienzo, apoyos y control independiente de las medidas. |
| H50–H51 | IGN/CNIG y CICTEX, campañas WMS citadas. Ayuntamiento, cartografía urbana de detalle | Mosaicos ampliados. Pendientes fechas por fotograma, controles exteriores y validación de la altura y el relieve. |
| H57 | CNIG, PNOA LiDAR, hoja 0775, archivo LAZ y MDSnE por identificar por tesela | Consultado el servicio de superficies. No se dispone aún de una nube clasificada local con metadatos, datum y fecha validados. Separar retornos de suelo, vegetación, alero y cumbrera. |
| H58 | Ayuntamiento, alzados y expedientes de la Galera de 1938 y 2007, signaturas por localizar | El alzado consultado no acredita el trazado histórico del jardín. |
| H60 | Catastro, archivos BU y AD 06900 | Revisar los ocho edificios mínimos, los 73 sin altura sobre rasante y los 3.546 cuerpos sin vía. Cotejar con callejero y cartografía municipal antes de certificar cada dirección. |
| H61 | Plaza Alta, Casas Coloradas y entorno, campaña de captura aún inexistente en el fondo | Faltan vistas solapadas, permiso, escala, calibración y apoyos en altura. Se propone separar al menos seis puntos de ajuste de otros seis reservados para control. No es una signatura de archivo localizada. |
| H62 | Dispositivos de referencia | Faltan pruebas físicas repetidas en escritorio, Android y iPhone, con caché fría y caliente. Registrar fallos y tiempos en el mismo recorrido. |

Permanecen vigentes los demás huecos y las discrepancias numeradas del historial. El enfoque sobre agosto de 1936 queda sin desarrollar hasta una decisión expresa de la dirección editorial. Ningún frente histórico queda cerrado por la existencia de geometría visible.

---

# Historial conservado · Versión anterior

# Badajozistoria · Registro vivo de investigación v5

**29 de diciembre de 2026 · Cuaderno de investigación · Sin publicar**

La primera parte registra los cambios. La v4 se conserva íntegra al final como antecedente. Cuando hay una rectificación, prevalece la nota de v5. El fondo de Drive no se ha modificado. Ningún frente se considera cerrado.

| Entrega | Alcance de esta revisión |
|---|---|
| Badajozistoria-Ciudad.html | Ciudad 3D, 13 paradas con evidencia, 805 entradas actuales de vía y el lector de las ocho eras. El número de entradas no equivale al de historias investigadas. |
| Badajozistoria-Atlas-v2.html | 16 vistas. Doce admiten comparación sobre la misma cuadrícula. Cuatro solo se abren como documentos. El interruptor de desajustes localiza las diferencias de 1824 y 1873. |
| Badajozistoria-Estudio-3D.md | Evaluación de la propuesta de Gasteiztoria, mediciones sobre Badajoz y ensayo propuesto. No se ha ejecutado E0. |

## 1. Discrepancias nuevas y correcciones

| Ref. | Afirmaciones pendientes de conciliar | Control necesario |
|---|---|---|
| D49 | El Decreto 251/2012 y su anexo dan el 17 de diciembre de 1899 para la inauguración. Habela Vaca e Hipólito Ojalvo dan el 17 de diciembre de 1898. | Acta de apertura, recepción de obra y prensa de los dos meses de diciembre. |
| D50 | El decreto atribuye la adjudicación de 1897 a Dionisio Hernández Tobías. El estudio señala a Pérez Hermanos y describe una intervención de Ventura Vaca. | Comprobar si corresponden a contratos, tareas o fases distintas. Mantener separadas redacción, supervisión, fundición, suministro y montaje. |
| D51 | El documento 17 apunta a 1970. El estudio señala el acuerdo en 1975. El decreto da 1975–1977 para desmontaje y reconstrucción. | Buscar por separado cierre comercial, acuerdo, desmontaje y apertura en el campus. La diferencia de autoridad entre documentos queda explícita. |
| D52 | Los registros de la Cartoteca IGN identifican ediciones de 1910 y 1918 y ambas miniaturas descargadas son idénticas. | Divergencia de catálogo y reproducción. No se deduce que las ediciones sean idénticas o que exista un año falso. |

D49–D51 se apoyan en el [BOE, decreto y anexo](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2013-875) y en [E. Habela Vaca y F. Hipólito Ojalvo · La coautoría de Ventura Vaca en el badajocense Mercado de San José, pp. 24–25](https://ayudaspri.juntaex.es/descargas/download.php?descarga=LUg2UWNlNkk4NGNiaWd1bW1oWlh5VGxsLTRZWko2cklkdEhqS053SjJGMnloUGxwREpSTGp3RlZRZDAyNXlCS3pLY21Fd0Q0RXlZNS1QczhPeVJ2czBqQmpuUjM5dkVmZVRabG1NaFFMeEhScHhDbUphQnc5WVlnbk85MW0tOEY%3D). La referencia divulgativa a 1970 se deja en BZ 05 con su grado de autoridad. El índice del documento 17 no se eleva a fuente independiente. D52 se documenta más abajo.

Siguen abiertas D01, D07, D32, D33, D34, D35 y D38. En los modos de 875 y siglo XI la única superficie es el relieve actual. Las ubicaciones de las historias son sectores de orientación, sin límites arqueológicos ni trazado medieval de calles, murallas, cauce o parcelas. No se rellena 930–1022. Agosto de 1936 continúa reservado a la decisión expresa de la dirección editorial, sin desarrollo en esta tanda.

## 2. Atlas y corrección de la lectura de Santa María

La v4 tomó el punto (3558, 3031) en píxeles para Santa María en el plano de 1824. En la copia de lectura revisada la esquina elegida es (3586, 3156). Se han añadido el cruce al sur de la Plaza Alta y la torre como apoyos de ambos planos. Se vuelve a calcular una semejanza por mínimos cuadrados, con traslación, giro y escala uniforme. Se conservan las comprobaciones anteriores fuera del ajuste. Son puntos ya conocidos, por lo que la prueba no es ciega.

| Plano | Ajuste con 7 puntos | Comprobación v4 | Comprobación v5 | Máximo v5 | Validación excluyendo un punto cada vez, semejanza / afín |
|---|---:|---:|---:|---:|---:|
| 1824 | 21,18 m | 45,5 m en 2 puntos | 29,50 m en los mismos 2 | 40,83 m | 28,83 / 29,44 m |
| 1873 | 13,18 m | 16,1 m en 4 puntos | 13,91 m en los mismos 4 | 15,98 m | 16,57 / 15,16 m |

Se usa la raíz de la media de las distancias al cuadrado. La prueba de exclusión usa los nueve u once puntos, rehace el ajuste con todos menos uno y predice el excluido. El mejor resultado afín de 1873 en esa prueba queda anotado. La semejanza conserva ángulos y proporciones y permite comparar ambos planos con el mismo criterio. Faltan puntos nuevos para elegir un modelo local. El muro norte de la Alcazaba empeora en 1824 y el anillo de San Roque empeora en 1873.

Los píxeles de la copia histórica se cuentan desde la esquina superior izquierda. Para una matriz [a, b, c, d, e, f], u = a·x + c·y + e y v = b·x + d·y + f. Se convierten en E = 673852 + u y N = 4306756 − v, en metros, EPSG:25829. En las tablas el residuo v4 se vuelve a calcular en los puntos revisados, incluso si entonces no se usaban. El dato de Santa María en esa columna no es el residuo de su lectura antigua.

### 1824 · Transformación de la copia de la v4

`[0.5466710823987206, 1.0048644207225497, -1.0048644207225497, 0.5466710823987206, 3806.192978336662, -3478.375069462118]`

| Hito | Uso | Original x, y | UTM E, N | v4 m | v5 m | Excluido m |
|---|---|---|---|---:|---:|---:|
| punta norte del fuerte de San Cristóbal | Ajuste | 2127, 3030 | 675793, 4306421 | 33,58 | 25,81 | 26,47 |
| eje de los dos torreones de la Puerta de Palmas | Ajuste | 2800, 3563 | 675593, 4305480 | 23,47 | 17,06 | 23,69 |
| saliente noroeste de San Vicente | Ajuste | 2777, 3828 | 675322, 4305339 | 18,94 | 14,42 | 22,24 |
| ángulo sur de San José | Ajuste | 3053, 3904 | 675402, 4305042 | 38,4 | 9,92 | 11,67 |
| esquina sureste de Santa María | Ajuste | 3586, 3156 | 676470, 4304897 | 101,55 | 24,38 | 39,4 |
| bifurcación al sur de la Plaza Alta | Ajuste | 3084, 3087 | 676214, 4305457 | 64,41 | 29,58 | 36,94 |
| Torre de Espantaperros | Ajuste | 3043, 3013 | 676308, 4305544 | 83,62 | 20,15 | 29,15 |
| quiebro del muro norte de la Alcazaba | Comprobación | 2661, 2942 | 676179, 4305918 | 30,4 | 40,83 | 41,21 |
| centro aproximado del conjunto de la catedral | Comprobación | 3201, 3258 | 676126, 4305239 | 56,78 | 8,54 | 11,13 |

### 1873 · Transformación de la copia de la v4

`[0.9428806476884368, -0.18794061022532185, 0.18794061022532185, 0.9428806476884368, -128.78397180601678, 20.809392090888423]`

| Hito | Uso | Original x, y | UTM E, N | v4 m | v5 m | Excluido m |
|---|---|---|---|---:|---:|---:|
| punta norte del fuerte de San Cristóbal | Ajuste | 2063, 752 | 675793, 4306421 | 15,99 | 18,17 | 29,27 |
| eje de los dos torreones de la Puerta de Palmas | Ajuste | 1641, 1668 | 675593, 4305480 | 10,82 | 12,84 | 16,3 |
| saliente noroeste de San Vicente | Ajuste | 1340, 1740 | 675322, 4305339 | 11,33 | 11,14 | 13,1 |
| ángulo sur de San José | Ajuste | 1362, 2085 | 675402, 4305042 | 16,11 | 16,96 | 20,3 |
| esquina sureste de Santa María | Ajuste | 2428, 2418 | 676470, 4304897 | 17,77 | 14,94 | 25,2 |
| bifurcación al sur de la Plaza Alta | Ajuste | 2287, 1805 | 676214, 4305457 | 11,85 | 7,78 | 6,63 |
| Torre de Espantaperros | Ajuste | 2397, 1736 | 676308, 4305544 | 9,45 | 5,09 | 6,14 |
| quiebro del muro norte de la Alcazaba | Comprobación | 2348, 1319 | 676179, 4305918 | 20,29 | 15,98 | 14,55 |
| centro aproximado del conjunto de la catedral | Comprobación | 2161, 2020 | 676126, 4305239 | 16,97 | 14,6 | 12,2 |
| centro de patio cuadrado al norte de la torre | Comprobación | 2428, 1644 | 676306, 4305643 | 17,54 | 15,59 | 12,45 |
| anillo del baluarte de San Roque | Comprobación | 2084, 2411 | 676144, 4304861 | 5,28 | 7,9 | 9,13 |

### Siete vistas añadidas

El rótulo de la serie identifica la campaña o la edición consultada. Los cinco mosaicos WMS se han leído con el mismo encuadre que el atlas anterior. Su error absoluto local no se ha verificado. La petición no prueba la fecha de cada fotograma. Las otras dos vistas están sin georreferenciar. Cuadrícula del atlas de 4096 × 3072 m. Los rótulos del buscador pertenecen al presente, incluso sobre una imagen antigua.

**M10 · [175?] Badajoz y alrededores** · Biblioteca Virtual del Ministerio de Defensa · Ar.G bis-T.2-C.2 Esp.-155 · SITEX 956 · CC0 1.0 según catálogo. Dígito final pendiente. 3991 × 3135 px. [Copia o consulta WMS](https://sitex.juntaex.es/Cartoteca/fichas/download/956)
[Ficha SITEX](https://sitex.juntaex.es/Cartoteca/fichas/view/956)
Identificador SHA-256 de la copia · `c8143783250dc20466901efc2a9e84166237876eef40ca6515c868d105a58fc7`

**M11 · 1910 / 1918** · Cartoteca IGN · 92-89(V03-0071-mapa) y 92-89(V03-0071-mapa_ed2) · CC BY 4.0 ign.es. 800 × 1033 px. Una reproducción visible. D52. [Copia o consulta WMS](https://www.ign.es/web/BibliotecaIGN/Miniatura/t0031650.jpg)
[Registro 1910](https://www.ign.es/web/catalogo-cartoteca/resources/html/031650.html) · [Registro 1918](https://contenido.ign.es/web/catalogo-cartoteca/resources/html/016564.html) · [Segunda miniatura](https://www.ign.es/web/BibliotecaIGN/Miniatura/t0016564.jpg)
Identificador SHA-256 de la copia · `287f9043a776d7eeed6fe65b6ba86f123917918c016683e6a0615fba4a2af868`

**M12 · Interministerial 1973–1986** · IGN / CNIG · Interministerial_1973-1986 · CC BY 4.0 scne.es · 4096 × 3072 px. [Copia o consulta WMS](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=Interministerial_1973-1986&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg)
Identificador SHA-256 de la copia · `65f9b510bb0b4d6726080f90f5ce27e4beff4faa46e81efcdbab3152ebe250d5`

**M13 · OLISTAT 1997–1998** · IGN / CNIG · OLISTAT · CC BY 4.0 scne.es · 4096 × 3072 px. [Copia o consulta WMS](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OLISTAT&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg)
Identificador SHA-256 de la copia · `634d870f265a8dafcfe4bccfb7c02d533b0f1b7d5f580b689087f59180026b37`

**M14 · SIGPAC 1997–2003** · IGN / CNIG · SIGPAC · CC BY 4.0 scne.es · 2048 × 1536 px. [Copia o consulta WMS](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=SIGPAC&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=2048&HEIGHT=1536&FORMAT=image/jpeg)
Identificador SHA-256 de la copia · `b88aea4bda0c51ff3eee838f3b60f583d151ddd2a67c67913e9179c452c5d304`

**M15 · PNOA 2005** · IGN / CNIG · PNOA2005 · CC BY 4.0 scne.es · 2048 × 1536 px. [Copia o consulta WMS](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=PNOA2005&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=2048&HEIGHT=1536&FORMAT=image/jpeg)
Identificador SHA-256 de la copia · `a8c1ef5198c92af2be4728c4be8e39647fdb4b6f03a9d1367398bf7b4d694bde`

**M16 · PNOA 2022** · IGN / CNIG · PNOA2022 · CC BY 4.0 scne.es · 4096 × 3072 px. [Copia o consulta WMS](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=PNOA2022&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg)
Identificador SHA-256 de la copia · `9b389efe3eace1db040583f524f08ad77d4511aecb6d367c82b1c6990354f344`

La consulta de campañas procede de [infoVuelos · PNOA histórico](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=infoVuelos&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg&QUERY_LAYERS=infoVuelos&I=2370&J=1090&INFO_FORMAT=text/html&FEATURE_COUNT=30). Los identificadores M01–M09 se mantienen en el antecedente v4.

## 3. Modelo y procedencias

Se han usado direcciones y cuerpos sobre rasante de Catastro INSPIRE 06900. Se descartan objetos sin valor positivo de plantas, sin geometría válida o por debajo de 3 m², y se filtra por el primer vértice del polígono. Se simplifica a 0,22 m y se redondea a décimas. Los límites de las piezas no son lindes certificadas. Se forman 36.001 cuerpos de partida y se sustituye el octógono de la torre por una maqueta independiente. No se exponen referencias catastrales ni titulares. Se sitúa cada vía en una de sus direcciones próximas a las medianas de coordenadas. Las asociaciones de las construcciones con las vías son orientativas.

El MDT05 del IGN proviene del WCS en EPSG:25830 con paso de 5 m. Se reproyecta al huso 29, malla de trabajo de 4 m, valores redondeados a 0,1 m y representación general de terreno cada 8 m. El remuestreo no añade exactitud. Para cada cuerpo se interpola la cota en la media de sus vértices. Altura provisional de 3,10 m por planta. Las cubiertas planas y los colores son convenciones de lectura. Sin medición independiente de aleros ni cumbreras.

Para Espantaperros se ha consultado la descripción y se ha revisado visualmente el conjunto D313_31–46 de A. Martínez Rubio. La geometría toma las cotas del texto de ATARAL. No se ha ejecutado una restitución métrica de los dieciséis planos. Los detalles del campanario y escalas menores son interpretativos. Para el mercado se ha tomado la planta aproximada de 60 × 23 m de la descripción del BIC. Emplazamiento, rumbo, cubiertas simplificadas, altura y color son aproximaciones. El mercado se representa en su antiguo entorno sobre el vuelo de 1956–1957 con relieve de hoy.

- [Dirección General del Catastro · BU 06900 · fuente de transformación](https://www.catastro.hacienda.gob.es/INSPIRE/Buildings/06/06900-BADAJOZ/A.ES.SDGC.BU.06900.zip) · `fbcafb3399626261deee669950d1d735e8d22da22ae2828c8bc64fd7c08fc8ef`
- [Dirección General del Catastro · AD 06900 · fuente de transformación](https://www.catastro.hacienda.gob.es/INSPIRE/Addresses/06/06900-BADAJOZ/A.ES.SDGC.AD.06900.zip) · `04f5721c39467e4bea5cdb7d3270e7abc3643680d2686d7a9ff68298d38ae699`
- [IGN / CNIG · MDT05 · CC BY 4.0 scne.es](https://servicios.idee.es/wcs-inspire/mdt?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=Elevacion25830_5&SUBSET=x(152970,158270)&SUBSET=y(4308800,4313100)&FORMAT=image/tiff) · `d17140fdc47d6dc00c92d872ae163eb76c8dad5ba7192bfe5b2bf41b6ee4c71e`
- [IGN / CNIG · PNOA MA · CC BY 4.0 scne.es. Ventana central, 25 cm/px solicitados](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=675784,4304948,676808,4305716&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg) · `a8fda4d183787a5b650de3b69b24efb07a5d88ef6a5e343754845c9621a681e3`
- [Casas Coloradas · Zarateman · CC0 1.0](https://commons.wikimedia.org/wiki/File%3ABadajoz_-_Casas_Coloradas_de_la_Plaza_Alta%2C_fachada_exterior.jpg) · `43b67292dee77ed6a35e72e9eadf03259d25e36321cde23c945801846ad0b9c1`

El resto de ortofotos y fotografías conserva los créditos de la v4. Planos consultados de [A. Almagro (dir.) · ATARAL, Real Academia de Bellas Artes de San Fernando · Torre albarrana de Espantaperros. Levantamiento de A. Martínez Rubio, D313_31–46](https://www.ataral.es/inventario.php?id=torre-albarrana-de-espantaperros). Se enlaza cada documento y no se incrustan sus imágenes.

[D313_31](https://www.ataral.es/pdf/D313_31.pdf) · [D313_32](https://www.ataral.es/pdf/D313_32.pdf) · [D313_33](https://www.ataral.es/pdf/D313_33.pdf) · [D313_34](https://www.ataral.es/pdf/D313_34.pdf) · [D313_35](https://www.ataral.es/pdf/D313_35.pdf) · [D313_36](https://www.ataral.es/pdf/D313_36.pdf) · [D313_37](https://www.ataral.es/pdf/D313_37.pdf) · [D313_38](https://www.ataral.es/pdf/D313_38.pdf) · [D313_39](https://www.ataral.es/pdf/D313_39.pdf) · [D313_40](https://www.ataral.es/pdf/D313_40.pdf) · [D313_41](https://www.ataral.es/pdf/D313_41.pdf) · [D313_42](https://www.ataral.es/pdf/D313_42.pdf) · [D313_43](https://www.ataral.es/pdf/D313_43.pdf) · [D313_44](https://www.ataral.es/pdf/D313_44.pdf) · [D313_45](https://www.ataral.es/pdf/D313_45.pdf) · [D313_46](https://www.ataral.es/pdf/D313_46.pdf)

## 4. Fichas y rutas de contraste

### BZ 01 · Espantaperros · El día que la torre se quedó sin voz

**Documentado** · El expediente municipal 1231/21 recoge el acuerdo, el bando y la rotura. El informe de Barrantes de 1879 se conoce aquí por esa memoria. En «Ocho eras», la guía reúne las fotografías y la historia de la réplica.

**Documentado** · ATARAL describe 4,15 m por lado, radio de 5,45 m, adarve a 14,50 y terraza a 21,15 m. Modelo exterior aproximado. Se simplifican almenas, vanos, remate, campana y encuentro con La Galera. No reproduce las bóvedas.

**Debatido · D07 y D34** · El Ayuntamiento señala 1169, Pérez Pérez propone 1170 y Cortés Gómez y Valdés, 1203–1204. Estos últimos miden 23,85 m de lienzo. ATARAL da 24,10 m de separación y 2,75 m de espesor. La maqueta adopta la geometría de ATARAL sin equiparar los extremos de ambas mediciones.

**Debatido · D35** · 1517 en la memoria municipal y 1567 en la lectura publicada por Tirso Lozano. Véase la ficha C5 del lector.

[A. Almagro (dir.) · ATARAL, Real Academia de Bellas Artes de San Fernando · Torre albarrana de Espantaperros. Levantamiento de A. Martínez Rubio, D313_31–46](https://www.ataral.es/inventario.php?id=torre-albarrana-de-espantaperros) · [D313_31 · Planta a nivel de suelo](https://www.ataral.es/pdf/D313_31.pdf) · [D313_44 · Sección longitudinal](https://www.ataral.es/pdf/D313_44.pdf) · [Ayuntamiento de Badajoz · Memoria de la campana de la Atalaya · Expediente 1231/21, memoria histórico-artística, pp. 1–10 del PDF](https://www.aytobadajoz.es/files/archivos/ayto/2021_07/1231-21_memoria_y_presupuesto.pdf) · [Tirso Lozano Rubio · De historia de Badajoz · Apéndices a la historia del Dr. Mateos, II (1930), p. 274, nota 2](https://cdiex.es/storage/files/2023_11/SpqRjFfaPUMyDclJHJvWFCthbxVbxCFv12YNRaRn.pdf) · [Biblioteca Virtual Miguel de Cervantes · Informe sobre la antigüedad de la campana · CABA/9/7945/11(10). Ficha del facsímil de cinco imágenes](https://www.letrasmexicanas.mx/portales/juan_villoro/obra/informe-que-explica-la-historia-y-el-valor-de-antiguedad-de-la-campana-de-espantaperros/) · [Turismo de Badajoz · Campaña para recuperar la campana · 10 de diciembre de 2020, antecedentes y destino del bronce](https://turismo.aytobadajoz.es/2020/12/10/campana-de-mecenazgo-para-recuperar-la-campana-de-la-torre-de-espantaperros/) · [Caja Rural de Extremadura · Calendario de 2022 · Con la Asociación Amigos de Badajoz, noticia de la recuperación de la campana](https://www.crextremadura.com/node/2318) · [Ayuntamiento de Badajoz · Torre de la Atalaya · Catálogo municipal de monumentos](https://www.aytobadajoz.es/es/ayto/monumentos/torre-de-la-atalaya) · [Juan María Pérez Pérez · Evolución de las defensas estáticas de Badajoz · Apartado de fortificación medieval, p. 447](https://dialnet.unirioja.es/descarga/articulo/10439933.pdf) · [Rodrigo Cortés Gómez y Fernando Valdés · La fase almohade de la Alcazaba de Badajoz · Anejos a CuPAUAM, 4 (2020), pp. 432 y 434–435, § 1.3](https://www.researchgate.net/publication/344330806_La_fase_almohade_de_la_Alcazaba_de_Badajoz)

### BZ 02 · Moreno Zancudo · Una calle con cuatro churrerías

**Documentado · fuente publicada** · La crónica de Mi Biblioteca recuerda la convivencia de cuatro negocios. No contamos todavía con cuatro licencias ni con sus números de portal. El punto identifica la calle.

**Tradición toponímica** · Zapatería en la crónica y Zapaterías en la nota 8 de la investigación sobre el Ayuntamiento. No se asigna una fecha de cambio oficial.

[Mi Biblioteca, n.º 27, otoño de 2011 · «Otros espacios de lectura», crónica sobre la churrería de Moreno Zancudo](https://www.cervantesvirtual.com/research/mi-biblioteca-la-revista-del-mundo-bibliotecario-num-27-otono-2011-1052197/0bad8d6b-a4a5-4318-be38-b61519968799.pdf#page=72) · [J. López Álvarez y W. S. Kurtz · Recuperación de las antiguas Casas Consistoriales, Revista de Estudios Extremeños, LXIV, I, 2008, pp. 14–15 y nota 8](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXIV/2008/T.%20LXIV%20n.%201%202008%20en.-abr/RV001438.pdf)

### BZ 03 · Casas Consistoriales · La justicia, al nivel de la plaza

**Documentado** · La investigación publicada en la Revista de Estudios Extremeños sitúa las reuniones municipales en la planta superior y relaciona el edificio con la calle de Zapaterías.

**Probable · interpretación** · La atribución del piso inferior a la audiencia es una hipótesis expresa del estudio. Posición aproximada de lectura junto a la plaza. No se reconstruye el reparto interior.

[J. López Álvarez y W. S. Kurtz · Recuperación de las antiguas Casas Consistoriales, Revista de Estudios Extremeños, LXIV, I, 2008, pp. 14–15 y nota 8](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXIV/2008/T.%20LXIV%20n.%201%202008%20en.-abr/RV001438.pdf) · [Ayuntamiento de Badajoz · Plaza Alta, San José y el Peso del Colodrazgo](https://www.aytobadajoz.es/es/ayto/monumentos/plaza-alta)

### BZ 04 · Arco del Peso · Cuánto pesaba una compra

**Documentado** · El catálogo municipal enlaza el arco y las dos plazas con el control de pesas y medidas. La referencia abarca el entorno. El lugar exacto de cada operación y la sucesión de sedes requieren sus propios documentos.

[Ayuntamiento de Badajoz · Plaza Alta, San José y el Peso del Colodrazgo](https://www.aytobadajoz.es/es/ayto/monumentos/plaza-alta) · [J. López Álvarez y W. S. Kurtz · Recuperación de las antiguas Casas Consistoriales, Revista de Estudios Extremeños, LXIV, I, 2008, pp. 14–15 y nota 8](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXIV/2008/T.%20LXIV%20n.%201%202008%20en.-abr/RV001438.pdf)

### BZ 05 · Mercado de San José · El mercado que se podía desmontar

**Documentado** · El decreto del BIC describe el emplazamiento, el proyecto municipal de Tomás Brioso Mapelli en 1890, la estructura, las quejas y la transformación del edificio. Posición y orientación estimadas sobre la serie B. Alturas, crujías, colores y detalle de cubiertas son esquemáticos.

**Debatido · D49** · El decreto sitúa la inauguración el 17 de diciembre de 1899. Habela Vaca e Hipólito Ojalvo dan el 17 de diciembre de 1898.

**Debatido · D50** · El decreto cita la adjudicación a Dionisio Hernández Tobías en 1897. El estudio atribuye obras a Pérez Hermanos y plantea la supervisión de Ventura Vaca. Hay que separar proyecto, contrata y fundición.

**Debatido · D51** · El censo de partida (documento 17) y una publicación divulgativa sitúan la retirada en 1970. El estudio da 1975 para el acuerdo. El decreto fecha desmontaje y recomposición entre 1975 y 1977. Se ha elegido la imagen de 1956–57 para evitar fechar una obra por un mosaico de vuelos.

[Decreto 251/2012, de 18 de diciembre · BOE-A-2013-875, descripción y anexo del Edificio Metálico](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2013-875) · [E. Habela Vaca y F. Hipólito Ojalvo · La coautoría de Ventura Vaca en el badajocense Mercado de San José, pp. 24–25](https://ayudaspri.juntaex.es/descargas/download.php?descarga=LUg2UWNlNkk4NGNiaWd1bW1oWlh5VGxsLTRZWko2cklkdEhqS053SjJGMnloUGxwREpSTGp3RlZRZDAyNXlCS3pLY21Fd0Q0RXlZNS1QczhPeVJ2czBqQmpuUjM5dkVmZVRabG1NaFFMeEhScHhDbUphQnc5WVlnbk85MW0tOEY%3D) · [Historias pacenses · Edificio Metálico, marzo de 2018. Divulgación, pendiente de acreditar la fecha en archivo](https://historiaspacenses.blogspot.com/2018/03/patrimonio-olvidado-de-badajozedificio.html) · [IGN / CNIG · vuelo americano Serie B, 1956–1957 · CC BY 4.0 scne.es, recorte WMS](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=AMS_1956-1957&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg)

### BZ 06 · Casas Coloradas · La plaza por detrás

**Documentado** · El catálogo describe el conjunto y la relación de las construcciones con la cerca. La foto identifica el exterior de las Casas Coloradas. El marcador es de entorno y no identifica una parcela ni el punto de toma.

**Imagen · CC0 1.0** · Zarateman, 16 de septiembre de 2024, Wikimedia Commons. Se conserva el fichero sin retoques.

[Zarateman · Fachada exterior de las Casas Coloradas, 16 de septiembre de 2024 · Wikimedia Commons, CC0 1.0](https://commons.wikimedia.org/wiki/File%3ABadajoz_-_Casas_Coloradas_de_la_Plaza_Alta%2C_fachada_exterior.jpg) · [Ayuntamiento de Badajoz · Plaza Alta, San José y el Peso del Colodrazgo](https://www.aytobadajoz.es/es/ayto/monumentos/plaza-alta) · [IGN / CNIG · PNOA MA · CC BY 4.0 scne.es, detalle del centro](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=675784,4304948,676808,4305716&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg)

### BZ 07 · La Galera · Al lado del árbol botella

**Documentado** · El folleto municipal identifica el árbol, los usos, los autores y las dos fechas del jardín. La enumeración de usos no establece su orden. El modelo simplifica el encuentro entre la Galera y la torre.

[Turismo de Badajoz · Jardines, apartado 2, Jardines de la Galera](https://turismo.aytobadajoz.es/wp-content/uploads/2019/04/2016%20Folleto_Jardines_espa%C3%B1ol_WEB.pdf) · [A. Almagro (dir.) · ATARAL, Real Academia de Bellas Artes de San Fernando · Torre albarrana de Espantaperros. Levantamiento de A. Martínez Rubio, D313_31–46](https://www.ataral.es/inventario.php?id=torre-albarrana-de-espantaperros)

### BZ 08 · La Dama Blanca · ¿Volvió el nadador?

**Leyenda · variante 1** · La Biblioteca Santa Ana sitúa la aparición con luna llena y niega el regreso. No hay constancia documental de un suceso identificado.

**Leyenda · variante 2** · Canal Extremadura recoge el nombre de Leonor, el silencio o el canto y la supervivencia del nadador. No hay que fundir ambos desenlaces ni situar el episodio en una pila concreta.

[Biblioteca Santa Ana · Un Badajoz de leyenda, visita con Israel J. Espino](https://www.bpmsantaana.es/un-badajoz-de-leyenda/) · [Canal Extremadura · Tras el mito, «La dama de blanco que sigue vagando en las aguas del Guadiana»](https://www.canalextremadura.es/television/tras-el-mito/la-dama-de-blanco-que-sigue-vagando-en-las-aguas-del-guadiana)

### BZ 09 · La Muela · 875 · ¿En qué orilla fundarías una ciudad?

**Documentado** · Ibn Marwan, emeritense vinculado a Badajoz. El acuerdo se conoce por crónicas posteriores. Las fichas B1–B8 del lector desarrollan la fundación.

**Debatido · D01** · 875 es la referencia municipal y de Franco Moreno. Sabio fecha en 855 el permiso y Negro Cortés la fundación. El año 261 de la Hégira abarca parte de 874 y 875. Ningún día se da por seguro.

**Debatido · D32 y D38** · Ibn Idari y al-Bakri difieren en la descripción del lugar. La identificación de Baxarnal con San Cristóbal es conjetural. Terreno actual, sin restituir el curso antiguo del río.

[Viajar por Extremadura · Almossassa Batalyaws · El nacimiento de Badajoz, perfil del fundador](https://www.viajarporextremadura.com/otono/almossassa-batalyaws-el-nacimiento-de-badajoz/) · [Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Una ciudad para el Occidente de al-Andalus · Revista de Estudios Extremeños, LXXIII, I (2017), pp. 57–90](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIII/2017/T.%20LXXIII%20n.%201%202017%20en.-abr/90406.pdf) · [Ayuntamiento de Badajoz · Historia · Orígenes de la ciudad y fundación](https://www.aytobadajoz.es/es/ayto/historia/) · [Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230) · UNED, trabajo de fin de máster, curso 2021–2022, pp. 25–28 y 32, § 9.3](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content) · [Rafael Sabio González · Revista de Estudios Extremeños · LXXIV, II (2018), p. 865, nota 42](https://dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIV/2018/T.%20LXXIV%20n.%202%202018%20mayo.-ag/96553.pdf) · [Adrián Elías Negro Cortés · El Hinojal · Número 7, pp. 107–108](https://www.museovillafranca.es/documentos/13_biblioteca/17_el_hinojal/el_hinojal_07.pdf) · [Historia de Badajoz · Fundación y años posteriores · 4 Gatos, apartado sobre la familia de Ibn Marwan](https://publicaciones.4gatos.es/historiabadajoz/chapter/fundacion-y-anos-posteriores/)

### BZ 10 · Antiguo Hospital Militar · Debajo del hospital, una pregunta

**Debatido · D33** · Oratorio privado ampliado según Valdés y mezquita mayor reformada según Arroyo. El marcador indica un área de lectura, sin coordenadas de excavación.

**Documentado · lectura bibliográfica** · La síntesis, pp. 144–145, atribuye a Valdés la reutilización a principios del XI y el arrabal oriental en época taifa. No se asigna la reforma a un gobernante concreto ni se traza el perímetro. Se mantiene la laguna editorial 930–1022.

[Fernando Valdés Fernández · La mezquita privada de Abd al-Rahman ibn Marwan al-Yilliqi en la Alcazaba de Badajoz · Cuadernos de Prehistoria y Arqueología de la UAM, 25.2 (1999), pp. 267–290](https://repositorio.uam.es/bitstream/handle/10486/446/21415_21415.pdf?isAllowed=y&sequence=1) · [Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230) · UNED, trabajo de fin de máster, curso 2021–2022, pp. 25–28 y 32, § 9.3](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content) · [La cultura material del Garb al-Andalus en el siglo XI, pp. 144–145, notas 3–5. Remite a Valdés, 1999, p. 267, y 1985, p. 73](https://digibug.ugr.es/bitstream/handle/10481/88108/Tawaif_PDF.pdf?isAllowed=y&sequence=4) · [Plano turístico de Badajoz · sector de la Alcazaba. Referencia para la orientación actual](https://turismo.aytobadajoz.es/wp-content/uploads/2019/04/2016%20Folleto_Alcazaba_espa%C3%B1ol_WEB.pdf)

### BZ 11 · Puerta de Palmas · Lo que se controlaba al cruzar

**Documentado** · El catálogo municipal describe la posición, los cordones decorativos y las funciones de la puerta. La ficha histórica y el hito de ajuste se refieren al conjunto. En el atlas se publican los residuos del ajuste, sin atribuirles precisión parcelaria.

[Ayuntamiento de Badajoz · Puerta de Palmas · Catálogo municipal de monumentos](https://www.aytobadajoz.es/es/ayto/monumentos/puerta-de-palmas) · [IGN / CNIG · PNOA MA · CC BY 4.0 scne.es, detalle del centro](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=675784,4304948,676808,4305716&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg)

### BZ 12 · San Cristóbal · Baxarnal · La colina que pudo ser otra

**Debatido · D38** · Identificación posible, sin demostración topográfica. El relato se consulta a través de Arroyo. El estudio de Enríquez Navascués y colaboradores delimita el alcance de su intervención.

[Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230) · UNED, trabajo de fin de máster, curso 2021–2022, pp. 25–28 y 32, § 9.3](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content) · [J. J. Enríquez Navascués y otros · Cerro de San Cristóbal · Revista de Estudios Extremeños, LXX (2014), pp. 725–744, en especial p. 735](https://dehesa.unex.es/server/api/core/bitstreams/25c3a315-a043-4854-8fd8-d47b3da3fa5d/content) · [Historia de Badajoz · Fundación y años posteriores · 4 Gatos, apartado sobre la familia de Ibn Marwan](https://publicaciones.4gatos.es/historiabadajoz/chapter/fundacion-y-anos-posteriores/)

### BZ 13 · Calle Montesinos · Lo que salió del aparcamiento

**Documentado · síntesis** · La cultura material del Garb al-Andalus, p. 145, notas 7–9. Los hallazgos y las variantes se exponen en conjunto. No se atribuye la loza dorada a un punto particular.

**Localización aproximada** · Referencia a la calle actual a partir de las direcciones del Catastro. La memoria y el polígono de excavación están pendientes.

[La cultura material del Garb al-Andalus en el siglo XI, pp. 144–145, notas 3–5. Remite a Valdés, 1999, p. 267, y 1985, p. 73](https://digibug.ugr.es/bitstream/handle/10481/88108/Tawaif_PDF.pdf?isAllowed=y&sequence=4)

## 5. Fuentes pendientes, obstáculos y operaciones abiertas

Los localizadores desconocidos se anotan como tales. Se mantienen los huecos de la v4 y sus condiciones salvo actualización explícita en esta tabla.

| Ref. | Archivo, producto o signatura | Avance y bloqueo |
|---|---|---|
| H30 | ATARAL, D313_31 a 46. Plan Director municipal, sector A. | Consultadas las láminas. Pendientes medición de extremos, cotas de detalle y memoria sectorial para D34. |
| H43 | Defensa, SITEX 956, Ar.G bis-T.2-C.2 Esp.-155. | Consultada copia. Fecha exacta y puntos de control pendientes. La pieza de 1812 SITEX 927 sigue separada. |
| H49 | IGN, 92-89(V03-0071-mapa) y sufijo _ed2. | Consultados los dos registros y miniaturas. La imagen grande no se pudo recuperar con los enlaces probados. Cotejar títulos impresos y obtener originales de cada edición. Coello y la serie provincial permanecen pendientes. |
| H50 | CNIG, WMS PNOA histórico. CICTEX, MDTEX y LiDAR. | Mosaicos consultados. Falta identificar fotogramas, fechas por sector, puntos independientes y documentación de calidad. Sigue pendiente cartografía urbana de detalle. |
| H51 | Control municipal, Plan Director y cartografía a gran escala. | Segunda lectura realizada. Faltan controles independientes en periferia, orillas y alzados. La muestra actual es insuficiente para certificar parcelas. |
| H52 | Archivo Municipal de Badajoz, obras y actas, 1890–1899. Signatura por localizar. | Consultar proyecto y adjudicación, contrato de suministro, actas de recepción e inauguración. Sin expediente original para D49–D50. |
| H53 | Hemeroteca y fondos locales de la Diputación y Biblioteca de Extremadura. Números de 16–20 de diciembre de 1898 y 1899 por identificar. | Falta cotejar prensa contemporánea. No se presupone que cada número sobreviva. |
| H54 | Archivo Municipal y archivo de la UEx. Expediente del traslado del mercado y obra en campus, 1970–1977. Signaturas por localizar. | Separar fases y recuperar plantas y alzados anteriores al traslado. Falta el expediente para D51. |
| H55 | Archivo Municipal, matrículas, padrones y licencias de Moreno Zancudo, años sesenta. Series y signaturas por identificar. | La crónica publicada no proporciona una relación contrastada de cuatro licencias con dirección. |
| H56 | Fernando Valdés, 1985, p. 73. Memorias de excavación de Montesinos y del testar de Puerta del Pilar, signaturas por identificar. | La síntesis se ha consultado. Faltan identificación, memoria completa, localización de unidades y atribución cerámica por fase. |
| H57 | IGN/CNIG, PNOA LiDAR, hoja 0775, clases de suelo y edificación y producto MDSnE. | Catálogo consultado. Sin nube local validada por tesela, fecha y datum vertical. Una consulta solicitando paso de 2 m devolvió un GeoTIFF con paso de 5 m. No se usa como prueba de resolución de 2 m. |
| H58 | Ayuntamiento, documentación de los jardines de la Galera de 1938 y restauración de 2007. Signaturas por localizar. | Solo se dispone de la síntesis institucional para la secuencia del jardín. Revisar planos antes de restituir trazados y vegetación. |
| H59 | Museo de la Ciudad, ciclo 12 meses, 12 leyendas, entrada de la Dama Blanca. Referencia interna por identificar. | Dos fuentes de divulgación consultadas. Confrontar con el registro del ciclo y antecedentes impresos. Las variantes son relatos, nunca testimonios probatorios del suceso. |

Producto de referencia para H57 · [IGN, catálogo PNOA](https://pnoa.ign.es/web/portal/pnoa-lidar/productos-a-descarga). No consta una captura multivista autorizada de la plaza en los materiales utilizados. Sigue pendiente una posible campaña propuesta, distinta de una fuente de archivo ya localizada.

## 6. Pruebas y estado editorial

Se han probado el visor en Chromium con WebGL por software a 1350, 390 y 320 píxeles y el modo de lectura en 2D forzando la ausencia de WebGL. Se han recorrido las trece fichas y se ha comprobado la identificación individual por muestreo. El lector conserva las ocho eras. Se han cargado las dieciséis vistas del atlas y probado la búsqueda de Puerta de Palmas en las dos herramientas. No se ha medido el rendimiento físico en teléfonos, la precisión de todas las elevaciones ni la compatibilidad con Safari. La revisión de pantalla no es una validación topográfica.

El ensayo comparativo de motores y las capturas quedan como propuesta. No se ha creado un repositorio ni se ha desplegado una vista en línea ni producción. El fondo previo se reproduce a continuación para mantener la numeración, las discrepancias y los registros que siguen abiertos.

---

# Anexo histórico · Registro v4 íntegro

Las cifras de ajuste, el número de capas y las tareas pendientes de esta copia son los de la edición anterior.

# Badajozistoria
## Registro de investigación · v4

**28 de diciembre de 2026 · Cuaderno de investigación · Sin publicar**

Se conserva la numeración de los documentos 15, 16 y 23 y del registro v3. Esta tanda añade una historia por cada una de las seis eras que faltaban y un atlas piloto del núcleo urbano. Los originales de la carpeta de investigación permanecen intactos.

| Resultado | Alcance que se puede comprobar |
|---|---|
| Ocho eras | Ocho relatos y la guía de cuatro capas. 56 entradas de evidencia en total, incluidas las 28 del piloto. Los códigos de la guía siguen siendo C1–C10. La letra H queda reservada al registro de huecos. |
| Atlas | Nueve documentos o vistas. Cinco extractos de servicios oficiales, dos ajustes exploratorios y dos reproducciones sin coordenadas. Las fichas de mapa están en el apartado 10. |
| Cambios principales | La nueva consulta de la lápida de Sabur modifica D04 y abre D41. La lectura del diario de 1876 a través de una transcripción hace avanzar H2. Se ha trabajado sobre ejemplares concretos para H12. |
| Límites | 930–1022 sigue sin un relato de transición. Agosto de 1936 queda sin desarrollar hasta una decisión expresa de la dirección editorial. Ninguna ampliación equivale a cerrar un frente de investigación. |

**Consulta rápida** · [Pendientes de la tanda](#nuevos) · [Fichas T a I](#relatos) · [Atlas](#mapas) · [Cálculo y controles](#control) · [Procedencia de imágenes](#imagenes)

Las secciones 1–7 conservan el registro del piloto. La guía figuraba como tercera pieza de aquel encargo. En esta edición es independiente del orden de las ocho eras. El visto bueno para continuar con los relatos consta en la conversación. El atlas se entrega para veredicto privado. Siguen separados los permisos de repositorio, despliegue de prueba y producción. No se ha comprobado marca ni dominio.

### Decisiones del piloto de tres piezas · antecedente de esta tanda

| Pieza | Qué se ha cambiado | Evidencia y tarea viva |
|---|---|---|
| 01 · Antes de Badajoz | Se conserva el hilo del cerro al que la gente vuelve. La puerta introduce y cierra el relato. Se evita asegurar el golpe de un arado. Las labores agrícolas están documentadas. | A1–A9. Separar contexto, lugar de hallazgo y procedencia. Fotografiar las quicialeras con identificación segura. |
| 02 · 875, Batalyaws | Se separan las negociaciones con Muhammad I y las obras que las crónicas asocian a Abd Allah. No se da un día de fundación. El nacimiento de Ibn Marwan se sitúa en Mérida. | B1–B9. Las versiones de los cronistas llegan por las publicaciones indicadas. Cotejar las ediciones de H21–H24. |
| 03 · La Alcazaba y Espantaperros | Una foto anterior a la instalación de la réplica permite descubrir el hueco del campanario. La vista lateral señala el muro, la arista y el cuerpo alto. Se recogen por separado dos leyendas y se indica el sesgo de la segunda. | C1–C10. La fecha del conjunto, la de la torre y la del bronce se tratan por separado. Leer los originales de H25–H29. |

**Referencia de diseño.** Del lector de Gasteiztoria se han tomado como referencia la ampliación de fotografías, la búsqueda y el acceso a fuentes. Aquí la referencia abre una ficha sobre el texto, con su grado de evidencia y acceso a la publicación. Al cerrarla se conserva el punto de lectura. El piloto incluye un índice de lugares para probar «Puerta de Palmas», sin añadir una cuarta pieza. La vista del río es fotográfica y contemporánea. No se ha dibujado un plano medieval.

## 1. Huecos del piloto

Todos los huecos de esta tabla siguen **abiertos**. Si falta una signatura se da la referencia bibliográfica o la serie conocida. Las peticiones a archivos y museos no se han enviado.

| ID | Archivo, ejemplar o referencia | Qué falta y por qué | Ficha |
|---|---|---|---|
| H18 | F. Valdés, excavaciones de 1977–1980 en la Alcazaba y publicación de 1985, p. 334 para la cronología. Material de Puerta de Carros, Enríquez Navascués, Valdés y Pavón, SPC-2, 1998, pp. 157–199. | Consultadas síntesis y referencias. Falta cotejar cortes, planos, fechas de niveles y alcance de cada campaña en las memorias originales. Sin signatura de campo. | A3–A5, B5 |
| H19 | J. de C. Serra Ràfols, La villa romana de la dehesa de La Cocosa, 1952, y V. García Entero, 2006, estudio de los baños citado en el anexo I del Decreto 19/2024. | Se conoce la divergencia por dos fuentes institucionales. Pendiente lectura directa de las plantas y sus fases. El enlace a la ficha provincial tuvo acceso intermitente. El anexo del decreto recoge expresamente ambas lecturas. | A6–A7, D29 |
| H20 | M. Cruz Villalón, «Indicios cristianos bajo el Islam», Cuadernos Emeritenses 17, 1998, pp. 177–199, y «Badajoz en la época visigoda», Apuntes para la Historia de la ciudad de Badajoz, 2002, pp. 55–59. Valdés, estudio sobre spolia, 2009, pp. 469–488. | Leído el trabajo de 1981. Falta determinar si en los posteriores cambió la localización y contrastar el inventario de piezas reutilizadas. | A8, D30 |
| H21 | Ibn al-Qutiyya, traducción de Julián Ribera, 1926, p. 75 y pasajes relacionados. Referencia en Arroyo, pp. 25–26. | Pendiente cotejo directo del topónimo, la petición y la razón de la negativa. | B3–B4, D38 |
| H22 | Ibn Idari, edición citada por Sabio González (1999, p. 138) y versión de Fernández y González (1862, p. 202) citada por Arroyo. | Contrastar las cifras y comprobar qué hecho se fecha. Faltan las dos páginas originales. | B5–B6, D01 |
| H23 | Al-Bakri, traducción de Vidal Beltrán, 1982, pp. 35–36. Al-Himyari, entrada Batalyaws en el Kitab al-rawd al-mitar. | Pasajes consultados en estudios modernos. Falta cotejar las ediciones para separar autorización, asentamiento y obras. | B6–B8, D32 |
| H24 | Ibn Hayyan, pasaje agrícola citado por Jesús Meneses y recogido por Arroyo, pp. 27–28. Fuentes sobre las campañas de 929–930 en Arroyo, p. 32. | Identificar edición y folio de cada pasaje. La fiesta de septiembre no permite fijar el día. | B5, B9, D01–02 |
| H25 | Colección CABA/9/7945/11, borrador (09) e informe (10) de Vicente Barrantes, 10 de enero de 1879. | Consultados los registros y la transcripción parcial incorporada a la memoria municipal. El visor identifica seis y cinco imágenes pero no mostró los folios legibles. Cotejar el año de la inscripción con la copia del borrador y con los fragmentos. | C4–C5, D35 |
| H26 | Expediente CABA/9/7945/11, documentos (05), (11) y (12). La memoria fecha el primero el 15 de octubre de 1878 y el último el 13 de marzo de 1879. Comisión de Monumentos, oficios de 5 y 8 de julio de 1878. | Queda leer las cartas y cotejar la institución custodiante. La memoria alterna denominaciones de academias y el catálogo identifica la colección de la Real Academia de la Historia. No trasladar sin comprobación una signatura de una institución a otra. | C4, C7 |
| H27 | Archivo Municipal de Badajoz, acuerdos de traslado de 1853 y 1856 por localizar, acta de 10 de junio de 1878 y bando de 4 de julio de 1878. | Sin signatura de libro o folio identificada. La memoria transcribe el acuerdo y refiere el bando. Falta distinguir retirada, traslado, último servicio horario y destrucción. | C4, C6, D36 |
| H28 | Museo Arqueológico Provincial, Archivo de la Comisión Provincial de Monumentos, expediente 10 bis según la memoria municipal, p. 9. M. Cienfuegos Ruiz-Morote, «Espanta-perros, una campana silenciada», Sharia 62, 2008, p. 16. | Contrastar el ingreso de 1890, la inscripción y el inventario de bronces con el expediente original y el artículo. No se ha consultado un calco del metal. | C5, C7 |
| H29 | Archivo Militar de Estocolmo, plano de Badajoz citado en la memoria, pp. 1–2. Sin signatura confirmada. | Cotejar el rótulo de la torre, la fecha del pie de imagen y la horquilla del texto. No inferir el primer uso del nombre actual a partir de ese plano. | C8 |
| H30 | ATARAL, D313_31 y D313_32. Ayuntamiento de Badajoz, Plan Director, documentación del sector A. | Leída la descripción de ATARAL. Queda medir sobre los planos y cotejar las memorias sectoriales. El enlace externo al sector A no devolvió el documento. | H11, C2–C3, D34 |
| H31 | Museo Arqueológico Provincial y Diputación, registros de depósito de La Cocosa y de piezas visigodas. Inventarios sin identificar. | Distinguir titularidad, depósito y exhibición. Faltan la ficha de inventario de la pilastra de la foto, las quicialeras identificadas y los movimientos del mosaico. | A1, A8–A9, D39 |
| H32 | Museo Arqueológico, catálogo de útiles paleolíticos y guías de procedencia. A. González Rodríguez, Historia de Badajoz, 1999. | Leídas publicaciones sobre los yacimientos. No se han cotejado fichas de objeto ni páginas de la monografía para las atribuciones tipológicas. Se omiten cronologías absolutas del Paleolítico. | A2 |
| H33 | L. Torres Balbás, referencia de 1941, p. 256, citada por Arroyo para las quicialeras. | Verificar directamente la publicación y su posible relación editorial con el artículo de 1938. Falta cotejar la paginación. | A1, C10 |
| H34 | Ediciones y referencias de J. de Alarcão y de la síntesis de 4 Gatos sobre Mérida y Alange. | Faltan las crónicas de base para separar levantamientos y datar cada traslado. Mantener el relato sin fecha cerrada para la revuelta. | B2, D31 |

### Accesos de archivo
- [Biblioteca Virtual Miguel de Cervantes · Expediente de Espantaperros](https://www.cervantesvirtual.com/portales/editores_editoriales_iberoamericanos/obra/expediente-sobre-la-informacion-referente-a-la-campana-de-la-torre-de-espantaperros-de-badajoz/) · CABA/9/7945/11. Registro de catálogo
- [Biblioteca Virtual Miguel de Cervantes · Borrador del informe](https://www.letrasmexicanas.mx/portales/juan_villoro/obra/borrador-del-informe-que-explica-la-historia-y-el-valor-de-antiguedad-de-la-campana-de-espantaperros/) · CABA/9/7945/11(09). Ficha que señala la copia de la inscripción
- [Biblioteca Virtual Miguel de Cervantes · Informe sobre la antigüedad de la campana](https://www.letrasmexicanas.mx/portales/juan_villoro/obra/informe-que-explica-la-historia-y-el-valor-de-antiguedad-de-la-campana-de-espantaperros/) · CABA/9/7945/11(10). Ficha del facsímil de cinco imágenes
- [Ayuntamiento de Badajoz · Memoria de la campana de la Atalaya](https://www.aytobadajoz.es/files/archivos/ayto/2021_07/1231-21_memoria_y_presupuesto.pdf) · Expediente 1231/21, memoria histórico-artística, pp. 1–10 del PDF
- [Ayuntamiento de Badajoz · Adjudicación de la réplica](https://www.aytobadajoz.es/files/archivos/ayto/2022_01/1231-21_adjudicacion_menor.pdf) · Expediente municipal 1231/2021
- [ATARAL · Torre albarrana de Espantaperros](https://www.ataral.es/inventario.php?id=torre-albarrana-de-espantaperros) · Inventario de arquitectura de tapia, planos D313_31 y D313_32
- [Plan Director de las Fortificaciones · Ayuntamiento de Badajoz](https://www.aytobadajoz.es/es/ayto/especiales/especial/16726/plan-director-de-las-fortificaciones-de-la-ciudad-de-badajoz/)

## 2. Continuidad del registro H1–H17

Se mantienen los códigos de las dos pasadas previas. En las filas sin signatura sigue pendiente su identificación. El enlace al registro v2 se incluye al final.

| ID | Fondo o documento | Estado al terminar la pasada 2 | Pendiente o avance del piloto |
|---|---|---|---|
| H1 | Guiones completos de las visitas de los ciclos del Museo de la Ciudad (2022 historias, 2023 personajes, **2024 leyendas**, 2026 acontecimientos) · Museo de la Ciudad «Luis de Morales» (solo se han consultado los dípticos/programas públicos) | Avanzado | Guiones íntegros sin publicar. Los programas públicos no sustituyen los textos. También queda por contrastar el guion de la sesión de la campana. |
| H2 | Diario de la riada de **Miguel Pimentel y Donaire**, *El Magisterio Extremeño*, 15-12-1876, y grabados de *La Ilustración Española y Americana*, 22-12-1876 · Hemeroteca (BNE/prensa histórica) | Avanzado | Avance v4 en §8. BVPH20250003002. Pendiente consultar el número directamente y verificar imágenes. |
| H3 | Estudios **CEDEX** de avenidas históricas del Guadiana · CHG / CEDEX | Avanzado | Falta informe primario. La cita de Témez Peláez, ROP 3467 (2006), es indirecta. |
| H4 | **BOP de Badajoz desde 1835** · Diputación (en línea) | Abierto | Vaciado sistemático pendiente. No se han creado efemérides. |
| H5 | Actas municipales y fondo del **Archivo Municipal** (incl. el rastreo de planos de Sánchez Rubio, 21/25 localizados) · Archivo Municipal de Badajoz | Abierto | Faltan actas, planos y licencias. Para la torre, véase H27. |
| H6 | Fondos del **AHPBA**: protocolos, Clero/Desamortización, Real Audiencia · y los 2.651 expedientes de Libertad Vigilada en PARES (120.000 imágenes) · AHPBA / PARES | Abierto | Faltan series conventuales y expedientes de subasta. |
| H7 | Diario del sitio de 1812 del **coronel Lamare** y partes de Philippon · Bibliografía militar francesa / Biblioteca Virtual de Defensa | Avanzado | Falta la lectura día a día de los asedios. No se resuelve la cifra de civiles. |
| H8 | Crónicas árabes de Zallaqa y de la taifa en edición moderna (vía Martínez ed. Valdés · Ibn Bassam y su antología con el capítulo sobre Ibn Abdun) · Biblioteca / Dialnet | Abierto | Pendientes ediciones modernas para la taifa y Sagrajas. Para la fundación véanse H21–H24. |
| H9 | Artículo de **Alonso Gómez Gallego** sobre los dos Juan Vázquez (REE / Revista de Musicología) · REE digitalizada (vía BVE como localizador) | Casi cerrado | Pendiente la lectura completa de Gómez Gallego. |
| H10 | **Gaceta de Madrid / BOE de 1931** · BOE histórico en línea | Cerrado | Consulta ratificada. Gaceta 155, p. 1182. Véase C9. |
| H11 | Plan Director de Fortificaciones, memorias por sectores completas · Ayuntamiento (PDF públicos) | Avanzado | Memorias sectoriales pendientes. Véase H30. |
| H12 | Fichas SITEX/Cartoteca pieza a pieza (más allá de los planos ya fichados en el doc. 05) e IDEEX con su licencia por servicio · SITEX / IDEEX | Abierto | Avance v4 en §§8 y 10. Pendiente parte del fondo y contraste por ejemplar. |
| H13 | Prensa pacense de noviembre de 1997 (Hoy, El Periódico Extremadura) · Hemerotecas | Avanzado | Pendiente prensa de noviembre y contraste de cifras. |
| H14 | «Calendario de la Memoria» de la Diputación e historiografía académica sobre 1936 en Badajoz · Diputación / bibliografía | Bloqueado por regla | Bloqueado hasta que la dirección editorial decida el enfoque. Ficha sin desarrollar. |
| H15 | Fondos fotográficos: Fototeca de Diputación, fotos de Vicente Novillo (MEIAC), archivo fotográfico municipal · Diputación / MEIAC | Abierto | Pendientes originales y derechos de los azulejos de 1876. Las cinco fotos de este piloto se documentan aparte. |
| H16 | Episcopologios completos (Dosma 1561 · Ascensio de Morales, AHN Códices, 800 folios, 1750-1754 · Solano de Figueroa) · AHN / bibliografía eclesiástica | Abierto | Faltan manuscritos y ediciones completas. |
| H17 | Cartografía de detalle del Guadiana: azudes, aceñas e islas con nombre · CHG / cartografía histórica (doc. 05) | Avanzado | Aceñas y cartografía histórica de detalle pendientes. |

## 3. Discrepancias D01–D40

Las entradas ajenas a las tres piezas se conservan como índice de preguntas del fondo. Sus cifras son candidatas de investigación, no afirmaciones publicables. En las discrepancias del piloto, la columna derecha remite a la ficha con las fuentes de cada versión.

| ID | Versiones o cuestión | Estado y procedencia |
|---|---|---|
| D01 | Fundación **855 / 875** | Abierta · B5. Fechar por separado permiso, asentamiento y obras. |
| D02 | Entrega marwaní **929 / 930** | Abierta · B9. Diferenciar las dos campañas y la rendición. |
| D03 | Independencia de Sabur **1009 / 1013 / 1014** y su origen **eslavo / persa** | Abierta · documentos 15 y 23. |
| D04 | Muerte de Sabur **8 / 9-11-1022** | Abierta · T5, ver también D41. |
| D05 | Fin de al-Muzaffar **1067 / 1068** y arranque de al-Mutawakkil **1067 / 1072** | Abierta · documentos 15 y 23. |
| D06 | Muerte de al-Mutawakkil **1094 / 1095** | Abierta · documentos 15 y 23. |
| D07 | Espantaperros **1169 / c. 1170** / **1203–1204** | Abierta · C2. Añadida la propuesta 1203–1204 de Cortés Gómez y Valdés. |
| D08 | **Conquista de 1230: 19 de marzo (tradición) / 22-23 de mayo (Pentecostés, CHDE)** | Abierta · documentos 15 y 23. |
| D09 | Puente de Palmas, origen **1460 / 1469 / 1511** | Abierta · documentos 15 y 23. |
| D10 | Hornabeque, inicio **1642 / 1658 / 1663** | Abierta · documentos 15 y 23. |
| D11 | Rescate de 1658: **Haro (historiografía) / don Juan de Austria (Dautheville)** | Abierta · documentos 15 y 23. |
| D12 | Civiles de 1812: **200-300 / ~4.000** | Abierta · documentos 15 y 23. |
| D13 | Víctimas de 1997: **21 / 22 / total 25** | Acotada en v2. 21 en un estudio frente a 22 en la capital según el Ayuntamiento y 25 en el balance con Valverde de Leganés. |
| D14 | Alcazaba monumento: **22-4 / 3-6-1931** | Resuelta · C9. Decreto de 3 de junio, publicado el 4. |
| D15 | La Giralda **1930 / 1932** | Abierta · documentos 15 y 23. |
| D16 | Baluarte de San Juan, derribo **años 50 / años 70** | Abierta · documentos 15 y 23. |
| D17 | Estatua de Menacho **2019 / 2020** y sus restos **catedral / Toledo** | Abierta · documentos 15 y 23. |
| D18 | *Recopilación en metro* **1554 / 1557** | Abierta · documentos 15 y 23. |
| D19 | Estatua de Porrina **1987 / 2007 / traslado 2010** | Abierta · documentos 15 y 23. |
| D20 | Cofradía de Bótoa **1567 / rango 1344-1578** | Abierta · documentos 15 y 23. |
| D21 | Puente Real **1994 / 1995 (REE)** | Abierta · documentos 15 y 23. |
| D22 | Entrada de Picton en 1812: **Alcazaba / zona de San Pedro** | Abierta · documentos 15 y 23. |
| D23 | Juan Vázquez: **c. 1500 / c. 1505** y biografía contaminada por un homónimo | v2 adopta c. 1505. Sigue pendiente H9. |
| D24 | Autoría de Valdelacalzada: **Borobio solo (INC) / cuatro firmas en los planos**. | Abierta · documentos 15 y 23. |
| D25 | Hospital, cierre en 2002 o 2003 | Abierta · documento 23. |
| D26 | Errata «4 de julio» en el Plan Director. Cotejar el pasaje antes de reutilizar la fecha. | Abierta · documento 23. |
| D27 | Amurallamiento completo en 1940 según Fundamentos frente a brechas documentadas en 1933 | Abierta · documento 23. |
| D28 | Separar el encuentro de las tres reinas, el de Dionís y Alfonso con toros y la matanza de 1289. No fundir los relatos de 1287. | Abierta · documento 23. |
| D29 | Tepidarium según Serra Ràfols o frigidarium según García Entero | Abierta · A7 |
| D30 | La Muela, San Cristóbal o traslado desde Mérida. La cita de Torres Balbás en la nota 15 de Franco requiere cautela. Su artículo cuestiona expresamente el traslado. | Abierta · A8 |
| D31 | Mérida en 862 o 868. Alange durante tres meses o más de tres. | Abierta · B2 |
| D32 | Alquería en Ibn Idari y lugar abandonado en al-Bakri. Distinguir las fases del asentamiento. | Abierta · B6 |
| D33 | Mezquita privada ampliada o mezquita mayor reformada | Abierta · B8 |
| D34 | Lienzo de 23,85 m y separación de 24,10 m. Pueden medirse entre puntos diferentes. | Abierta · C3 |
| D35 | Inscripción de la campana, 1517 o 1567. Distinguir año de fundición y fecha de colocación. | Abierta · C5 |
| D36 | Salida de la torre en 1853 o 1856. Falta distinguir retirada y traslado. | Abierta · C6 |
| D37 | Población romana frente a ciudad romana no acreditada. No asumir continuidad urbana. | Abierta · A5 |
| D38 | Baxarnal identificado con San Cristóbal o ubicación aún indeterminada | Abierta · B3 |
| D39 | El mosaico de La Cocosa se atribuye al Museo Arqueológico en la comunicación de 2019 y al Palacio de la Diputación en el decreto de 2024. Puede haber cambios de depósito. | Abierta · A9 |
| D40 | El documento 12 registra a Ibn Abdun de Évora como vinculado. El 24 lo sitúa entre los pacenses. | Incompatibilidad interna de origen y vínculo. No se asigna categoría pública hasta consultar una fuente biográfica y descartar homónimos. Véanse H8 y los dos documentos del fondo. |

### Cautelas que conviene conservar

- El estudio de Cruz Villalón de 1981 se ha consultado directamente. La atribución a San Cristóbal figura en el texto de Franco de 2017, que cita otros dos trabajos de la autora. No puede inferirse aún un cambio de opinión de Cruz Villalón.
- Las fuentes de la campana distinguen un último toque de servicio mencionado en la noticia de Onda Cero, el cambio de alarma preparado en julio y el ruido de su destrucción. La memoria del expediente 1231/21 permite fechar este último suceso. El sonido de los golpes no era un aviso de incendio.
- Las dos variantes de la leyenda se conservan como relatos. La difusión municipal de una leyenda acredita su circulación y no los hechos que describe.
- El fondo reconoce el vacío 930–1022. La cifra aproximada de efemérides del documento 23 no permite deducir cuántos días distintos tienen fuente. Para calcularlo hay que normalizar mes y día, comprobar duplicados y contar sobre 366. No se han rellenado huecos.
- Ningún frente completo se declara terminado. La resolución documental D14 solo se refiere a la fecha del decreto.

## 4. Fichas y fuentes consultadas

Las publicaciones se enlazan en cada entrada. Los localizadores bibliográficos se recogen también en el apartado 5. Las menciones a documentos anteriores transmitidas por una publicación se marcan en el registro de huecos.

### 01 · Antes de Badajoz

**A1 · La puerta que giraba sobre mármol**  
Documentado. En la Puerta del Capitel se reaprovecharon dos piezas visigodas de mármol como quicialeras. El capitel que da nombre a la puerta es romano. La pilastra de la fotografía ilustra la talla y no se identifica con esas dos piezas.

[Margarita Sánchez Llorente · Alcazaba de Badajoz y Torre de Espantaperros](https://islamicart.museumwnf.org/database_item.php?id=monument%3Bisl%3Bes%3Bmon01%3B6%3Bes) · [Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230)](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content)

**A2 · El cerro y los dos cursos de agua**  
Documentado. La Muela queda al sur del Guadiana y al oeste del Rivillas. En las cercanías de la ciudad hay hallazgos paleolíticos en La Corchuela, la Dehesilla de Calamón y Torrequebrada. Son testimonios del entorno.

[Margarita Sánchez Llorente · Alcazaba de Badajoz y Torre de Espantaperros](https://islamicart.museumwnf.org/database_item.php?id=monument%3Bisl%3Bes%3Bmon01%3B6%3Bes) · [Manuel Iglesias Segura · Badajoz y el Guadiana](https://cdiex.es/storage/files/2023_11/ZcjmXuhH9mBgAtEbjR0C8pt3Uqd6DTjl0baZiNci.pdf) · [Orígenes de Europa · Badajoz](https://origenesdeeuropa.eu/lugar_patrimonio/badajoz/)

**A3 · Poblados de la Edad del Cobre**  
Documentado. Franco Moreno sitúa un gran poblado del Calcolítico pleno en la Muela (pp. 59–60). La síntesis de 4 Gatos abre el contexto hacia 3000 a. C. Iglesias Segura usa 2700–1700 a. C. para El Lobo y «La Crispita». La ruta municipal recoge Las Crispitas. Ninguno de estos extremos fecha por sí solo el inicio y el fin del poblado de la Muela.

[Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Una ciudad para el Occidente de al-Andalus](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIII/2017/T.%20LXXIII%20n.%201%202017%20en.-abr/90406.pdf) · [Historia de Badajoz · Prehistoria](https://publicaciones.4gatos.es/historiabadajoz/chapter/prehistoria/) · [Manuel Iglesias Segura · Badajoz y el Guadiana](https://cdiex.es/storage/files/2023_11/ZcjmXuhH9mBgAtEbjR0C8pt3Uqd6DTjl0baZiNci.pdf) · [Turismo de Badajoz · Historia y naturaleza](https://turismo.aytobadajoz.es/wp-content/uploads/2021/11/RUTA-6-BADAJOZ-HISTORIA-Y-NATURALEZA.pdf)

**A4 · Lo que separa dos ocupaciones**  
Documentado. Franco Moreno recoge los trabajos dirigidos por Fernando Valdés. Hay discontinuidades y, en un corte, la barbacana apoya sobre un nivel del Bronce. En lo excavado no se acredita una fortificación anterior a la andalusí. Véanse pp. 59–60, 66–68 y 71.

[Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Una ciudad para el Occidente de al-Andalus](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIII/2017/T.%20LXXIII%20n.%201%202017%20en.-abr/90406.pdf)

**A5 · ¿Una ciudad romana bajo la Alcazaba?**  
Debatido · D37. Torres Balbás defendió en 1938 una población romana. Franco Moreno, pp. 59–64, distingue el poblado del Hierro en el sector de la Puerta de Carros, su pervivencia hasta el siglo I d. C. y el uso funerario de la ladera. La síntesis municipal no da por acreditada una ciudad romana. Población y rango urbano son cuestiones distintas.

[Leopoldo Torres Balbás · La Alcazaba de Badajoz](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_XII/1938/T.%20XII%20n.%203%201938%20sept.-dic/RV09864.pdf) · [Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Una ciudad para el Occidente de al-Andalus](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIII/2017/T.%20LXXIII%20n.%201%202017%20en.-abr/90406.pdf) · [Ayuntamiento de Badajoz · Historia](https://www.aytobadajoz.es/es/ayto/historia/)

**A6 · Un tritón en La Cocosa**  
Documentado. El anexo del decreto sitúa el hallazgo en la finca de Luis Mendoza durante tareas agrícolas de 1944. El mosaico de los baños representa al tritón con timón y buccina. Véase también la figura 4 de Álvarez y Nogales. En 1945 dirigió las excavaciones Esteban Rodríguez Amaya. La declaración de 2024 protege la zona arqueológica.

[Decreto 19/2024, de 27 de febrero · La Cocosa](https://boe.es/diario_boe/txt.php?id=BOE-A-2024-7119&lang=es) · [Diputación de Badajoz · Villa romana de La Cocosa](https://sostenibilidad.dip-badajoz.es/lacocosa/paginas/villa-romana/descripcion-arqueologica) · [José María Álvarez Martínez y Trinidad Nogales Basarrate · Algunas consideraciones sobre la decoración de «villae» del «territorium emeritense»](https://revistas.usal.es/uno/index.php/0213-2052/es/article/download/6439/6442/22457#page=7)

**A7 · ¿Agua templada o fría?**  
Debatido · D29. El decreto y la Diputación recogen dos lecturas del lugar del mosaico. Serra Ràfols (1952) lo atribuye al tepidarium. García Entero (2006) propone el frigidarium. Las monografías quedan pendientes de cotejo directo.

[Diputación de Badajoz · Villa romana de La Cocosa](https://sostenibilidad.dip-badajoz.es/lacocosa/paginas/villa-romana/descripcion-arqueologica) · [Decreto 19/2024, de 27 de febrero · La Cocosa](https://boe.es/diario_boe/txt.php?id=BOE-A-2024-7119&lang=es) · [José María Álvarez Martínez y Trinidad Nogales Basarrate · Algunas consideraciones sobre la decoración de «villae» del «territorium emeritense»](https://revistas.usal.es/uno/index.php/0213-2052/es/article/download/6439/6442/22457#page=7)

**A8 · Las piedras y su primer destino**  
Debatido · D30. Franco Moreno (pp. 65–66) reúne unas cuarenta piezas y expone la posibilidad de un traslado desde Mérida. Cruz Villalón (1981, pp. 27–28) considera un núcleo local en la Muela. Franco sitúa la hipótesis en San Cristóbal al citar también obras posteriores. Torres Balbás (p. 233) objetó expresamente al traslado por el número y volumen de los restos. No se acredita una sede episcopal.

[Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Una ciudad para el Occidente de al-Andalus](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIII/2017/T.%20LXXIII%20n.%201%202017%20en.-abr/90406.pdf) · [María Cruz Villalón · Los antecedentes visigodos de la Alcazaba de Badajoz](https://dehesa.unex.es/server/api/core/bitstreams/50516df5-a6ae-4696-b2ad-d8556442dba0/content) · [Leopoldo Torres Balbás · La Alcazaba de Badajoz](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_XII/1938/T.%20XII%20n.%203%201938%20sept.-dic/RV09864.pdf) · [J. J. Enríquez Navascués y otros · Cerro de San Cristóbal](https://dehesa.unex.es/server/api/core/bitstreams/25c3a315-a043-4854-8fd8-d47b3da3fa5d/content)

**A9 · El depósito del mosaico**  
Debatido · D39. La comunicación sobre los estucos de La Cocosa (2019) agrupa el mosaico con los materiales del Museo Arqueológico. El decreto de 2024 y la ficha de la Diputación lo sitúan en el Palacio de la Diputación. Falta cotejar los inventarios de depósito y los posibles traslados. Estas menciones no acreditan que se pueda visitar.

[Fragmentos de estuco en la villa romana de La Cocosa (Badajoz)](https://centrejeanberard.cnrs.fr/IMG/pdf/aipma_2019_preatti_compressed.pdf?543%2Fe32812501cc69982c83460732a0d4ace8de70dd098ec1da8827f3f4da2d117bd=#page=117) · [Decreto 19/2024, de 27 de febrero · La Cocosa](https://boe.es/diario_boe/txt.php?id=BOE-A-2024-7119&lang=es) · [Diputación de Badajoz · Villa romana de La Cocosa](https://sostenibilidad.dip-badajoz.es/lacocosa/paginas/villa-romana/descripcion-arqueologica)


### 02 · 875, Batalyaws

**B1 · Un emeritense en Alange**  
Documentado. Ibn Marwan nació en Mérida. Figura como fundador vinculado a Badajoz. Después de la revuelta y el traslado a Córdoba, resistió en Alange y obtuvo de Muhammad I permiso para establecerse en Batalyaws. El acuerdo se conoce a través de relatos posteriores.

[Viajar por Extremadura · Almossassa Batalyaws](https://www.viajarporextremadura.com/otono/almossassa-batalyaws-el-nacimiento-de-badajoz/) · [Jorge de Alarcão · Percursos de Ibn Maruán](https://projetos.dhlab.fcsh.unl.pt/files/original/7fdf8c91a61462303e7b89e1fb9d629bbe9dc6fb.pdf) · [Historia de Badajoz · Fundación y años posteriores](https://publicaciones.4gatos.es/historiabadajoz/chapter/fundacion-y-anos-posteriores/) · [Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Una ciudad para el Occidente de al-Andalus](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIII/2017/T.%20LXXIII%20n.%201%202017%20en.-abr/90406.pdf)

**B2 · La rebelión y el asedio**  
Debatido · D31. Jorge de Alarcão fecha el levantamiento de Mérida en 862 y habla de más de tres meses de cerco en Alange. La síntesis de 4 Gatos sitúa la rebelión en 868 y da tres meses de asedio. Falta discernir los episodios que agrupa cada cronología.

[Jorge de Alarcão · Percursos de Ibn Maruán](https://projetos.dhlab.fcsh.unl.pt/files/original/7fdf8c91a61462303e7b89e1fb9d629bbe9dc6fb.pdf) · [Historia de Badajoz · Fundación y años posteriores](https://publicaciones.4gatos.es/historiabadajoz/chapter/fundacion-y-anos-posteriores/)

**B3 · Un lugar llamado Baxarnal**  
Debatido · D38. Según Ibn al-Qutiyya, leído a través de Arroyo (pp. 25–26), no se concedió el lugar solicitado. La identificación de Baxarnal con el cerro de San Cristóbal es conjetural. La intervención publicada en 2014 no identificó niveles medievales en el área estudiada. No permite excluirlos de todo el cerro.

[Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230)](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content) · [J. J. Enríquez Navascués y otros · Cerro de San Cristóbal](https://dehesa.unex.es/server/api/core/bitstreams/25c3a315-a043-4854-8fd8-d47b3da3fa5d/content) · [Historia de Badajoz · Fundación y años posteriores](https://publicaciones.4gatos.es/historiabadajoz/chapter/fundacion-y-anos-posteriores/)

**B4 · La ventaja de la otra orilla**  
Probable. Si Baxarnal era San Cristóbal, quien llegase desde Córdoba encontraría el río por medio. Es la interpretación estratégica de la negativa, condicionada por la identificación del lugar. El asentamiento de la Muela queda en la margen izquierda.

[Historia de Badajoz · Fundación y años posteriores](https://publicaciones.4gatos.es/historiabadajoz/chapter/fundacion-y-anos-posteriores/) · [Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230)](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content) · [Margarita Sánchez Llorente · Alcazaba de Badajoz y Torre de Espantaperros](https://islamicart.museumwnf.org/database_item.php?id=monument%3Bisl%3Bes%3Bmon01%3B6%3Bes)

**B5 · 875, 855 y un día desconocido**  
Debatido · D01. El Ayuntamiento y Franco Moreno toman 875 como referencia. Sabio González (nota 42) lleva el permiso a 855 y Negro Cortés da 855 para la fundación. Arroyo explica que el año 261 de la Hégira abarca parte de 874 y 875 y recoge la propuesta de septiembre de Jesús Meneses. La fiesta de septiembre no fija un aniversario exacto.

[Ayuntamiento de Badajoz · Historia](https://www.aytobadajoz.es/es/ayto/historia/) · [Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Una ciudad para el Occidente de al-Andalus](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIII/2017/T.%20LXXIII%20n.%201%202017%20en.-abr/90406.pdf) · [Rafael Sabio González · Revista de Estudios Extremeños](https://dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIV/2018/T.%20LXXIV%20n.%202%202018%20mayo.-ag/96553.pdf) · [Adrián Elías Negro Cortés · El Hinojal](https://www.museovillafranca.es/documentos/13_biblioteca/17_el_hinojal/el_hinojal_07.pdf) · [Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230)](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content) · [Turismo de Badajoz · Al Mossassa Batalyaws 2025](https://turismo.aytobadajoz.es/2025/09/23/al-mossassa-batalyaws-2025/)

**B6 · ¿Una aldea o un paraje abandonado?**  
Debatido · D32. Ibn Idari habla de una alquería. Al-Bakri describe el lugar como abandonado. Franco Moreno, pp. 70–71, y Arroyo, pp. 25–27, recogen las versiones. Pueden referirse a momentos distintos. Sin una secuencia fechada no se funden en una sola escena.

[Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Una ciudad para el Occidente de al-Andalus](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIII/2017/T.%20LXXIII%20n.%201%202017%20en.-abr/90406.pdf) · [Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230)](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content)

**B7 · Dos emires en las crónicas**  
Documentado. La versión de al-Bakri distingue la autorización inicial de Muhammad I y las peticiones posteriores a Abd Allah. Al-Himyari nombra a Abd Allah al hablar de la construcción y describe albañiles, mezquitas, alminar de piedra, baños cerca de la puerta y primera cerca de tierra. Se documenta lo que narran, sin asignar todas las obras a 875. Lectura indirecta.

[Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230)](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content) · [Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Una ciudad para el Occidente de al-Andalus](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIII/2017/T.%20LXXIII%20n.%201%202017%20en.-abr/90406.pdf)

**B8 · La mezquita bajo el antiguo Hospital Militar**  
Debatido · D33. Valdés interpreta la fase inicial como oratorio privado de Ibn Marwan, ampliado después. Arroyo, pp. 31–32, propone que se trata de la mezquita mayor reformada. No se asigna a una de las dos el alminar de la crónica como si se hubiese identificado sobre el terreno.

[Fernando Valdés Fernández · La mezquita privada de Abd al-Rahman ibn Marwan al-Yilliqi en la Alcazaba de Badajoz](https://repositorio.uam.es/bitstream/handle/10486/446/21415_21415.pdf?isAllowed=y&sequence=1) · [Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230)](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content)

**B9 · La entrega de la ciudad**  
Debatido · D02. La síntesis de 4 Gatos da 929. Arroyo, p. 32, distingue las dos campañas de Abd al-Rahman III y sitúa la rendición en 930. El intervalo 930–1022 queda pendiente de desarrollo editorial.

[Historia de Badajoz · Fundación y años posteriores](https://publicaciones.4gatos.es/historiabadajoz/chapter/fundacion-y-anos-posteriores/) · [Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230)](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content)


### 03 · La Alcazaba y Espantaperros

**C1 · Una torre adelantada**  
Documentado. Espantaperros o Torre de la Atalaya es una albarrana octogonal de tapia, unida al recinto por un tramo de muro. Sobre el cuerpo almohade se distingue un remate posterior de ladrillo. Sobre una base maciza hay dos plantas con un espacio central cuadrado y abovedado. ATARAL aporta planta y alzados.

[Ayuntamiento de Badajoz · Torre de la Atalaya](https://www.aytobadajoz.es/es/ayto/monumentos/torre-de-la-atalaya) · [ATARAL · Torre albarrana de Espantaperros](https://www.ataral.es/inventario.php?id=torre-albarrana-de-espantaperros) · [Margarita Sánchez Llorente · Alcazaba de Badajoz y Torre de Espantaperros](https://islamicart.museumwnf.org/database_item.php?id=monument%3Bisl%3Bes%3Bmon01%3B6%3Bes) · [Rodrigo Cortés Gómez y Fernando Valdés · La fase almohade de la Alcazaba de Badajoz](https://www.researchgate.net/publication/344330806_La_fase_almohade_de_la_Alcazaba_de_Badajoz) · [Ayuntamiento de Badajoz · Memoria de la campana de la Atalaya](https://www.aytobadajoz.es/files/archivos/ayto/2021_07/1231-21_memoria_y_presupuesto.pdf)

**C2 · Tres propuestas para la torre**  
Debatido · D07. El catálogo municipal indica 1169. Pérez Pérez incluye Espantaperros en las reformas de 1170. Cortés Gómez y Valdés sitúan su construcción en una fase de 1203–1204 por su posición en la secuencia de torres, la forma octogonal y la comparación con Cáceres. La fecha del conjunto no determina la de cada torre.

[Ayuntamiento de Badajoz · Torre de la Atalaya](https://www.aytobadajoz.es/es/ayto/monumentos/torre-de-la-atalaya) · [Juan María Pérez Pérez · Evolución de las defensas estáticas de Badajoz](https://dialnet.unirioja.es/descarga/articulo/10439933.pdf) · [Rodrigo Cortés Gómez y Fernando Valdés · La fase almohade de la Alcazaba de Badajoz](https://www.researchgate.net/publication/344330806_La_fase_almohade_de_la_Alcazaba_de_Badajoz) · [Margarita Sánchez Llorente · Alcazaba de Badajoz y Torre de Espantaperros](https://islamicart.museumwnf.org/database_item.php?id=monument%3Bisl%3Bes%3Bmon01%3B6%3Bes)

**C3 · ¿Qué distancia se está midiendo?**  
Debatido · D34. Cortés Gómez y Valdés dan 23,85 m para el lienzo de unión. ATARAL registra 24,10 m de separación. Antes de compararlos hay que comprobar dónde comienza y termina cada medida en planta.

[Rodrigo Cortés Gómez y Fernando Valdés · La fase almohade de la Alcazaba de Badajoz](https://www.researchgate.net/publication/344330806_La_fase_almohade_de_la_Alcazaba_de_Badajoz) · [ATARAL · Torre albarrana de Espantaperros](https://www.ataral.es/inventario.php?id=torre-albarrana-de-espantaperros)

**C4 · La voz del reloj y la alarma de fuego**  
Documentado. La memoria municipal (pp. 3–5 del PDF) describe el aviso horario, las ocasiones fúnebres y la señal de incendio. Transcribe el acuerdo de 10 de junio de 1878, refiere el bando de 4 de julio y fecha la rotura a maza el día 10 de julio. Barrantes narra el estruendo en su informe de 1879. El manuscrito se conoce aquí por la memoria y la ficha bibliográfica.

[Ayuntamiento de Badajoz · Memoria de la campana de la Atalaya](https://www.aytobadajoz.es/files/archivos/ayto/2021_07/1231-21_memoria_y_presupuesto.pdf) · [Tirso Lozano Rubio · De historia de Badajoz](https://cdiex.es/storage/files/2023_11/SpqRjFfaPUMyDclJHJvWFCthbxVbxCFv12YNRaRn.pdf) · [Biblioteca Virtual Miguel de Cervantes · Informe sobre la antigüedad de la campana](https://www.letrasmexicanas.mx/portales/juan_villoro/obra/informe-que-explica-la-historia-y-el-valor-de-antiguedad-de-la-campana-de-espantaperros/)

**C5 · La lectura del año de fundición**  
Debatido · D35. La memoria municipal, p. 3, transcribe 1517. Tirso Lozano, en 1930, imprime 1567. La crónica de Onda Cero recoge la corrección a 1567 comunicada por el campanero. El catálogo registra una copia de la inscripción en el borrador CABA/9/7945/11(09). Falta cotejarla con el metal original. La fecha de montaje tampoco queda fijada.

[Ayuntamiento de Badajoz · Memoria de la campana de la Atalaya](https://www.aytobadajoz.es/files/archivos/ayto/2021_07/1231-21_memoria_y_presupuesto.pdf) · [Tirso Lozano Rubio · De historia de Badajoz](https://cdiex.es/storage/files/2023_11/SpqRjFfaPUMyDclJHJvWFCthbxVbxCFv12YNRaRn.pdf) · [Onda Cero Badajoz · La torre de Espantaperros recupera su campana](https://www.ondacero.es/emisoras/extremadura/badajoz/noticias/torre-espantaperros-badajoz-recupera-campana-143-anos-despues_2021122361c44aaabda5150001b25d23.html) · [Biblioteca Virtual Miguel de Cervantes · Borrador del informe](https://www.letrasmexicanas.mx/portales/juan_villoro/obra/borrador-del-informe-que-explica-la-historia-y-el-valor-de-antiguedad-de-la-campana-de-espantaperros/)

**C6 · El viaje a las casas consistoriales**  
Debatido · D36. El texto de Caja Rural y Amigos de Badajoz fecha la retirada en 1853. Turismo municipal y la memoria del expediente 1231/21 dan 1856 para el traslado. Podrían ser actos diferentes. Falta el acuerdo original que permita distinguirlos.

[Caja Rural de Extremadura · Calendario de 2022](https://www.crextremadura.com/node/2318) · [Turismo de Badajoz · Campaña para recuperar la campana](https://turismo.aytobadajoz.es/2020/12/10/campana-de-mecenazgo-para-recuperar-la-campana-de-la-torre-de-espantaperros/) · [Ayuntamiento de Badajoz · Memoria de la campana de la Atalaya](https://www.aytobadajoz.es/files/archivos/ayto/2021_07/1231-21_memoria_y_presupuesto.pdf)

**C7 · El bronce y su réplica**  
Documentado. La memoria (pp. 8–9) fecha la llegada de los fragmentos al Museo Arqueológico el 20 de noviembre de 1890 y cuenta 167. El expediente municipal documenta la réplica. La crónica publicada el 23 de diciembre de 2021 informa del toque del día anterior y de la intervención de los hermanos Rivera, de Montehermoso.

[Ayuntamiento de Badajoz · Memoria de la campana de la Atalaya](https://www.aytobadajoz.es/files/archivos/ayto/2021_07/1231-21_memoria_y_presupuesto.pdf) · [Ayuntamiento de Badajoz · Adjudicación de la réplica](https://www.aytobadajoz.es/files/archivos/ayto/2022_01/1231-21_adjudicacion_menor.pdf) · [Onda Cero Badajoz · La torre de Espantaperros recupera su campana](https://www.ondacero.es/emisoras/extremadura/badajoz/noticias/torre-espantaperros-badajoz-recupera-campana-143-anos-despues_2021122361c44aaabda5150001b25d23.html)

**C8 · Dos relatos sobre el nombre**  
Leyenda. La memoria, pp. 1–2, recoge la versión del sonido de una campana rajada que espantaba perros y otra que usa el apodo como insulto religioso. La propia memoria rechaza el fundamento de la segunda. El Museo incluyó la campana en su ciclo de leyendas. Ninguna versión establece la etimología.

[Ayuntamiento de Badajoz · Memoria de la campana de la Atalaya](https://www.aytobadajoz.es/files/archivos/ayto/2021_07/1231-21_memoria_y_presupuesto.pdf) · [Museo de la Ciudad · La campana que espantaba a los perros](https://www.aytobadajoz.es/es/ayto/agenda/evento/56912/visita-guiada-39la-campana-que-espantaba-a-los-perros-39)

**C9 · La protección del conjunto**  
Documentado · D14. El decreto es de 3 de junio de 1931. La Gaceta de Madrid lo publicó en el número 155 del 4 de junio. La relación de la p. 1182 incluye Alcázar, torre y recinto. Queda descartado el 22 de abril como fecha de este decreto.

[Gaceta de Madrid · Decreto de 3 de junio de 1931](https://www.boe.es/datos/pdfs/BOE/1931/155/A01181-01185.pdf#page=2) · [BOE · Ficha de la disposición](https://www.boe.es/buscar/doc.php?id=BOE-A-1931-4481)

**C10 · La entrada en recodo**  
Documentado. La Puerta del Capitel obliga a cambiar de dirección al entrar. La descripción monumental permite distinguir el capitel romano de las quicialeras de mármol visigodas.

[Margarita Sánchez Llorente · Alcazaba de Badajoz y Torre de Espantaperros](https://islamicart.museumwnf.org/database_item.php?id=monument%3Bisl%3Bes%3Bmon01%3B6%3Bes) · [Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230)](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content)

**Índice auxiliar · Puerta de Palmas.** Documentado. Se sitúa frente al Puente de Palmas. Solo se usa como referencia de búsqueda. [Ayuntamiento de Badajoz · Puerta de Palmas](https://www.aytobadajoz.es/es/ayto/monumentos/puerta-de-palmas)

## 5. Publicaciones y localizadores

- [ATARAL · Torre albarrana de Espantaperros](https://www.ataral.es/inventario.php?id=torre-albarrana-de-espantaperros) · Inventario de arquitectura de tapia, planos D313_31 y D313_32.
- [Adrián Elías Negro Cortés · El Hinojal](https://www.museovillafranca.es/documentos/13_biblioteca/17_el_hinojal/el_hinojal_07.pdf) · Número 7, pp. 107–108.
- [Ayuntamiento de Badajoz · Adjudicación de la réplica](https://www.aytobadajoz.es/files/archivos/ayto/2022_01/1231-21_adjudicacion_menor.pdf) · Expediente municipal 1231/2021.
- [Ayuntamiento de Badajoz · Historia](https://www.aytobadajoz.es/es/ayto/historia/) · Orígenes de la ciudad y fundación.
- [Ayuntamiento de Badajoz · Memoria de la campana de la Atalaya](https://www.aytobadajoz.es/files/archivos/ayto/2021_07/1231-21_memoria_y_presupuesto.pdf) · Expediente 1231/21, memoria histórico-artística, pp. 1–10 del PDF.
- [Ayuntamiento de Badajoz · Puerta de Palmas](https://www.aytobadajoz.es/es/ayto/monumentos/puerta-de-palmas) · Catálogo municipal de monumentos.
- [Ayuntamiento de Badajoz · Torre de la Atalaya](https://www.aytobadajoz.es/es/ayto/monumentos/torre-de-la-atalaya) · Catálogo municipal de monumentos.
- [BOE · Ficha de la disposición](https://www.boe.es/buscar/doc.php?id=BOE-A-1931-4481) · BOE-A-1931-4481.
- [Biblioteca Virtual Miguel de Cervantes · Borrador del informe](https://www.letrasmexicanas.mx/portales/juan_villoro/obra/borrador-del-informe-que-explica-la-historia-y-el-valor-de-antiguedad-de-la-campana-de-espantaperros/) · CABA/9/7945/11(09). Ficha que señala la copia de la inscripción.
- [Biblioteca Virtual Miguel de Cervantes · Expediente de Espantaperros](https://www.cervantesvirtual.com/portales/editores_editoriales_iberoamericanos/obra/expediente-sobre-la-informacion-referente-a-la-campana-de-la-torre-de-espantaperros-de-badajoz/) · CABA/9/7945/11. Registro de catálogo.
- [Biblioteca Virtual Miguel de Cervantes · Informe sobre la antigüedad de la campana](https://www.letrasmexicanas.mx/portales/juan_villoro/obra/informe-que-explica-la-historia-y-el-valor-de-antiguedad-de-la-campana-de-espantaperros/) · CABA/9/7945/11(10). Ficha del facsímil de cinco imágenes.
- [Bruno Franco Moreno · Baṭalyaws, de qarya a madīna. Una ciudad para el Occidente de al-Andalus](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIII/2017/T.%20LXXIII%20n.%201%202017%20en.-abr/90406.pdf) · Revista de Estudios Extremeños, LXXIII, I (2017), pp. 57–90.
- [Caja Rural de Extremadura · Calendario de 2022](https://www.crextremadura.com/node/2318) · Con la Asociación Amigos de Badajoz, noticia de la recuperación de la campana.
- [Decreto 19/2024, de 27 de febrero · La Cocosa](https://boe.es/diario_boe/txt.php?id=BOE-A-2024-7119&lang=es) · BOE-A-2024-7119, anexo I, hallazgo y excavaciones.
- [Diputación de Badajoz · Villa romana de La Cocosa](https://sostenibilidad.dip-badajoz.es/lacocosa/paginas/villa-romana/descripcion-arqueologica) · Descripción arqueológica, conjunto termal.
- [Fernando Valdés Fernández · La mezquita privada de Abd al-Rahman ibn Marwan al-Yilliqi en la Alcazaba de Badajoz](https://repositorio.uam.es/bitstream/handle/10486/446/21415_21415.pdf?isAllowed=y&sequence=1) · Cuadernos de Prehistoria y Arqueología de la UAM, 25.2 (1999), pp. 267–290.
- [Fragmentos de estuco en la villa romana de La Cocosa (Badajoz)](https://centrejeanberard.cnrs.fr/IMG/pdf/aipma_2019_preatti_compressed.pdf?543%2Fe32812501cc69982c83460732a0d4ace8de70dd098ec1da8827f3f4da2d117bd=#page=117) · Comunicaciones de la AIPMA, 2019, p. 117 del PDF.
- [Gaceta de Madrid · Decreto de 3 de junio de 1931](https://www.boe.es/datos/pdfs/BOE/1931/155/A01181-01185.pdf#page=2) · N.º 155, 4 de junio de 1931, p. 1182, provincia de Badajoz.
- [Historia de Badajoz · Fundación y años posteriores](https://publicaciones.4gatos.es/historiabadajoz/chapter/fundacion-y-anos-posteriores/) · 4 Gatos, apartado sobre la familia de Ibn Marwan.
- [Historia de Badajoz · Prehistoria](https://publicaciones.4gatos.es/historiabadajoz/chapter/prehistoria/) · 4 Gatos, capítulo sobre el Calcolítico.
- [J. J. Enríquez Navascués y otros · Cerro de San Cristóbal](https://dehesa.unex.es/server/api/core/bitstreams/25c3a315-a043-4854-8fd8-d47b3da3fa5d/content) · Revista de Estudios Extremeños, LXX (2014), pp. 725–744, en especial p. 735.
- [Jorge de Alarcão · Percursos de Ibn Maruán](https://projetos.dhlab.fcsh.unl.pt/files/original/7fdf8c91a61462303e7b89e1fb9d629bbe9dc6fb.pdf) · Portvgalia, 34 (2013), pp. 137–138. Texto en portugués.
- [José María Álvarez Martínez y Trinidad Nogales Basarrate · Algunas consideraciones sobre la decoración de «villae» del «territorium emeritense»](https://revistas.usal.es/uno/index.php/0213-2052/es/article/download/6439/6442/22457#page=7) · Estudio sobre musivaria y escultura, fig. 4 y texto próximo.
- [Juan María Pérez Pérez · Evolución de las defensas estáticas de Badajoz](https://dialnet.unirioja.es/descarga/articulo/10439933.pdf) · Apartado de fortificación medieval, p. 447.
- [Leopoldo Torres Balbás · La Alcazaba de Badajoz](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_XII/1938/T.%20XII%20n.%203%201938%20sept.-dic/RV09864.pdf) · Revista de Estudios Extremeños, XII (1938), p. 233 y siguientes.
- [Manuel Iglesias Segura · Badajoz y el Guadiana](https://cdiex.es/storage/files/2023_11/ZcjmXuhH9mBgAtEbjR0C8pt3Uqd6DTjl0baZiNci.pdf) · Fundación CB, «Algo de historia».
- [Margarita Sánchez Llorente · Alcazaba de Badajoz y Torre de Espantaperros](https://islamicart.museumwnf.org/database_item.php?id=monument%3Bisl%3Bes%3Bmon01%3B6%3Bes) · Museo Sin Fronteras, «Descripción» y «Datación».
- [María Cruz Villalón · Los antecedentes visigodos de la Alcazaba de Badajoz](https://dehesa.unex.es/server/api/core/bitstreams/50516df5-a6ae-4696-b2ad-d8556442dba0/content) · Norba, 2 (1981), especialmente pp. 27–28.
- [Museo de la Ciudad · La campana que espantaba a los perros](https://www.aytobadajoz.es/es/ayto/agenda/evento/56912/visita-guiada-39la-campana-que-espantaba-a-los-perros-39) · Ciclo municipal de leyendas, 21 de diciembre de 2024.
- [Onda Cero Badajoz · La torre de Espantaperros recupera su campana](https://www.ondacero.es/emisoras/extremadura/badajoz/noticias/torre-espantaperros-badajoz-recupera-campana-143-anos-despues_2021122361c44aaabda5150001b25d23.html) · 23 de diciembre de 2021, crónica del acto y declaraciones sobre el año de fundición.
- [Orígenes de Europa · Badajoz](https://origenesdeeuropa.eu/lugar_patrimonio/badajoz/) · Ficha patrimonial de la ciudad.
- [Rafael Sabio González · Revista de Estudios Extremeños](https://dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIV/2018/T.%20LXXIV%20n.%202%202018%20mayo.-ag/96553.pdf) · LXXIV, II (2018), p. 865, nota 42.
- [Raúl Arroyo Iglesias · Génesis y evolución de una fortificación andalusí. La alcazaba de Badajoz (875–1230)](https://oai.e-spacio.uned.es/server/api/core/bitstreams/445208c3-4e3d-4775-9737-3d820f1f5bab/content) · UNED, trabajo de fin de máster, curso 2021–2022, pp. 25–28 y 32, § 9.3.
- [Rodrigo Cortés Gómez y Fernando Valdés · La fase almohade de la Alcazaba de Badajoz](https://www.researchgate.net/publication/344330806_La_fase_almohade_de_la_Alcazaba_de_Badajoz) · Anejos a CuPAUAM, 4 (2020), pp. 432 y 434–435, § 1.3.
- [Tirso Lozano Rubio · De historia de Badajoz](https://cdiex.es/storage/files/2023_11/SpqRjFfaPUMyDclJHJvWFCthbxVbxCFv12YNRaRn.pdf) · Apéndices a la historia del Dr. Mateos, II (1930), p. 274, nota 2.
- [Turismo de Badajoz · Al Mossassa Batalyaws 2025](https://turismo.aytobadajoz.es/2025/09/23/al-mossassa-batalyaws-2025/) · Programa de la conmemoración de septiembre.
- [Turismo de Badajoz · Campaña para recuperar la campana](https://turismo.aytobadajoz.es/2020/12/10/campana-de-mecenazgo-para-recuperar-la-campana-de-la-torre-de-espantaperros/) · 10 de diciembre de 2020, antecedentes y destino del bronce.
- [Turismo de Badajoz · Historia y naturaleza](https://turismo.aytobadajoz.es/wp-content/uploads/2021/11/RUTA-6-BADAJOZ-HISTORIA-Y-NATURALEZA.pdf) · Ruta 6, p. 2.
- [Viajar por Extremadura · Almossassa Batalyaws](https://www.viajarporextremadura.com/otono/almossassa-batalyaws-el-nacimiento-de-badajoz/) · El nacimiento de Badajoz, perfil del fundador.

## 6. Registro fotográfico

Las cinco imágenes se incluyen en resolución reducida. En pantalla se ajusta el encuadre de portada y miniaturas. La imagen completa se consulta en el visor. No se han reconstruido escenas ni añadido elementos a los archivos fotográficos. Los números de la torre son controles independientes. Cada fotografía y su encuadre mantienen la licencia indicada.

| Uso | Pieza y enlace de procedencia | Autoría y fecha de toma | Licencia |
|---|---|---|---|
| Portada y guía | [La torre de Espantaperros desde la muralla](https://commons.wikimedia.org/wiki/File%3ATorre_de_Espantaperros%2C_Alcazaba%2C_Badajoz%2C_Espa%C3%B1a%2C_2020-07-22%2C_DD_38.jpg) | Diego Delso, [delso.photo](https://delso.photo), 22 de julio de 2020 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 01 · Puerta | [Puerta del Capitel](https://commons.wikimedia.org/wiki/File:Badajoz,_Alcazaba,_Puerta_del_Capitel_97-2.jpg) | © Jose Mario Pires (Stegop), 30 de agosto de 2014 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 01 · Talla | [Pilastra identificada como visigoda en el catálogo fotográfico](https://commons.wikimedia.org/wiki/File%3APilastra_visigoda-2._Siglo_VI_d.C._La_Alcazaba._Badajoz.jpg) | Adolfobrigido, 20 de octubre de 2016 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 02 · Río | [El Guadiana desde la Alcazaba](https://commons.wikimedia.org/wiki/File%3ABadajoz%2C_Guadiana_River_from_the_Alcazaba_85p-2h.jpg) | © Jose Mario Pires (Stegop), 30 de agosto de 2014 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 03 · Vista lateral | [Torre de Espantaperros](https://commons.wikimedia.org/wiki/File%3ALa_Torre_de_Espantaperros_%28Badajoz%2C_Espa%C3%B1a%29._Spain.jpg) | Carlos Teixidor Cadenas, 27 de marzo de 2025 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

## 7. Fondo de partida y trazabilidad

Se consultaron los 26 documentos en el orden de la carpeta. Los enlaces privados requieren los permisos correspondientes. Para el piloto prevalece la selección del encargo final y del documento 24 sobre cualquier propuesta inicial de fases.

1. 00-apertura-linea-badajoz.md
2. 01-el-principio-antes-de-badajoz.md
3. 01-inventario-fuentes.md
4. 02-inventario-contenidos.md
5. 03-arquitectura-plataforma.md
6. 04-plan-fases-y-piloto.md
7. 05-inventario-mapas-planos.md
8. 06-fichas-por-era.md
9. 07-catalogo-leyendas.md
10. 08-personajes-en-detalle.md
11. 09-documentos-y-desaparecidos.md
12. 10-efemerides-ampliacion.md
13. 11-barrios-pedanias-y-guadiana.md
14. 12-censo-personajes.md
15. 13-batallas-y-asedios.md
16. 14-ciudad-rincon-a-rincon.md
17. 15-registro-huecos-y-cobertura.md
18. 16-huecos-atacados-pasada-2.md
19. 17-censo-edificios.md
20. 18-conventos-y-desamortizacion.md
21. 19-callejero-historico.md
22. 20-azudes-islas-guadiana.md
23. 21-evolucion-urbana.md
24. 22-efemerides-pasada-2.md
25. 23-registro-huecos-y-cobertura-v2.md
26. 24-instrucciones-para-chatgpt.md


<a id="nuevos"></a>
## 8. Pendientes del 28 de diciembre

**H2 · avance parcial.** Se leyó la transcripción del diario de Miguel Pimentel y Donaire, con sus préstamos de *La Crónica*, en las pp. 200–205 de [Badajoz cara al Guadiana](https://cdiex.es/storage/files/2024_01/Vxw6ifarlvOU77NoQDc6LAShbmAPEd2zZAb6CUzB.pdf). Esta consulta distingue lo que se vio desde las azoteas de lo que se pudo contar varios días después. Falta cotejar la composición y el texto con el n.º 35 original de *El Magisterio Extremeño* y los grabados indicados en H2. H3 sigue abierto para la hidrología cuantitativa.

**H12 · avance parcial.** Las fichas SITEX 191 y 502 y las copias del SHD y de la Royal Collection permiten trabajar con cuatro planos. La ordenación 1871 / 1873 separa levantamiento y publicación. La hoja del IGN servida en el WMS lleva el año 1941. El campo Ediciones también lista 1937cgn. La serie nacional descargada dice 1981–1986. El documento 05 usa la horquilla regional 1980–1986. No se han cambiado fechas ni licencias entre proveedores.

### Discrepancias nuevas y actualizadas

| Ref. | Objeto | Evidencia y decisión |
|---|---|---|
| D04 | T5 · ¿El 8 o el 9 de noviembre? | Abierta. La traducción de Barceló sitúa la fórmula de la inscripción en la «vela del 8 de noviembre» de 1022. El Ayuntamiento fecha el fallecimiento de Sapur el día 9. Leer un texto y verificar cuándo murió la persona son dos operaciones distintas. No se asigna una efeméride. [barc](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIX/2023/T.%20LXXIX%20n.%201-2-3%202023/00128369.pdf) · [sap](https://www.aytobadajoz.es/es/ayto/historia) |
| D41 | T4 · La piedra de Sabur, puesta en duda | Abierta. La inscripción dada a conocer como hallada en 1883 lleva el nombre de Sabur. Barceló describe el mármol blanco de forma irregular, de 45 por 31 cm, el título detrás del nombre y la falta de filiación. En 2023 defendió que esta pieza y la atribuida a al-Mansur eran falsificaciones. Es la conclusión de su estudio. Falta cotejar la documentación museística y las demás lecturas antes de resolver la atribución. [barc](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIX/2023/T.%20LXXIX%20n.%201-2-3%202023/00128369.pdf) · [sap](https://www.aytobadajoz.es/es/ayto/historia) |
| D42 | E3 · La pierna del rey y el sentido de la marcha | Abierta. Lucas de Tuy cuenta que el rey se lesionó al huir. La Crónica de los Veinte Reyes sitúa el golpe al salir a combatir e incorpora un campo de centeno. En el relato árabe recogido por Kurtz también figura el tumulto de la huida. No se identifica una puerta conservada con la del accidente. [ks](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106588.pdf) |
| D43 | F3 · Dos fechas para empezar | Abierta. Bañas sitúa la presentación de poderes sobre el puente el 6 de abril de 1524. García Blanco indica que los trabajos comenzaron el 11. Es posible que acreditación y deliberación fuesen actos diferentes. Falta cotejar los testimonios de cada sesión. [bn](https://www.dip-badajoz.es/cultura/ceex/reex_2024.pdf) · [ca](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106547.pdf) |
| D44 | G4 · Las ventanas del proyecto y las del relato | Abierta. Pimentel confronta las seis ventanas por lado del dibujo de Felipe Crame y Juan Frentchqueson con las nueve por lado de los testimonios escritos. Las fuentes pueden referirse a proyectos distintos. El grabado del cuaderno no se utiliza para zanjar cuál fue la obra final. [pim](https://revistas.usc.gal/index.php/quintana/article/download/49/195) |
| D45 | I4 · Dos cifras para la ampliación | Abierta. La Casa de la Arquitectura recoge 34 viviendas para braceros. El Archivo del Centro de Estudios Agrarios describe un proyecto de mayo de 1956 de 44 viviendas de obreros agrícolas y escuelas. Falta comprobar si tratan de la misma fase y cuántas llegaron a construirse. [cas](https://lacasadelaarquitectura.es/recurso/pueblo-de-colonizacion-de-gevora/aab8b158-4bc8-4864-929d-4025906d0811) · [cea](https://archivohistoricocea.juntaex.es/ms-opac/doc?fo=and&fq=msstored_geographics&fq=norm&fv=%22G%C3%A9vora+%28pedan%C3%ADa%2C+Badajoz%2C+Espa%C3%B1a%29%22&fv=%2A&q=%28msstored_geographics%3A%22G%C3%A9vora+%28pedan%C3%ADa%2C+Badajoz%2C+Espa%C3%B1a%29%22%29+NOT+norm%3Aisar&rows=1&sort=fecha+asc&start=26) |
| D46 | E5 · El destino de Geraldo | Abierta. La versión de Ibn Jaldún lleva a Geraldo de vuelta a su castillo. La Crónica latina de los reyes de Castilla lo da por apresado. La oposición se conserva en el análisis de Kurtz, sección III. [ks](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106588.pdf) |
| D47 | E6 · El año del ataque inicial | Abierta. En la p. 807 Kurtz recoge dos dataciones de la entrada de Geraldo, el 1 de mayo de 1169 y el 2 de mayo de 1168. Distingue la fecha del percance del rey, que ambos testimonios sitúan en 1169. El relato se ancla en este desenlace. [ks](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106588.pdf) |
| D48 | R2 · Lo que se veía desde las azoteas | Abierta. La entrada del día 7 describe el agua sobre el puente, las observaciones desde las azoteas y la muralla a partir de las seis y los tres arcos que se alcanzaron a distinguir destruidos. Más adelante el propio diario enumera siete, del 17 al 23 desde la ciudad. González Rodríguez constata la disparidad. Se distingue una primera observación de un recuento posterior y queda abierto el alcance exacto de cada daño. [diar](https://cdiex.es/storage/files/2024_01/Vxw6ifarlvOU77NoQDc6LAShbmAPEd2zZAb6CUzB.pdf) · [crec](https://cdiex.es/storage/files/2024_01/Vxw6ifarlvOU77NoQDc6LAShbmAPEd2zZAb6CUzB.pdf) |

### Fuentes o comprobaciones aún pendientes

Cuando no consta signatura se identifica el fondo o publicación y la búsqueda que falta. Las entradas de control técnico se distinguen de los documentos de archivo. No se atribuye a un original una lectura realizada en una edición o en un catálogo.

| ID | Fuente, signatura o localizador | Bloqueo, tarea y alcance |
|---|---|---|
| H35 | Museo Arqueológico Provincial de Badajoz y Comisión de Monumentos, expediente de ingreso de las dos lápidas dadas a conocer en 1883. Número de inventario sin confirmar. | T4–T5. Se leyó el análisis de Barceló. Falta cotejar el registro de ingreso y las atribuciones del museo, localizar una respuesta posterior al artículo y contrastar el cómputo de la noche. |
| H36 | António Rei, «Os Rostos do Poder», p. 62, notas 19–21. | T1–T3. Consultada su reconstrucción. Falta colacionar las ediciones de las crónicas árabes que la sustentan y distinguirlas de las inferencias sobre la élite lisboeta. |
| H37 | Ibn Sahib al-Sala, Al-Mann bil-Imama, traducción de Huici, pp. 139–145 en la referencia de Kurtz. Ibn Jaldún, ed. McGuckin, II, p. 198. | E1–E6. Textos conocidos aquí por el estudio comparado. Falta confrontar las ediciones y la traducción directa de los pasajes. No geolocalizar el cerrojo. |
| H38 | Lucas de Tuy, Crónica latina de los reyes de Castilla y Crónica de los Veinte Reyes, cap. XIII citado por Kurtz. | E3–E6. Falta cotejo independiente de las versiones latinas y romances. Mantener el castigo como leyenda. |
| H39 | Testimonio de las deliberaciones de la Junta de Badajoz para la demarcación del Océano, 11 de abril–31 de mayo de 1524. Bañas, notas 81–90 y 116. | F1–F4. Se han visto citas y estudios, falta la serie completa de actas, poderes y cartas de alojamiento. Ver si las fechas designan actos distintos. |
| H40 | Fray José da Natividade, relación de las entregas y dibujo de Crame y Frentchqueson en Pimentel, notas 51–55. Signaturas de los originales sin confirmar. | G1–G4. Determinar qué proyecto se llevó a obra. La estampa de Oporto, G. (I) – 14, es una representación. |
| H41 | Centro de Estudios Agrarios, Fondo IRYDA, proyecto original de Gévora, memoria y planos, febrero de 1954. Ampliación C - 209 - 7, mayo de 1956. | I1–I5. Se consultó la descripción del proyecto y la ficha archivística. Falta inspeccionar el expediente completo, reformados, certificaciones y recepción. Evitar convertir viviendas proyectadas en familias residentes. |
| H42 | Biblioteca Virtual de Defensa, [SITEX 667](https://sitex.juntaex.es/Cartoteca/fichas/view/667), Ar.G bis-T.2-C.2-165, y [SITEX 663](https://sitex.juntaex.es/Cartoteca/fichas/view/663), Ar.G bis-T.2-C.2-164. | Descargas completas sin obtener por error del servidor en esta consulta. Para el plano impreso se utilizó el ejemplar RCIN 735173. Sigue pendiente el manuscrito de los ataques. |
| H43 | Defensa, [SITEX 927](https://sitex.juntaex.es/Cartoteca/fichas/view/927), Ar.G bis-T.2-C.1-94, 12 de noviembre de 1812. Manuscrito de Badajoz y alrededores, ca. 1750, signatura por confirmar. | Identificados en el documento 05. Falta inspeccionar los originales, escala, orientación y permisos de las copias. |
| H44 | IGN, [31-A-7](https://www.ign.es/web/catalogo-cartoteca/resources/html/016335.html), T0016335. Copia de Defensa, AMN.MN-E-15-16. | Descarga del IGN no completada, error 503. Pendiente comparar hojas y reproducciones con la copia del IGME y verificar derechos para una edición pública. |
| H45 | SHD, GR 1 V M 37 8 0001. [Descargas de la edición de Carlos Sánchez Rubio](https://publicaciones.4gatos.es/dautheville/back-matter/descarga-de-ficheros/). | Se inspeccionó la digitalización TIFF. Falta contrastar los controles propios con el otro ajuste publicado, evaluar los perfiles y comprobar la autorización de reutilización pública de la digitalización. |
| H46 | Krigsarkivet, SE/KRA/0406:22:004:002, y Royal Collection, RCIN 735173. | Hojas consultadas. Comprobación técnica pendiente de hitos inequívocos, distribución de apoyos y errores externos. No se ofrece superposición. La hoja de Estocolmo y la del IGME tienen restricciones de uso. |
| H47 | Fototeca Digital CNIG y CICTEX. Serie A 1945–46, Serie B 1956–57 y Nacional 1981–86, huella de la hoja 0775. | Abrir las fichas de los fotogramas y las pasadas concretas. Fechas exactas, números de rollo e identificadores locales aún sin verificar. Los años del servicio designan campañas. |
| H48 | IGN, hoja 0775, [catálogo](https://www.ign.es/web/catalogo-cartoteca/resources/html/035720.html) y GRID 507751941nnn.gcp. | Registro y WMS consultados. Falta revisar la hoja completa, la edición especial de 1937 y la documentación de transformación. No denominar a la de 1941 primera sin matiz. |
| H49 | IGN, 92-89(V03-0071-MAPA), Rocafort/Dalmau, 1910 / 1918. IDEEX, cartografía de Coello de 1840–1870 y provincial 1:50 000 de 1960–1967. | Identificadas por el documento 05. Inspección, escalas y derechos pendientes. Serían útiles para cubrir la transición a 1941 y las transformaciones posteriores. |
| H50 | IDEEX y CNIG, serie Interministerial 1973–1986, SIG Oleícola, SIGPAC y PNOA históricos. CICTEX, cartografía urbana 1:1000, MDTEX y LiDAR. | Se han identificado series en el inventario y los servicios. Pendientes la revisión por teselas, fechas, permisos y control geométrico. El piloto no se amplía con esas series. |
| H51 | Plan Director municipal y cartografía de control local, H11 y H12. ETRS89 / UTM 29 N. | Medición independiente de las cinco vistas oficiales y segunda lectura de los apoyos manuales por zonas. No se dispone aún de un conjunto de puntos de control topográfico externo con precisión certificada. |

<a id="relatos"></a>
## 9. Fichas de las eras III a VIII

La clasificación se refiere a la afirmación que se puede sostener. En una traducción o transcripción queda documentado lo que el testigo o el editor escribió. El texto se atribuye a su autor y no se convierte automáticamente en una constatación física.

### 03 · La taifa aftasí — Los dos hijos que se fueron a Lisboa

**T1 · Dos herederos y una nueva dinastía** · Documentado

António Rei sitúa en 1022 la muerte de Sabur y el acceso al poder de Abd Allah ibn al-Aftas en Badajoz. Según su reconstrucción, los dos hijos jóvenes de Sabur se refugiaron en Lisboa, ciudad que había estado bajo el dominio de su padre. La cronología municipal también sitúa la muerte en 1022.

- [António Rei · Os Rostos do Poder na Lisboa das Taifas (1009–1093) – novas leituras](https://research.unl.pt/ws/portalfiles/portal/53099856/LisboaMedieval_OsRostosdaCidade.pdf) · Lisboa Medieval. Os rostos da Cidade, pp. 61–63, en especial p. 62 y notas 19–21
- [Ayuntamiento de Badajoz · Historia](https://www.aytobadajoz.es/es/ayto/historia) · Cronología de la ciudad, entrada 1022, grafía «Sapur»

**T2 · Una taifa breve en Lisboa** · Documentado

Rei establece la sucesión de Abd al-Aziz y, tras su muerte, Abd al-Malik. En su interpretación, los dirigentes de Lisboa negociaron con Badajoz a espaldas del segundo. Se evita dar una duración precisa.

- [António Rei · Os Rostos do Poder na Lisboa das Taifas (1009–1093) – novas leituras](https://research.unl.pt/ws/portalfiles/portal/53099856/LisboaMedieval_OsRostosdaCidade.pdf) · Lisboa Medieval. Os rostos da Cidade, pp. 61–63, en especial p. 62 y notas 19–21

**T3 · Un cuñado como negociador** · Documentado

Según Rei, Muhammad, hijo de Ibn al-Aftas y futuro al-Muzaffar, estaba casado con una hermana de Abd al-Malik. Negoció la salida de este último y quedó como gobernador de Lisboa. Abd al-Malik pasó con su familia a Córdoba.

- [António Rei · Os Rostos do Poder na Lisboa das Taifas (1009–1093) – novas leituras](https://research.unl.pt/ws/portalfiles/portal/53099856/LisboaMedieval_OsRostosdaCidade.pdf) · Lisboa Medieval. Os rostos da Cidade, pp. 61–63, en especial p. 62 y notas 19–21

**T4 · La piedra de Sabur, puesta en duda** · Debatido · D41

La inscripción dada a conocer como hallada en 1883 lleva el nombre de Sabur. Barceló describe el mármol blanco de forma irregular, de 45 por 31 cm, el título detrás del nombre y la falta de filiación. En 2023 defendió que esta pieza y la atribuida a al-Mansur eran falsificaciones. Es la conclusión de su estudio. Falta cotejar la documentación museística y las demás lecturas antes de resolver la atribución.

- [Carmen Barceló · Epigrafía árabe en los siglos XVIII y XIX. Los epitafios de dos reyes de la taifa de Badajoz](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIX/2023/T.%20LXXIX%20n.%201-2-3%202023/00128369.pdf) · Revista de Estudios Extremeños, LXXIX (2023), §§ 4.2 y 5, pp. 248 y ss.
- [Ayuntamiento de Badajoz · Historia](https://www.aytobadajoz.es/es/ayto/historia) · Cronología de la ciudad, entrada 1022, grafía «Sapur»

**T5 · ¿El 8 o el 9 de noviembre?** · Debatido · D04

La traducción de Barceló sitúa la fórmula de la inscripción en la «vela del 8 de noviembre» de 1022. El Ayuntamiento fecha el fallecimiento de Sapur el día 9. Leer un texto y verificar cuándo murió la persona son dos operaciones distintas. No se asigna una efeméride.

- [Carmen Barceló · Epigrafía árabe en los siglos XVIII y XIX. Los epitafios de dos reyes de la taifa de Badajoz](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXIX/2023/T.%20LXXIX%20n.%201-2-3%202023/00128369.pdf) · Revista de Estudios Extremeños, LXXIX (2023), §§ 4.2 y 5, pp. 248 y ss.
- [Ayuntamiento de Badajoz · Historia](https://www.aytobadajoz.es/es/ayto/historia) · Cronología de la ciudad, entrada 1022, grafía «Sapur»

### 04 · Almohades y conquista — La ciudad tomada a medias

**E1 · La ciudad ocupada y la fortaleza sitiada** · Documentado

Kurtz examina el episodio de 1169. En la tradición que transmite Ibn Sahib al-Sala, Geraldo entra por sorpresa. Afonso Henriques, rey de Portugal, asedia a las fuerzas almohades refugiadas en la Alcazaba. La ocupación de la ciudad y la resistencia del recinto se distinguen expresamente.

- [Guillermo Kurtz Schaefer · Badajoz 1169, almohades, leoneses y portugueses](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106588.pdf) · Revista de Estudios Extremeños, LXXV, III (2019), pp. 803–835. Sección III, crónicas árabes, latinas y vernáculas

**E2 · A quién abrieron la puerta** · Documentado

Ibn Sahib al-Sala, según la exposición de Kurtz en las pp. 807–808, narra una abertura practicada en secreto, la salida de los defensores y la entrada del ejército de Fernando II de León. El socorro a los almohades, la derrota portuguesa y la captura del rey aparecen también en el relato de Ibn Jaldún. La secuencia del agujero se atribuye al primer cronista.

- [Guillermo Kurtz Schaefer · Badajoz 1169, almohades, leoneses y portugueses](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106588.pdf) · Revista de Estudios Extremeños, LXXV, III (2019), pp. 803–835. Sección III, crónicas árabes, latinas y vernáculas

**E3 · La pierna del rey y el sentido de la marcha** · Debatido · D42

Lucas de Tuy cuenta que el rey se lesionó al huir. La Crónica de los Veinte Reyes sitúa el golpe al salir a combatir e incorpora un campo de centeno. En el relato árabe recogido por Kurtz también figura el tumulto de la huida. No se identifica una puerta conservada con la del accidente.

- [Guillermo Kurtz Schaefer · Badajoz 1169, almohades, leoneses y portugueses](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106588.pdf) · Revista de Estudios Extremeños, LXXV, III (2019), pp. 803–835. Sección III, crónicas árabes, latinas y vernáculas

**E4 · El castigo de una madre** · Leyenda

La explicación moral que hace de la caída un castigo por la conducta del rey con su madre pertenece a la narración cronística. Kurtz estudia el motivo en las versiones vernáculas. Aquí se presenta como leyenda, sin atribuirle valor causal.

- [Guillermo Kurtz Schaefer · Badajoz 1169, almohades, leoneses y portugueses](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106588.pdf) · Revista de Estudios Extremeños, LXXV, III (2019), pp. 803–835. Sección III, crónicas árabes, latinas y vernáculas

**E5 · El destino de Geraldo** · Debatido · D46

La versión de Ibn Jaldún lleva a Geraldo de vuelta a su castillo. La Crónica latina de los reyes de Castilla lo da por apresado. La oposición se conserva en el análisis de Kurtz, sección III.

- [Guillermo Kurtz Schaefer · Badajoz 1169, almohades, leoneses y portugueses](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106588.pdf) · Revista de Estudios Extremeños, LXXV, III (2019), pp. 803–835. Sección III, crónicas árabes, latinas y vernáculas

**E6 · El año del ataque inicial** · Debatido · D47

En la p. 807 Kurtz recoge dos dataciones de la entrada de Geraldo, el 1 de mayo de 1169 y el 2 de mayo de 1168. Distingue la fecha del percance del rey, que ambos testimonios sitúan en 1169. El relato se ancla en este desenlace.

- [Guillermo Kurtz Schaefer · Badajoz 1169, almohades, leoneses y portugueses](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106588.pdf) · Revista de Estudios Extremeños, LXXV, III (2019), pp. 803–835. Sección III, crónicas árabes, latinas y vernáculas

### 05 · Ciudad cristiana y la Raya — El mundo en un puente estrecho

**F1 · Un puente sin espacio para la delegación** · Documentado

En la carta recogida por Bañas, los representantes describen una estrechez que solo permitiría dos personas de cada lado. También rechazan una isleta y se quejan de las dificultades de alojamiento. Es su argumento en una negociación de sedes. No es una medición del puente.

- [María Belén Bañas Llanos · Las dimensiones del planeta Tierra. Las Juntas de Yelbes-Badajoz (abril-mayo de 1524)](https://www.dip-badajoz.es/cultura/ceex/reex_2024.pdf) · Revista de Estudios Extremeños, n.º 1 (2024), pp. 89–124, en especial pp. 114–116, notas 81–90 y 115–116

**F2 · De las especias a la longitud** · Documentado

Las coronas de Castilla y Portugal discutían la pertenencia de las Molucas según la prolongación de la demarcación de Tordesillas. Bañas incluye a Fernando Colón y a Juan Sebastián Elcano entre los representantes castellanos y reproduce el compromiso de suspender el envío de armadas y el comercio de especias allí durante las juntas.

- [María Belén Bañas Llanos · Las dimensiones del planeta Tierra. Las Juntas de Yelbes-Badajoz (abril-mayo de 1524)](https://www.dip-badajoz.es/cultura/ceex/reex_2024.pdf) · Revista de Estudios Extremeños, n.º 1 (2024), pp. 89–124, en especial pp. 114–116, notas 81–90 y 115–116
- [Julián García Blanco · Los puentes del Caya](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106547.pdf) · Revista de Estudios Extremeños, LXXV, III (2019), pp. 974–975, notas 42–44 y figura 3

**F3 · Dos fechas para empezar** · Debatido · D43

Bañas sitúa la presentación de poderes sobre el puente el 6 de abril de 1524. García Blanco indica que los trabajos comenzaron el 11. Es posible que acreditación y deliberación fuesen actos diferentes. Falta cotejar los testimonios de cada sesión.

- [María Belén Bañas Llanos · Las dimensiones del planeta Tierra. Las Juntas de Yelbes-Badajoz (abril-mayo de 1524)](https://www.dip-badajoz.es/cultura/ceex/reex_2024.pdf) · Revista de Estudios Extremeños, n.º 1 (2024), pp. 89–124, en especial pp. 114–116, notas 81–90 y 115–116
- [Julián García Blanco · Los puentes del Caya](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106547.pdf) · Revista de Estudios Extremeños, LXXV, III (2019), pp. 974–975, notas 42–44 y figura 3

**F4 · De la catedral al concejo** · Documentado

García Blanco señala que hubo sesiones en el puente, en la catedral y las casas del concejo de Badajoz y en las casas de la cámara de Elvas. Bañas documenta que el plazo expiró el 31 de mayo sin acuerdo sobre la demarcación ni la posesión de las islas.

- [María Belén Bañas Llanos · Las dimensiones del planeta Tierra. Las Juntas de Yelbes-Badajoz (abril-mayo de 1524)](https://www.dip-badajoz.es/cultura/ceex/reex_2024.pdf) · Revista de Estudios Extremeños, n.º 1 (2024), pp. 89–124, en especial pp. 114–116, notas 81–90 y 115–116
- [Julián García Blanco · Los puentes del Caya](https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106547.pdf) · Revista de Estudios Extremeños, LXXV, III (2019), pp. 974–975, notas 42–44 y figura 3

### 06 · Plaza fuerte — Una casa para dos reinos

**G1 · El Caya se había apartado del puente** · Documentado

Pimentel explica que el río se había desplazado hacia el lado español. Había un paso de madera y un antiguo puente de piedra apartado del agua, cubierto en parte de tierra y arena. El segundo convenía a la igualdad territorial de la ceremonia.

- [António Filipe Pimentel · El «Intercambio de las Princesas»](https://revistas.usc.gal/index.php/quintana/article/download/49/195) · Quintana, 9 (2010), pp. 49–73, especialmente pp. 56–59. Testimonios y proyectos del pabellón

**G2 · El trabajo antes de la fiesta** · Documentado

Pimentel registra la limpieza del río, la construcción de un dique y la reparación del puente desde el 10 de mayo de 1728 hasta finales de septiembre. Atribuye a cada país el envío de 500 hombres. El montaje del pabellón se aplazó hasta conocer la fecha de la ceremonia.

- [António Filipe Pimentel · El «Intercambio de las Princesas»](https://revistas.usc.gal/index.php/quintana/article/download/49/195) · Quintana, 9 (2010), pp. 49–73, especialmente pp. 56–59. Testimonios y proyectos del pabellón

**G3 · Dos princesas, tres salas** · Documentado

El 19 de enero de 1729 tuvo lugar la entrega de Bárbara de Braganza y María Ana Victoria de Borbón, desposadas con los futuros Fernando VI y José I, respectivamente. El cronista José da Natividade, leído en Pimentel, describe dos estancias laterales y una central con asientos que mantenían a los reyes en su respectivo territorio.

- [Museo de la Ciudad · 12 meses, 12 historias](https://www.aytobadajoz.es/es/ayto/agenda/evento/51012/12-meses-12-historias-el-intercambio-de-las-princesas) · Ayuntamiento de Badajoz, «El Intercambio de las Princesas», ficha del ciclo
- [António Filipe Pimentel · El «Intercambio de las Princesas»](https://revistas.usc.gal/index.php/quintana/article/download/49/195) · Quintana, 9 (2010), pp. 49–73, especialmente pp. 56–59. Testimonios y proyectos del pabellón

**G4 · Las ventanas del proyecto y las del relato** · Debatido · D44

Pimentel confronta las seis ventanas por lado del dibujo de Felipe Crame y Juan Frentchqueson con las nueve por lado de los testimonios escritos. Las fuentes pueden referirse a proyectos distintos. El grabado del cuaderno no se utiliza para zanjar cuál fue la obra final.

- [António Filipe Pimentel · El «Intercambio de las Princesas»](https://revistas.usc.gal/index.php/quintana/article/download/49/195) · Quintana, 9 (2010), pp. 49–73, especialmente pp. 56–59. Testimonios y proyectos del pabellón

### 07 · Del siglo XIX a 1936 — Los pescadores del telégrafo

**R1 · El agua bajó de golpe** · Documentado

Pimentel anota que el agua entró en varias calles, entre ellas Trinidad, Morales y Peñas. Alude al riesgo de unión del Rivillas y el Guadiana junto a la Puerta del Pilar y al descenso brusco poco después de las dos, en la noche del 6 al 7 de diciembre de 1876. Describe el miedo a la rotura del puente.

- [Miguel Pimentel y Donaire · Diario de la inundación en Badajoz](https://cdiex.es/storage/files/2024_01/Vxw6ifarlvOU77NoQDc6LAShbmAPEd2zZAb6CUzB.pdf) · El Magisterio Extremeño, n.º 35, 15 de diciembre de 1876. Transcripción en Alberto González Rodríguez, Badajoz cara al Guadiana, III.10, pp. 200–205

**R2 · Lo que se veía desde las azoteas** · Debatido · D48

La entrada del día 7 describe el agua sobre el puente, las observaciones desde las azoteas y la muralla a partir de las seis y los tres arcos que se alcanzaron a distinguir destruidos. Más adelante el propio diario enumera siete, del 17 al 23 desde la ciudad. González Rodríguez constata la disparidad. Se distingue una primera observación de un recuento posterior y queda abierto el alcance exacto de cada daño.

- [Miguel Pimentel y Donaire · Diario de la inundación en Badajoz](https://cdiex.es/storage/files/2024_01/Vxw6ifarlvOU77NoQDc6LAShbmAPEd2zZAb6CUzB.pdf) · El Magisterio Extremeño, n.º 35, 15 de diciembre de 1876. Transcripción en Alberto González Rodríguez, Badajoz cara al Guadiana, III.10, pp. 200–205
- [Alberto González Rodríguez · Badajoz cara al Guadiana. La Puerta y el Puente de Palmas (1332–2018)](https://cdiex.es/storage/files/2024_01/Vxw6ifarlvOU77NoQDc6LAShbmAPEd2zZAb6CUzB.pdf) · Capítulo III.10, discusión del tramo dañado y de los arcos 17 a 23, antes de la transcripción del diario

**R3 · Una barquilla para comprobar el telégrafo** · Documentado

La crónica del día 7 describe el viaje de dos pescadores a la otra orilla, la salida a las doce y media, la vuelta para las cinco, la acogida y cincuenta duros de gratificación municipal. El autor declara desconocer sus nombres. Tampoco funcionaba la línea ferroviaria hacia España o Portugal.

- [Miguel Pimentel y Donaire · Diario de la inundación en Badajoz](https://cdiex.es/storage/files/2024_01/Vxw6ifarlvOU77NoQDc6LAShbmAPEd2zZAb6CUzB.pdf) · El Magisterio Extremeño, n.º 35, 15 de diciembre de 1876. Transcripción en Alberto González Rodríguez, Badajoz cara al Guadiana, III.10, pp. 200–205

**R4 · El periódico dentro del diario** · Documentado

El día 8 Pimentel transcribe al periódico La Crónica. De ahí procede el pasaje sobre las familias rescatadas en la calle de las Peñas. En la entrada del 13 anota la salida del primer tren con correspondencia al interior y la recepción del correo del día 5. Consulta a través de la transcripción posterior, pendiente el ejemplar original.

- [Miguel Pimentel y Donaire · Diario de la inundación en Badajoz](https://cdiex.es/storage/files/2024_01/Vxw6ifarlvOU77NoQDc6LAShbmAPEd2zZAb6CUzB.pdf) · El Magisterio Extremeño, n.º 35, 15 de diciembre de 1876. Transcripción en Alberto González Rodríguez, Badajoz cara al Guadiana, III.10, pp. 200–205

### 08 · Badajoz contemporánea — La calle de los carros

**I1 · La ley y el lugar** · Documentado

La ley del Plan Badajoz se fechó el 7 de abril de 1952 y apareció en el BOE del día siguiente. La Casa de la Arquitectura sitúa a Gévora en el área del Canal de Montijo, en la margen derecha del Guadiana. Atribuye el proyecto al arquitecto Carlos Arniches Moltó en 1954 para el Instituto Nacional de Colonización durante el franquismo.

- [Ley de 7 de abril de 1952 sobre el Plan de obras, colonización, industrialización y electrificación de la provincia de Badajoz](https://boe.es/buscar/doc.php?id=BOE-A-1952-4014) · BOE n.º 99, 8 de abril de 1952, pp. 1587–1590 · BOE-A-1952-4014
- [La Casa de la Arquitectura · Pueblo de colonización de Gévora](https://lacasadelaarquitectura.es/recurso/pueblo-de-colonizacion-de-gevora/aab8b158-4bc8-4864-929d-4025906d0811) · Ficha de la obra de Carlos Arniches Moltó. Descripción, planta y documentación gráfica del proyecto de febrero de 1954

**I2 · Las plazas, los bancos y los carros** · Documentado

El diseño descrito por La Casa de la Arquitectura agrupa las viviendas de veinte en veinte y distingue plazas con abrevaderos y calles de peatones con bancos. La iglesia y el ayuntamiento se enfrentan en el extremo occidental, al igual que las escuelas de niños y niñas.

- [La Casa de la Arquitectura · Pueblo de colonización de Gévora](https://lacasadelaarquitectura.es/recurso/pueblo-de-colonizacion-de-gevora/aab8b158-4bc8-4864-929d-4025906d0811) · Ficha de la obra de Carlos Arniches Moltó. Descripción, planta y documentación gráfica del proyecto de febrero de 1954

**I3 · Qué casa le correspondía a cada familia** · Documentado

El programa original recogía 123 viviendas para colonos y 41 para obreros. Las de obreros formaban hileras en diente de sierra, sin dependencias agrícolas. De los tres dormitorios dobles, dos daban al exterior y uno al patio. Son datos de diseño.

- [La Casa de la Arquitectura · Pueblo de colonización de Gévora](https://lacasadelaarquitectura.es/recurso/pueblo-de-colonizacion-de-gevora/aab8b158-4bc8-4864-929d-4025906d0811) · Ficha de la obra de Carlos Arniches Moltó. Descripción, planta y documentación gráfica del proyecto de febrero de 1954

**I4 · Dos cifras para la ampliación** · Debatido · D45

La Casa de la Arquitectura recoge 34 viviendas para braceros. El Archivo del Centro de Estudios Agrarios describe un proyecto de mayo de 1956 de 44 viviendas de obreros agrícolas y escuelas. Falta comprobar si tratan de la misma fase y cuántas llegaron a construirse.

- [La Casa de la Arquitectura · Pueblo de colonización de Gévora](https://lacasadelaarquitectura.es/recurso/pueblo-de-colonizacion-de-gevora/aab8b158-4bc8-4864-929d-4025906d0811) · Ficha de la obra de Carlos Arniches Moltó. Descripción, planta y documentación gráfica del proyecto de febrero de 1954
- [Centro de Estudios Agrarios · Proyecto de 44 viviendas de obreros agrícolas y escuelas en Gévora](https://archivohistoricocea.juntaex.es/ms-opac/doc?fo=and&fq=msstored_geographics&fq=norm&fv=%22G%C3%A9vora+%28pedan%C3%ADa%2C+Badajoz%2C+Espa%C3%B1a%29%22&fv=%2A&q=%28msstored_geographics%3A%22G%C3%A9vora+%28pedan%C3%ADa%2C+Badajoz%2C+Espa%C3%B1a%29%22%29+NOT+norm%3Aisar&rows=1&sort=fecha+asc&start=26) · Archivo Histórico, Junta de Extremadura · Fondo IRYDA, C - 209 - 7, mayo de 1956. Descripción de catálogo

**I5 · El mismo encuadre en dos vuelos** · Documentado

Las dos imágenes muestran un rectángulo de 800 × 600 m en Gévora, con norte de cuadrícula arriba. Se reconoce un eje común y un crecimiento alrededor del núcleo inicial. Ni el aspecto del terreno ni el de las cubiertas permite deducir cuántas casas estaban habitadas.

- [IGN / CNIG · Gévora · vuelo de 1956–1957](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=AMS_1956-1957&STYLES=&CRS=EPSG:25829&BBOX=678058,4309677,678858,4310277&WIDTH=1000&HEIGHT=750&FORMAT=image/jpeg) · Extracto WMS · ETRS89 / UTM 29 N · CC BY 4.0 scne.es
- [IGN / CNIG · Gévora · ortofoto PNOA MA](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=678058,4309677,678858,4310277&WIDTH=1600&HEIGHT=1200&FORMAT=image/jpeg) · Extracto WMS · ETRS89 / UTM 29 N · CC BY 4.0 scne.es


<a id="mapas"></a>
## 10. Catálogo del atlas piloto

Cada ficha acredita un ejemplar o una consulta concreta de servicio. Las láminas antiguas conservan los márgenes. En el visor se han preparado copias de lectura para el ordenador y el móvil. Las copias locales son fijas. El proveedor puede renovar las capas que devuelve al abrir un enlace de servicio.

### M01 · c. 1645 · Descripción desta planta de la ciuda de Badajoz

- **Procedencia documentada** · National Archives. Military Archives (Sweden) · SE/KRA/0406:22:004:002 · Krigsarkivet · SITEX 191
- **Copia** · 4500 × 2990 px. Manuscrito anónimo, fechado con interrogación por la cartoteca. Escala aproximada de 1:2340. Copia de lectura reducida de la digitalización de 11 267 × 7487 px.
- **Uso y derechos** · National Archives. Military Archives (Sweden) · SE/KRA/0406:22:004:002 · consulta privada para investigación. Mantener el crédito y la marca del archivo. Sin autorización de publicación en este proyecto.
- **Ajuste** · Sin georreferenciar. Sin error métrico calculable. Se respeta la orientación de la hoja. La escala dibujada y la forma de las defensas no bastan para garantizar la correspondencia con el trazado actual.
- [Catálogo y derechos](https://sitex.juntaex.es/Cartoteca/fichas/view/191) · [Alta resolución](https://sitex.juntaex.es/Cartoteca/fichas/download/191)

### M02 · 1812 · Plan of Badajoz and its Environs

- **Procedencia documentada** · Royal Collection Trust · RCIN 735173 · Londres, 1 de mayo de 1812 · W. Faden, editor · S. J. Neele, grabador
- **Copia** · 1701 × 2000 px. Escala aproximada de 1:21 100. El plano recoge el sitio del 17 de marzo al 6 de abril. La fecha de impresión es posterior.
- **Uso y derechos** · Copia de Wikimedia Commons identificada como dominio público. Royal Collection Trust, RCIN 735173. El ejemplar de Defensa tiene otra signatura.
- **Ajuste** · Sin georreferenciar. Sin error métrico calculable. Se respeta la orientación de la hoja. El borde superior de la hoja mira al nornoroeste según el catálogo. Falta validar la posición de las obras de asedio sobre terreno actual.
- [Royal Collection](https://militarymaps.rct.uk/napoleonic-wars-1803-15/map-of-the-siege-of-badajoz-1812-badajoz-extremadura-spain-38deg5240n-06deg5814w) · [Procedencia y derechos](https://commons.wikimedia.org/wiki/File%3APlan_of_Badajoz_and_its_Environs_%28printed_1_May_1812%29.jpg) · [Imagen](https://upload.wikimedia.org/wikipedia/commons/6/6f/Plan_of_Badajoz_and_its_Environs_%28printed_1_May_1812%29.jpg)

### M03 · 1824 · Plan de Badajoz et de ses environs

- **Procedencia documentada** · Service historique de la Défense · Vincennes, Francia · GR 1 V M 37 8 0001 · François Dautheville
- **Copia** · 6400 × 5497 px. Escala 1:5000. Copia reducida del TIFF de 8382 × 7200 px. La comparación emplea un ajuste propio de la imagen de origen.
- **Uso y derechos** · SHD, Vincennes. Reproducción de consulta privada facilitada por la edición de Carlos Sánchez Rubio en 4 Gatos. La licencia CC BY-NC-SA 4.0 de la edición tiene excepciones. Permiso de publicación de la lámina pendiente.
- **Ajuste** · Comparación orientativa · 45,5 m. Ajuste propio de semejanza sobre cinco puntos con un error cuadrático medio radial de 33,6 m. En otros 2 puntos, 45,5 m y una diferencia máxima observada de 56,8 m. Referencia relativa al PNOA. Muestra pequeña, sin garantía fuera de los puntos comprobados.
- [Estudio](https://publicaciones.4gatos.es/dautheville/) · [Descargas](https://publicaciones.4gatos.es/dautheville/back-matter/descarga-de-ficheros/) · [TIFF de origen](https://4gatos.es/Dautheville/SHD_GR_1_V_M_37_8_0001_Dautheville_1824.tif) · [Condiciones SHD](https://www.servicehistorique.sga.defense.gouv.fr/es/node/32733)

### M04 · 1873 · Plano de Badajoz

- **Procedencia documentada** · Instituto Geológico y Minero de España · ES.28003.IGME.MC.TOP/GEO-BAD-1 · SITEX 502 · Depósito de la Guerra
- **Copia** · 4644 × 3877 px. Levantamiento de 1871 por una comisión de oficiales del Cuerpo de Estado Mayor. Publicación de 1873. Escala 1:5000. Se conserva la hoja completa.
- **Uso y derechos** · Instituto Geológico y Minero de España, propietario y suministrador. Solo investigación sin fines comerciales. Sin permiso de publicación. Marca de procedencia conservada.
- **Ajuste** · Comparación orientativa · 16,1 m. Ajuste propio de semejanza sobre cinco puntos con un error cuadrático medio radial de 14,7 m. En otros 4 puntos, 16,1 m y una diferencia máxima observada de 20,3 m. Referencia relativa al PNOA. Muestra pequeña, sin garantía fuera de los puntos comprobados.
- [Catálogo](https://sitex.juntaex.es/Cartoteca/fichas/view/502) · [Derechos](https://sitex.juntaex.es/Cartoteca/instituciones/view/70) · [Alta resolución](https://sitex.juntaex.es/Cartoteca/fichas/download/502)

### M05 · 1941 · Mapa Topográfico Nacional · Badajoz

- **Procedencia documentada** · IGN / CNIG · MTN50 · hoja 0775 · GRID 507751941nnn.gcp
- **Copia** · 2048 × 1536 px. Escala de origen 1:50 000. Extracto a 2 m/px. El servidor identifica 1941 para esta hoja y también enumera una edición de 1937. No se asigna esta fecha por el nombre del servicio.
- **Uso y derechos** · MTN50 1941 · CC BY 4.0 ign.es · extracto WMS
- **Ajuste** · Rejilla oficial · error local sin verificar. Coordenadas del servicio WMS sin reajuste local. Falta una evaluación independiente del error absoluto en Badajoz. El tamaño del píxel indica el muestreo de la copia.
- [Hoja y año](https://www.ign.es/wms/primera-edicion-mtn?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=Enlace&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=1024&HEIGHT=768&FORMAT=image/jpeg&QUERY_LAYERS=Enlace&I=582&J=290&INFO_FORMAT=text/plain) · [Imagen WMS](https://www.ign.es/wms/primera-edicion-mtn?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=MTN50&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=2048&HEIGHT=1536&FORMAT=image/jpeg) · [Política IGN](https://www.ign.es/web/ign/portal/politica-datos) · [Licencia](https://creativecommons.org/licenses/by/4.0/)

### M06 · 1945–46 · Vuelo americano · Serie A, 1945–1946

- **Procedencia documentada** · CICTEX · Junta de Extremadura · IDEEX · RasterOrtofotosVuelo1945
- **Copia** · 4096 × 3072 px. Ortoimagen descargada a 1 m/px. Se mantiene la horquilla del vuelo hasta identificar el fotograma local y su fecha.
- **Uso y derechos** · Vuelo americano 1945–1946 · CC-BY 4.0 CICTEX, Junta de Extremadura · extracto WMS. Consultar y aceptar las condiciones de la Junta para su reutilización.
- **Ajuste** · Rejilla oficial · error local sin verificar. Coordenadas del servicio WMS sin reajuste local. Falta una evaluación independiente del error absoluto en Badajoz. El tamaño del píxel indica el muestreo de la copia.
- [Imagen WMS](https://mapas.ideex.es/CICTEX/ortoVuelo1945?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=RasterOrtofotosVuelo1945&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg) · [Servicio](https://mapas.ideex.es/CICTEX/ortoVuelo1945?service=WMS&request=GetCapabilities) · [Condiciones](https://sitex.juntaex.es/SITEX/centrodescargas/view/6) · [Licencia](https://creativecommons.org/licenses/by/4.0/)

### M07 · 1956–57 · Vuelo americano · Serie B, 1956–1957

- **Procedencia documentada** · IGN / CNIG · PNOA histórico · AMS_1956-1957
- **Copia** · 4096 × 3072 px. Muestreo de 1 m/px. La consulta en la Alcazaba identifica la serie y el intervalo del vuelo. Falta la fecha exacta de cada fotograma.
- **Uso y derechos** · Vuelo americano · Serie B, 1956–1957 · CC BY 4.0 scne.es · servicio IGN / CNIG · extracto WMS
- **Ajuste** · Rejilla oficial · error local sin verificar. Coordenadas del servicio WMS sin reajuste local. Falta una evaluación independiente del error absoluto en Badajoz. El tamaño del píxel indica el muestreo de la copia.
- [Vuelos en el punto](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=infoVuelos&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg&QUERY_LAYERS=infoVuelos&I=2370&J=1090&INFO_FORMAT=text/html&FEATURE_COUNT=30) · [Imagen WMS](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=AMS_1956-1957&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg) · [Política IGN](https://www.ign.es/web/ign/portal/politica-datos) · [Licencia](https://creativecommons.org/licenses/by/4.0/)

### M08 · 1981–86 · Vuelo Nacional · 1981–1986

- **Procedencia documentada** · IGN / CNIG · PNOA histórico · Nacional_1981-1986
- **Copia** · 4096 × 3072 px. Muestreo de 1 m/px. La consulta en la Alcazaba identifica la serie y el intervalo del vuelo. Falta la fecha exacta de cada fotograma.
- **Uso y derechos** · Vuelo Nacional · 1981–1986 · CC BY 4.0 scne.es · servicio IGN / CNIG · extracto WMS
- **Ajuste** · Rejilla oficial · error local sin verificar. Coordenadas del servicio WMS sin reajuste local. Falta una evaluación independiente del error absoluto en Badajoz. El tamaño del píxel indica el muestreo de la copia.
- [Vuelos en el punto](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=infoVuelos&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg&QUERY_LAYERS=infoVuelos&I=2370&J=1090&INFO_FORMAT=text/html&FEATURE_COUNT=30) · [Imagen WMS](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=Nacional_1981-1986&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg) · [Política IGN](https://www.ign.es/web/ign/portal/politica-datos) · [Licencia](https://creativecommons.org/licenses/by/4.0/)

### M09 · PNOA · PNOA de máxima actualidad

- **Procedencia documentada** · IGN / CNIG · OI.OrthoimageCoverage · OI.MosaicElement · consulta I 2370, J 1090
- **Copia** · 4096 × 3072 px + detalle. En el punto consultado junto a la Alcazaba se informa de junio de 2025 y 0,25 m. La copia general se sirve a 1 m/px. Entre Palmas y la Alcazaba hay un segundo recorte a 0,25 m/px. La fecha puede variar en el mosaico.
- **Uso y derechos** · PNOA MA · CC BY 4.0 scne.es · extractos WMS de IGN / CNIG
- **Ajuste** · Rejilla oficial · error local sin verificar. Coordenadas del servicio WMS sin reajuste local. Falta una evaluación independiente del error absoluto en Badajoz. El tamaño del píxel indica el muestreo de la copia.
- [Fecha en el punto](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=OI.MosaicElement&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg&QUERY_LAYERS=OI.MosaicElement&I=2370&J=1090&INFO_FORMAT=application/json&FEATURE_COUNT=30) · [Vista](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg) · [Detalle](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=675450,4305190,676474,4305958&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg) · [Política IGN](https://www.ign.es/web/ign/portal/politica-datos) · [Licencia](https://creativecommons.org/licenses/by/4.0/)


<a id="control"></a>
## 11. Cómo reproducir la comparación

**Sistema de referencia.** ETRS89 / UTM zona 29 norte, EPSG:25829. En las peticiones GetMap de las cinco vistas oficiales se usa la extensión oeste 673852, sur 4303684, este 677948 y norte 4306756, en metros. Se conservó la misma relación de aspecto. La cuadrícula de lectura mide 4096 × 3072 píxeles. El origen gráfico es el borde superior izquierdo. La columna u crece hacia el este y la fila v hacia el sur. Para convertir una posición gráfica en metros se suma u a 673852 y se resta v a 4306756. La hoja MTN se dibuja al doble del tamaño del recorte de 2048 × 1536. Esto no aumenta su precisión.

**Detalle.** En el recorte PNOA de 1024 × 768 m, desde (675450, 4305190) hasta (676474, 4305958), se pidieron 4096 × 3072 píxeles. Al ampliar se dibuja en (1598, 798) de la cuadrícula anterior. El enlace en línea de detalle solicita al WMS la ventana de 512 × 384 m alrededor del centro redondeado al metro y 2048 × 1536 píxeles de imagen. El segundo enlace consulta el mes y la resolución del servicio para la posición central. El contenido en línea puede cambiar. Se ha probado una petición de cada tipo.

**Comprobaciones del mosaico PNOA.** La consulta OI.MosaicElement devolvió junio de 2025 y 0,25 m en los puntos siguientes. Estos resultados no certifican el error posicional ni se extrapolan al resto del mosaico.

- [Junto a la Alcazaba](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=OI.MosaicElement&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg&QUERY_LAYERS=OI.MosaicElement&I=2370&J=1090&INFO_FORMAT=application/json&FEATURE_COUNT=30) · 2025-06 · 0,25 m.
- [Segunda muestra urbana](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=OI.MosaicElement&STYLES=&CRS=EPSG:25829&BBOX=673852,4303684,677948,4306756&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg&QUERY_LAYERS=OI.MosaicElement&I=2060&J=1460&INFO_FORMAT=application/json&FEATURE_COUNT=30) · 2025-06 · 0,25 m.
- [Zona de detalle](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=OI.MosaicElement&STYLES=&CRS=EPSG:25829&BBOX=675450,4305190,676474,4305958&WIDTH=4096&HEIGHT=3072&FORMAT=image/jpeg&QUERY_LAYERS=OI.MosaicElement&I=2345&J=1390&INFO_FORMAT=application/json&FEATURE_COUNT=30) · 2025-06 · 0,25 m.
- [Encuadre del Puente de Palmas](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=OI.MosaicElement&STYLES=&CRS=EPSG:25829&BBOX=675015,4305430,675975,4306150&WIDTH=1920&HEIGHT=1440&FORMAT=image/jpeg&QUERY_LAYERS=OI.MosaicElement&I=960&J=720&INFO_FORMAT=application/json&FEATURE_COUNT=30) · 2025-06 · 0,25 m.
- [Encuadre de Gévora](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=OI.MosaicElement&STYLES=&CRS=EPSG:25829&BBOX=678058,4309677,678858,4310277&WIDTH=1600&HEIGHT=1200&FORMAT=image/jpeg&QUERY_LAYERS=OI.MosaicElement&I=800&J=600&INFO_FORMAT=application/json&FEATURE_COUNT=30) · 2025-06 · 0,25 m.
- [Prueba de recorte desde el centro inicial](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=OI.MosaicElement&STYLES=&CRS=EPSG:25829&BBOX=675696,4305284,676208,4305668&WIDTH=2048&HEIGHT=1536&FORMAT=image/jpeg&QUERY_LAYERS=OI.MosaicElement&I=1024&J=768&INFO_FORMAT=application/json&FEATURE_COUNT=30) · 2025-06 · 0,25 m.

**Lectura de los planos de 1824 y 1873.** Se identificaron visualmente correspondencias sobre las copias de lectura. Tras una aproximación inicial se revisaron las posiciones por ventanas ampliadas y se redondeó el píxel de la copia histórica. Se ajustó por mínimos cuadrados una semejanza de cuatro parámetros por plano. El modelo solo permite traslación, giro y una escala constante. No se han rectificado deformaciones internas. La orientación de la hoja de archivo se puede consultar sin transformar.

En coordenadas gráficas con origen superior izquierdo, para el píxel (x, y) de la copia histórica se calcula u = a·x − b·y + c y v = b·x + a·y + d. El residuo radial es la distancia euclídea entre esa posición y la lectura manual en el PNOA. El error cuadrático medio radial es la raíz de la media de los residuos radiales al cuadrado. Las unidades resultantes son metros de cuadrícula.

Los cinco primeros puntos determinan el ajuste final. Los demás son comprobaciones exploratorias. Se usaron vistas preliminares del conjunto al seleccionar los hitos. Por tanto, la prueba no es ciega. La lectura de centros, esquinas y trazos tiene incertidumbre propia. Los nombres se emplean para localizar objetos y el identificador geométrico son sus coordenadas. El punto del anillo solo aproxima el centro de las estructuras en dos épocas. Las diferencias no permiten concluir que los elementos se hayan desplazado físicamente.

### 1824 · copia de lectura de 6400 × 5497 px

Parámetros reproducibles, con punto decimal en la notación de cálculo.

`a = 0.475278145808` · `b = 1.021774894532` · `c = 4050.063682450` · `d = -3254.927022775`

| Referencia visual | Uso | Plano x, y (px) | PNOA u, v (px) | Residuo (m) |
|---|---|---:|---:|---:|
| punta norte del fuerte de San Cristóbal | Ajuste | 2127, 3030 | 1941, 335 | 33,6 |
| eje de los dos torreones de la Puerta de Palmas | Ajuste | 2800, 3563 | 1741, 1276 | 23,5 |
| saliente noroeste de San Vicente | Ajuste | 2777, 3828 | 1470, 1417 | 18,9 |
| ángulo sur de San José | Ajuste | 3053, 3904 | 1550, 1714 | 38,4 |
| esquina sureste de Santa María | Ajuste | 3558, 3031 | 2618, 1859 | 46,0 |
| quiebro del muro norte de la Alcazaba | Comprobación | 2661, 2942 | 2327, 838 | 30,4 |
| centro aproximado del conjunto de la catedral | Comprobación | 3201, 3258 | 2274, 1517 | 56,8 |

**Ajuste** · 33,6 m en cinco puntos. **Comprobación** · 45,5 m en 2 puntos. Máxima diferencia observada en esa comprobación, 56,8 m.

### 1873 · copia de lectura de 4644 × 3877 px

Parámetros reproducibles, con punto decimal en la notación de cálculo.

`a = 0.944120611642` · `b = -0.190632365023` · `c = -134.361932288` · `d = 21.225890792`

| Referencia visual | Uso | Plano x, y (px) | PNOA u, v (px) | Residuo (m) |
|---|---|---:|---:|---:|
| punta norte del fuerte de San Cristóbal | Ajuste | 2063, 752 | 1941, 335 | 16,0 |
| eje de los dos torreones de la Puerta de Palmas | Ajuste | 1641, 1668 | 1741, 1276 | 10,8 |
| saliente noroeste de San Vicente | Ajuste | 1340, 1740 | 1470, 1417 | 11,3 |
| ángulo sur de San José | Ajuste | 1362, 2085 | 1550, 1714 | 16,1 |
| esquina sureste de Santa María | Ajuste | 2428, 2418 | 2618, 1859 | 17,8 |
| quiebro del muro norte de la Alcazaba | Comprobación | 2348, 1319 | 2327, 838 | 20,3 |
| centro aproximado del conjunto de la catedral | Comprobación | 2161, 2020 | 2274, 1517 | 17,0 |
| centro del patio cuadrado del antiguo Hospital | Comprobación | 2428, 1644 | 2454, 1113 | 17,5 |
| centro del anillo en el baluarte de San Roque | Comprobación | 2084, 2411 | 2292, 1895 | 5,3 |

**Ajuste** · 14,7 m en cinco puntos. **Comprobación** · 16,1 m en 4 puntos. Máxima diferencia observada en esa comprobación, 20,3 m.


**Lectura admisible.** Relaciones entre ciudad, río y defensas, continuidad aproximada de grandes formas y crecimiento por áreas. Al comparar dos planos antiguos se combina la incertidumbre de ambos. No usar para fijar la posición exacta de una brecha, una fachada o un solar. La diferencia máxima de la muestra no constituye una cota para todo el plano.

**Próxima comprobación geométrica.** Recoger una segunda serie de puntos estables, repartidos por sectores y por las dos orillas, con procedencia y fecha. Separar los puntos de prueba antes del ajuste. Conservar también los que dan peor resultado. Comparar métodos utilizando los mismos puntos y publicar los residuos por zona, además de los globales. Toda reconstrucción anterior a la cartografía disponible deberá distinguirse del documento de época.

<a id="imagenes"></a>
## 12. Imágenes añadidas a los relatos

Se mantienen los créditos de la sección 6. La foto de la muralla, ahora en el relato de 1169, solo ilustra el recinto actual. Todas las ampliaciones de encuadre se realizan en pantalla. El Atlas Miller es un recorte ya existente y no prueba qué mapas vieron los participantes en las juntas.

- **[Lápida atribuida a Sabur · autenticidad debatida](https://commons.wikimedia.org/wiki/File%3ALapida_del_hayib_Sapur_%2816502179436%29.jpg)** · Ángel M. Felicísimo · 29 de marzo de 2014 · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- **[Muralla de la Alcazaba](https://commons.wikimedia.org/wiki/File%3AAmurallado_de_la_Alcazaba%2C_Badajoz%2C_Espa%C3%B1a%2C_2020-07-22%2C_DD_34.jpg)** · Diego Delso · 22 de julio de 2020 · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- **[Las Molucas en el Atlas Miller](https://commons.wikimedia.org/wiki/File%3AAtlasMiller_BNF_Insulindia_Malucos.jpg)** · Bibliothèque nationale de France, Gallica, btv1b5901138r, vista 6. Recorte de Hispalois · hacia 1519 · Dominio público según la ficha de Wikimedia Commons. Revisar la copia antes de su difusión.
- **[El pabellón del Caya](https://commons.wikimedia.org/wiki/File%3APavilh%C3%A3o-ponte_no_Caia_para_a_Troca_das_Princesas%2C_1729_-_Biblioteca_P%C3%BAblica_Municipal_do_Porto%2C_Inv._G._%28I%29_-_14.png)** · Anónimo. Biblioteca Pública Municipal do Porto, Inv. G. (I) – 14, vía Museu Nacional dos Coches · 1729 · Dominio público según la ficha de Wikimedia Commons. Revisar la copia antes de su difusión.
- **[Puente de Palmas en el mosaico reciente](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=675015,4305430,675975,4306150&WIDTH=1920&HEIGHT=1440&FORMAT=image/jpeg)** · IGN / CNIG · PNOA MA · Junio de 2025 en el centro consultado · [CC BY 4.0 scne.es](https://creativecommons.org/licenses/by/4.0/)
- **[Gévora desde el aire](https://www.ign.es/wms/pnoa-historico?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=AMS_1956-1957&STYLES=&CRS=EPSG:25829&BBOX=678058,4309677,678858,4310277&WIDTH=1000&HEIGHT=750&FORMAT=image/jpeg)** · IGN / CNIG · Vuelo americano B · 1956–1957 · [CC BY 4.0 scne.es](https://creativecommons.org/licenses/by/4.0/)
- **[Gévora en el mismo encuadre](https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:25829&BBOX=678058,4309677,678858,4310277&WIDTH=1600&HEIGHT=1200&FORMAT=image/jpeg)** · IGN / CNIG · PNOA MA · Junio de 2025 en el centro consultado · [CC BY 4.0 scne.es](https://creativecommons.org/licenses/by/4.0/)

## 13. Identificación de las copias de lectura

El identificador SHA-256 permite reconocer qué imagen se usó al calcular las posiciones. Las dimensiones de las copias reducidas importan al repetir el cálculo. Aplicar los mismos píxeles al TIFF de Vincennes sin cambiar de escala daría un resultado erróneo.

| Copia | Identificador SHA-256 del archivo de imagen incorporado |
|---|---|
| c. 1645 | `b34d045854eef3c02593e0b6513dfee0d1036ab63c3b27fb9673847614977dc7` |
| 1812 | `4429bb1cfda3b1231cd1d4aadcd807828d7c4a7c1103b50578ef4bd975bc3486` |
| 1824 | `99d2acbf364c41895fa1ba593a38fb1e52bcb1530eab0badb452847b603d1ca2` |
| 1873 | `f30e4ee7f67e8b4867bd9c3d0746768221dbe6f5dbc0bd5be9484fc33ac78c2f` |
| 1941 | `dcd37e89ff489cf6dfeb73bb577a381708f9a96618b929b7339ebfddd01a0e59` |
| 1945–46 | `3472f33649e37a274919fffeb54db08cb8518079f41ae8087b0d1bedb21b51e4` |
| 1956–57 | `49a1ee41ee419723135b61e3c9d83524dfcdbe8cab134b0ab2680e1d9e2c9cce` |
| 1981–86 | `2f285b9cccbcd07a91671c812c62d693cb491676d29f25b9d946724a7df9f498` |
| PNOA | `34e0d7e204561facd6ade5df27b7e625a3848991a0e79304b85ec1941294c2f2` |
| Detalle PNOA | `ef4db12c6702aa1fbd239e341246a3e5243f27e48234acaff2c4ad03000d5e06` |

## 14. Estado editorial

Los dos cuadernos HTML se pueden abrir por separado, sin subirlos a un servidor. El enlace del libro al atlas requiere que ambos estén en la misma carpeta y conserven sus nombres. En el lector, la búsqueda por «Puerta de Palmas» lleva a la entrada de lugar y al relato de la riada. Desde el explorador se filtra la era asociada. En el atlas, las vistas con mejor detalle y las fichas de catálogo externas necesitan internet únicamente cuando se abre su enlace.

**Pendiente de veredicto** · utilidad de la cortina y la opacidad, lectura de las incertidumbres y tono de los seis relatos nuevos. Los derechos se han revisado para la investigación. Cualquier uso público de las copias de Estocolmo, Vincennes e IGME queda pendiente de aclaración o de una reproducción apta para ese uso.

Para cada consulta posterior se conservará el identificador correspondiente y se anotarán el archivo, la signatura, las páginas o la ventana consultada, el resultado y el bloqueo restante.

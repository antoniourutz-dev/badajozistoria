# Las Casas Coloradas desde la plaza

## Alcance del piloto

La v17 incorpora cuatro fotografías de Diego Delso, del 22 de julio de 2020, tres alzados rectificados y una nube dispersa de pares. Se separan las observaciones, la representación arquitectónica y la interpretación histórica. Fecha de revisión del piloto, 30 de diciembre de 2026.

- [DD 31](https://commons.wikimedia.org/wiki/File:Plaza_Alta,_Badajoz,_Espa%C3%B1a,_2020-07-22,_DD_31.jpg), vista bajo los soportales. Se utiliza para el frente del fondo y las coincidencias en ambos planos.
- [DD 35](https://commons.wikimedia.org/wiki/File:Plaza_Alta,_Badajoz,_Espa%C3%B1a,_2020-07-22,_DD_35.jpg), vista elevada. Permite cotejar la esquina, contar los arcos y leer el remate escalonado del lateral.
- [DD 49](https://commons.wikimedia.org/wiki/File:Casas_Coloradas,_Plaza_Alta,_Badajoz,_Espa%C3%B1a,_2020-07-22,_DD_49.jpg), encuentro con el paño claro. Se usa una rectificación plana de ese tramo. No interviene en la triangulación.
- [DD 50](https://commons.wikimedia.org/wiki/File:Casas_Coloradas,_Plaza_Alta,_Badajoz,_Espa%C3%B1a,_2020-07-22,_DD_50.jpg), vista de la esquina de los dos frentes rojos. Permite recuperar la zona tapada por una farola en DD 31 y aporta otro punto de vista al cálculo de los pares.

**Derechos.** © Diego Delso, [delso.photo](https://delso.photo/), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Recorte, corrección de perspectiva, combinación local de dos tomas, igualación de ganancia, conversión y adaptación al visor por Badajozistoria. Los tres archivos plaza17-*.webp, las observaciones y la nube derivadas, y la adaptación de los frentes fotográficos en plaza17.js se ofrecen bajo la misma licencia, con atribución. No se asigna esta licencia al resto de las fuentes.

## Ficha de observaciones

| Afirmación | Grado | Evidencia y límites |
|---|---|---|
| El frente de la plaza que se ve al fondo en DD 31 presenta diez vanos en la planta de soportales. | Documentado en imagen | Recuento visual de DD 31, contrastado con DD 49 y DD 50. Solo se describe la imagen de 2020. |
| En DD 35 se distinguen once arcos en el lateral que vuelve hacia el fotógrafo y dos descensos en el remate. | Documentado en imagen | Recuento y lectura de la silueta en DD 35, con contraste parcial de DD 50. |
| Los paños comparten motivos y huecos identificables en fotos distintas. | Documentado en imagen | Ver correspondencias, revisión del encaje y fotografías originales. Cada asociación automática es candidata a revisión. |

Las profundidades de los huecos, el diseño de las puertas del fondo, la sección de los soportales, las pendientes de las cubiertas y la continuidad en las zonas ocultas son interpretación gráfica. El cuerpo 60329 cuenta con un sondeo previo de 15,2 m y una mediana de 14,0 m de la malla del IGN. La comparación se conserva en data/casco.csv, sin promediar ni identificar una de las dos cotas con el alero. El visor mantiene la escala previa de la maqueta para esos paramentos y desplaza sus divisiones internas según la imagen. Se puede desactivar la maqueta de la plaza y consultar los cuerpos con Evidencia.

## Registro de cálculo

El ensayo inicial de orientación automática de fotografías de archivo produjo parámetros de cámara inestables. La solución libre se descartó aunque su error interno era bajo. Se adoptó un ajuste proyectivo basado en dos paños y la esquina común. Se parte de las verticales ya corregidas en las fotografías publicadas. El sistema local tiene el origen en la esquina junto a la cornisa, con los ejes laterales sobre ambos paños y el eje vertical hacia abajo. Las magnitudes de trabajo fijan una representación relativa. La nube no está georreferenciada y carece de escala métrica independiente.

1. Se identificaron en las vistas publicadas las líneas de cornisa, el límite inferior del primer piso y el encuentro entre paños. Los puntos iniciales y los parámetros de normalización están en [plaza.py](../fotogrametria/plaza.py). Se fijó un plano de referencia por fachada en DD 31 y DD 35.
2. En los alzados provisionales se extrajeron descriptores SIFT normalizados por la raíz cuadrada de la distribución. Se exigió correspondencia recíproca, proximidad aproximada y separación entre observaciones nuevas. Los motivos repetidos pueden causar asociaciones erróneas.
3. De 2189 pares candidatos, se reservó uno de cada cinco antes de refinar las proyecciones. Los 438 pares de reserva proceden de las mismas vistas y comparten el preajuste de planos. Son una comprobación interna. Falta contraste mediante puntos de control medidos sobre el terreno.
4. Se ajustaron los parámetros libres de proyección con pérdida robusta y restricciones progresivas. Se trianguló cada par de manera independiente. El error informado para cada par es el máximo de los dos residuos euclídeos, reescalado a imágenes de 2360 píxeles de ancho. En la reserva, antes del filtro final, la mediana fue 0,551 px y el percentil 90 fue 6,847 px. La cola de errores desaconseja deducir precisión topográfica.
5. Se visualizan 1857 pares, con umbral de dos píxeles y distancia al plano de hasta 0,55 unidades relativas. Varios pares pueden corresponder al mismo detalle. Los puntos dispersos no se han convertido en una malla densa. La cara visible de la maqueta combina las texturas rectificadas con geometría arquitectónica interpretativa.
6. La oclusión de DD 31 se resolvió mediante una homografía local DD 31 → DD 50 estimada por correspondencias en el entorno. En el ensayo del registro se aceptaron 609 de 661 candidatos locales con MAGSAC y umbral de tres píxeles de la copia de trabajo. Se conserva la matriz en el código. Los fondos que quedan tras los paramentos siguen pendientes de captura.

Para reproducir el cálculo, coloca los cuatro originales como DD31.jpg, DD35.jpg, DD49.jpg y DD50.jpg en un directorio externo. El programa comprueba sus huellas SHA-256. Se usaron NumPy 2.3.5, OpenCV 5.1.0 y SciPy 1.17.0.

```sh
python3 fotogrametria/plaza.py /ruta/originales /ruta/salida
```

En [nube17.json](../web/nube17.json) se incluyen las observaciones, las matrices, los errores de reserva y los pares filtrados. Las fotos se indexan desde cero en el orden de dd. Cada ajuste de imagen contiene el ancho de trabajo seguido del desplazamiento de su origen en x e y. Hay que sumar los desplazamientos antes de volver a la imagen completa. Los planos 0 y 2 corresponden al frente y al lateral.

## Calle a calle

Cada parada selecciona el tramo más largo entre los frentes elegibles de un edificio sobre el eje del recorrido. Los edificios de esquina pueden aparecer en dos calles. El lado se calcula en el sentido del paseo. La longitud describe un segmento de la huella simplificada. La posición longitudinal y la relación con el eje de OpenStreetMap son aproximadas. El código interno se distingue del número de portal. Una fecha catastral no prueba la edad de la fachada.

| Tramo | Paradas | Fuente |
|---|---:|---|
| San Juan | 39 | Catastro transformado y ejes de OpenStreetMap |
| Moreno Zancudo | 21 | Catastro transformado y ejes de OpenStreetMap |
| Menacho | 37 | Catastro transformado y ejes de OpenStreetMap |
| Montesinos | 13 | Catastro transformado y ejes de OpenStreetMap |
| Vasco Núñez | 4 | Catastro transformado y ejes de OpenStreetMap |

Se conserva el método de altura de cada cuerpo y la posibilidad de consultar los vuelos. Las plantas y la huella catastrales no certifican el ritmo de ventanas ni los locales comerciales. [Bases, licencias y alcance](creditos.md).

## Movimiento

Las mangas, el torso y las perneras se deforman en coordenadas locales según el avance, la torsión y la flexión articular. El cálculo parte de la geometría de referencia en cada fotograma. No se ha simulado físicamente el patrón de confección. La captura humana es la misma que en la v16.

La cigüeña blanca tiene controles de batido, planeo y viraje. Se animan la flexión del ala, la rotación distal, la apertura de las plumas de la cola y la compensación de la cabeza. Modelo interpretativo con referencias de [Naturalis](https://birds-europe.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?id=130389) y [SEO/BirdLife](https://www.seo.org/boletin/seguimiento/migracion/05_ciguena_blanca/pdf/Migra_5_Ciguena_blanca_HR.pdf). El ritmo, los ángulos y las longitudes del modelo no son medidas de un animal ni una captura de movimiento aviar.

## Huecos abiertos

- **H71**. La Plaza Alta cuenta ahora con restitución parcial de archivo. Faltan calibración física, fachadas sin oclusiones, escala y controles independientes, además de observaciones de los soportales y traseras. [Registro por fotografía](fotografias-v17.csv) con archivo, identificador y bloqueo. Incluye los originales cuya descarga devolvió HTTP 429 y las entradas de la categoría de Commons aún sin examinar.
- **H71.1**. La textura del paño claro procede de una sola vista rectificada. Faltan correspondencias contrastadas desde otras posiciones.
- **H71.2**. La pertenencia de cada hueco a una fase histórica concreta y las reformas sucesivas quedan pendientes de documentación específica. Las fotografías de 2020 no se proyectan en épocas anteriores.
- **H71.3**. Los recorridos no constituyen un inventario de portales. Falta cotejar los alzados individuales con fotografías, planos y expedientes de obra. No se afirma que la cobertura fotogramétrica alcance las cinco calles.

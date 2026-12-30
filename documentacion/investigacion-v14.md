# La torre, la lámpara y las dos plazas

30 de diciembre de 2026 · [Leer y explorar](https://badajozistoria.vercel.app/catedral.html) · [Edificio en 3D](https://badajozistoria.vercel.app/?lugar=catedral) · [Registro anterior](investigacion-v13.md)

La lectura de San Juan añade 27 fichas al [índice de 145](https://badajozistoria.vercel.app/historia.html#fuentes). Cada ficha identifica la publicación, el pasaje utilizado y el grado de evidencia. La bibliografía que cita documentos inéditos permite localizar los originales. La dejamos como cita indirecta hasta verlos.

- [N01 a N12](https://badajozistoria.vercel.app/historia.html#N01) recorren el templo por sus ventanas, escudos, puertas y mobiliario. El Cabildo, la Archidiócesis, la ficha municipal y la publicación de Román Hernández Nieves aportan las referencias.
- [N13 a N19](https://badajozistoria.vercel.app/historia.html#N13) siguen la araña desde el Congreso hasta el crucero. La equivalencia de los nombres de las plazas se apoya en el facsímil de Tirso Lozano Rubio, tomo II, pp. 281–282. Una tabla de nombres de 1930 no permite fechar el acuerdo municipal.
- [N20 a N27](https://badajozistoria.vercel.app/historia.html#N20) siguen la mudanza de las Descalzas. El plano estudiado por Carlos y Rocío Sánchez Rubio y el artículo de Fernando Marcos Álvarez permiten separar la orden, el traslado, el inventario, el pliego de obra, la tasación y la escritura. Los dos nuevos paseos transcurren por los espacios actuales. No se asigna a un solar de hoy el perímetro exacto de una casa de 1674.

La fotografía de [Carlos Teixidor Cadenas, 30 de marzo de 2025](https://commons.wikimedia.org/wiki/File:Crucero_con_l%C3%A1mpara_de_ara%C3%B1a._Catedral_de_Badajoz._Espa%C3%B1a._Spain.jpg) se reproduce a 960 × 720 con crédito y [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Solo acredita el estado visible en el momento de la toma.

## Discrepancias abiertas

| Clave | Qué hemos leído | Qué falta |
|---|---|---|
| [D14-01](https://badajozistoria.vercel.app/historia.html#N01) | El Cabildo publica 40 m en la presentación y más de 40 en la cronología. El Ayuntamiento da 41 m. La última cifra es compatible con la segunda descripción. | Precisar los dos extremos de medida y el redondeo. La escena permite probar 40 y 41 m. Se abre con la cifra municipal. |
| [D14-02](https://badajozistoria.vercel.app/historia.html#N14) | La ficha del Congreso fecha el acuerdo el 14 de julio de 1878. Abraham Rubio Celada, p. 150, remite al 14 de abril. | Cotejar las dos fechas en las actas de Gobierno Interior y distinguir petición y acuerdo. |
| [D14-03](https://badajozistoria.vercel.app/historia.html#N17) | La petición descrita por el Congreso da por instalada la pieza en Madrid. El pie de la fotografía de 2025 atribuye al peso que nunca se instalara allí. | La descripción parlamentaria tiene mayor peso documental. Falta examinar los expedientes de instalación y desmontaje. |

## De las cotas al modelo

[Datos de entrada y huella digital](../analisis/cruzar.py) · [Cálculo](../analisis/catedral.py) · [Resultados](../web/cotas14.json) · [Lectura de las medidas](https://badajozistoria.vercel.app/catedral.html#medir)

En el cuerpo 58239 del edificio 14297 se respeta el contorno transformado y su patio. El MDS normalizado de edificación de IGN/CNIG a 2,5 m aporta 580 centros interiores, de los que 553 tienen altura positiva. Se reservan para la cubierta 467 entre 8 y 20 m, fuera de la zona de torre y al menos a 1,25 m del perímetro y del hueco. Se interpolan los cuatro vecinos más próximos con pesos inversamente proporcionales al cuadrado de la distancia.

Al retirar cada muestra por turno y estimarla con las restantes, el error absoluto medio interno es 0,50 m y el percentil 90 es 1,06 m. La distancia máxima de un vértice a su muestra más próxima es 8,20 m. Las cifras describen la interpolación dentro de la misma malla. La exactitud frente a un levantamiento independiente sigue sin determinar.

La zona interpretada para la torre mide 11 × 10,8 m. El máximo de sus 20 celdas positivas es 33 m. Hay tres centros altos en el entorno exterior, uno de 39 m. Se conservan por separado y sin desplazarlos. La torre se modela a partir de las fuentes publicadas. Almenas, vanos y decoración son aproximaciones. El botón de mediciones muestra los 553 puntos positivos del contorno y los tres exteriores. Los edificios y los puntos actuales se ocultan al cambiar de era.

## Registro vivo

| Clave | Archivo o publicación y referencia | Límite de consulta |
|---|---|---|
| H94 | Cabildo y archivo técnico municipal. Torre de San Juan, levantamiento de restauración y alzados acotados, sin signatura confirmada | Faltan extremos de cota, banco de nivel, fecha y derechos. No se localizó el plano acotado en acceso abierto. |
| H95 | Campaners, [texto 1562](https://campaners.com/php/textos.php?text=1562) de Cristino Portalo Tena, [reloj 83](https://www.campaners.com/php/fotos_rellotge.php?numer=83), campanas [6015](https://campaners.com/php/campana1.php?numer=6015) y [6016](https://campaners.com/php/campana1.php?numer=6016) | HTTP 503. Sin confirmar estado, dimensiones, inscripciones y secuencia de relojes. |
| H96 | Archivo del Congreso de los Diputados, Gobierno Interior. Actas del 14 de abril y [14 de julio de 1878](https://www.congreso.es/docu/PHist/docs/05rest/ComisionGI14_07_1878.pdf) | La cita de abril procede del estudio. Para julio se identificó un PDF de dos páginas pero no se pudo leer el facsímil. |
| H97 | Archivo del Congreso de los Diputados, [A-02-000023-0025](https://www.congreso.es/docu/PHist/docs/05rest/A-02-000023-0025.pdf) y [A-02-000022-0065-0001](https://www.congreso.es/docu/PHist/docs/05rest/A-02-000022-0065-0001.pdf). Gobierno Interior, 1862–1876 | El primer PDF identifica siete páginas sin texto accesible. Acceso directo HTTP 403. Pendientes las cartas, recibo, solicitud de Santiago y documentos de instalación y desmontaje. |
| H98 | Archivo Municipal de Badajoz, acuerdos del pleno y callejero, 1878–1879. Contaduría del Cabildo, tablas de equivalencias y libros parroquiales mencionados por Tirso Lozano, pp. 281–282. Signaturas por identificar | Falta confrontar nombre, fecha y motivo de la dedicatoria de la plaza. |
| H99 | Archivo Municipal de Badajoz, libros de actas 14, ff. 83, 137v, 182v y 183, 15, ff. 132v, 133 y 135, 17, ff. 42v, 44v, 45 y 141v, 18, ff. 140 y 141v, 21, f. 98v | Referencias indirectas de Marcos Álvarez, notas 22, 24, 25 y 28. Pendientes los originales sobre mudanza, inventario, tasación y pleito. |
| H100 | Archivo conventual ACNSM, cuaderno «Autos sobre el traslado» y carpeta «Historial». ADB, leg. 10. ADPB, legs. 17 y 18. Escritura de Nicolás Vázquez Ruano de 11 de septiembre de 1696 | Localizadores según las notas 22–27 de Marcos Álvarez. Pendientes cotejo de las siglas y signaturas actuales, original de la escritura y pliego de 1675. |
| H101 | Archivo de la Catedral, documentación de obras y reloj, noticia de 1715, instalación e iluminación de la lámpara en 1879. Sin signatura confirmada | Faltan libros de fábrica, actas y corroboración de fechas con prensa local. |

H93 pasa a 29 entradas de lugar, 16 de ellas con acceso a escena. Se mantienen los pendientes anteriores, incluida la delimitación de los espacios representados. Agosto de 1936 continúa reservado.

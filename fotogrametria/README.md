# Control de fotogrametría

## Edición v17

[Restitución parcial de la Plaza Alta, atribuciones y límites](../documentacion/registro-v17.md). La serie de Diego Delso de 2020 se amplía con DD 31 y DD 35. Las fotografías, sus derivados, la adaptación de los frentes y la nube de puntos se ofrecen con atribución a Diego Delso, delso.photo, y Badajozistoria bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). El registro mantiene abierto H71.

## Antecedentes


Los dos originales de Diego Delso, DD 49 y DD 50, se conservan con sus créditos. Los resultados del ensayo previo en la Plaza Alta son 123 parejas candidatas, seis compatibles con una homografía y 34 con una geometría epipolar estimada. No acreditan una dimensión sobre el terreno.

La revisión local de fotos del visor comprueba lectura, tamaños y duplicados exactos mediante SHA-256. No estima poses ni guarda imágenes. No se debe incorporar material sin permiso o con personas identificables sin resolver sus derechos.

## Intersección de rayos

El módulo de Python requiere NumPy. Se parte de cámaras orientadas y píxeles corregidos de distorsión. Se solicita un marco común en metros y una referencia vertical identificada. Para cada cámara se declaran procedencia, derechos, centro, calibración K y matriz R de mundo a cámara con eje óptico +Z, X a la derecha e Y hacia abajo.

El programa obtiene la intersección por mínimos cuadrados, informa del mayor ángulo útil entre rayos, da los residuos de reproyección por cámara y calcula la distancia a un control independiente si se suministra. Rechaza sistemas degenerados, puntos tras la cámara y observaciones de una sola estación. No clasifica automáticamente un resultado como levantamiento verificado. La calidad depende de la calibración, la distribución de los puntos y el control externo.

```sh
python3 fotogrametria/triangular.py privado/entrada.json > privado/control.json
```

El [ensayo](../pruebas/geometria.py) muestra la estructura de entrada. Las observaciones de ensayo son ficticias, aisladas de los datos urbanos. La herramienta resuelve puntos sueltos. Quedan fuera el ajuste de haces, la reconstrucción densa y la generación automática de malla.

## Qué falta en la plaza

Una campaña con cobertura de fachadas completas, series oblicuas y frontales, control de escala, puntos de comprobación que no intervengan en el ajuste, permiso de reproducción y registro de fecha y autor. Se deben documentar las oclusiones bajo los arcos. Las partes no visibles se conservan sin medir. Antes de incorporar una fase histórica, se debe fechar el elemento en una fuente independiente.

#!/bin/bash
# Conversión local a WebP de los canales de material. ImageMagick 7.
set -eu
destino="$(cd "$(dirname "$0")"/../web && pwd)"
cd "$1"
for par in pav:768 teja:512 walls:512 tela:384 piel:384 baldosa:512; do
    alias="${par%:*}"
    ancho="${par#*:}"
    for grupo in Diffuse:d nor_gl:n arm:r; do
        original="$alias"_"${grupo%:*}".jpg
        salida="$destino/$alias-16${grupo#*:}.webp"
        magick "$original" -resize "${ancho}x${ancho}!" -strip -quality 83 "$salida"
    done
done
# Solo la región facial del material. Las islas UV que quedan fuera usan color de vértice.
magick piel.png -crop 768x1456+1280+320 +repage -strip -quality 91 "$destino/rostro16.webp"

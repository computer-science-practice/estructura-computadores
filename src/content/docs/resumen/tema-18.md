---
title: 'Tema 18. La caché: dónde se guarda cada bloque'
description: Resumen del tema 18 de Estructura de Computadores para repasar.
sidebar:
  label: '18. La caché: dónde se guarda cada bloque'
  order: 18
---

## Buscar en la caché

- [[bloque-y-linea|Líneas]] = tamaño de la caché / tamaño del bloque. [[acierto-y-fallo|Acierto o fallo]].
- [[numero-de-bloque|Número de bloque]] = dirección / tamaño del bloque; el resto es el desplazamiento.
- [[correspondencia-directa|Línea]] = bloque mod líneas. [[etiqueta|Etiqueta]] = bloque / líneas.
- [[campos-de-la-direccion|En binario]]: etiqueta, línea y desplazamiento, de izquierda a derecha.
- [[buscar-en-la-cache|Acierto]] si [[bit-de-validez|V]] es 1 y la etiqueta coincide. [[tamano-real|Las etiquetas también ocupan]].
- [[dos-caches|L1]]: una de instrucciones y otra de datos.

## Dónde puede ir un bloque

- [[correspondencia-directa|Directa]]: un sitio. Puede haber [[conflicto|conflictos]].
- [[asociativa-por-conjuntos|Por conjuntos]]: conjunto = bloque mod conjuntos, en cualquiera de sus vías.
- [[totalmente-asociativa|Totalmente asociativa]]: en cualquier línea.
- [[mas-vias|El doble de vías]]: un bit menos de conjunto y uno más de etiqueta.
- [[recorrer-por-filas|Las matrices de C, por filas]], sobre todo [[cuando-cabe-todo|si no caben enteras]].

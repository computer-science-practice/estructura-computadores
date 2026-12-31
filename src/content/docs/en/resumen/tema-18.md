---
title: 'Topic 18. The cache: where each block is stored'
description: Summary of Computer Organisation topic 18 for revision.
sidebar:
  label: '18. The cache: where each block is stored'
  order: 18
---

## Looking up in the cache

- [[bloque-y-linea|Lines]] = cache size / block size. [[acierto-y-fallo|Hit or miss]].
- [[numero-de-bloque|Block number]] = address / block size; the remainder is the offset.
- [[correspondencia-directa|Line]] = block mod lines. [[etiqueta|Tag]] = block / lines.
- [[campos-de-la-direccion|In binary]]: tag, line and offset, from left to right.
- [[buscar-en-la-cache|Hit]] if [[bit-de-validez|V]] is 1 and the tag matches. [[tamano-real|Tags take up room too]].
- [[dos-caches|L1]]: one for instructions and one for data.

## Where a block can go

- [[correspondencia-directa|Direct-mapped]]: one place. There may be [[conflicto|conflicts]].
- [[asociativa-por-conjuntos|Set-associative]]: set = block mod sets, in any of its ways.
- [[totalmente-asociativa|Fully associative]]: in any line.
- [[mas-vias|Twice the ways]]: one set bit fewer and one tag bit more.
- [[recorrer-por-filas|C matrices, by rows]], above all [[cuando-cabe-todo|if they do not fit whole]].

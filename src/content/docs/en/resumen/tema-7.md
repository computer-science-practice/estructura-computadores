---
title: 'Topic 7. Arrays, matrices and structures'
description: Summary of Computer Organisation topic 7 for revision.
sidebar:
  label: '7. Arrays, matrices and structures'
  order: 7
---

## Arrays

- [[direccion-de-un-elemento|Element i]]: start + i × size, without checking limits.
- [[recorrer-con-indice|With an index]], `[v + rcx*4]`, or [[recorrer-con-puntero|with a pointer]], adding the size up to the end address.
- [[recorrer-un-texto|Texts]]: up to the 0 byte.

## Matrices

- [[matriz-por-filas|By rows]]. [[direccion-en-una-matriz|Row f, column c]]: start + (f × columns + c) × size.
- [[pasos-en-una-matriz|Steps]]: column, 1; row, columns; diagonal, columns + 1.
- [[recorrer-una-matriz|Going through all of it]]: a single loop, or columns on the inside.

## Structures

- [[campos-de-una-estructura|Fields]]: fixed offsets. [[alineacion|Aligned]]: address a multiple of the size.
- [[relleno-de-una-estructura|Padding]] between fields and at the end. From largest to smallest, the least.
- [[vector-de-estructuras|Array of structures]]: `imul` or a pointer. [[vector-de-punteros|Array of pointers]]: two reads.

---
title: 'Tema 7. Vectores, matrices y estructuras'
description: Resumen del tema 7 de Estructura de Computadores para repasar.
sidebar:
  label: '7. Vectores, matrices y estructuras'
  order: 7
---

## Vectores

- [[direccion-de-un-elemento|El elemento i]]: principio + i × tamaño, sin comprobar límites.
- [[recorrer-con-indice|Con índice]], `[v + rcx*4]`, o [[recorrer-con-puntero|con puntero]], sumando el tamaño hasta la dirección final.
- [[recorrer-un-texto|Textos]]: hasta el byte 0.

## Matrices

- [[matriz-por-filas|Por filas]]. [[direccion-en-una-matriz|Fila f, columna c]]: principio + (f × columnas + c) × tamaño.
- [[pasos-en-una-matriz|Pasos]]: columna, 1; fila, columnas; diagonal, columnas + 1.
- [[recorrer-una-matriz|Recorrerla entera]]: un solo bucle, o las columnas por dentro.

## Estructuras

- [[campos-de-una-estructura|Campos]]: desplazamientos fijos. [[alineacion|Alineado]]: dirección múltiplo del tamaño.
- [[relleno-de-una-estructura|Relleno]] entre campos y al final. De mayor a menor, el mínimo.
- [[vector-de-estructuras|Vector de estructuras]]: `imul` o puntero. [[vector-de-punteros|Vector de punteros]]: dos lecturas.

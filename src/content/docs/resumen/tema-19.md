---
title: 'Tema 19. La caché: reemplazo, escritura y rendimiento'
description: Resumen del tema 19 de Estructura de Computadores para repasar.
sidebar:
  label: '19. La caché: reemplazo, escritura y rendimiento'
  order: 19
---

## Reemplazo y escritura

- [[hay-que-elegir|Solo se elige víctima]] con varias vías y el conjunto lleno.
- [[lru|LRU]]: el que lleva más sin usarse. [[fifo-y-al-azar|FIFO]]: el que entró antes. [[lru-y-los-bucles|Un bucle que no cabe por uno falla siempre con LRU]].
- [[escritura-inmediata|Inmediata]]: caché y memoria a la vez. [[escritura-posterior|Posterior]]: memoria al echar el bloque, si está sucio.
- [[escribir-al-fallar|Con reserva]] se trae el bloque; sin reserva, no.

## Rendimiento

- [[tiempo-medio-de-acceso|Tiempo medio]] = acierto + tasa de fallos × penalización.
- [[varios-niveles|Con L2]], la penalización de la L1 es el tiempo medio de la L2.
- [[cpi-con-cache|CPI]] = CPI sin fallos + fallos por instrucción × penalización.
- [[acelerar-solo-el-procesador|Doblar la frecuencia no dobla la velocidad]].
- [[tres-clases-de-fallos|Fallos]] obligatorios, de capacidad y de conflicto. [[cambiar-la-cache|Cada cambio mejora unos]].
- [[cambiar-el-programa|Que el bucle de dentro avance por filas]]. [[trabajar-por-trozos|Trabajar por trozos que quepan]]. [[precarga|La precarga ayuda con los vectores]].

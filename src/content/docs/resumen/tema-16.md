---
title: 'Tema 16. Los riesgos de la segmentación'
description: Resumen del tema 16 de Estructura de Computadores para repasar.
sidebar:
  label: '16. Los riesgos de la segmentación'
  order: 16
---

## Riesgos

- [[riesgos|Tres]]: estructural, de datos y de control.
- [[riesgo-estructural|Estructural]]: repetir la pieza. Los registros se escriben en la primera mitad del ciclo y se leen en la segunda.

## Datos

- [[dependencias|Dependencia]]: leer lo que escribe otra anterior.
- [[esperar|Esperar]]: 2 ciclos a distancia 1 y 1 a distancia 2. [[adelantar|Adelantar]]: ninguno.
- [[usar-lo-recien-cargado|`lw` y usarlo detrás]]: 1 ciclo, aunque se adelante. Se evita [[reordenar|reordenando]].

## Saltos

- [[riesgo-de-control|Decidir en EX]]: 2 ciclos si salta. [[decidir-antes|En ID]], 1.
- [[prediccion-fija|Fija]]: hacia atrás, sí. [[prediccion-con-un-bit|Un bit]]: dos fallos por bucle. [[prediccion-con-dos-bits|Dos bits]]: uno.
- [[adonde-salta|Tabla de destinos]].

## Coste

- [[cpi-con-esperas|CPI]] = 1 + esperas de datos + esperas de saltos.
- [[saltos-imprevisibles|Un salto al azar]] se falla la mitad: `cmov`.

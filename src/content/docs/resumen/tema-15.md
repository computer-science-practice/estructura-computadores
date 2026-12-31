---
title: 'Tema 15. Segmentación'
description: Resumen del tema 15 de Estructura de Computadores para repasar.
sidebar:
  label: '15. Segmentación'
  order: 15
---

## La idea

- [[segmentacion|Segmentar]]: empezar una instrucción en cada ciclo. [[ni-un-ciclo-menos|No baja la latencia]], sube la productividad.
- [[las-cinco-etapas|IF, ID, EX, MEM y WB]]. [[todas-las-etapas|Todas pasan por todas]].
- [[diagrama-de-etapas|Diagrama]]: filas, instrucciones; columnas, ciclos.
- [[registros-de-segmentacion|Registros]] IF/ID, ID/EX, EX/MEM y MEM/WB: [[lo-que-viaja|datos, señales y `rd`]].

## Cuentas

- [[ciclos-segmentado|Ciclos]] = k + (n − 1). CPI ideal, 1.
- [[ciclo-segmentado|Ciclo]] = etapa más lenta + registro.
- [[aceleracion-de-la-segmentacion|Aceleración]] = sin segmentar / segmentado. Máximo, k.
- [[equilibrar-las-etapas|Partir la etapa más lenta]]. [[mas-etapas|Más etapas no siempre es mejor]].
- [[facil-de-segmentar|RISC-V]] es fácil de segmentar; x86-64, no.
- [[la-cadena-perfecta-no-existe|Las instrucciones se estorban]]: tema 16.

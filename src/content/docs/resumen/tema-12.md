---
title: 'Tema 12. El camino de datos'
description: Resumen del tema 12 de Estructura de Computadores para repasar.
sidebar:
  label: '12. El camino de datos'
  order: 12
---

## Las piezas

- [[camino-de-datos|Camino de datos]]: por donde pasan los datos. El control decide.
- [[contador-y-sumador|PC]] y PC + 4 · [[banco-de-registros|registros]]: dos lecturas y una escritura, al final del ciclo.
- [[generador-de-inmediatos|Inmediatos]]: saca la constante y la amplía · [[alu-del-camino|ALU]]: cuentas, direcciones y comparar.
- [[dos-memorias|Dos memorias]]: en un ciclo se leen instrucción y dato.

## Señales

- [[multiplexores-del-camino|Multiplexores]]: `ALUSrc`, `MemToReg`, `PCSrc`. [[senales-del-camino|Las demás]]: `RegWrite`, `MemRead`, `MemWrite`, `Branch`.
- `PCSrc` = `Branch` y cero. [[piezas-que-trabajan-de-mas|Lo que no se guarda no estorba]].

## Recorridos

- [[recorrido-de-add|`add`]] no usa datos · [[recorrido-de-lw|`lw`]] pasa por todo · [[recorrido-de-sw|`sw`]] no escribe en registros · [[recorrido-de-beq|`beq`]] resta y calcula PC + k.

## Tiempo

- [[camino-critico|Un ciclo]]: dura lo que la más lenta. [[mejorar-el-camino-critico|Solo ayuda acelerar ese camino]].
- [[varios-ciclos|Varios ciclos]]: `lw` 5, `add` y `sw` 4, `beq` 3. Con [[registros-intermedios|registros intermedios]]. [[uno-o-varios-ciclos|No siempre compensa]].

---
title: 'Topic 12. The datapath'
description: Summary of Computer Organisation topic 12 for revision.
sidebar:
  label: '12. The datapath'
  order: 12
---

## The pieces

- [[camino-de-datos|Data path]]: where the data goes through. The control decides.
- [[contador-y-sumador|PC]] and PC + 4 · [[banco-de-registros|registers]]: two reads and one write, at the end of the cycle.
- [[generador-de-inmediatos|Immediates]]: takes out the constant and extends it · [[alu-del-camino|ALU]]: calculations, addresses and comparing.
- [[dos-memorias|Two memories]]: an instruction and a piece of data are read in one cycle.

## Signals

- [[multiplexores-del-camino|Multiplexers]]: `ALUSrc`, `MemToReg`, `PCSrc`. [[senales-del-camino|The others]]: `RegWrite`, `MemRead`, `MemWrite`, `Branch`.
- `PCSrc` = `Branch` and zero. [[piezas-que-trabajan-de-mas|What is not stored does no harm]].

## Routes

- [[recorrido-de-add|`add`]] uses no data memory · [[recorrido-de-lw|`lw`]] goes through everything · [[recorrido-de-sw|`sw`]] writes to no register · [[recorrido-de-beq|`beq`]] subtracts and works out PC + k.

## Time

- [[camino-critico|One cycle]]: lasts as long as the slowest. [[mejorar-el-camino-critico|Only speeding up that path helps]].
- [[varios-ciclos|Several cycles]]: `lw` 5, `add` and `sw` 4, `beq` 3. With [[registros-intermedios|intermediate registers]]. [[uno-o-varios-ciclos|It does not always pay off]].

---
title: 'Topic 16. Pipeline hazards'
description: Summary of Computer Organisation topic 16 for revision.
sidebar:
  label: '16. Pipeline hazards'
  order: 16
---

## Hazards

- [[riesgos|Three]]: structural, data and control.
- [[riesgo-estructural|Structural]]: repeat the piece. Registers are written in the first half of the cycle and read in the second.

## Data

- [[dependencias|Dependency]]: reading what an earlier one writes.
- [[esperar|Waiting]]: 2 cycles at distance 1 and 1 at distance 2. [[adelantar|Forwarding]]: none.
- [[usar-lo-recien-cargado|`lw` and using it right after]]: 1 cycle, even with forwarding. Avoided by [[reordenar|reordering]].

## Jumps

- [[riesgo-de-control|Deciding in EX]]: 2 cycles if taken. [[decidir-antes|In ID]], 1.
- [[prediccion-fija|Fixed]]: backwards, yes. [[prediccion-con-un-bit|One bit]]: two misses per loop. [[prediccion-con-dos-bits|Two bits]]: one.
- [[adonde-salta|Branch target buffer]].

## Cost

- [[cpi-con-esperas|CPI]] = 1 + data waits + jump waits.
- [[saltos-imprevisibles|A random jump]] is mispredicted half the time: `cmov`.

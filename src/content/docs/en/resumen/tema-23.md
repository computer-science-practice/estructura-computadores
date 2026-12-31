---
title: 'Topic 23. Direct memory access (DMA)'
description: Summary of Computer Organisation topic 23 for revision.
sidebar:
  label: '23. Direct memory access (DMA)'
  order: 23
---

## How it works

- [[dma|DMA]]: a controller copies between the device and memory.
- [[programar-el-dma|It is set up]] with address, amount, direction and start. [[final-del-dma|One interrupt]] per block.
- [[dma-en-el-dispositivo|Each fast device]] carries its own.
- [[robo-de-ciclo|Cycle stealing]], one piece at a time; burst, several. [[dos-que-usan-la-memoria|Both share memory]].
- [[tiempo-de-bus|Bus time]] = times × (ask + data + release).

## Care and choice

- [[direcciones-fisicas|Physical addresses]], and lists of pieces.
- [[dma-y-cache|Cache]]: invalidate before reading what the device writes; save what is dirty before it reads.
- [[doble-bufer|Double buffer]]: one is filled while the other is used.
- [[coste-del-dma|Cost]] = blocks × (set up + interrupt). [[cuando-no-compensa|With few bytes it does not pay off]].
- [[las-tres-tecnicas|Polling, interrupts and DMA]]: who waits and who copies. [[copiar-de-verdad|A second copy]] takes away part of the advantage.
- [[todo-junto|All together]], from a button to the screen.

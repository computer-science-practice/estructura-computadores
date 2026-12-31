---
title: 'Topic 22. Interrupts and exceptions'
description: Summary of Computer Organisation topic 22 for revision.
sidebar:
  label: '22. Interrupts and exceptions'
  order: 22
---

## Interrupts

- [[interrupcion|The device gives notice]] and the program later goes on where it was.
- [[que-hace-el-procesador|The circuit]] finishes the instruction, [[lo-que-se-guarda|saves PC and flags]], switches to kernel mode and jumps.
- [[rutina-de-servicio|Service routine]]: save registers, attend, withdraw the notice, recover and `iretq`. [[no-es-una-llamada|It cannot change any register]].
- [[tabla-de-vectores|The vector]] is the index into the table of routines.
- [[enmascarar|Masking]]: leaving them pending. [[prioridades|Priorities]] and [[interrupciones-anidadas|nesting]]: only a higher priority one interrupts.

## Exceptions and costs

- [[excepcion|Exception]]: the instruction causes it. [[interrupcion-o-excepcion|It is synchronous]]; the interrupt, asynchronous.
- [[volver-a-la-misma-o-a-la-siguiente|Fault]], the instruction is repeated; trap, the next one follows.
- [[llamada-al-sistema-como-excepcion|The kernel is entered]] by interrupt, exception or system call.
- [[excepciones-y-segmentacion|Precise]]: those ahead finish and those behind are cancelled.
- [[coste-de-una-interrupcion|Cost]] = notices per second × (change + routine). [[demasiadas-interrupciones|With fast data, one notice per block]].
- [[latencia-de-interrupcion|Short routines]]. [[interrupcion-del-reloj|The timer gives control back to the system]].

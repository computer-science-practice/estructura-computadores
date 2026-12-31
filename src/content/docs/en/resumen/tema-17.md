---
title: 'Topic 17. Types of memory and the hierarchy'
description: Summary of Computer Organisation topic 17 for revision.
sidebar:
  label: '17. Types of memory and the hierarchy'
  order: 17
---

## Memories

- [[capacidad-tiempo-y-coste|Capacity, time and cost]]: you cannot have it all.
- [[volatil-o-no|Volatile]]: registers, cache and main memory. [[kb-y-kib|KiB = 1024 bytes; kB = 1000]].
- [[sram|SRAM]]: six transistors, fast, caches. [[dram|DRAM]]: one capacitor, dense, main memory, with [[refresco|refresh]].
- [[filas-y-columnas|Opening the row costs more than choosing the column]].
- [[chips-de-memoria|Chips]]: positions × bits; in parallel until the bus is full.
- [[ancho-de-banda-de-memoria|Bandwidth]] = transfers per second × bytes.
- [[memoria-flash|Flash]]: written by pages and erased by blocks. [[memoria-rom|ROM]]: read-only.
- [[disco-magnetico|Disk]] = seek + half a turn + transfer.

## Hierarchy

- [[jerarquia-de-memoria|Levels]]: registers, L1, L2, L3, memory, disk. [[quien-mueve-los-datos|Each one copies from the next]].
- [[localidad-temporal|Temporal locality]]: it repeats. [[localidad-espacial|Spatial locality]]: what is next to it is used.
- [[bloques-entre-niveles|Blocks are brought]], almost always of 64 bytes. [[poca-localidad|Without locality, it does not pay off]].

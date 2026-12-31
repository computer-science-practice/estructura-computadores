---
title: 'Topic 20. Virtual memory'
description: Summary of Computer Organisation topic 20 for revision.
sidebar:
  label: '20. Virtual memory'
  order: 20
---

## Translating

- [[direccion-virtual-y-fisica|Virtual]], the program's; physical, the memory's. The MMU translates them.
- [[para-que-memoria-virtual|It is used]] to isolate, place and use the disk.
- Virtual [[pagina-y-marco|page]], physical [[pagina-y-marco|frame]]: 4 KiB.
- [[traducir-una-direccion|The page is replaced by the frame]] and the offset stays the same.
- [[tabla-de-paginas|Page table]]: in memory, one per program. [[bits-de-una-entrada|Each entry]]: frame, valid and permissions.
- [[fallo-de-pagina|Page fault]]: the operating system deals with it and the instruction is repeated.

## Making it fast and small enough

- [[tamano-de-la-tabla|Entries]] = virtual pages. [[tabla-de-varios-niveles|With several levels]], only the tables in use exist.
- [[coste-de-traducir|One more access per level]]. The [[tlb|TLB]] keeps the latest translations.
- [[tiempo-con-tlb|Added time]] = TLB + misses × walk. [[alcance-de-la-tlb|Reach]] = entries × page.
- [[tres-cosas-distintas|Cache miss, TLB miss and page fault]] are different things.
- [[tlb-y-cache|L1 is looked at together with the TLB]]. [[cambiar-de-programa|On switching programs, the TLB is no longer valid]].

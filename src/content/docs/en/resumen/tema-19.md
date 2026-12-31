---
title: 'Topic 19. The cache: replacement, writing and performance'
description: Summary of Computer Organisation topic 19 for revision.
sidebar:
  label: '19. The cache: replacement, writing and performance'
  order: 19
---

## Replacement and writing

- [[hay-que-elegir|A victim is only chosen]] with several ways and a full set.
- [[lru|LRU]]: the one that has gone longest unused. [[fifo-y-al-azar|FIFO]]: the one that came in first. [[lru-y-los-bucles|A loop one block too big always misses with LRU]].
- [[escritura-inmediata|Write-through]]: cache and memory at once. [[escritura-posterior|Write-back]]: memory when the block is thrown out, if dirty.
- [[escribir-al-fallar|Write-allocate]] brings the block; no-write-allocate does not.

## Performance

- [[tiempo-medio-de-acceso|Average time]] = hit + miss rate × penalty.
- [[varios-niveles|With an L2]], the L1 penalty is the average time of L2.
- [[cpi-con-cache|CPI]] = CPI without misses + misses per instruction × penalty.
- [[acelerar-solo-el-procesador|Doubling the frequency does not double the speed]].
- [[tres-clases-de-fallos|Misses]]: compulsory, capacity and conflict. [[cambiar-la-cache|Each change improves some]].
- [[cambiar-el-programa|Let the inner loop move along rows]]. [[trabajar-por-trozos|Work in chunks that fit]]. [[precarga|Prefetching helps with arrays]].

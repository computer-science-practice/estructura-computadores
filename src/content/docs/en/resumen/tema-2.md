---
title: 'Topic 2. Measuring performance'
description: Summary of Computer Organisation topic 2 for revision.
sidebar:
  label: '2. Measuring performance'
  order: 2
---

## What is measured

- [[latencia-y-productividad|Latency]]: how long one task takes. **Throughput**: tasks per second.
- [[tiempo-real-y-de-procesador|Elapsed time]]: with the waiting. **CPU time**: without it.

## The time equation

- [[ciclos-y-frecuencia|Time]] = cycles ÷ frequency. [[presupuesto-de-ciclos|Available cycles]] = time × frequency.
- Time = instructions × [[cpi|CPI]] ÷ frequency. IPC = 1 ÷ CPI.
- [[cpi-medio|Average CPI]]: sum of proportion × cycles.
- [[de-que-depende-el-tiempo|It depends on all three]]: looking at one is misleading.

## Comparing

- [[comparar-tiempos|Speedup]] = before ÷ after.
- [[amdahl-al-mejorar-una-parte|Amdahl]]: 1 ÷ ((1 − f) + f ÷ m); limit, 1 ÷ (1 − f).
- [[hacer-rapido-lo-frecuente|Improve what takes the most time]].

## Misleading figures

- [[mips-y-flops|MIPS]] = MHz ÷ CPI; only with the same set and program. **FLOPS**: floating-point operations.
- [[programas-de-prueba|Benchmarks]]: better real ones. [[media-geometrica|Geometric mean]] of the ratios.

## Speed and energy

- [[potencia-dinamica|Power]] ∝ C · V² · f. [[energia-de-una-tarea|Energy]] = power × time.

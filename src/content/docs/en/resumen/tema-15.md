---
title: 'Topic 15. Pipelining'
description: Summary of Computer Organisation topic 15 for revision.
sidebar:
  label: '15. Pipelining'
  order: 15
---

## The idea

- [[segmentacion|Pipelining]]: start one instruction in each cycle. [[ni-un-ciclo-menos|Latency does not go down]], throughput goes up.
- [[las-cinco-etapas|IF, ID, EX, MEM and WB]]. [[todas-las-etapas|All go through all of them]].
- [[diagrama-de-etapas|Diagram]]: rows, instructions; columns, cycles.
- [[registros-de-segmentacion|Registers]] IF/ID, ID/EX, EX/MEM and MEM/WB: [[lo-que-viaja|data, signals and `rd`]].

## Calculations

- [[ciclos-segmentado|Cycles]] = k + (n − 1). Ideal CPI, 1.
- [[ciclo-segmentado|Cycle]] = slowest stage + register.
- [[aceleracion-de-la-segmentacion|Speedup]] = not pipelined / pipelined. Maximum, k.
- [[equilibrar-las-etapas|Split the slowest stage]]. [[mas-etapas|More stages is not always better]].
- [[facil-de-segmentar|RISC-V]] is easy to pipeline; x86-64 is not.
- [[la-cadena-perfecta-no-existe|Instructions get in each other's way]]: topic 16.

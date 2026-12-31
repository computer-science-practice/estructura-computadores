---
title: 'Topic 6. Decisions and loops'
description: Summary of Computer Organisation topic 6 for revision.
sidebar:
  label: '6. Decisions and loops'
  order: 6
---

## Comparing and jumping

- [[salto-incondicional|jmp]] always jumps. [[comparar-con-cmp|cmp a, b]] leaves the flags of `a − b`.
- [[saltos-condicionales|Signed]]: `jl`, `jle`, `jg`, `jge`. Unsigned: `jb`, `jbe`, `ja`, `jae`. [[con-signo-o-sin-signo|You decide]].
- [[condicion-e-indicadores|Each jump]] looks at certain flags: it also works after `dec` or `test`.

## Decisions

- [[traducir-if|if]]: jump over the body with the opposite condition. [[traducir-if-else|else]]: do not forget `jmp fin`.
- [[condiciones-compuestas|With and, and with or]]: stop looking as soon as it is known. [[rango-con-una-comparacion|Range]] with a single `jae`.
- [[tabla-de-saltos|switch]]: table of addresses and `jmp [tabla + rax*8]`.

## Loops

- [[traducir-while|while]]: condition at the top. [[traducir-do-while|do-while]]: at the bottom, not reversed. [[traducir-for|for]]: start, condition, body and step.
- [[instruccion-loop|loop]] uses `rcx`. [[vueltas-de-un-bucle|Count the iterations]]: `b − a + 1`.

## Without jumps

- [[guardar-una-condicion|setcc]] stores 0 or 1. [[copiar-con-condicion|cmovcc]] copies if it holds.

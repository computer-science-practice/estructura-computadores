---
title: 'Topic 8. The stack and subroutines'
description: Summary of Computer Organisation topic 8 for revision.
sidebar:
  label: '8. The stack and subroutines'
  order: 8
---

## The stack

- [[la-pila|Last in, first out]]. `rsp` points to the top, and it grows downwards.
- [[push-y-pop|push and pop]]: 8 bytes. Take out in reverse order. [[reservar-en-la-pila|Reserve]]: `sub rsp, n` and `add rsp, n`.

## Calling

- [[call-y-ret|call]] stores the return address and `ret` uses it. [[pila-equilibrada|rsp, the same on leaving as on entry]].
- [[pasar-parametros|Parameters]]: `rdi`, `rsi`, `rdx`, `rcx`, `r8`, `r9` and the stack. Result, in `rax`.
- [[registros-que-se-conservan|Preserved]]: `rbx`, `rbp` and `r12` to `r15`. The others may be lost.
- [[valor-o-direccion|By value or by address]]. Arrays, always by address.
- [[pila-alineada|Before call]], `rsp` a multiple of 16.

## The frame

- [[marco-de-pila|Frame]]: `push rbp`, `mov rbp, rsp`, `sub rsp, n`… `leave`, `ret`.
- [[variables-locales|Locals]] below `rbp`; [[parametros-en-la-pila|seventh parameter]] at `[rbp + 16]`.
- [[recursividad-en-la-pila|Recursion]]: one frame per call. [[desbordar-la-pila|Stack overflow]]: too many calls.

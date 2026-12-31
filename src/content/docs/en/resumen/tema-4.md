---
title: 'Topic 4. Moving data: addressing modes'
description: Summary of Computer Organisation topic 4 for revision.
sidebar:
  label: '4. Moving data: addressing modes'
  order: 4
---

## Operands

- [[modo-inmediato|Immediate]]: the number goes in the instruction (32 bits with sign). [[modo-registro|Register]]: the fastest.
- [[direccion-efectiva|Effective address]]: base + index × scale (1, 2, 4, 8) + displacement.
- [[modo-directo|Direct]] `[x]`, [[modo-indirecto|indirect]] `[rbx]`, [[modo-base-y-desplazamiento|with displacement]] `[rbx + 8]`, [[modo-indexado|indexed]] `[rbx + rcx*4]`.
- [[modo-relativo|Relative]] to the program counter: the distance is stored.

## Pointers and addresses

- [[instruccion-lea|lea]]: works out the address and does not read. [[cuentas-con-lea|It also does arithmetic]]: `lea rax, [rbx + rbx*4]` is 5 · `rbx`.
- [[avanzar-un-puntero|p++]] adds the bytes of the element.

## Changing size

- [[ampliar-sin-signo|movzx]]: zeros. [[ampliar-con-signo|movsx and movsxd]]: they repeat the sign.
- [[indice-de-64-bits|Indices]], in 64 bits. [[intercambiar-con-xchg|xchg]] swaps.
- [[traducir-accesos|From C to assembly]]: `*p`, `p[3]`, `p[i]`, `&p[i]`.

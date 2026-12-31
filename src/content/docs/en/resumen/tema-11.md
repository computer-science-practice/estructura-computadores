---
title: 'Topic 11. Encoding instructions'
description: Summary of Computer Organisation topic 11 for revision.
sidebar:
  label: '11. Encoding instructions'
  order: 11
---

## RISC-V: 32 bits

- [[campos-de-una-instruccion|Fields]]: opcode, registers and constant. [[cuantos-bits-por-campo|Bits]]: 2ⁿ ≥ what must be told apart.
- [[formato-r|R]]: funct7 · rs2 · rs1 · funct3 · rd · opcode. [[formato-i|I]]: 12-bit constant · rs1 · funct3 · rd · opcode.
- [[formato-s|S]]: the constant, split into 7 and 5 bits. [[formato-b|B]]: even distance, from −4096 to +4094.
- [[constantes-grandes|U and J]]: 20 bits. [[constante-con-signo|Constants are signed]] and get extended.
- [[codificar-una-instruccion|Encode]] and [[descodificar-una-instruccion|decode]] with the [[codigos-de-riscv|table]]. First, the last 7 bits.

## Jumps

- [[salto-relativo|Relative]]: RISC-V counts from the jump; x86-64, from the next instruction.

## x86-64

- [[partes-de-una-instruccion-x86|Parts]]: prefixes, opcode, ModRM, SIB, displacement and constant.
- [[byte-modrm|ModRM]]: mod (2) · reg (3) · r/m (3). [[byte-sib|SIB]]: scale (2) · index (3) · base (3).
- [[prefijo-rex|REX]]: 0100WRXB, for 64 bits and `r8` to `r15`.

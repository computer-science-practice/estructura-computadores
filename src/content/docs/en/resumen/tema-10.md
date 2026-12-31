---
title: 'Topic 10. Instruction sets: x86-64, ARM and RISC-V'
description: Summary of Computer Organisation topic 10 for revision.
sidebar:
  label: '10. Instruction sets: x86-64, ARM and RISC-V'
  order: 10
---

## Designs

- [[cisc-y-risc|CISC]] (x86-64): many instructions, of different lengths. RISC (ARM, RISC-V): few and simple.
- [[carga-y-almacenamiento|Load/store]]: in ARM and RISC-V only `ldr`/`str` and `lw`/`sw` touch memory.
- [[numero-de-operandos|Operands]]: three, two, one (accumulator) or none (stack). [[longitud-de-instruccion|Length]]: 1 to 15 bytes in x86-64, 4 in the others.

## RISC-V and ARM

- [[registros-de-riscv|RISC-V]]: 32 registers, `x0` always 0. [[instrucciones-de-riscv|Instructions]]: `add`, `addi`, `lw`, `sw`, `beq`, `jal`… and [[pseudoinstrucciones|those replaced by the assembler]].
- [[registros-de-arm|ARM]]: 31 registers, `x0` to `x30`, and `w0` for 32 bits. [[leer-arm|Reading ARM]] and its [[modos-de-arm|modes]], such as `[x1], #4`.

## Comparing

- [[saltar-segun-una-condicion|Jumps]]: RISC-V compares and jumps in one instruction, without flags.
- [[direccion-de-vuelta-en-registro|Return address]]: on the stack (x86-64) or in a register.
- [[un-programa-en-los-tres|The same program in all three]]. [[cual-es-mejor|Which is better]]: the product n · CPI · cycle decides, not the style.

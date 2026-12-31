---
title: 'Topic 3. Registers, memory and the first program'
description: Summary of Computer Organisation topic 3 for revision.
sidebar:
  label: '3. Registers, memory and the first program'
  order: 3
---

## The registers

- [[registros-de-x86-64|16 registers of 64 bits]]; `rsp` belongs to the stack and `rip` is the program counter.
- [[partes-de-un-registro|Parts]]: `rax`, `eax`, `ax`, `al` (and `ah`).
- [[escribir-en-32-bits|Writing 32 bits]] clears the high half; 16 or 8 do not.

## Moving and adding

- [[instruccion-mov|mov destination, source]]: copies. [[sumar-y-restar-en-registros|add, sub, inc, dec]]: the result lands on the first.
- [[tamano-del-operando|Same size]]: byte 1, word 2, dword 4, qword 8.

## Data in memory

- [[secciones|Sections]]: `.text`, `.data`, `.bss`, `.rodata`. [[reservar-datos|Data]]: `db`, `dw`, `dd`, `dq`; `resb`…
- [[orden-de-los-bytes|Little-endian]]: the least significant byte first.
- [[leer-y-escribir-variables|Brackets]]: the contents; without them, the address.
- [[una-memoria-por-instruccion|A single memory operand]] per instruction, and the size written if it cannot be deduced.
- [[constante-equ|equ]] and `$`: constants and lengths.

## The whole program

- [[acabar-el-programa|Exit]]: `rax` = 60, `rdi` = code, `syscall`. [[escribir-un-mensaje|Write]]: 1, 1, address, length.
- [[ensamblar-y-enlazar|nasm]] and `ld`. [[seguir-un-programa|Follow it]] line by line.

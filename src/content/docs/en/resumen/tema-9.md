---
title: 'Topic 9. Joining C and assembly, and calling the system'
description: Summary of Computer Organisation topic 9 for revision.
sidebar:
  label: '9. Joining C and assembly, and calling the system'
  order: 9
---

## C and assembly

- [[asm-desde-c|C calls assembly]]: `global` and a prototype. [[compilar-c-y-asm|Building]]: `nasm`, and `gcc` to link.
- [[tipos-de-c-en-registros|Types]]: `char` in `dil`, `int` in `edi`, `long` and pointers in `rdi`.
- [[c-desde-asm|Assembly calls C]]: `extern`, aligned stack and texts with 0. [[llamar-a-printf|printf]]: `al` = 0.
- [[ver-el-ensamblador|Seeing the code]]: `gcc -S`, `objdump -d`. [[leer-codigo-optimizado|With -O2]]: `lea`, `test`, `cmov`…

## The system

- [[llamada-al-sistema|syscall]] enters the kernel. [[registros-de-syscall|Number in rax]]; parameters in `rdi`, `rsi`, `rdx`, `r10`, `r8`, `r9`. `rcx` and `r11` are lost.
- [[llamadas-mas-usadas|0 read, 1 write, 2 open, 3 close, 60 end]]. [[descriptores|Descriptors]]: 0 keyboard, 1 screen, 2 errors.
- [[leer-del-teclado|read]] returns how many bytes. [[texto-a-numero|From text to number]]: n = 10n + digit.
- [[errores-del-sistema|Errors]]: negative `rax`. [[biblioteca-o-sistema|Calling the system]] costs more than calling a function.
- [[depurar-con-gdb|gdb]]: `break`, `run`, `stepi`, `info registers`.

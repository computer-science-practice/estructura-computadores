---
title: 'Tema 9. Unir C y ensamblador, y llamar al sistema'
description: Resumen del tema 9 de Estructura de Computadores para repasar.
sidebar:
  label: '9. Unir C y ensamblador, y llamar al sistema'
  order: 9
---

## C y ensamblador

- [[asm-desde-c|C llama a ensamblador]]: `global` y un prototipo. [[compilar-c-y-asm|Construir]]: `nasm`, y `gcc` para enlazar.
- [[tipos-de-c-en-registros|Tipos]]: `char` en `dil`, `int` en `edi`, `long` y punteros en `rdi`.
- [[c-desde-asm|Ensamblador llama a C]]: `extern`, pila alineada y textos con 0. [[llamar-a-printf|printf]]: `al` = 0.
- [[ver-el-ensamblador|Ver el código]]: `gcc -S`, `objdump -d`. [[leer-codigo-optimizado|Con -O2]]: `lea`, `test`, `cmov`…

## El sistema

- [[llamada-al-sistema|syscall]] entra en el núcleo. [[registros-de-syscall|Número en rax]]; parámetros en `rdi`, `rsi`, `rdx`, `r10`, `r8`, `r9`. Se pierden `rcx` y `r11`.
- [[llamadas-mas-usadas|0 leer, 1 escribir, 2 abrir, 3 cerrar, 60 acabar]]. [[descriptores|Descriptores]]: 0 teclado, 1 pantalla, 2 errores.
- [[leer-del-teclado|read]] devuelve cuántos bytes. [[texto-a-numero|De texto a número]]: n = 10n + cifra.
- [[errores-del-sistema|Errores]]: `rax` negativo. [[biblioteca-o-sistema|Llamar al sistema]] cuesta más que llamar a una función.
- [[depurar-con-gdb|gdb]]: `break`, `run`, `stepi`, `info registers`.

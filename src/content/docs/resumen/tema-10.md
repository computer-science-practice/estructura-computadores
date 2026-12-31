---
title: 'Tema 10. Juegos de instrucciones: x86-64, ARM y RISC-V'
description: Resumen del tema 10 de Estructura de Computadores para repasar.
sidebar:
  label: '10. Juegos de instrucciones: x86-64, ARM y RISC-V'
  order: 10
---

## Diseños

- [[cisc-y-risc|CISC]] (x86-64): muchas instrucciones, de distinta longitud. RISC (ARM, RISC-V): pocas y sencillas.
- [[carga-y-almacenamiento|Carga y almacenamiento]]: en ARM y RISC-V solo `ldr`/`str` y `lw`/`sw` tocan la memoria.
- [[numero-de-operandos|Operandos]]: tres, dos, uno (acumulador) o ninguno (pila). [[longitud-de-instruccion|Longitud]]: de 1 a 15 bytes en x86-64, 4 en los otros.

## RISC-V y ARM

- [[registros-de-riscv|RISC-V]]: 32 registros, `x0` siempre 0. [[instrucciones-de-riscv|Instrucciones]]: `add`, `addi`, `lw`, `sw`, `beq`, `jal`… y [[pseudoinstrucciones|las que cambia el ensamblador]].
- [[registros-de-arm|ARM]]: 31 registros, `x0` a `x30`, y `w0` para 32 bits. [[leer-arm|Leer ARM]] y sus [[modos-de-arm|modos]], como `[x1], #4`.

## Comparar

- [[saltar-segun-una-condicion|Saltos]]: RISC-V compara y salta en una instrucción, sin indicadores.
- [[direccion-de-vuelta-en-registro|Dirección de vuelta]]: en la pila (x86-64) o en un registro.
- [[un-programa-en-los-tres|El mismo programa en los tres]]. [[cual-es-mejor|Cuál es mejor]]: decide el producto n · CPI · ciclo, no el estilo.

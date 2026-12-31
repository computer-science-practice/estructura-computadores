---
title: 'Tema 11. Codificar instrucciones'
description: Resumen del tema 11 de Estructura de Computadores para repasar.
sidebar:
  label: '11. Codificar instrucciones'
  order: 11
---

## RISC-V: 32 bits

- [[campos-de-una-instruccion|Campos]]: código de operación, registros y constante. [[cuantos-bits-por-campo|Bits]]: 2ⁿ ≥ lo que hay que distinguir.
- [[formato-r|R]]: funct7 · rs2 · rs1 · funct3 · rd · código. [[formato-i|I]]: constante de 12 bits · rs1 · funct3 · rd · código.
- [[formato-s|S]]: la constante, partida en 7 y 5 bits. [[formato-b|B]]: distancia par, de −4096 a +4094.
- [[constantes-grandes|U y J]]: 20 bits. [[constante-con-signo|Las constantes llevan signo]] y se amplían.
- [[codificar-una-instruccion|Codificar]] y [[descodificar-una-instruccion|descodificar]] con la [[codigos-de-riscv|tabla]]. Primero, los 7 últimos bits.

## Saltos

- [[salto-relativo|Relativos]]: RISC-V cuenta desde el salto; x86-64, desde la instrucción siguiente.

## x86-64

- [[partes-de-una-instruccion-x86|Partes]]: prefijos, código, ModRM, SIB, desplazamiento y constante.
- [[byte-modrm|ModRM]]: mod (2) · reg (3) · r/m (3). [[byte-sib|SIB]]: escala (2) · índice (3) · base (3).
- [[prefijo-rex|REX]]: 0100WRXB, para 64 bits y `r8` a `r15`.

---
title: 'Tema 5. Operaciones aritméticas y con bits'
description: Resumen del tema 5 de Estructura de Computadores para repasar.
sidebar:
  label: '5. Operaciones aritméticas y con bits'
  order: 5
---

## Los indicadores

- [[indicadores|ZF, SF, CF y OF]]: cero, signo, no cabe sin signo, no cabe con signo. `mov` y `lea` no los cambian.
- [[acarreo-y-desbordamiento|CF o OF]] según sean datos sin signo o con signo. [[inc-y-dec-no-cambian-cf|inc y dec]] no tocan CF.

## Cuentas

- [[cambiar-de-signo|neg]] cambia el signo; `not`, los bits. [[sumar-con-acarreo|adc y sbb]]: números de más de 64 bits.
- [[multiplicar-con-imul|imul a, b]]; [[producto-completo|mul b]] deja `rdx:rax`.
- [[dividir|div e idiv]]: `rdx:rax` entre el operando; cociente en `rax` y resto en `rdx`. Antes, `cqo` o `rdx` a 0.
- [[signo-del-resto|El resto]] lleva el signo del dividendo. [[fallos-al-dividir|Falla]] entre 0 o si no cabe.

## Bits

- [[mascaras|Máscaras]]: `and` borra, `or` pone a 1, `xor` cambia. [[poner-a-cero-con-xor|xor eax, eax]] es 0. [[mirar-un-bit|test]] mira sin cambiar.
- [[desplazamientos|shl, shr, sar]]; [[multiplicar-desplazando|por 2ⁿ y entre 2ⁿ]]. [[rotaciones|rol y ror]] no pierden bits.
- [[empaquetar-campos|Campos]]: desplazar y máscara.

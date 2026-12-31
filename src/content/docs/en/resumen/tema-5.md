---
title: 'Topic 5. Arithmetic and bitwise operations'
description: Summary of Computer Organisation topic 5 for revision.
sidebar:
  label: '5. Arithmetic and bitwise operations'
  order: 5
---

## The flags

- [[indicadores|ZF, SF, CF and OF]]: zero, sign, does not fit unsigned, does not fit signed. `mov` and `lea` do not change them.
- [[acarreo-y-desbordamiento|CF or OF]] depending on whether the data are unsigned or signed. [[inc-y-dec-no-cambian-cf|inc and dec]] do not touch CF.

## Calculations

- [[cambiar-de-signo|neg]] changes the sign; `not`, the bits. [[sumar-con-acarreo|adc and sbb]]: numbers of more than 64 bits.
- [[multiplicar-con-imul|imul a, b]]; [[producto-completo|mul b]] leaves `rdx:rax`.
- [[dividir|div and idiv]]: `rdx:rax` by the operand; quotient in `rax` and remainder in `rdx`. First, `cqo` or `rdx` to 0.
- [[signo-del-resto|The remainder]] has the sign of the dividend. [[fallos-al-dividir|It crashes]] when dividing by 0 or if it does not fit.

## Bits

- [[mascaras|Masks]]: `and` clears, `or` sets to 1, `xor` flips. [[poner-a-cero-con-xor|xor eax, eax]] is 0. [[mirar-un-bit|test]] looks without changing.
- [[desplazamientos|shl, shr, sar]]; [[multiplicar-desplazando|times 2ⁿ and over 2ⁿ]]. [[rotaciones|rol and ror]] lose no bits.
- [[empaquetar-campos|Fields]]: shift and mask.

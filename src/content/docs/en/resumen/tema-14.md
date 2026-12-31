---
title: 'Topic 14. Multiplying, dividing and computing with fractions'
description: Summary of Computer Organisation topic 14 for revision.
sidebar:
  label: '14. Multiplying, dividing and computing with fractions'
  order: 14
---

## Integers

- [[retardo-del-acarreo|The chained carry]] is slow; it is [[acarreo-anticipado|looked ahead]] in groups: generate and propagate.
- [[multiplicador-secuencial|Multiplying]]: if the last bit of Q is 1, P + M; shift right. n cycles. In processors, [[multiplicador-paralelo|in a tree]].
- [[multiplicar-con-signo|The low half]] is the same signed and unsigned. [[mitades-del-producto|The high one]] is not.
- [[algoritmo-de-booth|Booth]]: 10 subtracts, 01 adds, and the sign is repeated.
- [[division-con-restauracion|Dividing]]: shift left, subtract and, if it does not fit, restore ([[division-sin-restauracion|or add later]]). [[por-que-dividir-es-lento|It is slow]] and [[dividir-entre-cero|by 0]] depends on the processor.

## Decimals

- [[formatos-de-coma-flotante|IEEE 754]]: single 1 + 8 + 23, bias 127; double 1 + 11 + 52, bias 1023. [[valores-especiales|Exponent all 0 or all 1]]: zero, subnormals, infinity and NaN.
- [[sumar-en-coma-flotante|Adding]]: align, add, normalise and round. [[multiplicar-en-coma-flotante|Multiplying]]: e₁ + e₂ − bias.
- [[redondeo-al-par|Rounding]] to the nearest; halfway, to even. [[errores-de-redondeo|Do not compare with ==]].
- [[decimales-en-x86-64|x86-64]]: `xmm` registers, `addsd`, `mulsd`…

---
title: 'Tema 14. Multiplicar, dividir y calcular con decimales'
description: Resumen del tema 14 de Estructura de Computadores para repasar.
sidebar:
  label: '14. Multiplicar, dividir y calcular con decimales'
  order: 14
---

## Enteros

- [[retardo-del-acarreo|El acarreo en cadena]] es lento; se [[acarreo-anticipado|anticipa]] por grupos: genera y propaga.
- [[multiplicador-secuencial|Multiplicar]]: si el último bit de Q es 1, P + M; desplazar a la derecha. n ciclos. En los procesadores, [[multiplicador-paralelo|en árbol]].
- [[multiplicar-con-signo|La mitad baja]] es igual con signo y sin él. [[mitades-del-producto|La alta]] no.
- [[algoritmo-de-booth|Booth]]: 10 resta, 01 suma, y repite el signo.
- [[division-con-restauracion|Dividir]]: desplazar a la izquierda, restar y, si no cabe, restaurar ([[division-sin-restauracion|o sumar después]]). [[por-que-dividir-es-lento|Es lenta]] y [[dividir-entre-cero|entre 0]] depende del procesador.

## Decimales

- [[formatos-de-coma-flotante|IEEE 754]]: simple 1 + 8 + 23, exceso 127; doble 1 + 11 + 52, exceso 1023. [[valores-especiales|Exponente todo 0 o todo 1]]: cero, subnormales, infinito y NaN.
- [[sumar-en-coma-flotante|Sumar]]: igualar, sumar, normalizar y redondear. [[multiplicar-en-coma-flotante|Multiplicar]]: e₁ + e₂ − exceso.
- [[redondeo-al-par|Redondeo]] al más cercano; en medio, al par. [[errores-de-redondeo|No comparar con ==]].
- [[decimales-en-x86-64|x86-64]]: registros `xmm`, `addsd`, `mulsd`…

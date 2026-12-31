---
title: 'Tema 6. Decisiones y bucles'
description: Resumen del tema 6 de Estructura de Computadores para repasar.
sidebar:
  label: '6. Decisiones y bucles'
  order: 6
---

## Comparar y saltar

- [[salto-incondicional|jmp]] salta siempre. [[comparar-con-cmp|cmp a, b]] deja los indicadores de `a − b`.
- [[saltos-condicionales|Con signo]]: `jl`, `jle`, `jg`, `jge`. Sin signo: `jb`, `jbe`, `ja`, `jae`. [[con-signo-o-sin-signo|Lo decides tú]].
- [[condicion-e-indicadores|Cada salto]] mira unos indicadores: vale también tras `dec` o `test`.

## Decisiones

- [[traducir-if|if]]: saltar el cuerpo con la condición contraria. [[traducir-if-else|else]]: no olvides el `jmp fin`.
- [[condiciones-compuestas|Con y y con o]]: se deja de mirar en cuanto se sabe. [[rango-con-una-comparacion|Rango]] con un solo `jae`.
- [[tabla-de-saltos|switch]]: tabla de direcciones y `jmp [tabla + rax*8]`.

## Bucles

- [[traducir-while|while]]: condición arriba. [[traducir-do-while|do-while]]: abajo, sin invertir. [[traducir-for|for]]: inicio, condición, cuerpo y paso.
- [[instruccion-loop|loop]] usa `rcx`. [[vueltas-de-un-bucle|Cuenta las vueltas]]: `b − a + 1`.

## Sin saltos

- [[guardar-una-condicion|setcc]] guarda 0 o 1. [[copiar-con-condicion|cmovcc]] copia si se cumple.

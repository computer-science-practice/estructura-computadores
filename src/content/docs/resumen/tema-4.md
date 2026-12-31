---
title: 'Tema 4. Mover datos: los modos de direccionamiento'
description: Resumen del tema 4 de Estructura de Computadores para repasar.
sidebar:
  label: '4. Mover datos: los modos de direccionamiento'
  order: 4
---

## Operandos

- [[modo-inmediato|Inmediato]]: el número va en la instrucción (32 bits con signo). [[modo-registro|Registro]]: el más rápido.
- [[direccion-efectiva|Dirección efectiva]]: base + índice × escala (1, 2, 4, 8) + desplazamiento.
- [[modo-directo|Directo]] `[x]`, [[modo-indirecto|indirecto]] `[rbx]`, [[modo-base-y-desplazamiento|con desplazamiento]] `[rbx + 8]`, [[modo-indexado|indexado]] `[rbx + rcx*4]`.
- [[modo-relativo|Relativo]] al contador de programa: se guarda la distancia.

## Punteros y direcciones

- [[instruccion-lea|lea]]: calcula la dirección y no lee. [[cuentas-con-lea|También hace cuentas]]: `lea rax, [rbx + rbx*4]` es 5 · `rbx`.
- [[avanzar-un-puntero|p++]] suma los bytes del elemento.

## Cambiar de tamaño

- [[ampliar-sin-signo|movzx]]: ceros. [[ampliar-con-signo|movsx y movsxd]]: repiten el signo.
- [[indice-de-64-bits|Los índices]], en 64 bits. [[intercambiar-con-xchg|xchg]] intercambia.
- [[traducir-accesos|De C a ensamblador]]: `*p`, `p[3]`, `p[i]`, `&p[i]`.

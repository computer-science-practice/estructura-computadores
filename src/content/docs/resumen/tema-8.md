---
title: 'Tema 8. La pila y las subrutinas'
description: Resumen del tema 8 de Estructura de Computadores para repasar.
sidebar:
  label: '8. La pila y las subrutinas'
  order: 8
---

## La pila

- [[la-pila|Lo último que entra es lo primero que sale]]. `rsp` señala la cima, y crece hacia abajo.
- [[push-y-pop|push y pop]]: 8 bytes. Se saca en orden contrario. [[reservar-en-la-pila|Reservar]]: `sub rsp, n` y `add rsp, n`.

## Llamar

- [[call-y-ret|call]] guarda la dirección de vuelta y `ret` la usa. [[pila-equilibrada|rsp, igual al salir que al entrar]].
- [[pasar-parametros|Parámetros]]: `rdi`, `rsi`, `rdx`, `rcx`, `r8`, `r9` y la pila. Resultado, en `rax`.
- [[registros-que-se-conservan|Se conservan]] `rbx`, `rbp` y `r12` a `r15`. Los demás se pueden perder.
- [[valor-o-direccion|Por valor o por dirección]]. Los vectores, siempre por dirección.
- [[pila-alineada|Antes de call]], `rsp` múltiplo de 16.

## El marco

- [[marco-de-pila|Marco]]: `push rbp`, `mov rbp, rsp`, `sub rsp, n`… `leave`, `ret`.
- [[variables-locales|Locales]] por debajo de `rbp`; [[parametros-en-la-pila|séptimo parámetro]] en `[rbp + 16]`.
- [[recursividad-en-la-pila|Recursividad]]: un marco por llamada. [[desbordar-la-pila|Desbordar la pila]]: demasiadas llamadas.

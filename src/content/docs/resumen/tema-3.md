---
title: 'Tema 3. Registros, memoria y el primer programa'
description: Resumen del tema 3 de Estructura de Computadores para repasar.
sidebar:
  label: '3. Registros, memoria y el primer programa'
  order: 3
---

## Los registros

- [[registros-de-x86-64|16 registros de 64 bits]]; `rsp` es de la pila y `rip`, el contador de programa.
- [[partes-de-un-registro|Partes]]: `rax`, `eax`, `ax`, `al` (y `ah`).
- [[escribir-en-32-bits|Escribir en 32 bits]] borra la mitad alta; en 16 u 8, no.

## Mover y sumar

- [[instruccion-mov|mov destino, origen]]: copia. [[sumar-y-restar-en-registros|add, sub, inc, dec]]: el resultado cae en el primero.
- [[tamano-del-operando|Mismo tamaño]]: byte 1, word 2, dword 4, qword 8.

## Los datos en la memoria

- [[secciones|Secciones]]: `.text`, `.data`, `.bss`, `.rodata`. [[reservar-datos|Datos]]: `db`, `dw`, `dd`, `dq`; `resb`…
- [[orden-de-los-bytes|Little-endian]]: el byte menos significativo, primero.
- [[leer-y-escribir-variables|Corchetes]]: el contenido; sin ellos, la dirección.
- [[una-memoria-por-instruccion|Una sola memoria]] por instrucción, y el tamaño escrito si no se deduce.
- [[constante-equ|equ]] y `$`: constantes y longitudes.

## El programa entero

- [[acabar-el-programa|Acabar]]: `rax` = 60, `rdi` = código, `syscall`. [[escribir-un-mensaje|Escribir]]: 1, 1, dirección, longitud.
- [[ensamblar-y-enlazar|nasm]] y `ld`. [[seguir-un-programa|Seguirlo]] línea a línea.

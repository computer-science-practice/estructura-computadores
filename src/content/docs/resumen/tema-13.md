---
title: 'Tema 13. La unidad de control, cableada y microprogramada'
description: Resumen del tema 13 de Estructura de Computadores para repasar.
sidebar:
  label: '13. La unidad de control, cableada y microprogramada'
  order: 13
---

## Un ciclo

- [[que-hace-el-control|Control]]: código de operación → señales. Es [[control-cableado|combinacional]]: una [[tabla-de-control|tabla]] hecha con puertas.
- [[control-de-la-alu|ALU]]: 00 suma, 01 resta, 10 lo que digan funct3 y el bit 30.
- [[codigos-no-validos|Un código que no existe]] tiene que dar una excepción.

## Varios ciclos

- [[microoperaciones|Microoperaciones]]: leer · A, B y destino · cuenta · memoria o registro · dato al registro.
- [[control-con-estados|Máquina de 10 estados]], con [[circuito-de-los-estados|4 bits]].

## Microprograma

- [[microprogramacion|Memoria de control]]: una [[microinstrucciones|microinstrucción]] por ciclo. [[secuenciador|Siguiente]]: +1, saltar o repartir.
- [[tamano-de-la-memoria-de-control|Tamaño]]: microinstrucciones · (señales + cómo seguir + dirección).
- [[horizontal-y-vertical|Horizontal]], un bit por señal; vertical, campos codificados.
- [[cableado-o-microprogramado|Cableado]], más rápido; microprogramado, más fácil de cambiar. [[microcodigo-en-x86|x86-64 usa los dos]].

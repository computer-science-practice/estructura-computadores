---
title: 'Topic 1. How a computer is organised'
description: Summary of Computer Organisation topic 1 for revision.
sidebar:
  label: '1. How a computer is organised'
  order: 1
---

## Two ways of looking at it

- [[arquitectura-y-organizacion|Architecture]]: what the programmer sees. **Organisation**: how it is built.
- [[juego-de-instrucciones|Instruction set]]: if it is the same, programs work; if it changes, they must be recompiled.

## The pieces

- [[modelo-de-von-neumann|Von Neumann]]: program and data in the same memory. [[arquitectura-harvard|Harvard]]: in two.
- [[partes-del-procesador|Processor]]: registers (PC, IR…), ALU and control unit.

## The buses

- [[bus-del-sistema|System bus]]: data, address and control; one talks at a time.
- [[lectura-y-escritura-en-memoria|Reading]]: address and order; the memory answers. **Writing**: address, data and order.
- [[espacio-de-direcciones|n address wires]]: 2ⁿ locations.
- [[ancho-de-palabra|Word size]]: bits of the registers. Trips = bits of the data ÷ bits of the data bus.

## Running an instruction

- [[ciclo-de-ejecucion|Cycle]]: fetch, decode, operands, execute, store and check interrupts.
- [[accesos-a-memoria-de-una-instruccion|Accesses]]: 1 for the instruction, plus 1 for each operand read from or written to memory.

## From the C program to the processor

- [[del-c-al-ejecutable|Path]]: compiler (`.s`), assembler (`.o`), linker (executable) and loader.
- [[error-de-enlazado|undefined reference]]: the linker says it.
- [[por-que-ensamblador|Knowing assembly]] helps to understand costs, debug and do what C cannot express; it is not portable.

---
title: 'Topic 13. The control unit, hardwired and microprogrammed'
description: Summary of Computer Organisation topic 13 for revision.
sidebar:
  label: '13. The control unit, hardwired and microprogrammed'
  order: 13
---

## One cycle

- [[que-hace-el-control|Control]]: opcode → signals. It is [[control-cableado|combinational]]: a [[tabla-de-control|table]] built with gates.
- [[control-de-la-alu|ALU]]: 00 adds, 01 subtracts, 10 whatever funct3 and bit 30 say.
- [[codigos-no-validos|An opcode that does not exist]] has to give an exception.

## Several cycles

- [[microoperaciones|Micro-operations]]: fetch · A, B and target · calculation · memory or register · data to the register.
- [[control-con-estados|Machine with 10 states]], with [[circuito-de-los-estados|4 bits]].

## Microprogram

- [[microprogramacion|Control memory]]: one [[microinstrucciones|microinstruction]] per cycle. [[secuenciador|Next]]: +1, jump or dispatch.
- [[tamano-de-la-memoria-de-control|Size]]: microinstructions · (signals + how to go on + address).
- [[horizontal-y-vertical|Horizontal]], one bit per signal; vertical, encoded fields.
- [[cableado-o-microprogramado|Hardwired]], faster; microprogrammed, easier to change. [[microcodigo-en-x86|x86-64 uses both]].

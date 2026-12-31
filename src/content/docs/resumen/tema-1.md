---
title: 'Tema 1. Cómo se organiza un computador'
description: Resumen del tema 1 de Estructura de Computadores para repasar.
sidebar:
  label: '1. Cómo se organiza un computador'
  order: 1
---

## Dos formas de mirarlo

- [[arquitectura-y-organizacion|Arquitectura]]: lo que ve quien programa. **Estructura**: cómo está hecho.
- [[juego-de-instrucciones|Juego de instrucciones]]: si es el mismo, los programas valen; si cambia, hay que volver a compilar.

## Las piezas

- [[modelo-de-von-neumann|Von Neumann]]: programa y datos en la misma memoria. [[arquitectura-harvard|Harvard]]: en dos.
- [[partes-del-procesador|Procesador]]: registros (PC, IR…), ALU y unidad de control.

## Los buses

- [[bus-del-sistema|Bus del sistema]]: datos, direcciones y control; habla uno a la vez.
- [[lectura-y-escritura-en-memoria|Leer]]: dirección y orden; contesta la memoria. **Escribir**: dirección, dato y orden.
- [[espacio-de-direcciones|n hilos de direcciones]]: 2ⁿ posiciones.
- [[ancho-de-palabra|Ancho de palabra]]: bits de los registros. Viajes = bits del dato ÷ bits del bus de datos.

## Ejecutar una instrucción

- [[ciclo-de-ejecucion|Ciclo]]: leer, descodificar, operandos, ejecutar, guardar y mirar interrupciones.
- [[accesos-a-memoria-de-una-instruccion|Accesos]]: 1 por la instrucción, más 1 por cada operando leído o escrito en memoria.

## Del programa en C al procesador

- [[del-c-al-ejecutable|Camino]]: compilador (`.s`), ensamblador (`.o`), enlazador (ejecutable) y cargador.
- [[error-de-enlazado|undefined reference]]: lo dice el enlazador.
- [[por-que-ensamblador|Saber ensamblador]] sirve para entender costes, depurar y lo que C no expresa; no es portable.

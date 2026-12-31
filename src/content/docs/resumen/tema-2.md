---
title: 'Tema 2. Medir el rendimiento'
description: Resumen del tema 2 de Estructura de Computadores para repasar.
sidebar:
  label: '2. Medir el rendimiento'
  order: 2
---

## Qué se mide

- [[latencia-y-productividad|Latencia]]: lo que tarda una tarea. **Productividad**: tareas por segundo.
- [[tiempo-real-y-de-procesador|Tiempo real]]: con las esperas. **De procesador**: sin ellas.

## La ecuación del tiempo

- [[ciclos-y-frecuencia|Tiempo]] = ciclos ÷ frecuencia. [[presupuesto-de-ciclos|Ciclos disponibles]] = tiempo × frecuencia.
- Tiempo = instrucciones × [[cpi|CPI]] ÷ frecuencia. IPC = 1 ÷ CPI.
- [[cpi-medio|CPI medio]]: suma de proporción × ciclos.
- [[de-que-depende-el-tiempo|Depende de los tres]]: mirar solo uno engaña.

## Comparar

- [[comparar-tiempos|Aceleración]] = antes ÷ después.
- [[amdahl-al-mejorar-una-parte|Amdahl]]: 1 ÷ ((1 − f) + f ÷ m); límite, 1 ÷ (1 − f).
- [[hacer-rapido-lo-frecuente|Mejora lo que más tiempo ocupa]].

## Cifras que engañan

- [[mips-y-flops|MIPS]] = MHz ÷ CPI; solo con el mismo juego y programa. **FLOPS**: operaciones con decimales.
- [[programas-de-prueba|Programas de prueba]]: mejor reales. [[media-geometrica|Media geométrica]] de los cocientes.

## Velocidad y energía

- [[potencia-dinamica|Potencia]] ∝ C · V² · f. [[energia-de-una-tarea|Energía]] = potencia × tiempo.

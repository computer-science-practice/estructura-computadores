---
title: 'Tema 17. Tipos de memoria y jerarquía'
description: Resumen del tema 17 de Estructura de Computadores para repasar.
sidebar:
  label: '17. Tipos de memoria y jerarquía'
  order: 17
---

## Memorias

- [[capacidad-tiempo-y-coste|Capacidad, tiempo y coste]]: no se puede tener todo.
- [[volatil-o-no|Volátil]]: registros, caché y memoria principal. [[kb-y-kib|KiB = 1024 bytes; kB = 1000]].
- [[sram|SRAM]]: seis transistores, rápida, cachés. [[dram|DRAM]]: un condensador, densa, memoria principal, con [[refresco|refresco]].
- [[filas-y-columnas|Abrir la fila cuesta más que elegir la columna]].
- [[chips-de-memoria|Chips]]: posiciones × bits; en paralelo hasta llenar el bus.
- [[ancho-de-banda-de-memoria|Ancho de banda]] = transferencias por segundo × bytes.
- [[memoria-flash|Flash]]: se escribe por páginas y se borra por bloques. [[memoria-rom|ROM]]: solo lectura.
- [[disco-magnetico|Disco]] = búsqueda + media vuelta + transferencia.

## Jerarquía

- [[jerarquia-de-memoria|Niveles]]: registros, L1, L2, L3, memoria, disco. [[quien-mueve-los-datos|Cada uno copia del siguiente]].
- [[localidad-temporal|Localidad temporal]]: se repite. [[localidad-espacial|Localidad espacial]]: se usa lo de al lado.
- [[bloques-entre-niveles|Se traen bloques]], casi siempre de 64 bytes. [[poca-localidad|Sin localidad, no compensa]].

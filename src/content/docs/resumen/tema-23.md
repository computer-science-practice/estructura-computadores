---
title: 'Tema 23. Acceso directo a memoria (DMA)'
description: Resumen del tema 23 de Estructura de Computadores para repasar.
sidebar:
  label: '23. Acceso directo a memoria (DMA)'
  order: 23
---

## Cómo funciona

- [[dma|DMA]]: un controlador copia entre el dispositivo y la memoria.
- [[programar-el-dma|Se programa]] con dirección, cantidad, sentido y empezar. [[final-del-dma|Una interrupción]] por bloque.
- [[dma-en-el-dispositivo|Cada dispositivo rápido]] lleva el suyo.
- [[robo-de-ciclo|Robo de ciclo]], un dato cada vez; ráfaga, varios. [[dos-que-usan-la-memoria|Los dos comparten la memoria]].
- [[tiempo-de-bus|Tiempo de bus]] = veces × (pedir + datos + soltar).

## Cuidado y elección

- [[direcciones-fisicas|Direcciones físicas]], y listas de trozos.
- [[dma-y-cache|Caché]]: invalidar antes de leer lo que escribe el dispositivo; guardar lo sucio antes de que lea.
- [[doble-bufer|Doble búfer]]: uno se llena mientras se usa el otro.
- [[coste-del-dma|Coste]] = bloques × (programar + interrupción). [[cuando-no-compensa|Con pocos bytes no compensa]].
- [[las-tres-tecnicas|Sondeo, interrupciones y DMA]]: quién espera y quién copia. [[copiar-de-verdad|Una segunda copia]] quita parte de la ventaja.
- [[todo-junto|Todo junto]], de un botón a la pantalla.

---
title: 'Tema 21. Buses, dispositivos y entrada/salida programada'
description: Resumen del tema 21 de Estructura de Computadores para repasar.
sidebar:
  label: '21. Buses, dispositivos y entrada/salida programada'
  order: 21
---

## Dispositivos

- [[dispositivo-y-controlador|Controlador]]: el circuito. Driver: el programa. Un [[velocidades-muy-distintas|búfer]] iguala las velocidades.
- [[registros-del-controlador|Registros]] de datos, estado y control.
- [[entrada-salida-en-memoria|En el mapa de memoria]], con `mov` o `lw`; o con [[instrucciones-de-entrada-salida|puertos]], `in` y `out`. [[solo-el-nucleo|Solo desde el núcleo]].
- [[no-guardar-en-la-cache|Sin caché]] y, en C, con `volatile`.

## Entrada/salida programada

- [[pasos-de-una-operacion|Programar, transferir y acabar]].
- [[sondeo|Sondeo]]: mirar el estado en un bucle. [[coste-del-sondeo|El procesador no hace otra cosa]].
- [[sondeo-de-vez-en-cuando|De vez en cuando]]: consultas por segundo × coste. [[varios-dispositivos|El orden es la prioridad]].

## Buses

- [[paralelo-y-serie|Serie]], para distancias y mucha velocidad. [[sincrono-y-asincrono|Síncrono]], con reloj; asíncrono, con señales.
- [[arbitraje|Árbitro]] si se comparte; en punto a punto no hace falta.
- [[ancho-de-banda-de-un-enlace|Datos por segundo]] = bits por segundo × parte útil / 8. [[buses-de-hoy|PCI Express, USB, SATA]].

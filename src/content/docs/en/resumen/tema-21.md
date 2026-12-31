---
title: 'Topic 21. Buses, devices and programmed input/output'
description: Summary of Computer Organisation topic 21 for revision.
sidebar:
  label: '21. Buses, devices and programmed input/output'
  order: 21
---

## Devices

- [[dispositivo-y-controlador|Controller]]: the circuit. Driver: the program. A [[velocidades-muy-distintas|buffer]] evens out the speeds.
- Data, status and control [[registros-del-controlador|registers]].
- [[entrada-salida-en-memoria|Memory-mapped]], with `mov` or `lw`; or with [[instrucciones-de-entrada-salida|ports]], `in` and `out`. [[solo-el-nucleo|Only from the kernel]].
- [[no-guardar-en-la-cache|No caching]] and, in C, with `volatile`.

## Programmed input/output

- [[pasos-de-una-operacion|Set up, transfer and finish]].
- [[sondeo|Polling]]: looking at the status in a loop. [[coste-del-sondeo|The processor does nothing else]].
- [[sondeo-de-vez-en-cuando|Every so often]]: checks per second × cost. [[varios-dispositivos|The order is the priority]].

## Buses

- [[paralelo-y-serie|Serial]], for distance and high speed. [[sincrono-y-asincrono|Synchronous]], with a clock; asynchronous, with signals.
- An [[arbitraje|arbiter]] if shared; point-to-point needs none.
- [[ancho-de-banda-de-un-enlace|Data per second]] = bits per second × useful part / 8. [[buses-de-hoy|PCI Express, USB, SATA]].

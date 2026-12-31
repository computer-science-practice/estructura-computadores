---
title: 'Tema 20. Memoria virtual'
description: Resumen del tema 20 de Estructura de Computadores para repasar.
sidebar:
  label: '20. Memoria virtual'
  order: 20
---

## Traducir

- [[direccion-virtual-y-fisica|Virtual]], la del programa; física, la de la memoria. Las traduce la MMU.
- [[para-que-memoria-virtual|Sirve]] para aislar, colocar y usar el disco.
- [[pagina-y-marco|Página]] virtual, [[pagina-y-marco|marco]] físico: 4 KiB.
- [[traducir-una-direccion|Se cambia la página por el marco]] y el desplazamiento queda igual.
- [[tabla-de-paginas|Tabla de páginas]]: en memoria, una por programa. [[bits-de-una-entrada|Cada entrada]]: marco, válida y permisos.
- [[fallo-de-pagina|Fallo de página]]: la atiende el sistema operativo y se repite la instrucción.

## Que sea rápido y quepa

- [[tamano-de-la-tabla|Entradas]] = páginas virtuales. [[tabla-de-varios-niveles|Con varios niveles]], solo existen las tablas que se usan.
- [[coste-de-traducir|Un acceso más por nivel]]. La [[tlb|TLB]] guarda las últimas traducciones.
- [[tiempo-con-tlb|Tiempo añadido]] = TLB + fallos × recorrido. [[alcance-de-la-tlb|Alcance]] = entradas × página.
- [[tres-cosas-distintas|Fallo de caché, de TLB y de página]] son cosas distintas.
- [[tlb-y-cache|La L1 se mira a la vez que la TLB]]. [[cambiar-de-programa|Al cambiar de programa, la TLB no vale]].

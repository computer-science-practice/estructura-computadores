---
title: 'Tema 22. Interrupciones y excepciones'
description: Resumen del tema 22 de Estructura de Computadores para repasar.
sidebar:
  label: '22. Interrupciones y excepciones'
  order: 22
---

## Interrupciones

- [[interrupcion|El dispositivo avisa]] y el programa sigue después donde estaba.
- [[que-hace-el-procesador|El circuito]] acaba la instrucción, [[lo-que-se-guarda|guarda PC e indicadores]], pasa a modo núcleo y salta.
- [[rutina-de-servicio|Rutina de servicio]]: guardar registros, atender, retirar el aviso, recuperar e `iretq`. [[no-es-una-llamada|No puede cambiar ningún registro]].
- [[tabla-de-vectores|El vector]] es el índice en la tabla de rutinas.
- [[enmascarar|Enmascarar]]: dejar pendientes. [[prioridades|Prioridades]] y [[interrupciones-anidadas|anidadas]]: solo interrumpe la de más prioridad.

## Excepciones y costes

- [[excepcion|Excepción]]: la causa la instrucción. [[interrupcion-o-excepcion|Es síncrona]]; la interrupción, asíncrona.
- [[volver-a-la-misma-o-a-la-siguiente|Fallo]], repite la instrucción; trampa, sigue por la siguiente.
- [[llamada-al-sistema-como-excepcion|Al núcleo se entra]] por interrupción, excepción o llamada al sistema.
- [[excepciones-y-segmentacion|Precisa]]: acaban las de delante y se anulan las de detrás.
- [[coste-de-una-interrupcion|Coste]] = avisos por segundo × (cambio + rutina). [[demasiadas-interrupciones|Con datos rápidos, un aviso por bloque]].
- [[latencia-de-interrupcion|Rutinas cortas]]. [[interrupcion-del-reloj|El reloj devuelve el control al sistema]].

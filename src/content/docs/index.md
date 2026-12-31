---
title: Estructura de Computadores
description: Material de refuerzo para entender cómo ejecuta un computador un programa (ensamblador x86-64, el procesador por dentro, la memoria caché y virtual y la entrada y salida) para el Grado en Ingeniería Informática.
tableOfContents: false
---

Escribes `total = total + puntos;` y el programa suma. Entre esa línea y el resultado hay instrucciones, registros, cachés, un procesador que
empieza una instrucción antes de acabar la anterior y dispositivos que avisan cuando tienen algo que decir. Esta asignatura recorre ese camino.

Tiene cinco partes: las piezas del **computador** y cómo se mide su rapidez; **programar en ensamblador** x86-64, el de la mayoría de los
ordenadores de sobremesa; el **procesador por dentro**, que se construye pieza a pieza con unas pocas instrucciones de RISC-V; la **memoria**, desde la
caché hasta la memoria virtual, y la **entrada y salida**.

El ensamblador se escribe y se ejecuta en la propia página, paso a paso. Un mismo ejemplo aparece en varios temas: una consola de videojuegos portátil
con un juego de fichas sobre un tablero.

Hace falta saber leer y escribir programas sencillos en C, como los de
[Fundamentos de la Programación](https://computer-science-practice.github.io/fundamentos-programacion/), y conocer el binario y los circuitos de
[Fundamentos de Computadores](https://computer-science-practice.github.io/fundamentos-computadores/).

Según la universidad, esta materia tiene otros nombres, como "Organización de Computadores" o "Estructura y Organización de Computadores", y a veces
usa otro procesador. El contenido también puede variar: compáralo con la guía docente de la tuya.

## Qué vas a encontrar

- **Temario**: la explicación completa de cada tema, con ejemplos resueltos, programas y dibujos.
- **Conceptos**: una ficha por definición, regla o método. Los términos enlazados del texto abren
  una ventanita con la definición, sin salir de la página.
- **Resumen**: cada tema en una página, para repasar.
- **[Ejercicios](ejercicios/)**: entre 60 y 100 por tema, de nivel fácil, medio y difícil, con pistas y corrección al momento. Escribes
  código que se ejecuta en la página, completas programas y rellenas tablas. Cada tema tiene además un examen.
- **[Práctica rápida](practica-rapida/)**: ejercicios al azar de uno en uno, para un rato suelto.
  Eliges los temas y el nivel, y lo dejas cuando quieras.
- **[Examen final](examen-final/)**: diez preguntas de nivel medio y difícil de los temas que
  elijas, sin saber de cuál es cada una.
- **[Simulador](simulador/)**: escribe ensamblador x86-64 y míralo ejecutarse, con sus registros, su pila y su memoria.
- **[Instrucciones](instrucciones/)**: las de x86-64 que usa la asignatura, con un ejemplo de cada una, y el papel de los registros.
- **[Equivalencias](equivalencias/)**: lo mismo en x86-64, ARM y RISC-V, en columnas.
- **[Proyectos](proyectos/)**: programas en ensamblador y C para tu ordenador, con pruebas y solución.
- **[Recursos](recursos/)**: libros abiertos, vídeos y herramientas gratuitas.
- **[Referencias](referencias/)**: de dónde sale el material, con la bibliografía de la asignatura.


Cada tema se apoya en los anteriores, así que lo mejor es seguir el orden.

## Los temas

### El computador

1. [Cómo se organiza un computador](temario/tema-1/) · [resumen](resumen/tema-1/) · [ejercicios](ejercicios/tema-1/) · [examen](ejercicios/tema-1/examen/)
2. [Medir el rendimiento](temario/tema-2/) · [resumen](resumen/tema-2/) · [ejercicios](ejercicios/tema-2/) · [examen](ejercicios/tema-2/examen/)

### Programar en ensamblador

3. [Registros, memoria y el primer programa](temario/tema-3/) · [resumen](resumen/tema-3/) · [ejercicios](ejercicios/tema-3/) · [examen](ejercicios/tema-3/examen/)
4. [Mover datos: los modos de direccionamiento](temario/tema-4/) · [resumen](resumen/tema-4/) · [ejercicios](ejercicios/tema-4/) · [examen](ejercicios/tema-4/examen/)
5. [Operaciones aritméticas y con bits](temario/tema-5/) · [resumen](resumen/tema-5/) · [ejercicios](ejercicios/tema-5/) · [examen](ejercicios/tema-5/examen/)
6. [Decisiones y bucles](temario/tema-6/) · [resumen](resumen/tema-6/) · [ejercicios](ejercicios/tema-6/) · [examen](ejercicios/tema-6/examen/)
7. [Vectores, matrices y estructuras](temario/tema-7/) · [resumen](resumen/tema-7/) · [ejercicios](ejercicios/tema-7/) · [examen](ejercicios/tema-7/examen/)
8. [La pila y las subrutinas](temario/tema-8/) · [resumen](resumen/tema-8/) · [ejercicios](ejercicios/tema-8/) · [examen](ejercicios/tema-8/examen/)
9. [Unir C y ensamblador, y llamar al sistema](temario/tema-9/) · [resumen](resumen/tema-9/) · [ejercicios](ejercicios/tema-9/) · [examen](ejercicios/tema-9/examen/)

### El procesador por dentro

10. [Juegos de instrucciones: x86-64, ARM y RISC-V](temario/tema-10/) · [resumen](resumen/tema-10/) · [ejercicios](ejercicios/tema-10/) · [examen](ejercicios/tema-10/examen/)
11. [Codificar instrucciones](temario/tema-11/) · [resumen](resumen/tema-11/) · [ejercicios](ejercicios/tema-11/) · [examen](ejercicios/tema-11/examen/)
12. [El camino de datos](temario/tema-12/) · [resumen](resumen/tema-12/) · [ejercicios](ejercicios/tema-12/) · [examen](ejercicios/tema-12/examen/)
13. [La unidad de control, cableada y microprogramada](temario/tema-13/) · [resumen](resumen/tema-13/) · [ejercicios](ejercicios/tema-13/) · [examen](ejercicios/tema-13/examen/)
14. [Multiplicar, dividir y calcular con decimales](temario/tema-14/) · [resumen](resumen/tema-14/) · [ejercicios](ejercicios/tema-14/) · [examen](ejercicios/tema-14/examen/)
15. [Segmentación](temario/tema-15/) · [resumen](resumen/tema-15/) · [ejercicios](ejercicios/tema-15/) · [examen](ejercicios/tema-15/examen/)
16. [Los riesgos de la segmentación](temario/tema-16/) · [resumen](resumen/tema-16/) · [ejercicios](ejercicios/tema-16/) · [examen](ejercicios/tema-16/examen/)

### La memoria

17. [Tipos de memoria y jerarquía](temario/tema-17/) · [resumen](resumen/tema-17/) · [ejercicios](ejercicios/tema-17/) · [examen](ejercicios/tema-17/examen/)
18. [La caché: dónde se guarda cada bloque](temario/tema-18/) · [resumen](resumen/tema-18/) · [ejercicios](ejercicios/tema-18/) · [examen](ejercicios/tema-18/examen/)
19. [La caché: reemplazo, escritura y rendimiento](temario/tema-19/) · [resumen](resumen/tema-19/) · [ejercicios](ejercicios/tema-19/) · [examen](ejercicios/tema-19/examen/)
20. [Memoria virtual](temario/tema-20/) · [resumen](resumen/tema-20/) · [ejercicios](ejercicios/tema-20/) · [examen](ejercicios/tema-20/examen/)

### Entrada y salida

21. [Buses, dispositivos y entrada/salida programada](temario/tema-21/) · [resumen](resumen/tema-21/) · [ejercicios](ejercicios/tema-21/) · [examen](ejercicios/tema-21/examen/)
22. [Interrupciones y excepciones](temario/tema-22/) · [resumen](resumen/tema-22/) · [ejercicios](ejercicios/tema-22/) · [examen](ejercicios/tema-22/examen/)
23. [Acceso directo a memoria (DMA)](temario/tema-23/) · [resumen](resumen/tema-23/) · [ejercicios](ejercicios/tema-23/) · [examen](ejercicios/tema-23/examen/)


# Estructura de Computadores

Asignatura de Estructura de Computadores de **Computer Science Practice**, un proyecto con material
de refuerzo para el Grado en Ingeniería Informática. Explica qué hace un computador cuando ejecuta
un programa: el ensamblador, el procesador por dentro, la memoria y los dispositivos. El contenido
sigue los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/estructura-computadores/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con programas y figuras. |
| Conceptos | Una ficha por concepto. |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | 100 por tema (60 en cinco de ellos), de tres niveles, con pistas y corrección al momento, y un examen por tema. En los de ensamblador se escribe código, que se ejecuta en la página. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Simulador | Programas en ensamblador x86-64 que se ejecutan en el navegador, paso a paso. |
| Instrucciones | Las de x86-64 que usa la asignatura, con un ejemplo de cada una, y el papel de los registros. |
| Equivalencias | Lo mismo en x86-64, ARM y RISC-V, en columnas. |
| Proyectos | Dos programas en ensamblador y C para hacer en tu ordenador, con pruebas y solución. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Veintitrés temas en cinco bloques:

**El computador**

1. [Cómo se organiza un computador](https://computer-science-practice.github.io/estructura-computadores/temario/tema-1/)
2. [Medir el rendimiento](https://computer-science-practice.github.io/estructura-computadores/temario/tema-2/)

**Programar en ensamblador**

3. [Registros, memoria y el primer programa](https://computer-science-practice.github.io/estructura-computadores/temario/tema-3/)
4. [Mover datos: los modos de direccionamiento](https://computer-science-practice.github.io/estructura-computadores/temario/tema-4/)
5. [Operaciones aritméticas y con bits](https://computer-science-practice.github.io/estructura-computadores/temario/tema-5/)
6. [Decisiones y bucles](https://computer-science-practice.github.io/estructura-computadores/temario/tema-6/)
7. [Vectores, matrices y estructuras](https://computer-science-practice.github.io/estructura-computadores/temario/tema-7/)
8. [La pila y las subrutinas](https://computer-science-practice.github.io/estructura-computadores/temario/tema-8/)
9. [Unir C y ensamblador, y llamar al sistema](https://computer-science-practice.github.io/estructura-computadores/temario/tema-9/)

**El procesador por dentro**

10. [Juegos de instrucciones: x86-64, ARM y RISC-V](https://computer-science-practice.github.io/estructura-computadores/temario/tema-10/)
11. [Codificar instrucciones](https://computer-science-practice.github.io/estructura-computadores/temario/tema-11/)
12. [El camino de datos](https://computer-science-practice.github.io/estructura-computadores/temario/tema-12/)
13. [La unidad de control, cableada y microprogramada](https://computer-science-practice.github.io/estructura-computadores/temario/tema-13/)
14. [Multiplicar, dividir y calcular con decimales](https://computer-science-practice.github.io/estructura-computadores/temario/tema-14/)
15. [Segmentación](https://computer-science-practice.github.io/estructura-computadores/temario/tema-15/)
16. [Los riesgos de la segmentación](https://computer-science-practice.github.io/estructura-computadores/temario/tema-16/)

**La memoria**

17. [Tipos de memoria y jerarquía](https://computer-science-practice.github.io/estructura-computadores/temario/tema-17/)
18. [La caché: dónde se guarda cada bloque](https://computer-science-practice.github.io/estructura-computadores/temario/tema-18/)
19. [La caché: reemplazo, escritura y rendimiento](https://computer-science-practice.github.io/estructura-computadores/temario/tema-19/)
20. [Memoria virtual](https://computer-science-practice.github.io/estructura-computadores/temario/tema-20/)

**Entrada y salida**

21. [Buses, dispositivos y entrada/salida programada](https://computer-science-practice.github.io/estructura-computadores/temario/tema-21/)
22. [Interrupciones y excepciones](https://computer-science-practice.github.io/estructura-computadores/temario/tema-22/)
23. [Acceso directo a memoria (DMA)](https://computer-science-practice.github.io/estructura-computadores/temario/tema-23/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

Las figuras se dibujan al compilar, a partir de los datos escritos en el temario y en los
ejercicios. La configuración común, el encabezado, el pie y el despliegue vienen del repositorio
compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).

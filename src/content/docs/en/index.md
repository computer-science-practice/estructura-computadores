---
title: Computer Organisation
description: Study material for understanding how a computer runs a program (x86-64 assembly, the processor from the inside, cache and virtual memory, and input and output) for Computer Science degree students.
tableOfContents: false
---

You write `total = total + points;` and the program adds. Between that line and the result there are instructions, registers, caches, a processor that
starts one instruction before finishing the previous one, and devices that speak up when they have something to say. This subject follows that path.

It has five parts: the pieces of the **computer** and how its speed is measured; **programming in assembly** for x86-64, the one in most desktop
computers; the **processor from the inside**, built piece by piece with a few RISC-V instructions; **memory**, from the cache to virtual
memory; and **input and output**.

Assembly is written and run on the page itself, step by step. The same example appears in several topics: a handheld video game console
with a tile game on a board.

You need to be able to read and write simple C programs, like those in
[Programming Fundamentals](https://computer-science-practice.github.io/fundamentos-programacion/en/), and to know binary and the circuits in
[Computer Fundamentals](https://computer-science-practice.github.io/fundamentos-computadores/en/).

Depending on the university, this subject has other names, such as "Computer Architecture" or "Organización de Computadores" in Spanish, and
sometimes uses another processor. The content may also vary: compare it with the syllabus of your own course.

## What you will find

- **Lessons**: the full explanation of each topic, with worked examples, programs and drawings.
- **Concepts**: one card per definition, rule or method. Linked terms in the text open a small window
  with the definition, without leaving the page.
- **Summary**: each topic on one page, for revision.
- **[Exercises](ejercicios/)**: between 60 and 100 per topic, easy, intermediate and hard, with hints and instant checking. You write code
  that runs on the page, complete programs and fill in tables. Each topic also has an exam.
- **[Quick practice](practica-rapida/)**: random exercises one at a time, for when you have a
  moment. You choose the topics and the level, and stop whenever you want.
- **[Final exam](examen-final/)**: ten intermediate and hard questions from the topics you
  choose, without knowing which topic each one comes from.
- **[Simulator](simulador/)**: write x86-64 assembly and watch it run, with its registers, its stack and its memory.
- **[Instructions](instrucciones/)**: the x86-64 ones used in the subject, with an example of each, and the role of the registers.
- **[Equivalents](equivalencias/)**: the same thing in x86-64, ARM and RISC-V, in columns.
- **[Projects](proyectos/)**: assembly and C programs for your own computer, with tests and a solution.
- **[Resources](recursos/)**: open books, videos and free tools.
- **[References](referencias/)**: where the material comes from, with the subject's bibliography.


Each topic builds on the previous ones, so it is best to follow the order.

## The topics

### The computer

1. [How a computer is organised](temario/tema-1/) · [summary](resumen/tema-1/) · [exercises](ejercicios/tema-1/) · [exam](ejercicios/tema-1/examen/)
2. [Measuring performance](temario/tema-2/) · [summary](resumen/tema-2/) · [exercises](ejercicios/tema-2/) · [exam](ejercicios/tema-2/examen/)

### Programming in assembly

3. [Registers, memory and the first program](temario/tema-3/) · [summary](resumen/tema-3/) · [exercises](ejercicios/tema-3/) · [exam](ejercicios/tema-3/examen/)
4. [Moving data: addressing modes](temario/tema-4/) · [summary](resumen/tema-4/) · [exercises](ejercicios/tema-4/) · [exam](ejercicios/tema-4/examen/)
5. [Arithmetic and bitwise operations](temario/tema-5/) · [summary](resumen/tema-5/) · [exercises](ejercicios/tema-5/) · [exam](ejercicios/tema-5/examen/)
6. [Decisions and loops](temario/tema-6/) · [summary](resumen/tema-6/) · [exercises](ejercicios/tema-6/) · [exam](ejercicios/tema-6/examen/)
7. [Arrays, matrices and structures](temario/tema-7/) · [summary](resumen/tema-7/) · [exercises](ejercicios/tema-7/) · [exam](ejercicios/tema-7/examen/)
8. [The stack and subroutines](temario/tema-8/) · [summary](resumen/tema-8/) · [exercises](ejercicios/tema-8/) · [exam](ejercicios/tema-8/examen/)
9. [Joining C and assembly, and calling the system](temario/tema-9/) · [summary](resumen/tema-9/) · [exercises](ejercicios/tema-9/) · [exam](ejercicios/tema-9/examen/)

### Inside the processor

10. [Instruction sets: x86-64, ARM and RISC-V](temario/tema-10/) · [summary](resumen/tema-10/) · [exercises](ejercicios/tema-10/) · [exam](ejercicios/tema-10/examen/)
11. [Encoding instructions](temario/tema-11/) · [summary](resumen/tema-11/) · [exercises](ejercicios/tema-11/) · [exam](ejercicios/tema-11/examen/)
12. [The datapath](temario/tema-12/) · [summary](resumen/tema-12/) · [exercises](ejercicios/tema-12/) · [exam](ejercicios/tema-12/examen/)
13. [The control unit, hardwired and microprogrammed](temario/tema-13/) · [summary](resumen/tema-13/) · [exercises](ejercicios/tema-13/) · [exam](ejercicios/tema-13/examen/)
14. [Multiplying, dividing and computing with fractions](temario/tema-14/) · [summary](resumen/tema-14/) · [exercises](ejercicios/tema-14/) · [exam](ejercicios/tema-14/examen/)
15. [Pipelining](temario/tema-15/) · [summary](resumen/tema-15/) · [exercises](ejercicios/tema-15/) · [exam](ejercicios/tema-15/examen/)
16. [Pipeline hazards](temario/tema-16/) · [summary](resumen/tema-16/) · [exercises](ejercicios/tema-16/) · [exam](ejercicios/tema-16/examen/)

### Memory

17. [Types of memory and the hierarchy](temario/tema-17/) · [summary](resumen/tema-17/) · [exercises](ejercicios/tema-17/) · [exam](ejercicios/tema-17/examen/)
18. [The cache: where each block is stored](temario/tema-18/) · [summary](resumen/tema-18/) · [exercises](ejercicios/tema-18/) · [exam](ejercicios/tema-18/examen/)
19. [The cache: replacement, writing and performance](temario/tema-19/) · [summary](resumen/tema-19/) · [exercises](ejercicios/tema-19/) · [exam](ejercicios/tema-19/examen/)
20. [Virtual memory](temario/tema-20/) · [summary](resumen/tema-20/) · [exercises](ejercicios/tema-20/) · [exam](ejercicios/tema-20/examen/)

### Input and output

21. [Buses, devices and programmed input/output](temario/tema-21/) · [summary](resumen/tema-21/) · [exercises](ejercicios/tema-21/) · [exam](ejercicios/tema-21/examen/)
22. [Interrupts and exceptions](temario/tema-22/) · [summary](resumen/tema-22/) · [exercises](ejercicios/tema-22/) · [exam](ejercicios/tema-22/examen/)
23. [Direct memory access (DMA)](temario/tema-23/) · [summary](resumen/tema-23/) · [exercises](ejercicios/tema-23/) · [exam](ejercicios/tema-23/examen/)


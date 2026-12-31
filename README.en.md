# Computer Organisation

The Computer Organisation course of **Computer Science Practice**, a project with study material for
the Computer Engineering degree. It explains what a computer does when it runs a program: assembly,
the processor from the inside, memory and devices. The content follows the curricula of Spanish
universities.

Website: https://computer-science-practice.github.io/estructura-computadores/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with programs and figures. |
| Concepts | One card per concept. |
| Summary | A condensed version of each topic, for revision. |
| Exercises | 100 per topic (60 in five of them), at three levels, with hints and instant marking, and an exam per topic. In the assembly ones you write code, which runs on the page. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Simulator | Programs in x86-64 assembly that run in the browser, step by step. |
| Instructions | The x86-64 ones used in the subject, with an example of each, and the role of the registers. |
| Equivalents | The same thing in x86-64, ARM and RISC-V, in columns. |
| Projects | Two programs in assembly and C to write on your own computer, with tests and a solution. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Twenty-three topics in five blocks:

**The computer**

1. [How a computer is organised](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-1/)
2. [Measuring performance](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-2/)

**Programming in assembly**

3. [Registers, memory and the first program](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-3/)
4. [Moving data: addressing modes](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-4/)
5. [Arithmetic and bitwise operations](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-5/)
6. [Decisions and loops](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-6/)
7. [Arrays, matrices and structures](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-7/)
8. [The stack and subroutines](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-8/)
9. [Joining C and assembly, and calling the system](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-9/)

**Inside the processor**

10. [Instruction sets: x86-64, ARM and RISC-V](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-10/)
11. [Encoding instructions](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-11/)
12. [The datapath](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-12/)
13. [The control unit, hardwired and microprogrammed](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-13/)
14. [Multiplying, dividing and computing with fractions](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-14/)
15. [Pipelining](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-15/)
16. [Pipeline hazards](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-16/)

**Memory**

17. [Types of memory and the hierarchy](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-17/)
18. [The cache: where each block is stored](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-18/)
19. [The cache: replacement, writing and performance](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-19/)
20. [Virtual memory](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-20/)

**Input and output**

21. [Buses, devices and programmed input/output](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-21/)
22. [Interrupts and exceptions](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-22/)
23. [Direct memory access (DMA)](https://computer-science-practice.github.io/estructura-computadores/en/temario/tema-23/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
astro.config.mjs         ← course configuration
```

The figures are drawn at build time, from the data written in the lessons and the exercises. The
shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).

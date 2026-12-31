// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'estructura-computadores',
	parts: [
		{ label: { es: 'El computador', en: 'The computer' }, topics: [1, 2] },
		{ label: { es: 'Programar en ensamblador', en: 'Programming in assembly' }, topics: [3, 4, 5, 6, 7, 8, 9] },
		{ label: { es: 'El procesador por dentro', en: 'Inside the processor' }, topics: [10, 11, 12, 13, 14, 15, 16] },
		{ label: { es: 'La memoria', en: 'Memory' }, topics: [17, 18, 19, 20] },
		{ label: { es: 'Entrada y salida', en: 'Input and output' }, topics: [21, 22, 23] },
	],
	figures: '@computer-science-practice/toolkit/figures/redes/figure.js',
	digital: true,
	name: { es: 'Estructura de Computadores', en: 'Computer Organisation' },
	starlight: {
		customCss: [
			'@computer-science-practice/toolkit/styles/figures.css',
			'./src/styles/estructura-computadores.css',
		],
	},
	description: {
		es: 'Qué hace un computador cuando ejecuta un programa: ensamblador x86-64 que se ejecuta en la página, el procesador por dentro con RISC-V, la memoria caché y virtual, y la entrada y salida.',
		en: 'What a computer does when it runs a program: x86-64 assembly that runs on the page, the processor from the inside with RISC-V, cache and virtual memory, and input and output.',
	},
});

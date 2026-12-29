import {readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {expect, it} from 'vitest';

/*
 * The library must run on Safari 14.1. TypeScript already refuses what JavaScript got after ES2021 (`lib` in tsconfig.json), `.at()` for example.
 * This is for what it can't know: CSS, and what browsers got since. A line may say why it is all right: `newer: ...`.
 */
const tooNew: Record<string, RegExp> = {
	':has(), Safari 15.4': /:has\(/,
	// Built for older browsers it becomes :-webkit-any(), which outweighs the rules after it.
	':is() and :where(), Safari 14': /:(is|where)\(/,
	'color-mix(), Safari 16.2': /color-mix\(/,
	'light-dark(), Safari 17.5': /light-dark\(/,
	'@layer, Safari 15.4': /@layer\b/,
	'@container, Safari 16': /@container\b/,
	'dvh and the like, Safari 15.4': /\d[sdl]v[hwib]\b/,
	'relative colours, Safari 16.4': /(rgb|hsl)a?\(from /,
	'nested rules, Safari 16.5': /^\s*&(?!&)/m,
	'inset, Safari 14.1 but not Chrome 86': /^\s*inset:/m,
	'aspect-ratio, Safari 15': /aspect-ratio:/,
	'<dialog>, Safari 15.4': /<dialog|showModal\(/,
	'popover, Safari 17': /popover/i,
	'structuredClone(), Safari 15.4': /structuredClone\(/,
	'crypto.randomUUID(), Safari 15.4': /randomUUID\(/,
	'AbortSignal.timeout() and any(), Safari 16': /AbortSignal\.(timeout|any)\(/,
	'scheduler and requestIdleCallback': /\b(scheduler\.|requestIdleCallback\()/,
};

const files = readdirSync('src/lib', {recursive: true, withFileTypes: true})
	.filter(entry => entry.isFile())
	.map(entry => join(entry.parentPath, entry.name));

it('uses nothing that Safari 14.1 does not know', () => {
	const found = files.flatMap(file => {
		const lines = readFileSync(file, 'utf8').split('\n').filter(line => !line.includes('newer:'));

		return Object.entries(tooNew).filter(([, pattern]) => pattern.test(lines.join('\n'))).map(([name]) => `${file}: ${name}`);
	});

	expect(files.length).toBeGreaterThan(50);
	expect(found).toEqual([]);
});

it('has all colours in theme.css', () => {
	const literal = /#[\da-f]{3,8}\b(?=[;,)'"])|\brgba?\(\s*\d|\bhsla?\(\s*\d|:\s*(white|black)\b/i;

	const found = files
		.filter(file => /\.(svelte|ts)$/.test(file) && !file.endsWith('colour.ts'))
		.flatMap(file => readFileSync(file, 'utf8').split('\n').filter(line => literal.test(line)).map(line => `${file}: ${line.trim()}`));

	expect(found).toEqual([]);
});

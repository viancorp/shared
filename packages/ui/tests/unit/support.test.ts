import {readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {expect, it} from 'vitest';

/*
 * The library must run on Safari 15.4, Chrome 98 and Firefox 94. TypeScript already refuses what JavaScript got after ES2022 (`lib` in
 * tsconfig.json), `.findLast()` for example.
 * This is for what it can't know: CSS, and what browsers got since. A line may say why it is all right: `newer: ...`.
 */
const tooNew: Record<string, RegExp> = {
	':has(), Chrome 105': /:has\(/,
	'color-mix(), Safari 16.2': /color-mix\(/,
	'light-dark(), Safari 17.5': /light-dark\(/,
	'@layer, Chrome 99': /@layer\b/,
	'@container, Safari 16': /@container\b/,
	'dvh and the like, Chrome 108': /\d[sdl]v[hwib]\b/,
	'relative colours, Safari 16.4': /(rgb|hsl)a?\(from /,
	'nested rules, Safari 16.5': /^\s*&(?!&)/m,
	'<dialog>, Firefox 98': /<dialog|showModal\(/,
	'popover, Safari 17': /popover/i,
	'crypto.randomUUID(), Firefox 95': /randomUUID\(/,
	'AbortSignal.timeout() and any(), Safari 16': /AbortSignal\.(timeout|any)\(/,
	'scheduler and requestIdleCallback': /\b(scheduler\.|requestIdleCallback\()/,
};

const files = readdirSync('src/lib', {recursive: true, withFileTypes: true})
	.filter(entry => entry.isFile())
	.map(entry => join(entry.parentPath, entry.name));

it('uses nothing that is too new for the browsers in the README', () => {
	const found = files.flatMap(file => {
		const lines = readFileSync(file, 'utf8').split('\n').filter(line => !line.includes('newer:'));

		return Object.entries(tooNew).filter(([, pattern]) => pattern.test(lines.join('\n'))).map(([name]) => `${file}: ${name}`);
	});

	expect(files.length).toBeGreaterThan(50);
	expect(found).toEqual([]);
});

it('needs nothing of an app but its peers', () => {
	const {peerDependencies} = JSON.parse(readFileSync('package.json', 'utf8')) as {peerDependencies: Record<string, string>};

	const needed = files
		.flatMap(file => [...readFileSync(file, 'utf8').matchAll(/\b(?:from|import)\s*\(?'([^'.][^']*)'/g)])
		.map(([, path]) => path.split('/').slice(0, path.startsWith('@') ? 2 : 1).join('/'));

	expect([...new Set(needed)]).toEqual(Object.keys(peerDependencies));
});

it('has all colours in theme.css', () => {
	const literal = /#[\da-f]{3,8}\b(?=[;,)'"])|\brgba?\(\s*\d|\bhsla?\(\s*\d|:\s*(white|black)\b/i;

	const found = files
		.filter(file => /\.(svelte|ts)$/.test(file) && !file.endsWith('colour.ts'))
		.flatMap(file => readFileSync(file, 'utf8').split('\n').filter(line => literal.test(line)).map(line => `${file}: ${line.trim()}`));

	expect(found).toEqual([]);
});

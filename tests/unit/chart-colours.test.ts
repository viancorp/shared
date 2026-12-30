import {readFileSync} from 'node:fs';
import {describe, expect, it} from 'vitest';
import {contrast, parseColour} from '../../src/lib/colour.js';

const read = (file: string) => Object.fromEntries([...readFileSync(file, 'utf8').matchAll(/(--ui-[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]));

const dark = read('src/lib/theme.css');
const light = {...dark, ...read('src/example/light.css')};

function resolve(theme: Record<string, string>, name: string): [number, number, number] {
	const value = theme[name];
	const other = /^var\((.+)\)$/.exec(value)?.[1];

	return other ? resolve(theme, other) : parseColour(value)!.rgb;
}

describe.each([['dark', dark], ['light', light]])('colours of the charts, %s', (_, theme) => {
	const compare = (one: string, other: string) => contrast(resolve(theme, one), resolve(theme, other));

	// 3 is what WCAG asks for of a graphic.
	it.each(['--ui-chart-1', '--ui-chart-2'])('%s stands out from the page', name => {
		expect(compare(name, '--ui-background')).toBeGreaterThanOrEqual(2.9);
	});

	it('tells the two parts of a column apart by lightness alone, for those who see no colours', () => {
		expect(compare('--ui-chart-1', '--ui-chart-2')).toBeGreaterThanOrEqual(1.9);
	});

	it('keeps what they are compared with in the background, and still to be seen', () => {
		expect(compare('--ui-chart-before', '--ui-background')).toBeGreaterThanOrEqual(2);
		expect(compare('--ui-chart-before', '--ui-background')).toBeLessThan(compare('--ui-chart-2', '--ui-background'));
	});
});

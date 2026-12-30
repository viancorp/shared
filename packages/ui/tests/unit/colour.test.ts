import {describe, expect, it} from 'vitest';
import {contrast, parseColour, tonesOf} from '../../src/lib/colour.js';

type Rgb = [number, number, number];

const DARK: Rgb = [26, 27, 30];
const LIGHT: Rgb = [255, 255, 255];

/** What the browser makes of `rgb(calc(...), ...)` with that `--ui-light` */
function resolve(css: string, light: 0 | 1): Rgb {
	const channels = css.slice(css.indexOf('(') + 1, -1).split(', ');

	return channels.map(channel => {
		const [, from, change] = /^calc\((\d+) \+ (-?\d+) \* var\(--ui-light\)\)$/.exec(channel) ?? [null, channel, '0'];
		return Number(from) + Number(change) * light;
	}) as Rgb;
}

function over(css: string, page: Rgb): Rgb {
	const [red, green, blue, alpha] = css.slice(5, -1).split(', ').map(Number);

	return [red, green, blue].map((value, index) => value * alpha + page[index] * (1 - alpha)) as Rgb;
}

describe('parseColour', () => {
	it('reads hex colours, short, long and see-through', () => {
		expect(parseColour('#fa0')).toEqual({rgb: [255, 170, 0], alpha: 1});
		expect(parseColour('#25262b')).toEqual({rgb: [37, 38, 43], alpha: 1});
		expect(parseColour('#25262b80')?.alpha).toBeCloseTo(.5, 2);
	});

	it('gives up on what is none', () => {
		expect(parseColour('#12')).toBeUndefined();
		expect(parseColour('var(--mine)')).toBeUndefined();
	});
});

describe('tonesOf', () => {
	const colours = ['#ffffff', '#000000', '#ffd43b', '#1a2b6b', '#ff6347', '#78c878', '#25262b', '#808080', '#ff0000', '#0000ff', '#00ff00'];

	it('gives texts that can be read, in a dark and in a light theme', () => {
		for (const colour of colours) {
			const {on, ink, tint} = tonesOf(colour);
			const fill = parseColour(colour)!.rgb;

			for (const [light, page] of [[0, DARK], [1, LIGHT]] as const) {
				expect(contrast(resolve(on, light), fill), `on ${colour}`).toBeGreaterThanOrEqual(3);
				expect(contrast(resolve(ink, light), over(tint, page)), `${colour} on its tint`).toBeGreaterThanOrEqual(4.4);
				expect(contrast(resolve(ink, light), page), `${colour} on the page`).toBeGreaterThanOrEqual(3);
			}
		}
	});

	it('leaves a colour alone that can be read', () => {
		expect(resolve(tonesOf('#ffd43b').ink, 0)).toEqual([255, 212, 59]);
	});

	it('has the texts of the page for a colour it does not know', () => {
		expect(tonesOf('var(--mine)')).toMatchObject({fill: 'var(--mine)', ink: 'var(--ui-text-strong)'});
	});
});

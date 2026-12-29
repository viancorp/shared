import {describe, expect, it} from 'vitest';
import {createScanReader} from '../../src/lib/keys/scan.js';

/** Presses the keys of `text`, then Enter, with these pauses before each of them; the last one repeats. Gives what was recognised. */
function press(text: string, pauses: number[], isInField = false): string | undefined {
	const reader = createScanReader();
	let at = 5_000;
	let code: string | undefined;

	[...text, 'Enter'].forEach((key, i) => {
		at += pauses[Math.min(i, pauses.length - 1)];
		if (!reader.continues(at, isInField)) reader.startAnew();
		code = reader.read(key, at);
	});

	return code;
}

describe('createScanReader', () => {
	it('recognises a scanner, also one whose times are rounded to 16 milliseconds', () => {
		expect(press('L10001', [1])).toBe('L10001');
		expect(press('L10001', [20], true)).toBe('L10001');
		expect(press('L10001', [0, 16, 32, 16, 0, 32], true)).toBe('L10001');
	});

	it('takes a slow one too where nobody types', () => {
		expect(press('L10001', [80])).toBe('L10001');
		expect(press('L10001', [80], true)).toBeUndefined();
	});

	it('leaves alone what people type, also very fast', () => {
		expect(press('Marco', [45], true)).toBeUndefined();
		expect(press('Marco', [120])).toBeUndefined();
	});

	it('leaves alone a word that ends fast, but not its Enter', () => {
		expect(press('Marco', [90, 20, 20, 20, 20, 60], true)).toBeUndefined();
	});

	it('leaves alone a number and Enter', () => {
		expect(press('12', [10], true)).toBeUndefined();
	});

	it('begins anew after a pause: only the code is told', () => {
		expect(press('abL10001', [90, 90, 300, 10], true)).toBe('L10001');
	});

	it('gives each code once', () => {
		const reader = createScanReader();
		[...'L10001'].forEach((key, i) => reader.read(key, i));

		expect(reader.read('Enter', 7)).toBe('L10001');
		expect(reader.read('Enter', 8)).toBeUndefined();
	});
});

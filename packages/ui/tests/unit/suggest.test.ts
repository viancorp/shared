import {describe, expect, it} from 'vitest';
import {findTyped, suggest} from '../../src/lib/fields/suggest.js';

const makers = ['Rossignol', 'Head', 'Salomon', 'Atomic', 'Black Crows', 'Blizzard', 'La Sportiva'];

describe('suggest', () => {
	it('puts first what begins with the text, then what has it anywhere, large or small letters', () => {
		expect(suggest(makers, 's')).toEqual(['Salomon', 'Rossignol', 'Black Crows', 'La Sportiva']);
		expect(suggest(makers, ' SPORT ')).toEqual(['La Sportiva']);
		expect(suggest(makers, 'x')).toEqual([]);
	});

	it('keeps the order of the items if asked', () => {
		expect(suggest(makers, 's', true)).toEqual(['Rossignol', 'Salomon', 'Black Crows', 'La Sportiva']);
	});

	it('has the first ten while nothing is typed, nothing empty and nothing twice', () => {
		expect(suggest(['', 'a', 'a', 'b'], '')).toEqual(['a', 'b']);
		expect(suggest(Array.from({length: 30}, (_, index) => String(index)), '')).toHaveLength(10);
	});
});

describe('findTyped', () => {
	it('finds only what was typed in full', () => {
		expect(findTyped(makers, 'atomic ')).toBe('Atomic');
		expect(findTyped(makers, 'Atom')).toBeUndefined();
		expect(findTyped([''], '')).toBeUndefined();
	});
});

import {describe, expect, it} from 'vitest';
import {fitNumber, formatNumber, parseNumber} from '../../src/lib/fields/number.js';

describe('parseNumber', () => {
	it('reads a point and a comma', () => {
		expect(parseNumber('12.5')).toBe(12.5);
		expect(parseNumber(' 12,5 ')).toBe(12.5);
		expect(parseNumber('-3')).toBe(-3);
		expect(parseNumber(',5')).toBe(.5);
		expect(parseNumber('0')).toBe(0);
	});

	it('takes the first of two kinds of marks for thousands', () => {
		expect(parseNumber('1.234,50')).toBe(1234.5);
		expect(parseNumber('1,234.50')).toBe(1234.5);
		expect(parseNumber('1.234.567,8')).toBe(1234567.8);
	});

	it('does not make a number of what is none', () => {
		for (const text of ['', ' ', '-', 'abc', '12x', '1,2,3', 'Infinity']) expect(parseNumber(text), text).toBeUndefined();
	});
});

describe('fitNumber', () => {
	const limits = {min: 0, max: 100, precision: 0};

	it('stays between the limits', () => {
		expect(fitNumber(-5, limits)).toBe(0);
		expect(fitNumber(150, limits)).toBe(100);
		expect(fitNumber(35, limits)).toBe(35);
	});

	it('rounds to the digits that are wanted', () => {
		expect(fitNumber(12.6, limits)).toBe(13);
		expect(fitNumber(.1 + .2, {...limits, precision: 2})).toBe(.3);
	});
});

describe('formatNumber', () => {
	it('writes decimals as the language does, all that are wanted, and does not group', () => {
		expect(formatNumber(1234.5, 'it', 2)).toBe('1234,50');
		expect(formatNumber(1234.5, 'de', 2)).toBe('1234,50');
		expect(formatNumber(1234.5, 'en', 2)).toBe('1234.50');
		expect(formatNumber(5, 'it', 0)).toBe('5');
	});

	it('keeps all decimals if none are asked for', () => {
		expect(formatNumber(.125, 'it')).toBe('0,125');
	});

	it('can be read back', () => {
		for (const locale of ['it', 'de', 'en']) expect(parseNumber(formatNumber(-1234.56, locale, 2))).toBe(-1234.56);
	});
});

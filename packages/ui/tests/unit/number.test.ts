import {afterEach, describe, expect, it} from 'vitest';
import {fitNumber, formatNumber, numberKeyboard, parseNumber, readNumber} from '../../src/lib/fields/number.js';
import {setTexts} from '../../src/lib/texts.svelte.js';

describe('parseNumber', () => {
	it('reads a point and a comma', () => {
		expect(parseNumber('12.5')).toBe(12.5);
		expect(parseNumber(' 12,5 ')).toBe(12.5);
		expect(parseNumber('-3')).toBe(-3);
		expect(parseNumber(',5')).toBe(.5);
		expect(parseNumber('12,')).toBe(12);
		expect(parseNumber('0')).toBe(0);
	});

	it('knows points between thousands by the comma after them', () => {
		expect(parseNumber('1.234,50')).toBe(1234.5);
		expect(parseNumber('-1.234.567,8')).toBe(-1234567.8);
		expect(parseNumber('1.234')).toBe(1.234);
	});

	it('does not make a number of anything else', () => {
		const others = ['', ' ', '-', ',', 'abc', '12x', '1 200', '1,2,3', '1.23,50', '1234.567,50', '1.234.56', '1,234.50', '1e3', '0x10', 'Infinity', '--5'];

		for (const text of others) expect(parseNumber(text), text).toBeUndefined();
	});
});

describe('readNumber', () => {
	const discount = {min: 0, max: 100};
	const price = {min: 0, precision: 2};

	afterEach(() => setTexts({}));

	it('takes what is allowed', () => {
		expect(readNumber('35', discount, 'it')).toEqual({number: 35});
		expect(readNumber('35,0', discount, 'it')).toEqual({number: 35});
		expect(readNumber('12,35', price, 'it')).toEqual({number: 12.35});
		expect(readNumber('-3', {}, 'it')).toEqual({number: -3});
	});

	it('changes nothing to make it fit: it says why not', () => {
		expect(readNumber('12,5', discount, 'it')).toEqual({fault: 'Whole numbers only'});
		expect(readNumber('12,345', price, 'it')).toEqual({fault: 'At most 2 decimals'});
		expect(readNumber('1.234', price, 'it')).toEqual({fault: 'At most 2 decimals'});
		expect(readNumber('150', discount, 'it')).toEqual({fault: 'At most 100'});
		expect(readNumber('0', {min: .5, precision: 1}, 'it')).toEqual({fault: 'At least 0,5'});
		expect(readNumber('abc', discount, 'it')).toEqual({fault: 'Not a valid value'});
	});

	it('says it in the words of the app', () => {
		setTexts({wholeNumber: 'Solo numeri interi', atMost: number => `Al massimo ${number}`});

		expect(readNumber('12,5', discount, 'it')).toEqual({fault: 'Solo numeri interi'});
		expect(readNumber('150', discount, 'it')).toEqual({fault: 'Al massimo 100'});
	});
});

describe('fitNumber', () => {
	it('stays between the limits', () => {
		expect(fitNumber(-5, {min: 0, max: 100})).toBe(0);
		expect(fitNumber(150, {min: 0, max: 100})).toBe(100);
		expect(fitNumber(150, {})).toBe(150);
	});

	it('leaves no error of the computer behind', () => {
		expect(fitNumber(.1 + .2, {precision: 2})).toBe(.3);
	});
});

describe('formatNumber', () => {
	it('writes decimals as the language does, all that are wanted, and does not group', () => {
		expect(formatNumber(1234.5, 'it', 2)).toBe('1234,50');
		expect(formatNumber(1234.5, 'de', 2)).toBe('1234,50');
		expect(formatNumber(1234.5, 'en', 2)).toBe('1234.50');
		expect(formatNumber(5, 'it')).toBe('5');
	});

	it('never shows another number than it is', () => {
		expect(formatNumber(12.5, 'it')).toBe('12,5');
		expect(formatNumber(12.345, 'it', 2)).toBe('12,345');
		expect(formatNumber(.1 + .2, 'it', 2)).toBe('0,30');
	});

	it('can be read back', () => {
		for (const locale of ['it', 'de', 'en']) expect(parseNumber(formatNumber(-1234.56, locale, 2))).toBe(-1234.56);
	});
});

it('numberKeyboard has letters only where a minus is needed', () => {
	expect(numberKeyboard({})).toBe('numeric');
	expect(numberKeyboard({min: 0, precision: 2})).toBe('decimal');
	expect(numberKeyboard({min: -10})).toBe('text');
});

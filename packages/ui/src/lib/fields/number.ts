import {getTexts} from '../texts.svelte.js';

/** Which numbers a field or a prompt takes. */
export interface NumberLimits {
	/** The smallest number it takes. Below 0 phones show the keyboard with letters: the one with numbers has no minus on an iPhone. */
	min?: number;
	/** The largest number it takes */
	max?: number;
	/** Digits after the point. Only whole numbers if not given. */
	precision?: number;
}

/** Enough for any price or measure. What comes after them is an error of the computer's own, as in 0.1 + 0.2. */
const ALL_DECIMALS = 10;

/** 1.234,50: only the comma after them says that the points mark thousands. "1.234" alone may be either. */
const WITH_THOUSANDS = /^[+-]?\d{1,3}(\.\d{3})+,\d*$/;

/** Reads a typed number: digits, maybe a sign, and a point or a comma before the decimals. `undefined` if it is anything else. */
export function parseNumber(text: string): number | undefined {
	const trimmed = text.trim();
	const plain = (WITH_THOUSANDS.test(trimmed) ? trimmed.replaceAll('.', '') : trimmed).replace(',', '.');

	return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(plain) ? Number(plain) : undefined;
}

/** The nearest number that is allowed, for a step. */
export function fitNumber(number: number, {min = -Infinity, max = Infinity, precision = 0}: NumberLimits): number {
	return Number(Math.min(Math.max(number, min), max).toFixed(precision));
}

/** As the language writes it, without marks between thousands. At least `precision` digits after the point, and more if the number has more. */
export function formatNumber(number: number, locale: string | undefined, precision = 0): string {
	return new Intl.NumberFormat(locale, {
		useGrouping: false,
		minimumFractionDigits: precision,
		maximumFractionDigits: Math.max(precision, ALL_DECIMALS),
	}).format(number);
}

/** Reads what someone typed, as it is: a number that is not allowed is not made to fit. `fault` says why, in the app's words. */
export function readNumber(
	text: string,
	{min = -Infinity, max = Infinity, precision = 0}: NumberLimits,
	locale: string | undefined,
): {number: number, fault?: undefined} | {fault: string} {
	const texts = getTexts();
	const number = parseNumber(text);

	if (number === undefined) return {fault: texts.invalidValue};
	if (Number(number.toFixed(precision)) !== number) return {fault: precision ? texts.maxDecimals(precision) : texts.wholeNumber};
	if (number < min) return {fault: texts.atLeast(formatNumber(min, locale))};
	if (number > max) return {fault: texts.atMost(formatNumber(max, locale))};

	return {number};
}

/** The keyboard a phone shows. */
export function numberKeyboard({min = 0, precision = 0}: NumberLimits): 'text' | 'decimal' | 'numeric' {
	if (min < 0) return 'text';

	return precision ? 'decimal' : 'numeric';
}

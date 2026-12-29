interface Limits {
	min: number;
	max: number;
	/** Digits after the point */
	precision: number;
}

/**
 * Reads a typed number. Point and comma both begin the decimals. If there are both, the first kind only groups thousands.
 * `undefined` if it is not a number.
 */
export function parseNumber(text: string): number | undefined {
	const groups = text.lastIndexOf(',') > text.lastIndexOf('.') ? /\./g : /,/g;
	const hasBoth = text.includes(',') && text.includes('.');

	const plain = (hasBoth ? text.replace(groups, '') : text).trim().replace(',', '.');
	const number = plain ? Number(plain) : NaN;

	return Number.isFinite(number) ? number : undefined;
}

/** The nearest number that is allowed. */
export function fitNumber(number: number, {min, max, precision}: Limits): number {
	return Number(Math.min(Math.max(number, min), max).toFixed(precision));
}

/** As the language writes it, without marks between thousands. With all its decimals if `precision` is not given. */
export function formatNumber(number: number, locale: string | undefined, precision?: number): string {
	return new Intl.NumberFormat(locale, {
		useGrouping: false,
		minimumFractionDigits: precision ?? 0,
		maximumFractionDigits: precision ?? 20,
	}).format(number);
}

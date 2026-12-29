interface Limits {
	min: number;
	max: number;
	/** Digits after the point */
	precision: number;
}

/** Reads a typed number, with a point or a comma. `undefined` if it is not one. */
export function parseNumber(text: string): number | undefined {
	const number = Number(text.trim().replace(',', '.') || NaN);

	return Number.isFinite(number) ? number : undefined;
}

/** The nearest number that is allowed. */
export function fitNumber(number: number, {min, max, precision}: Limits): number {
	return Number(Math.min(Math.max(number, min), max).toFixed(precision));
}

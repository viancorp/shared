import type {HTMLAttributes} from 'svelte/elements';

/** The scale used for sizes, spaces, radii and text. Its values are in theme.css. */
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** A step of the scale, pixels, or any CSS length. */
export type Length = Size | number | (string & {});

const sizes: string[] = ['xs', 'sm', 'md', 'lg', 'xl'] satisfies Size[];

const palette = [
	'accent', 'dark', 'gray', 'red', 'pink', 'grape', 'violet', 'indigo', 'blue', 'cyan', 'teal', 'green', 'lime', 'yellow', 'orange',
] as const;

/** A name from the palette, or any CSS colour. */
export type Color = (typeof palette)[number] | (string & {});

function isPalette(color: Color): boolean {
	return (palette as readonly string[]).includes(color);
}

export function isSize(value: unknown): value is Size {
	return typeof value === 'string' && sizes.includes(value);
}

export function length(value: Length, scale: 'space' | 'radius' | 'font-size' = 'space'): string {
	if (typeof value === 'number') return value + 'px';

	return isSize(value) ? `var(--ui-${scale}-${value})` : value;
}

/** A shade of a palette colour, 0 (light) to 9 (dark). A colour from outside the palette has only one. */
export function shade(color: Color, number: number): string {
	return isPalette(color) ? `var(--ui-${color}-${number})` : color;
}

/** A see-through background in that colour. */
export function tint(color: Color): string {
	if (isPalette(color)) return `var(--ui-${color}-tint)`;

	return /^#[\da-f]{6}$/i.test(color) ? color + '59' : color;
}

/** Joins declarations for a style attribute, without the empty ones. */
export function styles(...declarations: (string | false | null | undefined)[]): string {
	return declarations.filter(Boolean).join(';');
}

/** The colours a component with variants is drawn with. The shades are those of a dark page. */
export function variantColors(color: Color): string {
	return styles(
		`--fill:${shade(color, 8)}`,
		`--fill-hover:${shade(color, 7)}`,
		`--tint:${tint(color)}`,
		`--line:${shade(color, 4)}`,
		`--ink:${shade(color, color === 'dark' ? 0 : 2)}`,
	);
}

export interface SpacingProps {
	m?: Length;
	mx?: Length;
	my?: Length;
	mt?: Length;
	mr?: Length;
	mb?: Length;
	ml?: Length;
	p?: Length;
	px?: Length;
	py?: Length;
	pt?: Length;
	pr?: Length;
	pb?: Length;
	pl?: Length;
}

/** What every component that is one plain box accepts. */
export type BoxProps = HTMLAttributes<HTMLDivElement> & SpacingProps;

// In this order in the style attribute: the narrower one wins.
const spacingProperties: Record<keyof SpacingProps, string[]> = {
	m: ['margin'],
	mx: ['margin-left', 'margin-right'],
	my: ['margin-top', 'margin-bottom'],
	mt: ['margin-top'],
	mr: ['margin-right'],
	mb: ['margin-bottom'],
	ml: ['margin-left'],
	p: ['padding'],
	px: ['padding-left', 'padding-right'],
	py: ['padding-top', 'padding-bottom'],
	pt: ['padding-top'],
	pr: ['padding-right'],
	pb: ['padding-bottom'],
	pl: ['padding-left'],
};

/** Takes `mt`, `px` and the like out of a component's props. The rest belongs on the element. */
export function takeSpacing<T extends SpacingProps>(props: T): {spacing: string, rest: Omit<T, keyof SpacingProps>} {
	const rest: SpacingProps = {...props};
	const declarations: string[] = [];

	for (const [name, properties] of Object.entries(spacingProperties) as [keyof SpacingProps, string[]][]) {
		const value = rest[name];
		delete rest[name];

		if (value === undefined) continue;

		declarations.push(...properties.map(property => `${property}:${length(value)}`));
	}

	return {spacing: declarations.join(';'), rest: rest as Omit<T, keyof SpacingProps>};
}

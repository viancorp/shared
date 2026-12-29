/*
 * Makes the colours a component needs out of one that is not in the palette: `#8a5a2b`, `rgb(...)`, `Tomato`.
 * CSS can do this itself from Safari 16.4 on, with color-mix.
 */

type Rgb = [number, number, number];

export interface Tones {
	fill: string;
	'fill-hover': string;
	on: string;
	tint: string;
	'tint-hover': string;
	ink: string;
	line: string;
	solid: string;
}

const WHITE: Rgb = [255, 255, 255];
const BLACK: Rgb = [16, 17, 19];

/** About what a page looks like in a dark and in a light theme. Only to work out what can be read on it. */
const DARK_PAGE: Rgb = [26, 27, 30];
const LIGHT_PAGE: Rgb = [255, 255, 255];

const TINT = .35;
const TINT_HOVER = .45;

let canvas: CanvasRenderingContext2D | null | undefined;

/** The browser turns names and functions into `#rrggbb` or `rgba(...)`. */
function normalize(color: string): string | undefined {
	if (color.startsWith('#') || typeof document === 'undefined') return color;

	canvas ??= document.createElement('canvas').getContext('2d');
	if (!canvas) return undefined;

	// A colour it does not know leaves the one before.
	const [first, second] = ['#000000', '#ffffff'].map(before => {
		canvas!.fillStyle = before;
		canvas!.fillStyle = color;
		return canvas!.fillStyle as string;
	});

	return first === second ? first : undefined;
}

export function parseColour(color: string): {rgb: Rgb, alpha: number} | undefined {
	const text = normalize(color.trim());
	if (!text) return undefined;

	const hex = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.exec(text)?.[1];

	if (hex) {
		const pairs = hex.length < 6 ? [...hex].map(digit => digit + digit) : hex.match(/../g)!;
		const [red, green, blue, alpha = 255] = pairs.map(pair => parseInt(pair, 16));

		return {rgb: [red, green, blue], alpha: alpha / 255};
	}

	const numbers = /^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/.exec(text)?.slice(1).map(part => Number(part ?? 1));
	if (!numbers) return undefined;

	const [red, green, blue, alpha] = numbers;
	return {rgb: [red, green, blue], alpha};
}

/** So much of `top` over the rest of `bottom` */
function mix(top: Rgb, bottom: Rgb, share: number): Rgb {
	return top.map((value, index) => Math.round(value * share + bottom[index] * (1 - share))) as Rgb;
}

function luminance(rgb: Rgb): number {
	const [red, green, blue] = rgb.map(value => value / 255).map(value => value <= .03928 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);

	return .2126 * red + .7152 * green + .0722 * blue;
}

/** As WCAG counts it, from 1 to 21 */
export function contrast(one: Rgb, other: Rgb): number {
	const [darker, lighter] = [luminance(one), luminance(other)].sort((a, b) => a - b);

	return (lighter + .05) / (darker + .05);
}

/** The colour itself, or as much nearer to white or black as it takes to read it on that background. */
function readable(color: Rgb, background: Rgb, towards: Rgb): Rgb {
	for (let share = 1; share > 0; share -= .1) {
		const candidate = mix(color, towards, share);
		if (contrast(candidate, background) >= 4.5) return candidate;
	}

	return towards;
}

function css(rgb: Rgb, alpha = 1): string {
	return `rgba(${rgb.join(', ')}, ${Number(alpha.toFixed(3))})`;
}

/** One colour for a dark theme and one for a light one. `--ui-light` in theme.css says which it is. */
function byTheme(dark: Rgb, light: Rgb): string {
	const channels = dark.map((value, index) => value === light[index] ? value : `calc(${value} + ${light[index] - value} * var(--ui-light))`);

	return `rgb(${channels.join(', ')})`;
}

const known = new Map<string, Tones>();

/** For a colour that can't be worked out, `var(--mine)` for example, the fill is that colour and texts have the page's. */
export function tonesOf(color: string): Tones {
	const cached = known.get(color);
	if (cached) return cached;

	const parsed = parseColour(color);

	if (!parsed) {
		return {
			fill: color, 'fill-hover': color, on: 'var(--ui-on-color)', solid: color,
			tint: 'transparent', 'tint-hover': 'var(--ui-hover)', ink: 'var(--ui-text-strong)', line: color,
		};
	}

	const {rgb, alpha} = parsed;

	const inkOn = (page: Rgb, towards: Rgb) => readable(rgb, mix(rgb, page, TINT * alpha), towards);
	const ink = byTheme(inkOn(DARK_PAGE, WHITE), inkOn(LIGHT_PAGE, BLACK));

	// White as long as it can be read, as on the colours of the palette.
	const textOn = (page: Rgb) => contrast(WHITE, mix(rgb, page, alpha)) >= 3 ? WHITE : BLACK;

	const tones: Tones = {
		fill: color,
		'fill-hover': css(mix(rgb, WHITE, .9), alpha),
		on: byTheme(textOn(DARK_PAGE), textOn(LIGHT_PAGE)),
		tint: css(rgb, TINT * alpha),
		'tint-hover': css(rgb, TINT_HOVER * alpha),
		ink,
		line: ink,
		solid: color,
	};

	known.set(color, tones);
	return tones;
}

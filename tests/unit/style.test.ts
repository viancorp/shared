import {describe, expect, it} from 'vitest';
import {length, shade, styles, takeSpacing, tint} from '../../src/lib/style.js';

describe('length', () => {
	it('knows the scale, pixels and CSS', () => {
		expect(length('md')).toBe('var(--ui-space-md)');
		expect(length('md', 'radius')).toBe('var(--ui-radius-md)');
		expect(length(0)).toBe('0px');
		expect(length('30vw')).toBe('30vw');
	});
});

describe('colours', () => {
	it('takes shades from the palette and leaves other colours alone', () => {
		expect(shade('red', 6)).toBe('var(--ui-red-6)');
		expect(shade('#25262baa', 6)).toBe('#25262baa');
		expect(shade('Tomato', 6)).toBe('Tomato');
	});

	it('makes a hex colour see-through', () => {
		expect(tint('red')).toBe('var(--ui-red-tint)');
		expect(tint('#ffd43b')).toBe('#ffd43b59');
		expect(tint('Tomato')).toBe('Tomato');
	});
});

describe('takeSpacing', () => {
	it('takes margins and paddings out and leaves the rest', () => {
		expect(takeSpacing({mt: 'xs', px: 4, id: 'a', mb: undefined})).toEqual({
			spacing: 'margin-top:var(--ui-space-xs);padding-left:4px;padding-right:4px',
			rest: {id: 'a'},
		});
	});

	it('puts the narrower one last, whatever the order', () => {
		expect(takeSpacing({mt: 1, m: 0}).spacing).toBe('margin:0px;margin-top:1px');
	});
});

describe('styles', () => {
	it('leaves out what is empty', () => {
		expect(styles('a:1', '', null, undefined, false, 'b:2')).toBe('a:1;b:2');
	});
});

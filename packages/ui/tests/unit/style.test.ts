import {describe, expect, it} from 'vitest';
import {length, styles, takeSpacing, tone} from '../../src/lib/style.js';

describe('length', () => {
	it('knows the scale, pixels and CSS', () => {
		expect(length('md')).toBe('var(--ui-space-md)');
		expect(length('md', 'radius')).toBe('var(--ui-radius-md)');
		expect(length(0)).toBe('0px');
		expect(length('30vw')).toBe('30vw');
	});
});

describe('tone', () => {
	it('takes the uses of a palette colour from the theme', () => {
		expect(tone('red', 'fill')).toBe('var(--ui-red-fill)');
		expect(tone('accent', 'tint-hover')).toBe('var(--ui-accent-tint-hover)');
	});

	it('works them out for another colour', () => {
		expect(tone('#ffd43b', 'fill')).toBe('#ffd43b');
		expect(tone('#ffd43b', 'tint')).toBe('rgba(255, 212, 59, 0.35)');
	});
});

describe('takeSpacing', () => {
	it('takes margins and paddings out and leaves the rest', () => {
		expect(takeSpacing({mt: 'xs', px: 4, id: 'a', mb: undefined})).toEqual({
			spacing: 'margin-top:var(--ui-space-xs);padding-left:4px;padding-right:4px',
			rest: {id: 'a'},
		});
	});

	it('takes the widths too', () => {
		expect(takeSpacing({width: 200, maxWidth: '50%', id: 'a'})).toEqual({spacing: 'width:200px;max-width:50%', rest: {id: 'a'}});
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

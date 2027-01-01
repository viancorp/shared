import {expect, it} from 'vitest';
import {splitField} from '../../src/lib/fields/field.js';

it('gives the widths of a field to its frame, and its margins to the whole', () => {
	const {field, rest} = splitField({width: 220, minWidth: '10em', mt: 4, style: 'color:red', title: 'A'});

	expect(field.style).toBe('color:red;width:220px;min-width:10em');
	expect(field.spacing).toBe('margin-top:4px');
	expect(rest).toEqual({title: 'A'});
});

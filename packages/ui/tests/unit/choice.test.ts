import {expect, it} from 'vitest';
import {withLabels} from '../../src/lib/fields/choice.js';

it('takes values alone and with a label', () => {
	expect(withLabels(['S', {value: 'M', label: 'Medium', disabled: true}, {value: 'L'}])).toEqual([
		{value: 'S', label: 'S'},
		{value: 'M', label: 'Medium', disabled: true},
		{value: 'L', label: 'L'},
	]);
	expect(withLabels([0])).toEqual([{value: 0, label: '0'}]);
});

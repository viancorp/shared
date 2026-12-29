import {expect, it} from 'vitest';
import {getTexts, setTexts} from '../../src/lib/texts.svelte.js';

it('has English words until the app gives its own, and for those it leaves out', () => {
	expect(getTexts().yes).toBe('Yes');

	setTexts({yes: 'Si'});
	expect(getTexts().yes).toBe('Si');
	expect(getTexts().cancel).toBe('Cancel');

	setTexts({});
	expect(getTexts().yes).toBe('Yes');
});

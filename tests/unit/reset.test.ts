import {get} from 'svelte/store';
import {expect, it} from 'vitest';
import {notifications} from '../../src/lib/notifications/notifications.js';
import {reset} from '../../src/lib/reset.js';
import {getTexts, setTexts} from '../../src/lib/texts.svelte.js';

it('leaves nothing for the next test', () => {
	setTexts({yes: 'Si'});
	notifications.warn('The last one');

	reset();

	expect(getTexts().yes).toBe('Yes');
	expect(get(notifications)).toEqual([]);
});

import {get} from 'svelte/store';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {notifications} from '../../src/lib/notifications/notifications.js';
import {setTexts, type Texts} from '../../src/lib/texts.svelte.js';

const shown = () => get(notifications).map(({status, message}) => [status, message]);

beforeEach(() => {
	vi.useFakeTimers();
	setTexts({error: 'Something went wrong'} as Texts);
});

afterEach(() => {
	for (const {id} of get(notifications)) notifications.close(id);
	vi.useRealTimers();
});

describe('notifications', () => {
	it('go after 3 seconds, errors after 5', () => {
		notifications.success('Saved');
		notifications.error();
		expect(shown()).toEqual([['success', 'Saved'], ['error', 'Something went wrong']]);

		vi.advanceTimersByTime(3000);
		expect(shown()).toEqual([['error', 'Something went wrong']]);

		vi.advanceTimersByTime(2000);
		expect(shown()).toEqual([]);
	});

	it('stay 6 seconds with an action', () => {
		notifications.success('Returned', {label: 'Undo', onclick: () => undefined});

		vi.advanceTimersByTime(5999);
		expect(shown()).toHaveLength(1);

		vi.advanceTimersByTime(1);
		expect(shown()).toHaveLength(0);
	});

	it('keep a warning until it is closed', () => {
		notifications.warn('The last one');
		vi.advanceTimersByTime(60_000);
		expect(shown()).toHaveLength(1);
	});

	it('turn loading into the result, in the same place', () => {
		const {success} = notifications.loading();
		notifications.warn('Another');
		vi.advanceTimersByTime(60_000);

		success('Saved');
		expect(shown()).toEqual([['success', 'Saved'], ['warn', 'Another']]);

		vi.advanceTimersByTime(3000);
		expect(shown()).toEqual([['warn', 'Another']]);
	});

	it('log the error that a promise gives', () => {
		const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
		const reason = new Error('offline');

		notifications.loading().error(reason);
		notifications.loading().error(null, 'Not saved');

		expect(log).toHaveBeenCalledExactlyOnceWith(reason);
		expect(shown()).toEqual([['error', 'Something went wrong'], ['error', 'Not saved']]);
		log.mockRestore();
	});
});

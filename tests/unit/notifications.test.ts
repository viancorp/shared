import {get} from 'svelte/store';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {notifications} from '../../src/lib/notifications/notifications.js';

const shown = () => get(notifications).map(({status, message}) => [status, message]);

beforeEach(() => {
	vi.useFakeTimers();
});

afterEach(() => {
	notifications.closeAll();
	vi.useRealTimers();
});

describe('notifications', () => {
	it('go after 3 seconds, errors after 5', () => {
		notifications.success('Saved');
		notifications.error();
		expect(shown()).toEqual([['success', 'Saved'], ['error', undefined]]);

		vi.advanceTimersByTime(3000);
		expect(shown()).toEqual([['error', undefined]]);

		vi.advanceTimersByTime(2000);
		expect(shown()).toEqual([]);
	});

	it('stay 6 seconds with an action', () => {
		notifications.success('Returned', {action: {label: 'Undo', onclick: () => undefined}});

		vi.advanceTimersByTime(5999);
		expect(shown()).toHaveLength(1);

		vi.advanceTimersByTime(1);
		expect(shown()).toHaveLength(0);
	});

	it('stay as long as they are told to', () => {
		notifications.success('Short', {duration: 100});
		notifications.error('For ever', {duration: Infinity});

		vi.advanceTimersByTime(60_000);
		expect(shown()).toEqual([['error', 'For ever']]);
	});

	it('keep a warning until it is closed', () => {
		notifications.warn('The last one');
		vi.advanceTimersByTime(60_000);
		expect(shown()).toHaveLength(1);
	});

	it('say what is loading, or the text of the app', () => {
		notifications.loading();
		notifications.loading('Saving the photo');

		expect(shown()).toEqual([['loading', undefined], ['loading', 'Saving the photo']]);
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

	it('close what is loading without a result', () => {
		const {close} = notifications.loading();
		notifications.warn('Another');

		close();
		expect(shown()).toEqual([['warn', 'Another']]);
	});

	it('log the reason a promise failed, and leave the text to the app', () => {
		const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
		const reason = new Error('offline');

		notifications.loading().error(reason);
		notifications.loading().error('Not saved');

		expect(log).toHaveBeenCalledExactlyOnceWith(reason);
		expect(shown()).toEqual([['error', undefined], ['error', 'Not saved']]);
		log.mockRestore();
	});
});

import {afterEach, beforeEach, expect, it, vi} from 'vitest';
import {createSecondClickGuard} from '../../src/lib/modals/second-click.js';

let now = 0;
let top: string | undefined;

beforeEach(() => {
	now = 1000;
	top = 'a';
	vi.spyOn(performance, 'now').mockImplementation(() => now);
});

afterEach(() => vi.restoreAllMocks());

function setUp() {
	const guard = createSecondClickGuard(() => top);

	return {
		close() {
			guard.windowsClosed(['a']);
			top = undefined;
		},
		/** Says if it was dropped. */
		send(type: string, x = 100) {
			const place = {clientX: x, clientY: 100};
			const event = {type, detail: 1, preventDefault: vi.fn(), stopPropagation: vi.fn(), ...type === 'touchstart' ? {changedTouches: [place]} : place};
			guard.filter(event as unknown as MouseEvent);

			return event.stopPropagation.mock.calls.length > 0;
		},
	};
}

it('drops the whole second tap, also what comes after the time is over', () => {
	const {send, close} = setUp();

	expect(['pointerdown', 'touchstart', 'mousedown', 'click'].map(type => send(type))).toEqual([false, false, false, false]);
	close();

	now += 390;
	expect(send('pointerdown')).toBe(true);
	now += 20;
	expect(['touchstart', 'mousedown', 'click'].map(type => send(type))).toEqual([true, true, true]);

	now += 100;
	expect(['pointerdown', 'touchstart', 'click'].map(type => send(type))).toEqual([false, false, false]);
});

it('takes a second tap at another place, and any if no window has closed', () => {
	const {send, close} = setUp();

	send('pointerdown');
	now += 100;
	expect(['pointerdown', 'touchstart', 'click'].map(type => send(type))).toEqual([false, false, false]);

	close();
	now += 100;
	expect(['pointerdown', 'touchstart', 'click'].map(type => send(type, 200))).toEqual([false, false, false]);
});

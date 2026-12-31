import {afterEach, expect, it, vi} from 'vitest';
import {checkRoom, needsColumn, type Place} from '../../src/lib/layout/place.js';

const setBar = () => undefined;
const page: Place = {kind: 'page', setBar};

/** As much of an element as is asked for */
function elementIn({isColumn = false, scrolls = false, isLonger = false}) {
	return {
		parentElement: {hasAttribute: () => isColumn},
		closest: () => ({scrollHeight: scrolls ? 900 : 700, clientHeight: 700}),
		scrollHeight: isLonger ? 800 : 600,
		clientHeight: 600,
	} as unknown as HTMLElement;
}

const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
afterEach(() => warn.mockClear());

it('says what to write when a list that fills is not in a column', () => {
	expect(() => needsColumn(elementIn({}), '`Scrollable fills`')).toThrow('Put a `Stack fits` around it');
	expect(() => needsColumn(elementIn({isColumn: true}), '`Scrollable fills`')).not.toThrow();
});

it('says that a `Stack fits` has no room, but not when its own contents are too long for a low screen', () => {
	checkRoom(elementIn({}), page);
	checkRoom(elementIn({scrolls: true, isLonger: true}), page);
	expect(warn).not.toHaveBeenCalled();

	checkRoom(elementIn({scrolls: true}), page);
	expect(warn).toHaveBeenCalledOnce();
	expect(warn.mock.lastCall![0]).toContain('above or below');
});

it('says that a `Stack fits` is in no page or window, or in another one', () => {
	checkRoom(elementIn({}), undefined);
	checkRoom(elementIn({}), {kind: 'column', setBar});
	checkRoom(elementIn({}), {kind: 'list', setBar});
	expect(warn).toHaveBeenCalledTimes(3);
});

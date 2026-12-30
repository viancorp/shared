import {describe, expect, it} from 'vitest';
import {place} from '../../src/lib/floating/place.js';

const screen = {width: 400, height: 300};
const tooltip = {width: 100, height: 20};

function anchorAt(left: number, top: number, width = 40, height = 30) {
	return {left, top, width, height, right: left + width, bottom: top + height};
}

describe('place', () => {
	it('goes to the side that is asked for, in the middle', () => {
		expect(place(anchorAt(200, 100), tooltip, {side: 'top', gutter: 5}, screen)).toMatchObject({top: 75, left: 170});
		expect(place(anchorAt(200, 100), tooltip, {side: 'right', gutter: 5}, screen)).toMatchObject({top: 105, left: 245});
	});

	it('changes side where there is no room', () => {
		expect(place(anchorAt(200, 10), tooltip, {side: 'top', gutter: 5}, screen).top).toBe(45);
		expect(place(anchorAt(350, 100), tooltip, {side: 'right', gutter: 5}, screen).left).toBe(245);
	});

	it('stays on the screen', () => {
		expect(place(anchorAt(0, 100), tooltip, {side: 'top', gutter: 5}, screen).left).toBe(10);
		expect(place(anchorAt(370, 100, 30), tooltip, {side: 'bottom', gutter: 5}, screen).left).toBe(290);
	});
	it('goes to the start of the anchor, for menus', () => {
		expect(place(anchorAt(200, 100), tooltip, {side: 'bottom', align: 'start', gutter: 5}, screen)).toEqual({top: 135, left: 200, room: 155});
		expect(place(anchorAt(350, 100), tooltip, {side: 'bottom', align: 'start', gutter: 5}, screen).left).toBe(290);
	});

	it('takes the side with more room if it fits on neither, and says how much that is', () => {
		const long = {width: 100, height: 500};

		expect(place(anchorAt(200, 200), long, {side: 'bottom', align: 'start', gutter: 5}, screen)).toEqual({top: 10, left: 200, room: 185});
		expect(place(anchorAt(200, 50), long, {side: 'bottom', align: 'start', gutter: 5}, screen)).toEqual({top: 85, left: 200, room: 205});
	});
});

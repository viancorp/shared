import {describe, expect, it} from 'vitest';
import {place} from '../../src/lib/feedback/place.js';

const screen = {width: 400, height: 300};
const tooltip = {width: 100, height: 20};

function anchorAt(left: number, top: number, width = 40, height = 30) {
	return {left, top, width, height, right: left + width, bottom: top + height};
}

describe('place', () => {
	it('goes to the side that is asked for, in the middle', () => {
		expect(place(anchorAt(200, 100), tooltip, 'top', 5, screen)).toEqual({top: 75, left: 170});
		expect(place(anchorAt(200, 100), tooltip, 'right', 5, screen)).toEqual({top: 105, left: 245});
	});

	it('changes side where there is no room', () => {
		expect(place(anchorAt(200, 10), tooltip, 'top', 5, screen).top).toBe(45);
		expect(place(anchorAt(350, 100), tooltip, 'right', 5, screen).left).toBe(245);
	});

	it('stays on the screen', () => {
		expect(place(anchorAt(0, 100), tooltip, 'top', 5, screen).left).toBe(10);
		expect(place(anchorAt(370, 100, 30), tooltip, 'bottom', 5, screen).left).toBe(290);
	});
});

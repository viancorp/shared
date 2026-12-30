import {describe, expect, it} from 'vitest';
import {getBands, getBoxLeft, getColumnPath, getTicks, getVisibleTicks} from '../../src/lib/charts/scale.js';

describe('getTicks', () => {
	it.each([
		[[118, 40], [0, 50, 100]],
		[[100], [0, 25, 50, 75, 100]],
		[[7], [0, 2, 4, 6]],
		[[1], [0, 1]],
		[[3], [0, 1, 2, 3]],
		[[1.3], [0, .5, 1]],
		[[.3], [0, .1, .2, .3]],
		[[4787, 12], [0, 2000, 4000]],
	])('goes in round steps from 0 as far as the largest of %j', (values, ticks) => {
		expect(getTicks(values)).toEqual(ticks);
	});

	it('has whole steps for whole numbers only', () => {
		expect(getTicks([9])).toEqual([0, 5]);
		expect(getTicks([9.5])).toEqual([0, 2.5, 5, 7.5]);
	});

	it('has the 0 also when that is all, or nothing is there', () => {
		expect(getTicks([0, 0])).toEqual([0]);
		expect(getTicks([])).toEqual([0]);
	});
});

describe('getBands', () => {
	it('fills the width without gaps, in whole pixels', () => {
		const {bands, columnWidth} = getBands(95, 1180);

		expect(bands).toHaveLength(95);
		expect(columnWidth).toBe(9);
		for (const [index, {left, width}] of bands.entries()) {
			expect(left).toBe(index ? bands[index - 1].left + bands[index - 1].width : 0);
			expect(width).toBeGreaterThanOrEqual(columnWidth);
		}
		expect(bands[94].left + bands[94].width).toBe(1180);
	});

	it('has columns that are neither broad nor invisible', () => {
		expect(getBands(2, 1000).columnWidth).toBe(56);
		expect(getBands(3000, 1000).columnWidth).toBe(1);
		expect(getBands(0, 1000).bands).toEqual([]);
	});
});

it('getVisibleTicks leaves out what would touch the one before', () => {
	const at = (...centers: number[]) => getVisibleTicks(centers.map(center => ({center, width: 20})));

	expect(at(0, 40, 80)).toEqual([true, true, true]);
	expect(at(0, 20, 40, 60)).toEqual([true, false, true, false]);
});

it('getBoxLeft goes to the right of a column, else to the left, and stays in the chart', () => {
	expect(getBoxLeft({left: 100, width: 10}, 150, 600)).toBe(118);
	expect(getBoxLeft({left: 500, width: 10}, 150, 600)).toBe(342);
	expect(getBoxLeft({left: 100, width: 10}, 190, 200)).toBe(0);
	expect(getBoxLeft({left: 100, width: 10}, 300, 200)).toBe(0);
});

it('getColumnPath never rounds more than there is', () => {
	expect(getColumnPath(0, 10, 10, 20, 3)).toBe('M0 30v-17q0 -3 3 -3h4q3 0 3 3v17z');
	expect(getColumnPath(0, 29, 10, 1, 3)).toBe('M0 30v0q0 -1 1 -1h8q1 0 1 1v0z');
});

import {describe, expect, it} from 'vitest';
import {addDays, addMonths, dayNumber, monthWeeks, startOfMonth} from '../../src/lib/dates/calendar.js';

describe('dayNumber', () => {
	it('is the same for all times of a day, and grows with the days', () => {
		expect(dayNumber(new Date(2026, 11, 17, 0, 0))).toBe(dayNumber(new Date(2026, 11, 17, 23, 59)));
		expect(dayNumber(new Date(2026, 11, 31))).toBeLessThan(dayNumber(new Date(2027, 0, 1)));
	});
});

describe('addDays', () => {
	it('gives midnight on the days the clocks change', () => {
		expect(addDays(new Date(2026, 2, 28), 1)).toEqual(new Date(2026, 2, 29));
		expect(addDays(new Date(2026, 2, 29), 1)).toEqual(new Date(2026, 2, 30));
		expect(addDays(new Date(2026, 9, 25), 1)).toEqual(new Date(2026, 9, 26));
	});
});

describe('addMonths', () => {
	it('keeps the day, or takes the last one of a shorter month', () => {
		expect(addMonths(new Date(2026, 11, 17), 1)).toEqual(new Date(2027, 0, 17));
		expect(addMonths(new Date(2027, 0, 31), 1)).toEqual(new Date(2027, 1, 28));
		expect(addMonths(new Date(2027, 2, 31), -1)).toEqual(new Date(2027, 1, 28));
		expect(addMonths(new Date(2028, 1, 29), -12)).toEqual(new Date(2027, 1, 28));
	});
});

describe('monthWeeks', () => {
	it('starts on a Monday and always has six weeks', () => {
		for (let month = 0; month < 24; month++) {
			const weeks = monthWeeks(new Date(2026, month, 15));
			const days = weeks.flat();

			expect(weeks).toHaveLength(6);
			expect(days[0].getDay()).toBe(1);
			expect(new Set(days.map(dayNumber)).size).toBe(42);
			expect(days.slice(0, 7).map(dayNumber)).toContain(dayNumber(startOfMonth(new Date(2026, month, 15))));
		}
	});

	it('takes a whole week before a month that starts on a Sunday', () => {
		expect(monthWeeks(new Date(2026, 10, 1))[0][0]).toEqual(new Date(2026, 9, 26));
	});
});

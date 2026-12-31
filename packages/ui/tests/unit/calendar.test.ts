import {describe, expect, it} from 'vitest';
import {addDays, addMonths, addYears, dayNumber, monthNumber, monthWeeks, nextPeriod, pageTiles, startOfMonth, views} from '../../src/lib/dates/calendar.js';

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

describe('monthNumber', () => {
	it('is the same for all days of a month, and one more for the next', () => {
		expect(monthNumber(new Date(2026, 11, 1))).toBe(monthNumber(new Date(2026, 11, 31, 23, 59)));
		expect(monthNumber(new Date(2027, 0, 1)) - monthNumber(new Date(2026, 11, 31))).toBe(1);
	});
});

describe('addYears', () => {
	it('keeps the day, or takes the last one of February', () => {
		expect(addYears(new Date(2026, 11, 17), 3)).toEqual(new Date(2029, 11, 17));
		expect(addYears(new Date(2028, 1, 29), 1)).toEqual(new Date(2029, 1, 28));
	});
});

describe('the pages of months and years', () => {
	it('has the months of the year, each on the day it was opened with', () => {
		const start = new Date(2026, 0, 31);
		const first = views.months.pageStart(new Date(2028, 5, 3), start);
		const months = pageTiles('months', first, start);

		expect(first).toEqual(new Date(2028, 0, 1));
		expect(months).toHaveLength(12);
		expect(months.slice(0, 3)).toEqual([new Date(2028, 0, 31), new Date(2028, 1, 29), new Date(2028, 2, 31)]);
		expect(months[11]).toEqual(new Date(2028, 11, 31));
	});

	it('has twelve years around the one it was opened with, and pages of twelve on both sides', () => {
		const start = new Date(2026, 8, 17);
		const firstYear = (year: number) => views.years.pageStart(new Date(year, 0, 1), start).getFullYear();

		expect([2010, 2021, 2022, 2026, 2033, 2034].map(firstYear)).toEqual([2010, 2010, 2022, 2022, 2022, 2034]);

		const years = pageTiles('years', new Date(2034, 0, 1), start);
		expect(years[0]).toEqual(new Date(2034, 8, 17));
		expect(years[11]).toEqual(new Date(2045, 8, 17));
	});

	it('turns to the page beside it', () => {
		const start = new Date(2026, 8, 17);

		for (const {pageStart, pageMonths} of Object.values(views)) {
			const next = addMonths(pageStart(start, start), pageMonths);

			expect(pageStart(next, start)).toEqual(next);
			expect(pageStart(addDays(next, -1), start)).toEqual(pageStart(start, start));
		}
	});
});

describe('nextPeriod', () => {
	const [ninth, tenth, twelfth] = [9, 10, 12].map(day => new Date(2026, 11, day));

	it('takes the first day, then the last, also the same day twice', () => {
		expect(nextPeriod([null, null], tenth)).toEqual([tenth, null]);
		expect(nextPeriod([tenth, null], twelfth)).toEqual([tenth, twelfth]);
		expect(nextPeriod([new Date(2026, 11, 10, 9), null], tenth)).toEqual([new Date(2026, 11, 10, 9), tenth]);
	});

	it('starts anew with an earlier day, and once both are chosen', () => {
		expect(nextPeriod([tenth, null], ninth)).toEqual([ninth, null]);
		expect(nextPeriod([ninth, twelfth], tenth)).toEqual([tenth, null]);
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

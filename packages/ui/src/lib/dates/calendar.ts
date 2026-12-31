/** The same day, whatever the time. Days compare as numbers. */
export function dayNumber(date: Date): number {
	return date.getFullYear() * 10000 + date.getMonth() * 100 + date.getDate();
}

/** The same month, whatever the day. The next month is one more, also from December to January. */
export function monthNumber(date: Date): number {
	return date.getFullYear() * 12 + date.getMonth();
}

export function addDays(date: Date, days: number): Date {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function startOfMonth(date: Date): Date {
	return new Date(date.getFullYear(), date.getMonth(), 1);
}

/** The same day some months away, or the last of that month if it is shorter. */
export function addMonths(date: Date, months: number): Date {
	const lastDay = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate();

	return new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), lastDay));
}

/** The same day some years away, or the last of February if it is the 29th. */
export function addYears(date: Date, years: number): Date {
	return addMonths(date, years * 12);
}

/** Six weeks from Monday on that hold the month. Always six, so a calendar keeps its height from month to month. */
export function monthWeeks(month: Date): Date[][] {
	const first = startOfMonth(month);
	const monday = addDays(first, -((first.getDay() + 6) % 7));

	return Array.from({length: 6}, (_, week) => Array.from({length: 7}, (_, day) => addDays(monday, week * 7 + day)));
}

export type CalendarView = 'days' | 'months' | 'years';

interface ViewRules {
	/** One number for all dates of a cell. It grows with time. */
	number: (date: Date) => number;
	/** The date some cells further */
	add: (date: Date, cells: number) => Date;
	/** Cells in a row */
	columns: number;
	/** First day of the page that `date` is on. `start` is the date the view was opened with. */
	pageStart: (date: Date, start: Date) => Date;
	/** Months on a page */
	pageMonths: number;
}

const TILES = 12;
const YEARS_BEFORE = 4;

/** How to go through the days of a month, the months of a year, and twelve years around the one they were opened with. */
export const views: Record<CalendarView, ViewRules> = {
	days: {number: dayNumber, add: addDays, columns: 7, pageStart: startOfMonth, pageMonths: 1},
	months: {number: monthNumber, add: addMonths, columns: 3, pageStart: date => new Date(date.getFullYear(), 0, 1), pageMonths: TILES},
	years: {
		number: date => date.getFullYear(),
		add: addYears,
		columns: 3,
		pageStart(date, start) {
			const first = start.getFullYear() - YEARS_BEFORE;
			const page = Math.floor((date.getFullYear() - first) / TILES);

			return new Date(first + page * TILES, 0, 1);
		},
		pageMonths: TILES * 12,
	},
};

/** The twelve months or years of a page, each on the day of `start` as far as it has that day. */
export function pageTiles(view: 'months' | 'years', pageStart: Date, start: Date): Date[] {
	const {number, add} = views[view];
	const first = number(pageStart) - number(start);

	return Array.from({length: TILES}, (_, tile) => add(start, first + tile));
}

/**
 * A period after a click on `date`: the first click is the first day, the second the last. An earlier day becomes the new first one,
 * and the last is still to come. With both chosen a click starts anew.
 */
export function nextPeriod([from, to]: readonly [Date | null, Date | null], date: Date): [Date, Date | null] {
	return from && !to && dayNumber(date) >= dayNumber(from) ? [from, date] : [date, null];
}

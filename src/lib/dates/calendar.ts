/** The same day, whatever the time. Days compare as numbers. */
export function dayNumber(date: Date): number {
	return date.getFullYear() * 10000 + date.getMonth() * 100 + date.getDate();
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

/** Six weeks from Monday on that hold the month. Always six, so a calendar keeps its height from month to month. */
export function monthWeeks(month: Date): Date[][] {
	const first = startOfMonth(month);
	const monday = addDays(first, -((first.getDay() + 6) % 7));

	return Array.from({length: 6}, (_, week) => Array.from({length: 7}, (_, day) => addDays(monday, week * 7 + day)));
}

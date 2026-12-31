import type {MonthDayState} from '../../lib/index.js';

export type Status = 'asked' | 'approved';

export interface DayOff {
	person: string;
	day: Date;
	status: Status;
}

export const TODAY = new Date(2027, 0, 18);
export const people = ['Ada Lovelace', 'Edith Clarke', 'Grace Hopper', 'Hedy Lamarr', 'Joan Clarke', 'Mary Jackson'];

export const isSame = (a: Date, b: Date) => a.toDateString() === b.toDateString();
export const firstName = (person: string) => person.split(' ')[0];

const closed = {name: 'Christmas', from: new Date(2026, 11, 24), to: new Date(2027, 0, 6)};
export const isClosed = (date: Date) => date >= closed.from && date <= closed.to;
export const CLOSED_NOTE = `No days off: ${closed.name}`;

const day = (person: string, date: number, status: Status = 'approved', month = 0): DayOff => ({person, day: new Date(2027, month, date), status});

/** Made-up data, as an app would have it from its server */
class DaysOff {
	all = $state.raw<readonly DayOff[]>([
		day('Edith Clarke', 11), day('Joan Clarke', 14), day('Edith Clarke', 18), day('Grace Hopper', 19), day('Hedy Lamarr', 20), day('Ada Lovelace', 20),
		day('Mary Jackson', 21), day('Joan Clarke', 22), day('Edith Clarke', 26, 'asked'), day('Mary Jackson', 26, 'asked'), day('Grace Hopper', 28), day('Ada Lovelace', 2, 'asked', 1),
	]);

	on(date: Date): DayOff[] {
		return this.all.filter(off => isSame(off.day, date));
	}

	add(off: DayOff): void {
		this.all = [...this.all, off];
	}

	remove(person: string, date: Date): void {
		this.all = this.all.filter(off => off.person !== person || !isSame(off.day, date));
	}

	approve(person: string, date: Date): void {
		this.all = this.all.map(off => off.person === person && isSame(off.day, date) ? {...off, status: 'approved'} : off);
	}

	move(person: string, to: Date, from: Date): void {
		this.all = this.all.map(off => off.person === person && isSame(off.day, from) ? {...off, day: to} : off);
	}
}

export const daysOff = new DaysOff();

export const sameDay = (others: readonly DayOff[]) => others.map(({person, status}) => `Same day: ${person}, ${status}`);

export function getState(date: Date): MonthDayState {
	const others = daysOff.on(date);

	return {
		faded: date < TODAY,
		hatched: isClosed(date),
		warning: others.length > 1 && date >= TODAY,
		note: isClosed(date) ? CLOSED_NOTE : undefined,
	};
}

import {getContext, setContext, tick, untrack} from 'svelte';
import {SvelteMap} from 'svelte/reactivity';
import {dayNumber, monthNumber} from './calendar.js';

/** What a drawn item says about itself */
interface ItemLook {
	/** What travels along */
	label: string;
	/** Colour of that text */
	ink: string;
	element: HTMLElement;
}

/** An item of a `MonthGrid` that is on its way to another day */
export interface Carried extends Pick<ItemLook, 'label' | 'ink'> {
	key: string;
	from: Date;
	/** The item as it looks in its day. It stands in the new one until the app has it there. */
	copy: HTMLElement;
	/** With the keyboard. Otherwise it follows a pointer. */
	byKeys: boolean;
	/** The month that was open, to go back to */
	month: Date;
}

/** Whether it can go to a day, and what speaks against it all the same */
export interface MoveAnswer {
	isPossible: boolean;
	warnings: readonly string[];
}

/** A move that was made and is being saved */
class Saving {
	/** It has arrived in the new day. */
	hasLanded = $state(false);
	isSaved = false;

	constructor(readonly carried: Carried, readonly to: Date) {}
}

/** What draws the thing on its way: `Carried.svelte` */
export interface Traveller {
	putOn: (rect: DOMRect) => void;
	/** Without an item it goes out where it is. */
	slideTo: (item: HTMLElement | undefined) => Promise<void>;
}

interface MoveOptions {
	/** Whether anything can be moved at all */
	isEnabled: () => boolean;
	getMonth: () => Date;
	setMonth: (month: Date) => void;
	/** Nobody knows what is in the days yet. */
	isLoading: () => boolean;
	check: (key: string, to: Date, from: Date) => boolean | string | readonly string[];
	onmove: (key: string, to: Date, from: Date) => unknown;
	/** Nothing once the page was left. A move may still be on its way to the server then. */
	getRoot: () => HTMLElement | null;
	getTraveller: () => Traveller | undefined;
}

/** After it was saved, until the app has it in its new day */
const PATIENCE_MS = 1000;

const REFUSED: MoveAnswer = {isPossible: false, warnings: []};

const placeOf = (key: string, date: Date) => `${dayNumber(date)} ${key}`;

/** Takes an item of a `MonthGrid` from day to day: what is lifted, where it is, and what is being saved. Of pointers and keys it knows nothing. */
export class MonthMoves {
	private readonly options: MoveOptions;

	carried = $state.raw<Carried>();
	/** The day it is on. It may refuse it. */
	over = $state.raw<Date>();
	/** Let go of: it slides to its new place, or back. */
	isLeaving = $state(false);
	private saving = $state.raw<readonly Saving[]>([]);
	/** The items that are drawn */
	private readonly items = new SvelteMap<string, () => ItemLook>();
	/** The item that gets the focus when it is drawn, if that is soon */
	private awaited: {place: string, until: number} | undefined;

	constructor(options: MoveOptions) {
		this.options = options;
	}

	/** Each item says that it is there, and that it goes. */
	register(key: string, day: Date, getLook: () => ItemLook): () => void {
		const place = placeOf(key, day);
		this.items.set(place, getLook);
		untrack(() => this.saving.filter(({carried, to}) => placeOf(carried.key, to) === place).forEach(saving => this.finish(saving)));
		if (this.awaited?.place === place && performance.now() < this.awaited.until) this.focus(key, day);

		return () => {
			// One with the same key can have taken its place.
			if (this.items.get(place) === getLook) this.items.delete(place);
		};
	}

	get isEnabled(): boolean {
		return this.options.isEnabled();
	}

	/** What the day says to what is carried now */
	answer(date: Date): MoveAnswer {
		const {carried} = this;
		if (!carried || this.options.isLoading() || dayNumber(date) === dayNumber(carried.from)) return REFUSED;

		const answer = this.options.check(carried.key, date, carried.from);
		if (typeof answer === 'boolean') return {isPossible: answer, warnings: []};

		return {isPossible: true, warnings: typeof answer === 'string' ? [answer] : answer};
	}

	/** Still in its old place: it is on its way, or the move is being saved. */
	isLifted(key: string, day: Date): boolean {
		const {carried} = this;
		const isIt = (other: Carried) => other.key === key && dayNumber(other.from) === dayNumber(day);

		return Boolean(carried && isIt(carried)) || this.saving.some(saving => isIt(saving.carried));
	}

	/** Already in its new place, while it still slides there */
	isComing(key: string, day: Date): boolean {
		return this.saving.some(({carried, to, hasLanded}) => carried.key === key && dayNumber(to) === dayNumber(day) && !hasLanded);
	}

	/** What stands in a day in place of items the app does not have there yet */
	copiesFor(day: Date): Saving[] {
		return this.saving.filter(({carried, to}) => dayNumber(to) === dayNumber(day) && !this.items.has(placeOf(carried.key, to)));
	}

	/** The day it came from is on the screen, and it is not there any more. */
	isGone(days: readonly Date[]): boolean {
		const {carried} = this;
		if (!carried || this.isLeaving || this.options.isLoading()) return false;

		return days.some(day => dayNumber(day) === dayNumber(carried.from)) && !this.items.has(placeOf(carried.key, carried.from));
	}

	canLift(key: string, from: Date): boolean {
		return !this.carried && !this.isLifted(key, from) && this.items.has(placeOf(key, from));
	}

	lift(key: string, from: Date, byKeys = false): void {
		if (!this.canLift(key, from)) return;

		const {label, ink, element} = this.items.get(placeOf(key, from))!();

		this.carried = {key, from, label, ink, byKeys, copy: element.cloneNode(true) as HTMLElement, month: this.options.getMonth()};
		this.over = byKeys ? from : undefined;
	}

	/** The keys go to the grid then: the item is gone when another month is open. */
	liftWithKeys(key: string, from: Date): void {
		this.lift(key, from, true);
		if (this.carried) this.options.getRoot()?.focus({preventScroll: true});
	}

	async cancel(): Promise<void> {
		const {carried} = this;
		if (!carried || this.isLeaving) return;

		this.isLeaving = true;
		this.over = undefined;
		if (monthNumber(this.options.getMonth()) !== monthNumber(carried.month)) this.options.setMonth(carried.month);

		if (carried.byKeys) this.focus(carried.key, carried.from);
		await this.slideTo(carried.from);
	}

	async drop(): Promise<void> {
		const {carried, over} = this;
		if (!carried || this.isLeaving) return;
		if (!over || !this.answer(over).isPossible) return this.cancel();

		const saving = new Saving(carried, over);
		this.isLeaving = true;
		this.over = undefined;
		this.saving = [...this.saving, saving];

		const landing = this.slideTo(over).then(() => {
			saving.hasLanded = true;
			this.finish(saving);
			if (carried.byKeys) this.focus(carried.key, over);
		});

		// At once: the page may be left before it has arrived. An error of the app goes where its others do.
		void this.save(saving, landing);
		await landing;
	}

	private async save(saving: Saving, landing: Promise<void>): Promise<void> {
		const {carried, to} = saving;
		let isSaved = false;

		try {
			isSaved = await this.options.onmove(carried.key, to, carried.from) !== false;
		} finally {
			if (isSaved) {
				saving.isSaved = true;
				this.finish(saving);
				setTimeout(() => this.forget(saving), PATIENCE_MS);
			} else {
				void this.giveBack(saving, landing);
			}
		}
	}

	/** The app could not save it. */
	private async giveBack(saving: Saving, landing: Promise<void>): Promise<void> {
		const {carried, to} = saving;

		await landing;
		// Someone moves another one by now.
		if (this.carried) return this.forget(saving);

		const now = this.find(carried.key, to)?.getBoundingClientRect();
		this.carried = carried;
		this.isLeaving = true;
		this.forget(saving);
		await tick();
		if (now) this.options.getTraveller()?.putOn(now);
		await this.slideTo(carried.from);
	}

	private async slideTo(day: Date): Promise<void> {
		await tick();
		await this.options.getTraveller()?.slideTo(this.find(this.carried!.key, day));

		this.carried = undefined;
		this.isLeaving = false;
	}

	private forget(saving: Saving): void {
		this.saving = this.saving.filter(other => other !== saving);
	}

	/** Once it is saved, has arrived, and the app has it there */
	private finish(saving: Saving): void {
		const {carried, to, isSaved, hasLanded} = saving;
		if (isSaved && hasLanded && this.items.has(placeOf(carried.key, to))) this.forget(saving);
	}

	private find(key: string, day: Date): HTMLElement | undefined {
		const cell = this.options.getRoot()?.querySelector(`[data-day="${dayNumber(day)}"]`);

		return [...cell?.querySelectorAll<HTMLElement>('[data-key]') ?? []].find(({dataset}) => dataset.key === key);
	}

	/** The focus goes along, unless it is somewhere else by now. */
	private focus(key: string, day: Date): void {
		const place = placeOf(key, day);

		if (!this.items.has(place)) {
			this.awaited = {place, until: performance.now() + PATIENCE_MS};
			return;
		}

		this.awaited = undefined;
		void tick().then(() => {
			const {activeElement} = document;
			const isFree = !activeElement || activeElement === document.body || this.options.getRoot()?.contains(activeElement);
			if (isFree) this.find(key, day)?.querySelector('button')?.focus({preventScroll: true});
		});
	}
}

const MOVES = Symbol();
const DAY = Symbol();

export const setMoves = (moves: MonthMoves) => setContext(MOVES, moves);
export const getMoves = () => getContext<MonthMoves | undefined>(MOVES);

/** The day that something in a `MonthGrid` is in */
export const setDay = (getDay: () => Date) => setContext(DAY, getDay);
export const getDay = () => getContext<(() => Date) | undefined>(DAY);

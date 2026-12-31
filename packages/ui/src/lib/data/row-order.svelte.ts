import {prefersReducedMotion} from 'svelte/motion';

type Key = string | number;
export type Step = -1 | 1;

interface RowOrderOptions {
	/** Of all rows as they are shown */
	getKeys: () => readonly Key[];
	/** From one index to another. The rows move when what `getKeys` reads does. */
	onmove: (from: number, to: number) => void;
}

interface Moved {
	key: Key;
	/** The one in its row that was used */
	button: HTMLButtonElement;
}

/** Clicks at one spot that belong together */
const NEAR_PX = 25;
const SOON_MS = 1000;

/** What the `RowPlace` of all rows of one list or table have in common. The component with the rows creates it while it starts. */
export class RowOrder {
	private readonly options: RowOrderOptions;
	/** The last row that was moved */
	private moved = $state.raw<Moved>();
	private isOnItsWay = false;
	/** Where the rows of a table were before the move. The rows of an `OrderedList` slide by themselves. */
	private tops = new Map<HTMLTableRowElement, number>();
	private lastClick: {event: MouseEvent, step: Step} | undefined;

	readonly keys: readonly Key[] = $derived.by(() => this.options.getKeys());

	constructor(options: RowOrderOptions) {
		this.options = options;

		$effect(() => {
			void this.keys;
			this.follow();
		});
	}

	isMoved(key: Key): boolean {
		return this.moved?.key === key;
	}

	/** For a click on an arrow. */
	moveBy(step: Step, event: MouseEvent & {currentTarget: HTMLButtonElement}, key: Key): void {
		const row = this.isSameRow(event, step) && this.moved || {key, button: event.currentTarget};

		this.lastClick = {event, step};
		this.move(row, this.keys.indexOf(row.key) + step);
	}

	/** The nearest there is, if there is no such index any more. */
	moveTo(index: number, button: HTMLButtonElement, key: Key): void {
		this.move({key, button}, index);
	}

	private move(row: Moved, to: number): void {
		const from = this.keys.indexOf(row.key);
		const index = Math.min(Math.max(to, 0), this.keys.length - 1);

		this.moved = row;
		if (from < 0 || index === from) return;

		this.isOnItsWay = true;
		this.tops = new Map([...row.button.closest('tbody')?.rows ?? []].map(other => [other, other.getBoundingClientRect().top]));
		this.options.onmove(from, index);
	}

	/** A row moves away from under the finger, and another one takes its place. The next clicks there, soon after, are still meant for the first. */
	private isSameRow(event: MouseEvent, step: Step): boolean {
		// With the keyboard the focus goes along.
		if (!this.lastClick || this.lastClick.step !== step || event.detail === 0) return false;

		const {clientX, clientY, timeStamp} = this.lastClick.event;

		return Math.hypot(event.clientX - clientX, event.clientY - clientY) < NEAR_PX && event.timeStamp - timeStamp < SOON_MS;
	}

	/** The row is in its new place: it stays in view, and the focus on it. */
	private follow(): void {
		if (!this.isOnItsWay || !this.moved) return;

		this.isOnItsWay = false;

		const distances = [...this.tops].map(([row, top]) => [row, top - row.getBoundingClientRect().top] as const);
		const {button} = this.moved;
		// At the end of the list its arrow does nothing any more.
		const usable = button.disabled ? button.closest('[data-place]')?.querySelector('button') : button;

		usable?.focus({preventScroll: true});
		button.closest('li, tr')?.scrollIntoView({block: 'nearest'});
		slide(distances);
	}
}

/** Each row from where it was to where it is. */
function slide(distances: (readonly [HTMLTableRowElement, number])[]): void {
	if (prefersReducedMotion.current) return;

	for (const [row, distance] of distances) {
		if (distance) row.animate([{transform: `translateY(${distance}px)`}, {transform: 'none'}], {duration: 150, easing: 'ease-out'});
	}
}

/** The second click of a double click comes sooner than this. */
export const SECOND_CLICK_MS = 400;

/** Pixels between the two at most. Fingers move. */
const NEAR = 30;

interface Click {
	x: number;
	y: number;
	at: number;
	/** The window on top at that moment */
	window: string | undefined;
}

/**
 * A double click closes a window once. Its second click would land on whatever is below, a line of a list for example: it is dropped. One at
 * another place is meant.
 */
export function createSecondClickGuard(getTopWindow: () => string | undefined) {
	let first: Click | undefined;
	/** The window that `first` was in is closed. */
	let hasClosed = false;
	/** What follows a `pointerdown` that was dropped belongs to it, also when it comes late. */
	let isDropped = false;

	return {
		windowsClosed(ids: string[]): void {
			if (first?.window && ids.includes(first.window)) hasClosed = true;
		},

		/** For `pointerdown`, `touchstart`, `mousedown` and `click`, which come in this order, before anyone else hears of them. */
		filter(event: MouseEvent | TouchEvent): void {
			// The keyboard clicks too, without a place.
			if (event.type === 'click' && event.detail === 0) return;

			const {clientX: x, clientY: y} = 'changedTouches' in event ? event.changedTouches[0] : event;
			const at = performance.now();

			const isSecond = first !== undefined && hasClosed && at - first.at < SECOND_CLICK_MS && Math.hypot(x - first.x, y - first.y) < NEAR;

			if (event.type === 'pointerdown') isDropped = isSecond;

			if (isSecond || isDropped) {
				event.preventDefault();
				event.stopPropagation();
			} else if (event.type === 'pointerdown') {
				first = {x, y, at, window: getTopWindow()};
				hasClosed = false;
			}
		},
	};
}

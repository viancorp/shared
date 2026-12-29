/** The second click of a double click comes sooner than this. */
export const SECOND_CLICK_MS = 400;

/** Pixels between the two at most. Fingers move. */
const NEAR = 30;

/**
 * A double click closes a window once. Its second click would land on whatever is below, a line of a list for example: it is dropped. One at
 * another place is meant.
 */
export function createSecondClickGuard() {
	let first = {x: 0, y: 0, at: -Infinity};
	let closedAt = -Infinity;

	return {
		windowClosed(): void {
			closedAt = performance.now();
		},

		/** For `pointerdown`, `mousedown` and `click`, before anyone else hears of them. */
		filter(event: MouseEvent): void {
			// The keyboard clicks too, without a place.
			if (event.type === 'click' && event.detail === 0) return;

			const {clientX: x, clientY: y} = event;
			const now = performance.now();

			const isSecond = closedAt > first.at && now - first.at < SECOND_CLICK_MS && Math.hypot(x - first.x, y - first.y) < NEAR;

			if (isSecond) {
				event.preventDefault();
				event.stopPropagation();
			} else if (event.type === 'pointerdown') {
				first = {x, y, at: now};
			}
		},
	};
}

/** Keys that press a button, answer a window or close it. */
const KEYS = ['Enter', ' ', 'Escape'];

function drop(event: KeyboardEvent) {
	if (!event.isTrusted) return;
	if (!event.repeat) return window.removeEventListener('keydown', drop, true);
	if (!KEYS.includes(event.key)) return;

	event.preventDefault();
	event.stopPropagation();
}

/**
 * The repeats of a key that is held are dropped until the next key press. Call it when the focus moves because something opened or closed: a browser
 * clicks the focused button with each repeat of Enter.
 */
export function dropRepeats(): void {
	window.addEventListener('keydown', drop, true);
}

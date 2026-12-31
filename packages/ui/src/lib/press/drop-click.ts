/**
 * The click that ends what the pointer does now is dropped: it only closed a menu, or let go of something that was dragged. Call it while the pointer
 * is down. A click of the keyboard, or of code, is none of these.
 */
export function dropClick(): void {
	const events = ['click', 'pointerdown', 'keydown'];

	function end(event: Event) {
		if (!event.isTrusted) return;

		events.forEach(name => window.removeEventListener(name, end, true));
		if (event.type !== 'click') return;

		event.preventDefault();
		event.stopPropagation();
	}

	// Not every pointer that goes up clicks: then the next thing the user does is meant.
	events.forEach(name => window.addEventListener(name, end, true));
}

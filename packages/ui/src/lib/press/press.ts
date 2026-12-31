/** A finger that goes further than this scrolls, and presses nothing. */
const MOVED = 12;
/** A quick tap is seen as well. */
const SHOWN_MS = 110;
/** Until it looks as before. Press.svelte has the same number. */
const OUT_MS = 140;

interface Pressed {
	element: HTMLElement;
	x: number;
	y: number;
	at: number;
}

/** What answers to a finger on `target`: the button, or the card around it that it stands for. */
function findPressed(target: EventTarget | null): HTMLElement | null {
	const control = target instanceof Element ? target.closest<HTMLElement>('button, summary, [role=button], label') : null;
	if (!control || control.matches(':disabled, [aria-disabled=true]')) return null;

	// The label of a text field is none.
	if (control instanceof HTMLLabelElement && !control.querySelector('[type=checkbox]:enabled, [type=radio]:enabled')) return null;

	return control.dataset.press === 'around' ? control.parentElement : control;
}

/** Follows the finger, and writes `data-pressed` on what it is on: `in`, and `out` while that fades. */
export function createPress(isEnabled: () => boolean) {
	let pressed: Pressed | undefined;
	const timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

	function press({target, clientX, clientY, isPrimary}: PointerEvent) {
		cancel();

		const element = isPrimary && isEnabled() ? findPressed(target) : null;
		if (!element) return;

		clearTimeout(timers.get(element));
		element.dataset.pressed = 'in';
		pressed = {element, x: clientX, y: clientY, at: performance.now()};
	}

	function move({clientX, clientY}: PointerEvent) {
		if (pressed && Math.hypot(clientX - pressed.x, clientY - pressed.y) > MOVED) cancel();
	}

	function release() {
		if (pressed) end(Math.max(0, SHOWN_MS - (performance.now() - pressed.at)));
	}

	function cancel() {
		if (pressed) end(0);
	}

	function end(delay: number) {
		const {element} = pressed!;
		pressed = undefined;

		timers.set(element, setTimeout(() => {
			element.dataset.pressed = 'out';
			timers.set(element, setTimeout(() => delete element.dataset.pressed, OUT_MS));
		}, delay));
	}

	return {press, move, release, cancel};
}

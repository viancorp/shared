import type {Attachment} from 'svelte/attachments';

const HOLD_MS = 500;
/** A finger never lies quite still. */
const STILL_PX = 10;

/**
 * A finger that stays on the element for half a second. Letting go of it is no tap then, and the browser's own menu stays closed. The element must not
 * let text be chosen: `user-select: none`, `-webkit-touch-callout: none`.
 */
export function hold(onhold: () => void): Attachment<HTMLElement> {
	return element => {
		let start: {x: number, y: number} | undefined;
		let timer: ReturnType<typeof setTimeout> | undefined;
		let isHeld = false;

		function stop() {
			clearTimeout(timer);
			start = undefined;
		}

		const listeners = {
			pointerdown({isPrimary, clientX, clientY}: PointerEvent) {
				stop();
				isHeld = false;
				if (!isPrimary) return;

				start = {x: clientX, y: clientY};
				timer = setTimeout(() => {
					isHeld = true;
					stop();
					onhold();
				}, HOLD_MS);
			},
			pointermove({clientX, clientY}: PointerEvent) {
				if (start && Math.hypot(clientX - start.x, clientY - start.y) > STILL_PX) stop();
			},
			pointerup: stop,
			// The page scrolls.
			pointercancel: stop,
			// Before those of the buttons inside.
			click(event: MouseEvent) {
				if (!isHeld) return;

				isHeld = false;
				event.preventDefault();
				event.stopPropagation();
			},
			// The browser's own menu
			contextmenu(event: MouseEvent) {
				if (start || isHeld) event.preventDefault();
			},
		};

		const all = Object.entries(listeners) as [string, EventListener][];
		for (const [type, listener] of all) element.addEventListener(type, listener, true);

		return () => {
			stop();
			for (const [type, listener] of all) element.removeEventListener(type, listener, true);
		};
	};
}

import type {Attachment} from 'svelte/attachments';

/** Pulled down by this part of its height it goes away, a low one by so many pixels. */
const FAR = .35;
const FAR_MIN = 72;
/** So does one that is thrown: this far at least, at this many pixels in a millisecond, by a finger that did not rest before it let go. */
const THROWN = 24;
const FAST = .5;
const RESTED_MS = 80;

interface PullDownOptions {
	/** Pixels from its place */
	onpull: (pixels: number) => void;
	/** The finger is off. `isAway` if it was meant to go. */
	onrelease: (isAway: boolean) => void;
}

interface Pull {
	x: number;
	y: number;
	lastY: number;
	at: number;
	speed: number;
	isPulling: boolean;
}

/** Follows a finger that pulls the element down. Whatever can still scroll up under the finger does that instead. */
export function pullDown({onpull, onrelease}: PullDownOptions): Attachment<HTMLElement> {
	return element => {
		let pull: Pull | undefined;

		function start({touches, timeStamp}: TouchEvent) {
			if (touches.length > 1) return end();

			const {clientX: x, clientY: y, target} = touches[0];
			if (hasScrolled(target as Element, element)) return;

			pull = {x, y, lastY: y, at: timeStamp, speed: 0, isPulling: false};
		}

		function move(event: TouchEvent) {
			if (!pull) return;

			const {clientX, clientY} = event.touches[0];
			const down = clientY - pull.y;

			if (!pull.isPulling) {
				// Upwards or sideways is for the contents.
				if (down <= Math.abs(clientX - pull.x)) {
					pull = undefined;
					return;
				}

				pull.isPulling = true;
			}

			if (event.cancelable) event.preventDefault();

			pull.speed = (clientY - pull.lastY) / Math.max(1, event.timeStamp - pull.at);
			pull.lastY = clientY;
			pull.at = event.timeStamp;
			onpull(Math.max(0, down));
		}

		/** Without `liftedAt` the finger did not let go: the phone took the gesture away, or there is a second one. */
		function end(liftedAt?: number) {
			const last = pull;
			pull = undefined;
			if (!last?.isPulling) return;

			const down = last.lastY - last.y;
			const isFar = down > Math.max(FAR_MIN, element.offsetHeight * FAR);
			const isThrown = down > THROWN && last.speed > FAST && liftedAt! - last.at < RESTED_MS;

			onrelease(liftedAt !== undefined && (isFar || isThrown));
		}

		const lift = ({timeStamp}: TouchEvent) => end(timeStamp);
		const cancel = () => end();

		element.addEventListener('touchstart', start, {passive: true});
		// Not passive: the page must not scroll with it.
		element.addEventListener('touchmove', move, {passive: false});
		element.addEventListener('touchend', lift);
		element.addEventListener('touchcancel', cancel);

		return () => {
			element.removeEventListener('touchstart', start);
			element.removeEventListener('touchmove', move);
			element.removeEventListener('touchend', lift);
			element.removeEventListener('touchcancel', cancel);
		};
	};
}

function hasScrolled(from: Element, until: Element): boolean {
	for (let element: Element | null = from; element; element = element === until ? null : element.parentElement) {
		if (element.scrollTop > 0) return true;
	}

	return false;
}

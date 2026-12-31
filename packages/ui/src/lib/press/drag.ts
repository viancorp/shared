import type {Attachment} from 'svelte/attachments';
import {dropClick} from './drop-click.js';
import {hold} from './hold.js';

/** A mouse that goes less far clicks. */
const MOVED_PX = 4;
const HOLD_MS = 350;
/** Held at a button that turns the page, it presses that: once, then again and again. */
const PRESS_MS = 650;
const PRESS_AGAIN_MS = 1300;
/** This close to the end of what can be seen the page scrolls, by so many pixels at most each time it is drawn. */
const EDGE_PX = 48;
const SCROLL_PX = 12;

export interface DragPoint {
	x: number;
	y: number;
	isFinger: boolean;
}

interface DragOptions {
	/** What the pointer went down on, if that can be moved. A finger is larger than what it means. */
	find: (event: PointerEvent, isFinger: boolean) => HTMLElement | undefined;
	onlift: (element: HTMLElement) => void;
	/** `under` is what the pointer is on now. Also when the page moves below it. */
	onmove: (point: DragPoint, under: Element | null) => void;
	ondrop: () => void;
	/** Escape, or the phone took the finger away */
	oncancel: () => void;
}

/**
 * Something that follows the pointer: a mouse at once, a finger after it was held. A finger that moves sooner scrolls. What it is dropped on is up to the
 * options. Held at a button with `data-press-held` it presses that. `stop` ends it without a word to them.
 */
export function createDrag({find, onlift, onmove, ondrop, oncancel}: DragOptions): {attach: Attachment<HTMLElement>, stop: () => void} {
	let going: AbortController | undefined;

	function stop() {
		going?.abort();
		going = undefined;
	}

	function start(root: HTMLElement, element: HTMLElement, {pointerId, target, clientX, clientY}: PointerEvent, isFinger: boolean) {
		stop();

		const controller = going = new AbortController();
		const {signal} = controller;
		const from = {x: clientX, y: clientY};
		let point: DragPoint = {...from, isFinger};
		let held: HTMLElement | null = null;
		let timer: ReturnType<typeof setTimeout> | undefined;

		// What is under it may be drawn anew meanwhile. The root stays.
		root.setPointerCapture(pointerId);
		if (isFinger) navigator.vibrate?.(10);

		function follow() {
			const under = document.elementFromPoint(point.x, point.y);

			holdAt(under?.closest<HTMLElement>('[data-press-held]') ?? null);
			onmove(point, under);
		}

		function holdAt(button: HTMLElement | null) {
			if (button === held) return;

			clearTimeout(timer);
			held?.removeAttribute('data-held');
			held = button;
			if (!button) return;

			button.setAttribute('data-held', '');
			timer = setTimeout(press, PRESS_MS);
		}

		function press() {
			held?.click();
			timer = setTimeout(press, PRESS_AGAIN_MS);
		}

		const scroll = createEdgeScroll(root);

		function draw() {
			if (signal.aborted) return;
			if (!held) scroll(point.y, from.y);
			requestAnimationFrame(draw);
		}

		/** No click at the end, on whatever is there: browsers differ in who gets it. Also after Escape, when the pointer is still down. */
		function release() {
			document.removeEventListener('pointerup', release, true);
			document.removeEventListener('pointercancel', release, true);
			dropClick();
		}

		document.addEventListener('pointerup', release, true);
		document.addEventListener('pointercancel', release, true);

		const isIt = (event: PointerEvent) => event.pointerId === pointerId;

		root.addEventListener('pointermove', event => {
			if (!isIt(event)) return;

			point = {x: event.clientX, y: event.clientY, isFinger};
			follow();
		}, {signal});
		root.addEventListener('pointerup', event => {
			if (!isIt(event)) return;

			stop();
			ondrop();
		}, {signal});
		root.addEventListener('pointercancel', event => {
			if (!isIt(event)) return;

			stop();
			oncancel();
		}, {signal});

		// The finger went down on something that may be gone by now, and only that hears of it then.
		target?.addEventListener('touchmove', keepStill, {signal, passive: false});
		document.addEventListener('scroll', follow, {signal, capture: true});
		document.addEventListener('keydown', event => {
			if (event.key !== 'Escape') return;

			// Not the window around it as well
			event.preventDefault();
			event.stopPropagation();
			stop();
			oncancel();
		}, {signal, capture: true});

		signal.addEventListener('abort', () => holdAt(null));

		onlift(element);
		follow();
		requestAnimationFrame(draw);
	}

	/** The page must not scroll with the finger. */
	function keepStill(event: Event) {
		if (going && event.cancelable) event.preventDefault();
	}

	/** A mouse only lifts it on its way: until then it can become a click. */
	function press(root: HTMLElement, down: PointerEvent) {
		if (going || down.pointerType !== 'mouse' || down.button !== 0) return;

		const element = find(down, false);
		if (!element) return;

		const controller = new AbortController();
		const {signal} = controller;

		window.addEventListener('pointermove', ({clientX, clientY}) => {
			if (Math.hypot(clientX - down.clientX, clientY - down.clientY) <= MOVED_PX) return;

			controller.abort();
			start(root, element, down, false);
		}, {signal});
		for (const name of ['pointerup', 'pointercancel', 'blur']) window.addEventListener(name, () => controller.abort(), {signal});
	}

	function attach(root: HTMLElement) {
		const stopHolding = hold(event => {
			const element = going ? undefined : find(event, true);
			if (!element) return false;

			start(root, element, event, true);
			return true;
		}, {after: HOLD_MS, fingerOnly: true})(root);

		const down = (event: PointerEvent) => press(root, event);
		root.addEventListener('pointerdown', down);
		// From the start: an iPhone does not listen to one that comes while the finger is down.
		root.addEventListener('touchmove', keepStill, {passive: false});

		return () => {
			stop();
			stopHolding?.();
			root.removeEventListener('pointerdown', down);
			root.removeEventListener('touchmove', keepStill);
		};
	}

	return {attach, stop};
}

/** Scrolls the page, or the part of it that `element` is in, while the pointer is at its end. Only the way it was moved: a thing at the end can be lifted. */
function createEdgeScroll(element: HTMLElement): (y: number, from: number) => void {
	const page = document.documentElement;
	let scroller: Element = element;

	do scroller = scroller.parentElement ?? page;
	while (scroller !== page && !(scroller.scrollHeight > scroller.clientHeight && /auto|scroll/.test(getComputedStyle(scroller).overflowY)));

	// Below bars that stay, and above them
	const {scrollPaddingTop, scrollPaddingBottom} = getComputedStyle(scroller);
	const [above, below] = [scrollPaddingTop, scrollPaddingBottom].map(length => parseFloat(length) || 0);
	const box = scroller === page ? {top: 0, bottom: page.clientHeight} : scroller.getBoundingClientRect();

	return (y, from) => {
		const up = Math.min(1, (box.top + above + EDGE_PX - y) / EDGE_PX);
		const down = Math.min(1, (y - box.bottom + below + EDGE_PX) / EDGE_PX);

		if (up > 0 && y < from - MOVED_PX) scroller.scrollTop -= Math.ceil(up * SCROLL_PX);
		if (down > 0 && y > from + MOVED_PX) scroller.scrollTop += Math.ceil(down * SCROLL_PX);
	};
}

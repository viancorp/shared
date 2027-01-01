import type {Attachment} from 'svelte/attachments';
import {inView} from '../in-view.js';
import {place, type Placement} from './place.js';

/** The part of the page that can be seen. The keyboard of a phone covers the rest. */
function getScreen(): {width: number, height: number} {
	const {clientWidth: width, clientHeight} = document.documentElement;
	const visible = window.visualViewport;

	return {width, height: visible ? visible.offsetTop + visible.height : clientHeight};
}

/**
 * Keeps an element with `position: fixed`, which nothing cuts off, beside the one it stands in or another `beside`, and hides it while that is out of view.
 * CSS can use `--anchor-width` and `--room`, how high or wide it can be there.
 */
export function follow(placement: Placement, beside?: HTMLElement | null): Attachment<HTMLElement> {
	return floating => {
		const anchor = beside ?? floating.parentElement!;
		let top = 0;
		let left = 0;
		floating.style.top = floating.style.left = '0';

		function move() {
			const around = anchor.getBoundingClientRect();
			floating.style.setProperty('--anchor-width', `${around.width}px`);

			const now = floating.getBoundingClientRect();
			// All of it, also what it has to scroll
			const height = floating.scrollHeight + floating.offsetHeight - floating.clientHeight;
			const next = place(around, {width: now.width, height}, placement, getScreen());

			// Not the corner of the screen while something around it moves, a window that opens for example
			const origin = {top: now.top - top, left: now.left - left};
			top = next.top - origin.top;
			left = next.left - origin.left;

			floating.style.setProperty('--room', `${next.room}px`);
			floating.style.top = `${top}px`;
			floating.style.left = `${left}px`;
		}

		move();

		// A moment later: an observer that changes the size it observes is an error.
		const resized = new ResizeObserver(() => requestAnimationFrame(move));
		resized.observe(anchor);
		resized.observe(floating);

		const stopWatching = inView(isInView => floating.style.visibility = isInView ? '' : 'hidden')(anchor);

		// `introend` is Svelte's, at the end of a transition.
		const pageEvents = ['scroll', 'introend'];
		const screenEvents = ['resize', 'scroll'];

		pageEvents.forEach(name => document.addEventListener(name, move, true));
		screenEvents.forEach(name => window.visualViewport?.addEventListener(name, move));
		window.addEventListener('resize', move);

		return () => {
			resized.disconnect();
			stopWatching?.();
			pageEvents.forEach(name => document.removeEventListener(name, move, true));
			screenEvents.forEach(name => window.visualViewport?.removeEventListener(name, move));
			window.removeEventListener('resize', move);
		};
	};
}

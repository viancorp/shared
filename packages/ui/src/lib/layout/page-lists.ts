import {on} from 'svelte/events';
import {prefersReducedMotion} from 'svelte/motion';

/*
 * A `Scrollable fills` on a page (AppFrame) does for its page what the browser does for one that scrolls as a whole: after Back and Forward it is where it
 * was, and the mouse wheel moves it from anywhere. Such a list has `data-list`.
 */

/**
 * For the list: it keeps its place for each entry of the browser's history, also when the page is loaded again. A browser without the Navigation API has
 * nothing that names an entry, and starts at the top.
 */
export function keepsPlace(list: HTMLElement): (() => void) | undefined {
	const page = list.closest('main');
	if (!page || !('navigation' in window)) return;

	const number = [...page.querySelectorAll('[data-list]')].indexOf(list);
	const name = () => `viancorp-ui:place:${navigation.currentEntry?.key}:${number}`;

	let stored = name();
	let wanted = Number(sessionStorage.getItem(stored));
	sessionStorage.removeItem(stored);

	function save() {
		sessionStorage.setItem(stored, String(wanted || list.scrollTop));
	}

	// The rows may still be on their way: it goes on until they are there, or until someone does something.
	function goThere() {
		if (!wanted) return;

		list.scrollTop = wanted;
		if (Math.abs(list.scrollTop - wanted) < 1) stay();
	}

	const rows = new MutationObserver(goThere);

	function stay() {
		wanted = 0;
		rows.disconnect();
	}

	if (wanted) rows.observe(list, {childList: true, subtree: true});
	goThere();

	const stopListening = [
		...(['wheel', 'pointerdown', 'keydown'] as const).map(type => on(window, type, stay, {capture: true, passive: true})),
		on(window, 'pagehide', save),
		on(navigation, 'currententrychange', event => {
			const {navigationType} = event as NavigationCurrentEntryChangeEvent;
			// Something else comes in its place: nobody returns to it.
			if (navigationType === 'replace') return;

			save();
			// The same list may go on in the new entry, with another year for example. After Back it keeps its own: the app may refuse to leave the page.
			if (navigationType === 'push') stored = name();
		}),
	];

	return () => {
		rows.disconnect();
		for (const stop of stopListening) stop();
	};
}

/** For a part of the frame: the wheel moves the list of the page, unless the page or what is under the mouse scrolls itself. */
export function wheelsList(part: HTMLElement): () => void {
	// Passive: the browser does not wait for it before it scrolls something.
	return on(part, 'wheel', event => {
		const {scrollHeight, clientHeight} = document.documentElement;
		// With Ctrl it makes the page larger.
		if (event.ctrlKey || scrollHeight > clientHeight) return;

		const list = getListFor(event.target as Element);
		if (list) glide(list, event.deltaY);
	}, {passive: true});
}

/** The one list of the smallest part of the page around `element` that has any. With two side by side it would be a guess: none. */
function getListFor(element: Element | null): Element | undefined {
	for (let part = element; part; part = part.parentElement) {
		if (part.scrollHeight > part.clientHeight && /auto|scroll/.test(getComputedStyle(part).overflowY)) return;

		const lists = part.querySelectorAll('[data-list]');
		if (lists.length) return lists.length === 1 ? lists[0] : undefined;
	}
}

let gliding: Element | undefined;
let end = 0;

/** A wheel turns in steps, over which the browser glides too. `behavior: 'smooth'` does one after the other, and lags behind. */
function glide(list: Element, by: number): void {
	const from = gliding === list ? end : list.scrollTop;
	end = Math.max(0, Math.min(from + by, list.scrollHeight - list.clientHeight));

	if (prefersReducedMotion.current) list.scrollTop = end;
	else if (gliding !== list) {
		gliding = list;
		requestAnimationFrame(glideOn);
	}
}

function glideOn(): void {
	if (!gliding) return;

	const before = gliding.scrollTop;
	const left = end - before;
	gliding.scrollTop += Math.abs(left) < 4 ? left : left / 4;

	// It is there, or can't go further.
	if (Math.abs(left) < 4 || gliding.scrollTop === before) gliding = undefined;
	else requestAnimationFrame(glideOn);
}

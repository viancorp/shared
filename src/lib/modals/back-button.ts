/*
 * Every open window has an entry in the browser's history, so that Back closes the one on top.
 *
 * The entries are copies of the page's own. A router that keeps its place in history.state, as SvelteKit does, takes them for the page
 * it is already on and does nothing.
 *
 * A window closed in another way leaves its entry behind. Going back from code would cancel a navigation that starts at the same moment
 * (`close(); goto('/orders')`). The next window uses the entry again, and Back passes over it.
 */

interface Entry {
	page: string;
	/** How many windows were open here */
	depth: number;
}

const KEY = 'uiModals';

function here(): Entry | undefined {
	return typeof history === 'undefined' ? undefined : history.state?.[KEY];
}

/** Where we were before a popstate */
let last = here();

function write(method: 'pushState' | 'replaceState', entry: Entry): void {
	// From the prototype: SvelteKit warns about calls to history's own methods, which could confuse its router. These don't.
	History.prototype[method].call(history, {...history.state, [KEY]: entry}, '');
	last = entry;
}

/** Makes sure that there is an entry for this many windows. */
export function enter(depth: number): void {
	const page = here()?.page ?? `${Date.now()}-${Math.random()}`;

	if (!here()) write('replaceState', {page, depth: 0});

	for (let next = here()!.depth + 1; next <= depth; next++) write('pushState', {page, depth: next});
}

/**
 * Call it on popstate. `closeDownTo` closes the windows above the given number and says if there were any.
 */
export function handleBack(closeDownTo: (depth: number) => boolean): void {
	const from = last;
	const to = here();
	last = to;

	if (closeDownTo(to?.depth ?? 0)) return;

	// Back from an entry that a window left behind: the user means the page.
	if (from && to && from.page === to.page && from.depth > to.depth) history.back();
}

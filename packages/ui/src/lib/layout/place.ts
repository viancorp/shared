import {getContext, setContext} from 'svelte';

/*
 * A page (AppFrame), a window and a `Scrollable` are places. Each has a padding, may have a TopBar, and has so much room. What stands in it does not
 * count that: the place says it in these variables, which nobody else sets.
 *
 *   --edge-top, --edge-side, --edge-end, --edge-bottom   how far the edge of the place is: above, at the left, at the right, below. With the
 *                                                        lines of an iPhone and the menu at the bottom
 *   --bar-above                what a TopBar has above it
 *   --bar-below                and below it, in place of the gap of what it stands in
 *   --bar-end                  what it has at its right end: the cross of a window and a gap, or `--edge-end`
 *   --bar-top                  where it stays while the rest scrolls, as `position: sticky` counts: from below the padding of what scrolls
 *   --bar-height               of the TopBar that is there. Not set if there is none
 *   --stay-top                 where anything else stays below that, `Grid.Col stays` for example
 *   --stay-bottom              where something stays at its end, counted the same way: from above the padding of what scrolls
 *   --stay-left                where the columns of a table with `data-stays` stay when it is moved sideways: at the edge of what scrolls
 *   --room, --room-height      for `Stack fits`: how high it may be, and how high it is
 *   --fill, --fill-least       for `Scrollable fills`: how high it is before it takes what is left, and how low it gets
 *
 * An element with `data-column` is a column of a certain height, in which a `Scrollable` can take what is left.
 *
 * `--ui-column-gap` (theme.css) is what a column has between what stands right in it. It is not inherited.
 */
export interface Place {
	/** `list` is a Scrollable, `column` a `Stack fits`. */
	kind: 'page' | 'window' | 'list' | 'column';
	/** Hears of its TopBar: how high it is, and whether it stays. Of `undefined` when that goes. */
	setBar: (bar: Bar | undefined) => void;
}

export interface Bar {
	height: number;
	isSticky: boolean;
}

const PLACE = Symbol();

export function setPlace(place: Place): void {
	setContext(PLACE, place);
}

export function getPlace(): Place | undefined {
	return getContext<Place | undefined>(PLACE);
}

/** While someone writes an app: warns if a `Stack fits` can't have the height of its place. */
export function checkRoom(element: HTMLElement, place: Place | undefined): void {
	if (!import.meta.env?.DEV) return;

	if (place?.kind !== 'page' && place?.kind !== 'window') {
		console.warn('`Stack fits` only fits on a page (AppFrame) or in a window. In another `Stack fits` use `Scrollable fills`', element);
		return;
	}

	const scroller = element.closest('[data-scroller]') ?? document.documentElement;
	const isTooLow = scroller.scrollHeight > scroller.clientHeight && element.scrollHeight <= element.clientHeight;
	if (isTooLow) console.warn('`Stack fits` has no room: something stands above or below it. Put that into the Stack, too', element);
}

/** While someone writes an app: throws if `element` is not right in a column. */
export function needsColumn(element: HTMLElement, what: string): void {
	if (!import.meta.env?.DEV || element.parentElement?.hasAttribute('data-column')) return;

	throw new Error(`${what} has to stand right on a page (AppFrame), in a window of the whole screen or in a Stack fits. Put a Stack fits around it`);
}

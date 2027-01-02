<!-- The open windows. Once, in the root layout. -->
<script lang="ts">
	import {on} from 'svelte/events';
	import {dropRepeats} from '../press/drop-repeats.js';
	import {handleBack} from './back-button.js';
	import {dismiss, dismissDownTo, modals} from './modals.js';
	import {createSecondClickGuard, SECOND_CLICK_MS} from './second-click.js';
	import Window from './Window.svelte';

	const top = $derived(last($modals)?.id);

	const {windowsClosed, filter} = createSecondClickGuard(() => top);

	/** What had the focus before each open window */
	let openers: {id: string, element: Element | null}[] = [];
	let lastFocused: HTMLElement | undefined;

	/** Only for a moment: each scroll would wait for a listener that may prevent it. */
	function filterTouches() {
		setTimeout(on(document, 'touchstart', filter, {capture: true, passive: false}), SECOND_CLICK_MS);
	}

	function last<Item>(items: Item[]): Item | undefined {
		return items[items.length - 1];
	}

	function getWindow(id: string | undefined): HTMLElement | null {
		return id ? document.getElementById(id) : null;
	}

	function focusFirst(window: HTMLElement) {
		const field = window.querySelector<HTMLElement>('[autofocus]');

		(field ?? window).focus({preventScroll: true});
		if (field instanceof HTMLInputElement) field.select();
	}

	// Into a window when it opens, back to where it was when it closes.
	$effect(() => {
		const ids = $modals.map(modal => modal.id);

		const closed = openers.filter(opener => !ids.includes(opener.id));
		openers = openers.filter(opener => ids.includes(opener.id));

		if (closed.length || ids.length > openers.length) dropRepeats();

		let before = closed.length ? closed[0].element : document.activeElement;

		if (closed.length) {
			windowsClosed(closed.map(({id}) => id));
			filterTouches();

			const topWindow = getWindow(last(ids));
			const canReturn = before instanceof HTMLElement && before.isConnected && (!topWindow || topWindow.contains(before));

			(canReturn ? before as HTMLElement : topWindow)?.focus({preventScroll: true});
		}

		for (const id of ids.slice(openers.length)) {
			openers.push({id, element: before});

			const window = getWindow(id);
			if (window) focusFirst(window);

			before = document.activeElement;
		}
	});

	// Nothing behind the top window can take the focus.
	function keepFocus({target}: FocusEvent) {
		const topWindow = getWindow(top);
		if (!topWindow || !(target instanceof HTMLElement)) return;

		if (topWindow.contains(target)) lastFocused = target;
		else (lastFocused && topWindow.contains(lastFocused) ? lastFocused : topWindow).focus({preventScroll: true});
	}

	function keydown(event: KeyboardEvent) {
		if (!top || event.defaultPrevented || event.isComposing) return;

		if (event.key === 'Escape') void dismiss(top);
		if (event.key === 'Tab') keepTabInside(event);
	}

	function keepTabInside(event: KeyboardEvent) {
		const topWindow = getWindow(top);
		if (!topWindow) return;

		const stops = [...topWindow.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, summary, [tabindex]')]
			.filter(element => element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length > 0);

		const from = document.activeElement;
		const isAtEnd = event.shiftKey ? from === stops[0] || from === topWindow : from === last(stops);

		if (stops.length && !isAtEnd) return;

		event.preventDefault();
		(event.shiftKey ? last(stops) : stops[0])?.focus();
	}
</script>

<svelte:window onkeydown={keydown} onpopstate={() => handleBack(dismissDownTo)}/>
<svelte:document onclickcapture={filter} onfocusin={keepFocus} onmousedowncapture={filter} onpointerdowncapture={filter}/>

{#each $modals as modal (modal.id)}
	<Window isOnTop={modal.id === top} {modal}/>
{/each}

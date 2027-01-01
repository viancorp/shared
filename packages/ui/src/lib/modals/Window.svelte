<!-- One open window. Not exported. -->
<script lang="ts">
	import {onMount, setContext} from 'svelte';
	import {prefersReducedMotion} from 'svelte/motion';
	import {fade, scale} from 'svelte/transition';
	import Icon from '../icons/Icon.svelte';
	import {getHiddenByKeyboard} from '../keyboard.js';
	import {type Bar, setPlace} from '../layout/place.js';
	import {onPhone} from '../phone.js';
	import {getTexts} from '../texts.svelte.js';
	import {dim, sheet} from './appear.js';
	import {dismiss, forgetContents, isOpen, type ModalSize, type OpenModal, WINDOW_ID} from './modals.js';
	import {pullDown} from './pull-down.js';
	import {SECOND_CLICK_MS} from './second-click.js';

	interface Props {
		modal: OpenModal;
		isOnTop: boolean;
	}

	let {modal, isOnTop}: Props = $props();

	// A window never changes: it opens, and it closes.
	// svelte-ignore state_referenced_locally
	const {id, component: Content, props: contentProps, options: {title, size = 'auto', centered, withCloseButton}} = modal;

	setContext(WINDOW_ID, id);

	/** A double click opens a window once: until then its second click would land on whatever comes up under the mouse. */
	let isSettled = $state(false);

	onMount(() => {
		const timer = setTimeout(() => isSettled = true, SECOND_CLICK_MS);

		return () => clearTimeout(timer);
	});

	/** For contents of 360, 440, 560, 720 and 900 pixels, and the padding beside them */
	const widths: Partial<Record<ModalSize, string>> = {xs: '400px', sm: '480px', md: '600px', lg: '760px', xl: '940px', full: 'none', auto: 'fit-content'};

	/** On a phone a window that is not the whole screen lies at the bottom, where the thumb is. */
	const isSheet = $derived(onPhone.current && size !== 'full');
	const isFull = size === 'full';

	let bar = $state<Bar>();
	setPlace({kind: 'window', setBar: next => bar = next});

	const hidden = $derived(isSheet ? getHiddenByKeyboard() : undefined);

	/** Pixels that a finger has pulled the sheet down */
	let pulled = $state(0);
	let isPulling = $state(false);
	let height = $state(0);

	const darkness = $derived(pulled ? 1 - pulled / height : 1);

	const pull = pullDown({
		onpull: pixels => {
			isPulling = true;
			pulled = pixels;
		},
		onrelease: isAway => {
			isPulling = false;
			if (isAway) void dismiss(id);

			// It has something to ask first, or was not meant to go.
			if (isOpen(id)) pulled = 0;
		},
	});

	const showScrim = (element: Element) => isSheet ? dim(darkness) : fade(element, {duration: 150});

	const showWindow = (element: Element) => isSheet
		? sheet({isStill: !!prefersReducedMotion.current, pulled})
		: scale(element, {duration: 150, start: prefersReducedMotion.current ? 1 : .95});

	let pressedBeside = false;

	/** The contents threw an error and are gone. The page and the other windows live on. */
	let isCrashed = $state(false);

	function showCrash() {
		isCrashed = true;
		forgetContents(modal);
	}
</script>

<!-- The keyboard has Escape. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
	class={['scrim', {centered, isFull, isSheet, isSettled, hasCross: withCloseButton || isCrashed, hasCrossAbove: withCloseButton === 'above', hasStickyBar: bar?.isSticky}]}
	data-scroller={isSheet ? undefined : ''}
	inert={!isOnTop}
	onclick={event => {
		if (pressedBeside && event.target === event.currentTarget) void dismiss(id);
	}}
	onmousedown={event => {
		// It would take the cursor out of the field it waits in.
		if (!isSettled) event.preventDefault();
	}}
	onpointerdown={event => pressedBeside = isSettled && event.target === event.currentTarget}
	style:--bar-height={bar && `${bar.height}px`}
	style:--dim={isSheet ? darkness : undefined}
	style:bottom={hidden && `${hidden.bottom}px`}
	style:top={hidden && `${hidden.top}px`}
	transition:showScrim|global
>
	<div
		{@attach isSheet && pull}
		bind:offsetHeight={height}
		{id}
		aria-label={title}
		aria-modal="true"
		class={['window', {isFull, isSheet, isPulling}]}
		data-column={isFull ? '' : undefined}
		role="dialog"
		style:max-width={isSheet ? undefined : typeof size === 'number' ? `${size}px` : widths[size]}
		style:transform={pulled ? `translateY(${pulled}px)` : undefined}
		tabindex="-1"
		transition:showWindow|global
	>
		{#if withCloseButton || isCrashed}
			<div class="corner" data-corner>
				<button type="button" class="cross" aria-label={getTexts().close} onclick={() => dismiss(id)}>
					<Icon name="close" size={20}/>
				</button>
			</div>
		{/if}

		<svelte:boundary onerror={showCrash}>
			<Content {...contentProps}/>

			{#snippet failed()}
				<p class="crashed" role="alert">{getTexts().crashed}</p>
			{/snippet}
		</svelte:boundary>
	</div>
</div>

<style>
	/*
	 * What the window says to what is in it: see ../layout/place.ts. `--around` is the padding of what scrolls, `--line` where the first line of a TopBar
	 * begins, and with it the line of the cross.
	 */
	.scrim {
		--around: 20px;
		--line: var(--ui-bar-above);
		--cross-side: var(--ui-cross-side);
		--edge-top: var(--ui-window-padding);
		--edge-side: var(--ui-window-side);
		--edge-end: var(--ui-window-side);
		--edge-bottom: var(--ui-window-padding);
		--bar-above: var(--line);
		--bar-below: var(--ui-bar-below);
		--bar-end: var(--edge-end);
		--bar-top: calc(-1 * var(--around));
		--room: calc(var(--ui-screen) - 2 * var(--around) - var(--bar-height, var(--edge-top)) - var(--edge-bottom));
		--room-height: auto;
		--stay-top: calc(var(--bar-top) + var(--edge-top));
		--stay-bottom: calc(var(--edge-bottom) - var(--around));
		--ui-table-header-top: 0px;
		position: fixed;
		z-index: var(--ui-z-modal);
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		display: flex;
		justify-content: center;
		padding: var(--around) 16px;
		overflow-y: auto;
		overscroll-behavior: contain;
		scrollbar-gutter: stable both-edges; /* the window stays where it is when it gets higher than the screen */
		background-color: var(--ui-scrim);
	}

	.scrim.isFull {
		--around: 0px;
		--line: calc(var(--ui-bar-above) + env(safe-area-inset-top, 0px));
		--edge-top: calc(var(--ui-window-padding) + env(safe-area-inset-top, 0px));
		--edge-bottom: calc(var(--ui-window-padding) + env(safe-area-inset-bottom, 0px));
		--bar-top: calc(-1 * var(--ui-bar-hides));
		--room-height: var(--room);
		--fill: 0px;
		--fill-least: var(--ui-list-least);
		padding: 0;
		scrollbar-gutter: auto;
	}

	/* A sheet: the window scrolls, not what is around it. */
	.scrim.isSheet {
		--cross-side: 8px; /* the corners are round */
		--edge-top: 26px; /* below the handle */
		--edge-bottom: calc(var(--ui-window-padding) + env(safe-area-inset-bottom, 0px));
		--bar-top: calc(-1 * var(--edge-top));
		--room: none;
		--stay-bottom: 0px;
		align-items: flex-end;
		padding: 0;
		overflow: hidden;
		scrollbar-gutter: auto;
		background: none;
	}

	.scrim.isSheet::before {
		content: '';
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		background-color: var(--ui-scrim);
		opacity: var(--dim, 1);
	}

	/* The room beside the cross */
	.scrim.hasCross {
		--bar-end: calc(var(--cross-side) + var(--ui-cross) + var(--ui-bar-gap));
	}

	/* The cross has a row of its own, as high as a TopBar. */
	.scrim.hasCrossAbove {
		--edge-top: calc(var(--line) + var(--ui-control-sm) + var(--ui-bar-below));
		--bar-above: var(--edge-top);
		--bar-end: var(--edge-end);
	}

	.scrim.hasStickyBar {
		--ui-table-header-top: calc(var(--bar-top) + var(--bar-height));
		--stay-top: var(--ui-table-header-top);
		scroll-padding-top: calc(var(--around) + var(--ui-table-header-top));
	}

	/* The keyboard works at once. */
	.scrim:not(.isSettled) .window {
		pointer-events: none;
	}

	.window {
		position: relative;
		isolation: isolate;
		align-self: flex-start;
		width: 100%;
		padding: var(--edge-top) var(--edge-end) var(--edge-bottom) var(--edge-side);
		border-radius: var(--ui-radius-md);
		outline: none;
		background-color: var(--ui-background);
		color: var(--ui-text);
		line-height: normal;
	}

	.centered .window {
		align-self: center;
	}

	.window.isFull {
		--ui-column-gap: var(--ui-gap);
		display: flex;
		flex-direction: column;
		gap: var(--ui-column-gap);
		min-height: 100%;
		border-radius: 0;
	}

	/*
	 * The same distance in the others. There margins merge, so an app's own one that is larger stays, and its `mt` has the last word.
	 */
	:global(:where([role='dialog']:not([data-column]) > :not([data-corner], [data-top-bar]) + *)) {
		margin-top: var(--ui-gap);
	}

	.scrim .window.isSheet {
		--calendar-width: 100%;
		align-self: flex-end;
		max-height: calc(100% - 40px);
		border-radius: 20px 20px 0 0;
		overflow-y: auto;
		overscroll-behavior: contain;
		transition: transform .22s cubic-bezier(.2, .8, .2, 1);
	}

	.hasStickyBar .window.isSheet {
		scroll-padding-top: var(--bar-height);
	}

	.scrim .window.isPulling {
		transition: none;
	}

	/* Something to pull it by. A TopBar would cover it. */
	.window.isSheet::before {
		content: '';
		position: absolute;
		z-index: calc(var(--ui-z-top) + 1);
		top: 8px;
		left: 50%;
		width: 36px;
		height: 4px;
		margin-left: -18px;
		border-radius: 2px;
		background-color: var(--ui-border);
	}

	.window,
	.window :global(*) {
		box-sizing: border-box;
	}

	/* Takes no room, and stays in view while the window scrolls, on the line of a TopBar. Above whatever the content puts there. */
	.corner {
		--ui-column-gap: inherit;
		position: sticky;
		z-index: 1000;
		flex: none;
		top: calc(var(--bar-top) + var(--edge-top));
		height: 0;
		margin-bottom: calc(-1 * var(--ui-column-gap));
	}

	/* In the middle of a line with buttons */
	.cross {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		position: absolute;
		top: calc(var(--line) + (var(--ui-control-sm) - var(--ui-cross)) / 2 - var(--edge-top));
		right: calc(var(--cross-side) - var(--edge-end));
		display: flex;
		align-items: center;
		justify-content: center;
		width: var(--ui-cross);
		height: var(--ui-cross);
		padding: 0;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-background);
		color: var(--ui-text-dimmed);
		cursor: pointer;
		touch-action: manipulation;
	}

	.cross:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	.cross:active {
		transform: translateY(1px);
	}

	@media (hover: hover) {
		.cross:hover {
			background-color: var(--ui-hover);
			color: var(--ui-text);
		}
	}

	/* Beside the cross in a narrow window */
	.crashed {
		margin: 0;
		padding: 24px;
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-lg);
		font-weight: 700;
		text-align: center;
	}

	.isFull .crashed {
		padding-top: var(--ui-empty-top);
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		.cross::after {
			content: '';
			position: absolute;
			top: -6px;
			right: -6px;
			bottom: -6px;
			left: -6px;
		}
	}

	/* It is larger there, and close to the edge. `Press` answers. */
	@media (pointer: coarse) and (max-width: 600px) {
		.cross:active {
			transform: none;
		}

		.cross::after {
			top: -2px;
			right: -2px;
			bottom: -2px;
			left: -2px;
		}
	}
</style>

<!-- One open window. Not exported. -->
<script lang="ts">
	import {onMount, setContext} from 'svelte';
	import {prefersReducedMotion} from 'svelte/motion';
	import {fade, scale} from 'svelte/transition';
	import Icon from '../icons/Icon.svelte';
	import {onPhone} from '../phone.js';
	import {getTexts} from '../texts.svelte.js';
	import {dim, sheet} from './appear.js';
	import {getHiddenByKeyboard} from './keyboard.js';
	import {dismiss, forgetContents, isOpen, type ModalSize, type OpenModal, WINDOW_ID} from './modals.js';
	import {pullDown} from './pull-down.js';
	import {SECOND_CLICK_MS} from './second-click.js';
	import {setStickyTop} from './sticky-top.js';

	interface Props {
		modal: OpenModal;
		isOnTop: boolean;
	}

	let {modal, isOnTop}: Props = $props();

	// A window never changes: it opens, and it closes.
	// svelte-ignore state_referenced_locally
	const {id, component: Content, props: contentProps, options: {title, size = 'auto', centered, withCloseButton}} = modal;

	setContext(WINDOW_ID, id);

	/** Pixels at the top that a `WindowTop` keeps for itself */
	let stickyTop = $state(0);
	setStickyTop(height => stickyTop = height);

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
	class={['scrim', {centered, isFull: size === 'full', isSheet, isSettled}]}
	inert={!isOnTop}
	onclick={event => {
		if (pressedBeside && event.target === event.currentTarget) void dismiss(id);
	}}
	onmousedown={event => {
		// It would take the cursor out of the field it waits in.
		if (!isSettled) event.preventDefault();
	}}
	onpointerdown={event => pressedBeside = isSettled && event.target === event.currentTarget}
	style:--ui-table-header-top="{stickyTop}px"
	style:--dim={isSheet ? darkness : undefined}
	style:bottom={hidden && `${hidden.bottom}px`}
	style:scroll-padding-top="{stickyTop}px"
	style:top={hidden && `${hidden.top}px`}
	transition:showScrim|global
>
	<div
		{@attach isSheet && pull}
		bind:offsetHeight={height}
		{id}
		aria-label={title}
		aria-modal="true"
		class={['window', {isFull: size === 'full', isSheet, isPulling, hasCrossAbove: withCloseButton === 'above'}]}
		role="dialog"
		style:max-width={isSheet ? undefined : typeof size === 'number' ? `${size}px` : widths[size]}
		style:transform={pulled ? `translateY(${pulled}px)` : undefined}
		tabindex="-1"
		transition:showWindow|global
	>
		{#if withCloseButton || isCrashed}
			<div class="corner">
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
	.scrim {
		position: fixed;
		z-index: var(--ui-z-modal);
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		display: flex;
		justify-content: center;
		padding: 20px 16px;
		overflow-y: auto;
		overscroll-behavior: contain;
		background-color: var(--ui-scrim);
	}

	.scrim.isFull {
		padding: 0;
	}

	/* The keyboard works at once. */
	.scrim:not(.isSettled) .window {
		pointer-events: none;
	}

	.window {
		--window-padding: 16px;
		--window-side: 20px;
		position: relative;
		isolation: isolate;
		align-self: flex-start;
		width: 100%;
		padding: var(--window-padding) var(--window-side) 16px;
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
		--window-padding: 20px;
		min-height: 100%;
		padding-bottom: calc(20px + env(safe-area-inset-bottom, 0px));
		border-radius: 0;
	}

	/* The cross ends at 42 pixels, and 10 of these scroll away above a `WindowTop`. */
	.window.hasCrossAbove {
		--window-padding: 52px;
	}

	/* A sheet: the window scrolls, not what is around it. */
	.scrim.isSheet {
		align-items: flex-end;
		padding: 0;
		overflow: hidden;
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

	.scrim .window.isSheet {
		--window-padding: 26px;
		--window-side: 16px;
		--calendar-width: 100%;
		align-self: flex-end;
		max-height: calc(100% - 40px);
		padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px));
		border-radius: 20px 20px 0 0;
		overflow-y: auto;
		overscroll-behavior: contain;
		transition: transform .22s cubic-bezier(.2, .8, .2, 1);
	}

	.scrim .window.isSheet.hasCrossAbove {
		--window-padding: 60px;
	}

	.scrim .window.isPulling {
		transition: none;
	}

	/* Something to pull it by */
	.window.isSheet::before {
		content: '';
		position: absolute;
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

	/* Takes no room, and stays in view while the window scrolls. Above whatever the content puts there, such as the header of a table. */
	.corner {
		position: sticky;
		z-index: 1000;
		top: var(--window-padding);
		height: 0;
	}

	.cross {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		position: absolute;
		top: calc(10px - var(--window-padding));
		right: -10px;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;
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
		font-size: var(--ui-font-size-lg);
		font-weight: 700;
		text-align: center;
	}

	.isFull .crashed {
		padding-top: 40vh;
	}

	@media (pointer: coarse) and (max-width: 600px) {
		.window.isFull {
			--window-side: 16px;
		}

		/* 8 of the 16 pixels above the cross scroll away, as above a `WindowTop`. */
		.corner {
			top: calc(var(--window-padding) - 8px);
		}

		.cross {
			top: calc(16px + env(safe-area-inset-top, 0px) - var(--window-padding));
			right: -12px;
			width: 40px;
			height: 40px;
		}

		/* The sheet scrolls itself, and what sticks in it counts from below its padding. */
		.isSheet .corner {
			top: 0;
		}

		.isSheet .cross {
			top: calc(16px - var(--window-padding));
			right: -8px;
		}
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

	/* It is larger there, and close to the edge. */
	@media (pointer: coarse) and (max-width: 600px) {
		.cross::after {
			top: -2px;
			right: -2px;
			bottom: -2px;
			left: -2px;
		}
	}
</style>

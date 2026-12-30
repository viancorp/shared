<!-- One open window. Not exported. -->
<script lang="ts">
	import {onMount, setContext} from 'svelte';
	import {prefersReducedMotion} from 'svelte/motion';
	import {fade, scale} from 'svelte/transition';
	import Icon from '../icons/Icon.svelte';
	import {getTexts} from '../texts.svelte.js';
	import {dismiss, forgetContents, type ModalSize, type OpenModal, WINDOW_ID} from './modals.js';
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
	class={['scrim', {centered, isFull: size === 'full', isSettled}]}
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
	style:scroll-padding-top="{stickyTop}px"
	transition:fade|global={{duration: 150}}
>
	<div
		{id}
		aria-label={title}
		aria-modal="true"
		class={['window', {isFull: size === 'full', hasCrossAbove: withCloseButton === 'above'}]}
		role="dialog"
		style:max-width={typeof size === 'number' ? `${size}px` : widths[size]}
		tabindex="-1"
		transition:scale|global={{duration: 150, start: prefersReducedMotion.current ? 1 : .95}}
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
		position: relative;
		isolation: isolate;
		align-self: flex-start;
		width: 100%;
		padding: var(--window-padding) 20px 16px;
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
</style>

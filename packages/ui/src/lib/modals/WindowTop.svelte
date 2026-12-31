<!-- The top of a window of the whole screen, which stays in view while the rest scrolls. It comes first in the window. -->
<script lang="ts" module>
	import type {Snippet} from 'svelte';

	export interface WindowTopProps {
		children: Snippet;
	}
</script>

<script lang="ts">
	import {innerHeight} from 'svelte/reactivity/window';
	import {onPhone} from '../phone.js';
	import {getStickyTop} from './sticky-top.js';

	let {children}: WindowTopProps = $props();

	/** Of the padding above it, this much scrolls away. */
	const hidden = $derived(onPhone.current ? 8 : 10);

	const setStickyTop = getStickyTop();

	let height = $state(0);

	/** On a short screen the rest needs the room, and it scrolls away as well. */
	const isSticky = $derived(height <= (innerHeight.current ?? 0) / 4);

	$effect(() => {
		setStickyTop(isSticky ? height - hidden : 0);

		return () => setStickyTop(0);
	});
</script>

<div bind:offsetHeight={height} class={{isSticky}} style:--hidden="{hidden}px">
	{@render children()}
</div>

<style>
	/* As wide as the window, so that nothing passes by beside it. */
	div {
		margin: calc(-1 * var(--window-padding)) calc(-1 * var(--window-side)) 0;
		padding: var(--window-padding) var(--window-side) 0;
		background-color: var(--ui-background);
	}

	div.isSticky {
		position: sticky;
		z-index: 110;
		top: calc(-1 * var(--hidden));
	}

	/* One line with the cross. What scrolls below it shows through a little. */
	@media (pointer: coarse) and (max-width: 600px) {
		div {
			position: relative;
			display: flex;
			flex-direction: column;
			justify-content: center;
			min-height: calc(60px + env(safe-area-inset-top, 0px));
			padding: calc(16px + env(safe-area-inset-top, 0px)) 52px 4px var(--window-side);
			background: none;
			-webkit-backdrop-filter: blur(14px);
			backdrop-filter: blur(14px);
		}

		div::before {
			content: '';
			position: absolute;
			z-index: -1;
			top: 0;
			right: 0;
			bottom: 0;
			left: 0;
			background-color: var(--ui-background);
			opacity: .86;
		}
	}
</style>

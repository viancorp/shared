<!-- The top of a window of the whole screen, which stays in view while the rest scrolls. It comes first in the window. -->
<script lang="ts" module>
	import type {Snippet} from 'svelte';

	export interface WindowTopProps {
		children: Snippet;
	}
</script>

<script lang="ts">
	import {innerHeight} from 'svelte/reactivity/window';
	import {getStickyTop} from './sticky-top.js';

	let {children}: WindowTopProps = $props();

	/** Of the padding above it, this much scrolls away. */
	const HIDDEN = 10;

	const setStickyTop = getStickyTop();

	let height = $state(0);

	/** On a short screen the rest needs the room, and it scrolls away as well. */
	const isSticky = $derived(height <= (innerHeight.current ?? 0) / 4);

	$effect(() => {
		setStickyTop(isSticky ? height - HIDDEN : 0);

		return () => setStickyTop(0);
	});
</script>

<div bind:offsetHeight={height} class={{isSticky}} style:--hidden="{HIDDEN}px">
	{@render children()}
</div>

<style>
	/* As wide as the window, so that nothing passes by beside it. */
	div {
		margin: calc(-1 * var(--window-padding)) -20px 0;
		padding: var(--window-padding) 20px 0;
		background-color: var(--ui-background);
	}

	.isSticky {
		position: sticky;
		z-index: 110;
		top: calc(-1 * var(--hidden));
	}
</style>

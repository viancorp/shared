<!--
	What stays in view at the top of a page, a window or a `Scrollable`: a title, filters, buttons. It comes first there and reaches to its edges. In a
	window it is one line with the cross. On a screen where it would take more than a quarter of the height it scrolls away.
-->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {BoxProps} from '../style.js';

	export interface TopBarProps extends BoxProps {
		/** At the right end */
		end?: Snippet;
		/** In the middle of the screen, whatever the cross takes */
		centered?: boolean;
		/** What is in it, a field to search for example, is as wide as `end` leaves room. All of it stays on one line. */
		fills?: boolean;
		/** On a phone `end` is a line of its own below the rest, and buttons and fields share the width. For buttons that say what they do */
		stacks?: boolean;
	}
</script>

<script lang="ts">
	import {innerHeight} from 'svelte/reactivity/window';
	import {styles, takeSpacing} from '../style.js';
	import {getPlace} from './place.js';

	let {end, centered = false, fills = false, stacks = false, class: className, style, children, ...props}: TopBarProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	const place = getPlace();
	if (!place) throw new Error('A TopBar only works on a page (AppFrame), in a window or in a Scrollable');

	let height = $state(0);

	/** On a short screen the rest needs the room. */
	const isSticky = $derived(height <= (innerHeight.current ?? 0) / 4);

	$effect(() => place.setBar({height, isSticky}));
	$effect(() => () => place.setBar(undefined));
</script>

<div {...rest} data-top-bar bind:offsetHeight={height} class={['bar', {isSticky, centered, fills, stacks}, className]} style={styles(spacing, style)}>
	{@render children?.()}

	{#if end}
		<div class="end">{@render end()}</div>
	{/if}
</div>

<style>
	/* As wide as its place, so that nothing passes by beside it. As high as with a button from the start: nothing moves when one comes. */
	.bar {
		--ui-column-gap: inherit; /* of the column it stands in: what it has below it is enough */
		position: relative;
		box-sizing: border-box;
		display: flex;
		flex: none;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--ui-bar-gap);
		min-height: calc(var(--bar-above) + var(--ui-control-sm) + var(--bar-below));
		margin: calc(-1 * var(--edge-top)) calc(-1 * var(--edge-end)) calc(-1 * var(--ui-column-gap)) calc(-1 * var(--edge-side));
		padding: var(--bar-above) var(--bar-end) var(--bar-below) var(--edge-side);
		background-color: var(--ui-ground, var(--ui-background));
	}

	/* Nothing below it, a list that is closed for example: it ends where its place ends. */
	.bar:only-child {
		margin-bottom: calc(-1 * var(--edge-bottom));
	}

	.isSticky {
		position: sticky;
		z-index: var(--ui-z-top);
		top: var(--bar-top);
	}

	.centered {
		justify-content: center;
		padding-left: var(--bar-end);
	}

	.fills {
		flex-wrap: nowrap;
	}

	.fills > :global(:not(.end)) {
		flex: 1;
		min-width: 0;
	}

	.end {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: flex-end;
		gap: var(--ui-bar-gap);
		margin-left: auto;
	}

	/* What scrolls below it shows through a little. */
	@media (pointer: coarse) and (max-width: 600px) {
		.bar {
			isolation: isolate;
			background: none;
		}

		.bar::before,
		.bar::after {
			content: '';
			position: absolute;
			z-index: -1;
			top: 0;
			right: 0;
			bottom: 0;
			left: 0;
		}

		/* The blur reaches further than it shows: a browser draws it thinner near its edge, and the letters below it could be read there. */
		.bar::before {
			top: -28px;
			bottom: -28px;
			-webkit-backdrop-filter: blur(14px);
			backdrop-filter: blur(14px);
			clip-path: inset(28px 0);
		}

		.bar::after {
			background-color: var(--ui-ground, var(--ui-background));
			opacity: .86;
		}

		.stacks {
			flex-wrap: wrap;
		}

		.stacks > .end {
			display: grid;
			flex: 1 0 100%;
			grid-auto-columns: minmax(0, 1fr);
			grid-auto-flow: column;
		}

		.stacks > .end:empty {
			display: none;
		}

		.stacks > :global(.field) {
			flex: 1;
			min-width: 0;
		}

		.stacks > .end > :global(.button) {
			width: 100%;
		}
	}
</style>

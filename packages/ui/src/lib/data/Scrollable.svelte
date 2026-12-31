<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface ScrollableProps extends BoxProps {
		/** Any CSS length, `calc(100vh - 165px)` for example */
		height: Length;
		noScrollbars?: boolean;
		/** What is wider can be moved sideways too, a `Table` with many columns for example. Otherwise it is cut off. */
		sideways?: boolean;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {height, noScrollbars = false, sideways = false, class: className, style, children, ...props}: ScrollableProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} class={['scrollable', {noScrollbars, sideways}, className]} style={styles(`height:${length(height)}`, spacing, style)}>
	{@render children?.()}
</div>

<style>
	.scrollable {
		padding-right: 10px;
		overflow-x: hidden;
		overflow-y: auto;
		scrollbar-gutter: stable; /* what is in it keeps its width when the bar comes */
	}

	.sideways {
		overflow-x: auto;
	}

	.scrollable::-webkit-scrollbar {
		width: 8px;
		height: 8px;
	}

	.scrollable::-webkit-scrollbar-track {
		border-radius: 20px;
		background-color: var(--ui-scrollbar-track);
	}

	.scrollable::-webkit-scrollbar-thumb {
		border-radius: 20px;
		background-color: var(--ui-scrollbar);
	}

	.noScrollbars {
		scrollbar-width: none;
	}

	.noScrollbars::-webkit-scrollbar {
		display: none;
	}
</style>

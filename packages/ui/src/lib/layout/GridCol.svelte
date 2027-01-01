<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface GridColProps extends BoxProps {
		/** How many of the grid's columns it takes. All of them if not given. `auto` takes what the others leave. */
		span?: number | 'auto';
		/** As wide as that on every screen, in place of a `span`: a list beside something that takes the rest. `max-content` is as wide as what is in it. */
		width?: Length;
		/** Stays in view while the others scroll. For what is not higher than the screen */
		stays?: boolean;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {span, width, stays = false, class: className, style, children, ...props}: GridColProps = $props();

	const box = $derived(takeSpacing(props));
</script>

<div
	{...box.rest}
	class={['col', {stays, auto: span === 'auto', wide: width !== undefined}, className]}
	style={styles(width === undefined ? `--span:${span ?? 'var(--cols)'}` : `--width:${length(width)}`, box.spacing, style)}
>
	{@render children?.()}
</div>

<style>
	.col {
		box-sizing: border-box;
		flex: 0 0 calc(100% * var(--span) / var(--cols));
		max-width: calc(100% * var(--span) / var(--cols));
		padding: calc(var(--spacing) / 2);
	}

	.auto {
		flex: 1 1 0;
		max-width: none;
		min-width: 0;
	}

	/* Its width is that of its contents, without the space around them. */
	.wide {
		box-sizing: content-box;
		flex: none;
		width: var(--width);
		max-width: calc(100% - var(--spacing));
	}

	/* Where it is at the start, or right below the TopBar */
	.stays {
		position: sticky;
		top: calc(var(--stay-top) - var(--spacing) / 2);
		align-self: flex-start;
	}
</style>

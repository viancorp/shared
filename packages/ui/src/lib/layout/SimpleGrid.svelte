<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface SimpleGridProps extends BoxProps {
		/** How many columns, all equally wide */
		cols?: number;
		/** In place of `cols`: as many columns as fit, none of them narrower than that */
		atLeast?: Length;
		/** Between columns and rows */
		spacing?: Length;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {cols = 1, atLeast, spacing = 'md', class: className, style, children, ...props}: SimpleGridProps = $props();

	const columns = $derived(atLeast === undefined ? `${cols}, minmax(0, 1fr)` : `auto-fit, minmax(min(${length(atLeast)}, 100%), 1fr)`);

	const box = $derived(takeSpacing(props));
</script>

<div
	{...box.rest}
	class={['grid', className]}
	style={styles(`grid-template-columns:repeat(${columns})`, `gap:${length(spacing)}`, box.spacing, style)}
>
	{@render children?.()}
</div>

<style>
	.grid {
		box-sizing: border-box;
		display: grid;
	}
</style>

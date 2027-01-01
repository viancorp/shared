<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface GridProps extends BoxProps {
		/** Into how many columns the width is divided */
		cols?: number;
		/** Between columns and rows. The grid is wider than its parent by this much, so that the outer columns line up with it: `m={0}` stops that. */
		spacing?: Length;
		/** `flex-end` puts a button level with the fields beside it. */
		align?: string;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {cols = 12, spacing = 'md', align = 'stretch', class: className, style, children, ...props}: GridProps = $props();

	const box = $derived(takeSpacing(props));
</script>

<div
	{...box.rest}
	class={['grid', className]}
	style={styles(`--cols:${cols}`, `--spacing:${length(spacing)}`, `align-items:${align}`, box.spacing, style)}
>
	{@render children?.()}
</div>

<style>
	.grid {
		display: flex;
		flex-wrap: wrap;
		margin: calc(var(--spacing) / -2);
	}
</style>

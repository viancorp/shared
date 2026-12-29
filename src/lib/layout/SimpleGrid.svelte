<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface SimpleGridProps extends BoxProps {
		cols?: number;
		spacing?: Length;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {cols = 1, spacing = 'md', class: className, style, children, ...props}: SimpleGridProps = $props();

	const box = $derived(takeSpacing(props));
</script>

<div
	{...box.rest}
	class={['grid', className]}
	style={styles(`grid-template-columns:repeat(${cols}, minmax(0, 1fr))`, `gap:${length(spacing)}`, box.spacing, style)}
>
	{@render children?.()}
</div>

<style>
	.grid {
		box-sizing: border-box;
		display: grid;
	}
</style>

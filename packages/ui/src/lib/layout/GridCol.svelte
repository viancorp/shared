<script lang="ts" module>
	import type {BoxProps} from '../style.js';

	export interface GridColProps extends BoxProps {
		/** How many of the grid's columns it takes. All of them if not given. */
		span?: number;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing} from '../style.js';

	let {span, class: className, style, children, ...props}: GridColProps = $props();

	const box = $derived(takeSpacing(props));
</script>

<div
	{...box.rest}
	class={['col', className]}
	style={styles(`--span:${span ?? 'var(--cols)'}`, box.spacing, style)}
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
</style>

<script lang="ts">
	import {type BoxProps, styles, takeSpacing} from '../style.js';

	interface Props extends BoxProps {
		/** How many of the grid's columns it takes. All of them if not given. */
		span?: number;
	}

	let {span, class: className, style, children, ...props}: Props = $props();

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

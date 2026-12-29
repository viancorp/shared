<script lang="ts">
	import {type BoxProps, type Length, length, styles, takeSpacing} from '../style.js';

	interface Props extends BoxProps {
		cols?: number;
		spacing?: Length;
	}

	let {cols = 1, spacing = 'md', class: className, style, children, ...props}: Props = $props();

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

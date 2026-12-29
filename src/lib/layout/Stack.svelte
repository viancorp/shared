<script lang="ts">
	import {type BoxProps, type Length, length, styles, takeSpacing} from '../style.js';

	interface Props extends BoxProps {
		spacing?: Length;
		align?: string;
		justify?: string;
	}

	let {spacing = 'md', align = 'stretch', justify = 'center', class: className, style, children, ...props}: Props = $props();

	const box = $derived(takeSpacing(props));
</script>

<div
	{...box.rest}
	class={['stack', className]}
	style={styles(`align-items:${align}`, `justify-content:${justify}`, `gap:${length(spacing)}`, box.spacing, style)}
>
	{@render children?.()}
</div>

<style>
	.stack {
		display: flex;
		flex-direction: column;
	}
</style>

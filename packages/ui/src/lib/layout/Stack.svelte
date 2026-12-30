<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface StackProps extends BoxProps {
		spacing?: Length;
		align?: string;
		justify?: string;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {spacing = 'md', align = 'stretch', justify = 'center', class: className, style, children, ...props}: StackProps = $props();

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

<script lang="ts">
	import {type BoxProps, isSize, type Size, styles, takeSpacing} from '../style.js';

	interface Props extends BoxProps {
		/** Widest it gets: a size, or pixels */
		size?: Size | number;
	}

	let {size = 'md', class: className, style, children, ...props}: Props = $props();

	const widths: Record<Size, number> = {xs: 540, sm: 720, md: 960, lg: 1140, xl: 1320};

	const maxWidth = $derived(typeof size === 'number' ? size : widths[size]);
	const padding = $derived(isSize(size) ? `var(--ui-space-${size})` : 'var(--ui-space-md)');

	const box = $derived(takeSpacing(props));
</script>

<div
	{...box.rest}
	class={['container', className]}
	style={styles(`max-width:${maxWidth}px`, `padding:0 ${padding}`, box.spacing, style)}
>
	{@render children?.()}
</div>

<style>
	.container {
		margin: 0 auto;
	}
</style>

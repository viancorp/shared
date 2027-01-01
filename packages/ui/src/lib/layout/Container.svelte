<script lang="ts" module>
	import type {BoxProps, Size} from '../style.js';

	export interface ContainerProps extends BoxProps {
		/** Widest its contents get: a size, or pixels */
		size?: Size | number;
	}
</script>

<script lang="ts">
	import {isSize, styles, takeSpacing} from '../style.js';

	let {size = 'md', class: className, style, children, ...props}: ContainerProps = $props();

	const widths: Record<Size, number> = {xs: 540, sm: 720, md: 960, lg: 1140, xl: 1320};

	const maxWidth = $derived(typeof size === 'number' ? size : widths[size]);
	const padding = $derived(isSize(size) ? `var(--ui-space-${size})` : 'var(--ui-space-md)');

	const box = $derived(takeSpacing(props));
</script>

<div
	{...box.rest}
	class={['container', className]}
	style={styles(`max-width:calc(${maxWidth}px + 2 * ${padding})`, `padding:0 ${padding}`, box.spacing, style)}
>
	{@render children?.()}
</div>

<style>
	/* Also as wide as it may get on a page, which is a column */
	.container {
		box-sizing: border-box;
		width: 100%;
		margin: 0 auto;
	}
</style>

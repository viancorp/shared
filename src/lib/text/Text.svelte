<script lang="ts">
	import {type BoxProps, type Color, type Length, length, shade, styles, takeSpacing} from '../style.js';

	interface Props extends BoxProps {
		/** Tag to draw it as */
		element?: string;
		size?: Length;
		weight?: 'normal' | 'medium' | 'semibold' | 'bold' | number;
		color?: 'dimmed' | Color;
		align?: 'left' | 'center' | 'right';
	}

	let {
		element = 'div', size = 'md', weight = 'normal', color, align = 'left',
		class: className, style, children, ...props
	}: Props = $props();

	const weights = {normal: 400, medium: 500, semibold: 600, bold: 700};

	const textColor = $derived.by(() => {
		if (!color || color === 'dark') return 'var(--ui-text)';
		if (color === 'dimmed') return 'var(--ui-text-dimmed)';
		return shade(color, 6);
	});

	const box = $derived(takeSpacing(props));
</script>

<svelte:element
	this={element}
	{...box.rest}
	class={['text', className]}
	style={styles(
		`font-size:${length(size, 'font-size')}`,
		`font-weight:${typeof weight === 'number' ? weight : weights[weight]}`,
		`color:${textColor}`,
		`text-align:${align}`,
		box.spacing,
		style,
	)}
>
	{@render children?.()}
</svelte:element>

<style>
	.text {
		margin: 0;
		font-family: var(--ui-font);
		line-height: 1;
	}
</style>

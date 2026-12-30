<script lang="ts" module>
	import type {BoxProps, Color, Length} from '../style.js';

	export interface TextProps extends BoxProps {
		/** Tag to draw it as */
		element?: string;
		size?: Length;
		weight?: 'normal' | 'medium' | 'semibold' | 'bold' | number;
		color?: 'dimmed' | Color;
		align?: 'left' | 'center' | 'right';
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing, tone} from '../style.js';

	let {
		element = 'div', size = 'md', weight = 'normal', color, align = 'left',
		class: className, style, children, ...props
	}: TextProps = $props();

	const weights = {normal: 400, medium: 500, semibold: 600, bold: 700};

	const textColor = $derived.by(() => {
		if (!color || color === 'dark') return 'var(--ui-text)';
		if (color === 'dimmed') return 'var(--ui-text-dimmed)';
		return tone(color, 'solid');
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

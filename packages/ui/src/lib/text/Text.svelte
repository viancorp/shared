<script lang="ts" module>
	import type {BoxProps, Color, Length} from '../style.js';

	export interface TextProps extends BoxProps {
		/** HTML tag. */
		element?: string;
		/** Font size. */
		size?: Length;
		/** Font weight. */
		weight?: 'normal' | 'medium' | 'semibold' | 'bold' | number;
		/** Text colour. */
		color?: 'dimmed' | 'strong' | Color;
		/** Text alignment. */
		align?: 'left' | 'center' | 'right';
		/** Disables wrapping. */
		noWrap?: boolean;
		/** Digits of equal width. */
		digits?: boolean;
		/** Line height. Default: 1. */
		lineHeight?: number;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing, tone} from '../style.js';

	let {
		element = 'div', size = 'md', weight = 'normal', color, align = 'left', noWrap = false, digits = false, lineHeight,
		class: className, style, children, ...props
	}: TextProps = $props();

	const weights = {normal: 400, medium: 500, semibold: 600, bold: 700};

	const textColor = $derived.by(() => {
		if (!color || color === 'dark') return 'var(--ui-text)';
		if (color === 'dimmed' || color === 'strong') return `var(--ui-text-${color})`;
		return tone(color, 'solid');
	});

	const box = $derived(takeSpacing(props));
</script>

<svelte:element
	this={element}
	{...box.rest}
	class={['text', {noWrap, digits}, className]}
	style={styles(
		`font-size:${length(size, 'font-size')}`,
		`font-weight:${typeof weight === 'number' ? weight : weights[weight]}`,
		`color:${textColor}`,
		`text-align:${align}`,
		lineHeight !== undefined && `line-height:${lineHeight}`,
		box.spacing,
		style,
	)}
>
	{@render children?.()}
</svelte:element>

<style>
	.text {
		box-sizing: border-box;
		margin: 0;
		font-family: var(--ui-font);
		line-height: 1;
	}

	.noWrap {
		white-space: nowrap;
	}

	.digits {
		font-variant-numeric: tabular-nums;
	}
</style>

<script lang="ts" module>
	import type {BoxProps, Color, Length} from '../style.js';

	export interface TextProps extends BoxProps {
		/** Tag to draw it as */
		element?: string;
		/** Of its letters */
		size?: Length;
		/** How bold it is */
		weight?: 'normal' | 'medium' | 'semibold' | 'bold' | number;
		/** `strong` stands out, `dimmed` steps back */
		color?: 'dimmed' | 'strong' | Color;
		/** In its width */
		align?: 'left' | 'center' | 'right';
		/** On one line, also when there is too little room */
		noWrap?: boolean;
		/** All digits equally wide: for what is counted, or stands below one another */
		digits?: boolean;
		/** Of the size of its letters. 1 if not given */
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

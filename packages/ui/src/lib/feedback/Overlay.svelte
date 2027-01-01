<!-- Covers the parent, which must be positioned, while it can't be used. -->
<script lang="ts" module>
	import type {BoxProps, Color} from '../style.js';

	export interface OverlayProps extends Omit<BoxProps, 'color' | 'children'> {
		/** Colour. Default: `--ui-overlay`. */
		color?: Color;
		/** Opacity, 0 to 1. */
		opacity?: number;
		/** `z-index`. Default: above the page, below windows. */
		zIndex?: number;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing, tone} from '../style.js';

	let {color, opacity = .6, zIndex, class: className, style, ...props}: OverlayProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div
	{...rest}
	class={['overlay', className]}
	style={styles(
		`background-color:${color ? tone(color, 'solid') : 'var(--ui-overlay)'}`,
		`opacity:${opacity}`,
		`z-index:${zIndex ?? 'var(--ui-z-overlay)'}`,
		spacing,
		style,
	)}
></div>

<style>
	.overlay {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
	}
</style>

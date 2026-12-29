<!-- Covers the parent, which must be positioned, while it can't be used. -->
<script lang="ts">
	import type {HTMLAttributes} from 'svelte/elements';
	import {type Color, shade, styles} from '../style.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		color?: Color;
		opacity?: number;
		zIndex?: number;
	}

	let {color = '#fff', opacity = .6, zIndex = 200, class: className, style, ...rest}: Props = $props();
</script>

<div
	{...rest}
	class={['overlay', className]}
	style={styles(`background-color:${shade(color, 6)}`, `opacity:${opacity}`, `z-index:${zIndex}`, style)}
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

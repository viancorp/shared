<script lang="ts">
	import type {HTMLAttributes} from 'svelte/elements';
	import {type Color, shade, type SpacingProps, styles, takeSpacing} from '../style.js';

	interface Props extends HTMLAttributes<HTMLHRElement>, SpacingProps {
		color?: Color;
	}

	let {color = 'gray', class: className, style, ...props}: Props = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<hr {...rest} class={['divider', className]} style={styles(`border-top-color:${shade(color, 4)}`, spacing, style)}/>

<style>
	.divider {
		margin: 12px 0;
		border: 0;
		border-top: 1px solid;
	}
</style>

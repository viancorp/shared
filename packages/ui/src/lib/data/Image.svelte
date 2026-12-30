<script lang="ts" module>
	import type {HTMLImgAttributes} from 'svelte/elements';
	import type {Length, SpacingProps} from '../style.js';

	export interface ImageProps extends Omit<HTMLImgAttributes, 'width' | 'height'>, SpacingProps {
		width?: Length;
		height?: Length;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {alt = '', width = '100%', height = 'auto', class: className, style, ...props}: ImageProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<img
	{...rest}
	{alt}
	class={['image', className]}
	style={styles(`width:${length(width)}`, `height:${length(height)}`, spacing, style)}
/>

<style>
	.image {
		display: block;
		object-fit: cover;
	}
</style>

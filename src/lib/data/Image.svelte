<script lang="ts">
	import type {HTMLImgAttributes} from 'svelte/elements';
	import {type Length, length, styles} from '../style.js';

	interface Props extends Omit<HTMLImgAttributes, 'width' | 'height'> {
		width?: Length;
		height?: Length;
	}

	let {alt = '', width = '100%', height = 'auto', class: className, style, ...rest}: Props = $props();
</script>

<img {...rest} {alt} class={['image', className]} style={styles(`width:${length(width)}`, `height:${length(height)}`, style)}/>

<style>
	.image {
		display: block;
		object-fit: cover;
	}
</style>

<script lang="ts">
	import {type BoxProps, styles, takeSpacing} from '../style.js';

	let {class: className, style, children, ...props}: BoxProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} class={['center', className]} style={styles(spacing, style)}>
	{@render children?.()}
</div>

<style>
	.center {
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>

<script lang="ts">
	import {type BoxProps, styles, takeSpacing} from '../style.js';

	let {class: className, style, children, ...props}: BoxProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} class={['box', className]} style={styles(spacing, style)}>
	{@render children?.()}
</div>

<style>
	.box {
		box-sizing: border-box;
	}
</style>

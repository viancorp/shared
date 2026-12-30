<script lang="ts">
	import {type BoxProps, styles, takeSpacing} from '../style.js';

	let {style, children, ...props}: BoxProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} style={styles(spacing, style)}>
	{@render children?.()}
</div>

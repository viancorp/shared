<!-- Nothing, of a certain size. -->
<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface SpaceProps extends Omit<BoxProps, 'children'> {
		w?: Length;
		h?: Length;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {w = 0, h = 0, style, ...props}: SpaceProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} style={styles(`min-width:${length(w)}`, `min-height:${length(h)}`, spacing, style)}></div>

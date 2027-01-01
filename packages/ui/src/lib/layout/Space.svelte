<!-- Nothing, of a certain size. -->
<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface SpaceProps extends Omit<BoxProps, 'children'> {
		/** A size, pixels, or any CSS length */
		width?: Length;
		/** The same */
		height?: Length;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {width = 0, height = 0, style, ...props}: SpaceProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} style={styles(`min-width:${length(width)}`, `min-height:${length(height)}`, spacing, style)}></div>

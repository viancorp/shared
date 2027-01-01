<!-- A sample of a ground: what a colour means, in a `Legend` or at the start of a line. -->
<script lang="ts" module>
	import type {HTMLAttributes} from 'svelte/elements';
	import type {Color, SpacingProps} from '../style.js';

	export interface SwatchProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color' | 'children'>, SpacingProps {
		/** Also a `var(...)` of the app. None: the ground of its place */
		color?: Color;
		/** As what is closed, see `--ui-hatch` */
		hatched?: boolean;
		/** Only the edge has the colour. */
		outline?: boolean;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing, tone} from '../style.js';

	let {color, hatched = false, outline = false, class: className, style, ...props}: SwatchProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	const ground = $derived(color && (outline ? `border-color:${tone(color, 'line')}` : `background-color:${tone(color, 'fill')}`));
</script>

<span {...rest} class={['swatch', {hatched}, className]} style={styles(ground, spacing, style)}></span>

<style>
	/* As high as a Badge, and as a sample of a `MonthGrid.Item` */
	.swatch {
		box-sizing: border-box;
		display: inline-block;
		flex: none;
		width: 30px;
		height: 20px;
		border: 1px solid var(--ui-border);
		border-radius: var(--ui-radius-nested);
		vertical-align: middle;
	}

	.hatched {
		background-image: var(--ui-hatch);
	}
</style>

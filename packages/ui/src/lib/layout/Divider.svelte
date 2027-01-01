<script lang="ts" module>
	import type {HTMLAttributes} from 'svelte/elements';
	import type {Color, SpacingProps} from '../style.js';

	export interface DividerProps extends HTMLAttributes<HTMLHRElement>, SpacingProps {
		/** Colour. Default: `--ui-divider`. */
		color?: Color;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing, tone} from '../style.js';

	let {color, class: className, style, ...props}: DividerProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<hr {...rest} class={['divider', className]} style={styles(`border-top-color:${color ? tone(color, 'line') : 'var(--ui-divider)'}`, spacing, style)}/>

<style>
	.divider {
		margin: var(--ui-space-sm) 0;
		border: 0;
		border-top: 1px solid;
	}
</style>

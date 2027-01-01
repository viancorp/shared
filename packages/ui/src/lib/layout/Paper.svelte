<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface PaperProps extends BoxProps {
		/** The room around what is in it */
		p?: Length;
		/** A line around it */
		withBorder?: boolean;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {p = 'md', withBorder = false, class: className, style, children, ...props}: PaperProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} class={['paper', {withBorder}, className]} style={styles(`padding:${length(p)}`, spacing, style)}>
	{@render children?.()}
</div>

<style>
	.paper {
		box-sizing: border-box;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-background);
		color: var(--ui-text);
	}

	.withBorder {
		border: 1px solid var(--ui-border);
	}
</style>

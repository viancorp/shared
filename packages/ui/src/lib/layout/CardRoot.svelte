<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface CardProps extends BoxProps {
		/** The room around what is in it. A `Card.Section` reaches over it. */
		p?: Length;
		/** A line around it */
		withBorder?: boolean;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {p = 'md', withBorder = false, class: className, style, children, ...props}: CardProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} data-card class={['card', {withBorder}, className]} style={styles(`--padding:${length(p)}`, spacing, style)}>
	{@render children?.()}
</div>

<style>
	.card {
		box-sizing: border-box;
		position: relative;
		overflow: hidden;
		padding: var(--padding);
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-surface);
		color: var(--ui-text);
	}

	.withBorder {
		border: 1px solid var(--ui-border);
	}
</style>

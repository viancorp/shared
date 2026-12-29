<script lang="ts">
	import {type BoxProps, type Length, length, styles, takeSpacing} from '../style.js';

	interface Props extends BoxProps {
		p?: Length;
		withBorder?: boolean;
	}

	let {p = 'md', withBorder = false, class: className, style, children, ...props}: Props = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} class={['card', {withBorder}, className]} style={styles(`--padding:${length(p)}`, spacing, style)}>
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

<script lang="ts">
	import {type BoxProps, type Length, length, styles, takeSpacing} from '../style.js';

	interface Props extends BoxProps {
		p?: Length;
		withBorder?: boolean;
	}

	let {p = 'md', withBorder = false, class: className, style, children, ...props}: Props = $props();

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

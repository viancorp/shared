<script lang="ts">
	import {type BoxProps, type Length, length, styles, takeSpacing} from '../style.js';

	interface Props extends BoxProps {
		position?: 'left' | 'center' | 'right' | 'apart';
		align?: string;
		spacing?: Length;
		/** Children share the whole width equally */
		grow?: boolean;
		noWrap?: boolean;
	}

	let {
		position = 'left', align = 'center', spacing = 'md', grow = false, noWrap = false,
		class: className, style, children, ...props
	}: Props = $props();

	const box = $derived(takeSpacing(props));
</script>

<div
	{...box.rest}
	class={['group', position, {grow, noWrap}, className]}
	style={styles(`align-items:${align}`, `gap:${length(spacing)}`, box.spacing, style)}
>
	{@render children?.()}
</div>

<style>
	.group {
		box-sizing: border-box;
		display: flex;
		flex-wrap: wrap;
	}

	.noWrap {
		flex-wrap: nowrap;
	}

	.center {
		justify-content: center;
	}

	.right {
		justify-content: flex-end;
	}

	.apart {
		justify-content: space-between;
	}

	.group > :global(*) {
		box-sizing: border-box;
	}

	/* The class twice, to win over the width a child gives itself. */
	.grow.grow > :global(*) {
		flex: 1 1 0;
		min-width: 0;
	}
</style>

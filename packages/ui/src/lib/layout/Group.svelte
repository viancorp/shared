<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface GroupProps extends BoxProps {
		/** Where they stand in the line. `apart` puts the first at the left end and the last at the right. */
		position?: 'left' | 'center' | 'right' | 'apart';
		/** How they stand to one another in height, as `align-items`: `flex-end`, for example */
		align?: string;
		/** Between them */
		spacing?: Length;
		/** Children share the whole width equally */
		grow?: boolean;
		/** All on one line, also when there is too little room */
		noWrap?: boolean;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {
		position = 'left', align = 'center', spacing = 'md', grow = false, noWrap = false,
		class: className, style, children, ...props
	}: GroupProps = $props();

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

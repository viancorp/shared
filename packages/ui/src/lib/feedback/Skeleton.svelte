<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface SkeletonProps extends BoxProps {
		/** Covers the content. When it is false only the content is there. */
		visible?: boolean;
		width?: Length;
		height?: Length;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {visible = true, width = '100%', height = 'auto', class: className, style, children, ...props}: SkeletonProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div
	{...rest}
	aria-busy={visible}
	class={['skeleton', {visible}, className]}
	inert={visible}
	style={styles(`width:${length(width)}`, `height:${length(height)}`, spacing, style)}
>
	{@render children?.()}
</div>

<style>
	.skeleton {
		position: relative;
		isolation: isolate; /* what lies over it on the page stays there */
		overflow: hidden;
	}

	.visible::before,
	.visible::after {
		content: '';
		position: absolute;
		z-index: 10;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		background-color: var(--ui-background);
	}

	.visible::after {
		background-color: var(--ui-border);
		animation: pulse 1.5s linear infinite;
	}

	@keyframes pulse {
		from,
		to {
			opacity: .4;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.visible::after {
			animation: none;
		}
	}
</style>

<!--
	The buttons of a page on a phone, first on the page and at the right. They stay in view while the rest scrolls below them.
	`--ui-page-padding` is the padding of the page, which the bar covers.
-->
<script lang="ts">
	import {type BoxProps, styles, takeSpacing} from '../style.js';

	let {class: className, style, children, ...props}: BoxProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} class={['bar', className]} style={styles(spacing, style)}>
	{@render children?.()}
</div>

<style>
	.bar {
		box-sizing: border-box;
		position: sticky;
		z-index: 100;
		top: 0;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 8px;
		margin: calc(-1 * var(--ui-page-padding)) calc(-1 * var(--ui-page-padding)) -8px;
		padding: calc(8px + env(safe-area-inset-top, 0px)) var(--ui-page-padding) 8px;
		-webkit-backdrop-filter: blur(14px);
		backdrop-filter: blur(14px);
	}

	/* What scrolls below it shows through a little. */
	.bar::before {
		content: '';
		position: absolute;
		z-index: -1;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		background-color: var(--ui-background);
		opacity: .86;
	}
</style>

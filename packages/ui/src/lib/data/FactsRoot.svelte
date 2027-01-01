<!-- What is known about one thing, a line for each: what it is, and its value. The labels are as wide as the longest, the values stand below one another. -->
<script lang="ts" module>
	import type {HTMLAttributes} from 'svelte/elements';
	import type {SpacingProps} from '../style.js';

	export interface FactsProps extends HTMLAttributes<HTMLDListElement>, SpacingProps {}
</script>

<script lang="ts">
	import {styles, takeSpacing} from '../style.js';

	let {class: className, style, children, ...props}: FactsProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<dl {...rest} class={['facts', className]} style={styles(spacing, style)}>
	{@render children?.()}
</dl>

<style>
	/* A long label takes no more than half of it. */
	.facts {
		box-sizing: border-box;
		display: grid;
		grid-template-columns: fit-content(50%) minmax(0, 1fr);
		align-items: baseline;
		gap: 8px var(--ui-space-md);
		margin: 0;
		color: var(--ui-text);
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-md);
		line-height: 20px;
		overflow-wrap: anywhere;
	}
</style>

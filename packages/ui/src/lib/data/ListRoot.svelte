<!-- A few lines below one another, with a rule between them, each a `List.Item`. For a card or a window: what has columns is a `Table`. -->
<script lang="ts" module>
	import type {HTMLAttributes} from 'svelte/elements';
	import type {SpacingProps} from '../style.js';

	export interface ListProps extends HTMLAttributes<HTMLUListElement>, SpacingProps {
		/** What is in it is on its way. So many lines stand in for it. */
		loading?: number | false;
	}

	/** Texts are not equally long. The same ones each time, neighbours differ. */
	const WIDTHS = [46, 62, 38, 54];
</script>

<script lang="ts">
	import {styles, takeSpacing} from '../style.js';
	import ListItem from './ListItem.svelte';

	let {loading = false, class: className, style, children, ...props}: ListProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<ul {...rest} aria-busy={Boolean(loading) || undefined} class={['list', className]} style={styles(spacing, style)}>
	{#if loading}
		{#each {length: loading}, line (line)}
			<ListItem aria-hidden="true"><div class="shape" style:width="{WIDTHS[line % WIDTHS.length]}%"></div></ListItem>
		{/each}
	{:else}
		{@render children?.()}
	{/if}
</ul>

<style>
	.list {
		display: flex;
		flex-direction: column;
		margin: 0;
		padding: 0;
		color: var(--ui-text);
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-md);
		line-height: 1.25;
		list-style: none;
	}

	/* What is quick to load never shows them. */
	.shape {
		height: 10px;
		border-radius: 5px;
		background-color: var(--ui-skeleton);
		animation: appear .25s ease-out .2s backwards, breathe 1.8s ease-in-out .5s infinite;
	}

	@keyframes appear {
		from {
			opacity: 0;
		}
	}

	@keyframes breathe {
		50% {
			opacity: .45;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.shape {
			animation: none;
		}
	}
</style>

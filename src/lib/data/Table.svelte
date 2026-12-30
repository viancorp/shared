<script lang="ts" module>
	import type {HTMLTableAttributes} from 'svelte/elements';
	import type {SpacingProps} from '../style.js';

	export interface TableProps extends HTMLTableAttributes, SpacingProps {}
</script>

<script lang="ts">
	import {styles, takeSpacing} from '../style.js';

	let {class: className, style, children, ...props}: TableProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<table {...rest} class={['table', className]} style={styles(spacing, style)}>
	{@render children?.()}
</table>

<style>
	.table {
		width: 100%;
		border-collapse: collapse;
		font-family: var(--ui-font-table);
	}

	.table :global(td),
	.table :global(th) {
		padding: 8px;
	}

	.table :global(td) {
		font-size: var(--ui-table-font-size);
	}

	.table :global(th) {
		position: var(--ui-table-header);
		z-index: 100;
		top: var(--ui-table-header-top);
		background-color: var(--ui-background);
		text-align: left;
	}

	.table :global(tr:nth-child(odd)) {
		background-color: var(--ui-table-odd);
	}

	.table :global(tr:nth-child(even)) {
		background-color: var(--ui-table-even);
	}

	/* The row that was moved last, see RowOrder. It stays in view below the titles. */
	.table :global(tr[data-moved='true']) {
		scroll-margin: calc(var(--ui-table-header-top) + 60px) 0 20px;
	}

	.table :global(tr[data-moved='true'] > :first-child) {
		box-shadow: inset 3px 0 0 var(--ui-accent-solid);
	}

	/* On the cells, over whatever background a row has of its own. */
	@media (hover: hover) {
		.table :global(tr:hover > td) {
			background-color: var(--ui-table-hover);
		}
	}
</style>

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
	/* Not `collapse`, which knows no round corners */
	.table {
		width: 100%;
		border-collapse: separate;
		border-spacing: 0;
		font-family: var(--ui-font);
		font-variant-numeric: tabular-nums;
	}

	.table :global(td),
	.table :global(th) {
		padding: 8px;
		overflow-wrap: break-word;
	}

	/* The line between rows is a shadow, which takes no height. */
	.table :global(td) {
		box-shadow: inset 0 -1px var(--ui-table-line);
		font-size: var(--ui-table-font-size);
	}

	.table :global(tr:last-child > td) {
		box-shadow: none;
	}

	.table :global(th) {
		position: var(--ui-table-header);
		z-index: 100;
		top: var(--ui-table-header-top);
		background-color: var(--ui-surface);
		line-height: 18px;
		text-align: left;
	}

	/* The cells inherit it, so an app's own `th {vertical-align: top}` counts: for titles with a field above the word. */
	.table :global(thead) {
		vertical-align: bottom;
	}

	.table :global(th:where(:first-child)) {
		border-top-left-radius: 6px;
	}

	.table :global(th:where(:last-child)) {
		border-top-right-radius: 6px;
	}

	.table :global(:where(tfoot) th) {
		position: static;
		box-shadow: inset 0 1px var(--ui-border);
		border-radius: 0;
		background: none;
	}

	/* `:where()` leaves the last word to an app's own style of a cell. */
	.table :global(:is(td, th):where([data-number])) {
		text-align: right;
		white-space: nowrap;
	}

	.table :global(td:where([data-empty])) {
		padding: 40px 16px;
		color: var(--ui-text-dimmed);
		text-align: center;
	}

	.table :global(tr[data-opens]) {
		--ui-table-hover: var(--ui-table-hover-opens);
		cursor: pointer;
	}

	/* As high as a row with buttons, also with the frames of its fields */
	.table :global(tr[data-fields] > td) {
		padding-top: 7px;
		padding-bottom: 7px;
	}

	/* The row that was moved last, see RowOrder. It stays in view below the titles. */
	.table :global(tr[data-moved='true']) {
		scroll-margin: calc(var(--ui-table-header-top) + 60px) 0 20px;
	}

	.table :global(tr[data-moved='true'] > :first-child) {
		box-shadow: inset 3px 0 var(--ui-accent-solid), inset 0 -1px var(--ui-table-line);
	}

	/* An image lies over whatever colour a row or a cell has of its own: it still tells what it means. */
	@media (hover: hover) {
		.table :global(tr:hover > td:not([data-empty])) {
			background-image: linear-gradient(var(--ui-table-hover), var(--ui-table-hover));
		}
	}

	.table :global(tr[data-opens]:has(:focus-visible) > td) { /* newer: the button in the row has its own ring in any case */
		background-image: linear-gradient(var(--ui-table-hover), var(--ui-table-hover));
	}
</style>

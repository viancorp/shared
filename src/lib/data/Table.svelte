<script lang="ts">
	import type {HTMLTableAttributes} from 'svelte/elements';

	let {class: className, children, ...rest}: HTMLTableAttributes = $props();
</script>

<table {...rest} class={['table', className]}>
	{@render children?.()}
</table>

<style>
	.table {
		width: 100%;
		border-collapse: collapse;
		font-family: var(--ui-font-table);
	}

	.table :global(:is(td, th)) {
		padding: 8px;
	}

	.table :global(td) {
		font-size: var(--ui-table-font-size);
	}

	.table :global(th) {
		position: var(--ui-table-header);
		z-index: 100;
		top: 0;
		background-color: var(--ui-background);
		text-align: left;
	}

	.table :global(tr:nth-child(odd)) {
		background-color: var(--ui-table-odd);
	}

	.table :global(tr:nth-child(even)) {
		background-color: var(--ui-table-even);
	}

	/* On the cells, over whatever background a row has of its own. */
	@media (hover: hover) {
		.table :global(tr:hover > td) {
			background-color: var(--ui-table-hover);
		}
	}
</style>

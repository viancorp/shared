<!-- A list that scrolls, in a window. One of the whole screen is a column like a page. In a smaller one a `Stack fits` makes it. -->
<script lang="ts">
	import {Button, Scrollable, Stack, Title, TopBar, type WindowProps} from '../../lib/index.js';
	import SongTable from './SongTable.svelte';

	interface Props extends WindowProps {
		rows: number;
		isFull?: boolean;
		/** The button */
		isCentered?: boolean;
	}

	let {close, rows, isFull, isCentered}: Props = $props();
</script>

{#snippet bar()}
	{#if isCentered}
		<TopBar centered><Button color="green" onclick={() => close()}>Save</Button></TopBar>
	{:else}
		<TopBar><Title order={3}>Songs</Title>{#snippet end()}<Button onclick={() => close()}>Save</Button>{/snippet}</TopBar>
	{/if}
{/snippet}

{#if isFull}
	{@render bar()}
	<Scrollable aria-label="List" fills role="region" toEdge><SongTable {rows}/></Scrollable>
{:else}
	<Stack fits spacing="xs">
		{@render bar()}
		<Scrollable aria-label="List" fills role="region"><SongTable {rows}/></Scrollable>
	</Stack>
{/if}

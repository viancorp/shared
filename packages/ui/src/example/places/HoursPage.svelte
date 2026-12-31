<!-- A wide table: its titles, its first column and its totals stay in view. `sheet`: it scrolls with the page. -->
<script lang="ts">
	import {Button, DateSwitch, Scrollable, Table, TopBar} from '../../lib/index.js';
	import {people} from './days-off.svelte.js';

	let {params}: {params: Record<string, string>} = $props();

	let month = $state(new Date(2027, 0, 1));

	const weekday = new Intl.DateTimeFormat('en', {weekday: 'short'});
	const days = $derived(Array.from({length: new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()}, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)));
	const columns = $derived(Array.from({length: Number(params.columns ?? 8)}, (_, i) => people[i % people.length]));
</script>

{#snippet table()}
	<Table style="min-width: {110 + columns.length * 120}px; table-layout: fixed">
		<colgroup><col style="width: 110px"/>{#each columns as _, i (i)}<col/>{/each}</colgroup>
		<thead><tr><th data-stays>Day</th>{#each columns as name, i (i)}<th data-number>{name}</th>{/each}</tr></thead>
		<tbody>
			{#each days as day (day.getTime())}
				<tr><td data-stays>{weekday.format(day)} {day.getDate()}</td>{#each columns as _, i (i)}<td data-number>{(day.getDate() * (i + 3)) % 7 / 2}</td>{/each}</tr>
			{/each}
		</tbody>
		<tfoot data-stays>
			<tr><th data-stays>Approved</th>{#each columns as _, i (i)}<th data-number>{30 + i}</th>{/each}</tr>
			<tr><th data-stays>Total</th>{#each columns as _, i (i)}<th data-number>{40 + i}</th>{/each}</tr>
		</tfoot>
	</Table>
{/snippet}

<TopBar>
	<DateSwitch bind:value={month} unit="month"/>
	{#snippet end()}<Button>Export</Button>{/snippet}
</TopBar>

{#if 'sheet' in params}{@render table()}{:else}<Scrollable fills sideways toEdge>{@render table()}</Scrollable>{/if}

<!-- A page of an app for both, the PC and the phone: what stands beside its month on a PC is a line of its own on a phone. -->
<script lang="ts">
	import {Button, DateSwitch, Legend, NativeSelect, Swatch, TopBar} from '../../lib/index.js';
	import SongTable from './SongTable.svelte';

	let {params}: {params: Record<string, string>} = $props();

	let month = $state(new Date(2026, 11, 1));
</script>

<TopBar stacks>
	<DateSwitch bind:value={month} unit="month"/>

	{#snippet end()}
		<NativeSelect aria-label="Who" items={['All', 'Ada']} value="All"/>
		<Button>Export</Button>
	{/snippet}
</TopBar>

<Legend>
	<Legend.Item label="Approved"><Swatch color="green"/></Legend.Item>
	<Legend.Item label="Asked"><Swatch color="yellow"/></Legend.Item>
</Legend>

<SongTable rows={Number(params.rows ?? 40)}/>

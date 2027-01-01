<!-- Two columns, each with a list of its own. -->
<script lang="ts">
	import {Grid, Scrollable, Stack, TextInput, Title, TopBar} from '../../lib/index.js';
	import SongTable from './SongTable.svelte';

	let {params}: {params: Record<string, string>} = $props();
</script>

{#if 'bar' in params}<TopBar><Title order={3}>Songs</Title></TopBar>{/if}

<Grid>
	<Grid.Col span={4}>
		<Stack fits spacing="sm">
			<TextInput aria-label="Search"/>
			<Scrollable aria-label="Few" fills role="region"><SongTable rows={Number(params.few ?? 3)}/></Scrollable>
		</Stack>
	</Grid.Col>

	<Grid.Col span={8}>
		<Stack fits spacing="sm">
			<Title order={3}>All</Title>
			<Scrollable aria-label="Many" fills role="region"><SongTable rows={60}/></Scrollable>
		</Stack>
	</Grid.Col>
</Grid>

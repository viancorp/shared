<!-- A page that scrolls as a whole, below a bar with its title and buttons. The preview beside the table stays, too. -->
<script lang="ts">
	import {Button, Card, Grid, Stack, TextInput, Title, TopBar} from '../../lib/index.js';
	import SongTable from './SongTable.svelte';

	let {params}: {params: Record<string, string>} = $props();
</script>

<Stack>
	<TopBar>
		<Title order={3}>Songs</Title>

		{#each {length: Number(params.fields ?? 0)}, field (field)}<TextInput aria-label="Filter {field}"/>{/each}

		{#snippet end()}
			<Button>Print</Button>
			<Button color="green">New</Button>
		{/snippet}
	</TopBar>

	<Grid>
		<Grid.Col span={8}><SongTable rows={Number(params.rows ?? 40)}/></Grid.Col>
		<Grid.Col span={4} stays><Card>Preview</Card></Grid.Col>
	</Grid>
</Stack>

<!-- A page on which only the list scrolls. -->
<script lang="ts">
	import {Alert, Button, Scrollable, Title, TopBar} from '../../lib/index.js';
	import SongTable from './SongTable.svelte';

	let {params}: {params: Record<string, string>} = $props();
</script>

<TopBar>
	<Title order={3}>Songs</Title>
	{#snippet end()}<Button color="green">New</Button>{/snippet}
</TopBar>

{#if 'alert' in params}<Alert mb="md">The printer is off</Alert>{/if}

<Scrollable fills sideways toEdge={!('below' in params)}>
	<SongTable minWidth={Number(params.wide ?? 0)} rows={Number(params.rows ?? 60)}/>
</Scrollable>

{#if 'below' in params}<Button mt="md">Next page</Button>{/if}

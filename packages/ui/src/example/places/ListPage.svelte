<!-- A page on which only the list scrolls. -->
<script lang="ts">
	import {onMount} from 'svelte';
	import {Alert, Button, Scrollable, Title, TopBar} from '../../lib/index.js';
	import SongTable from './SongTable.svelte';

	let {params}: {params: Record<string, string>} = $props();

	// svelte-ignore state_referenced_locally
	let isLoading = $state('later' in params);

	onMount(() => {
		const timer = setTimeout(() => isLoading = false, 300);

		return () => clearTimeout(timer);
	});
</script>

<TopBar>
	<Title order={3}>Songs</Title>
	{#snippet end()}<Button color="green">New</Button>{/snippet}
</TopBar>

{#if 'alert' in params}<Alert mb="md">The printer is off</Alert>{/if}

<Scrollable fills sideways toEdge={!('below' in params)}>
	<SongTable minWidth={Number(params.wide ?? 0)} rows={isLoading ? 0 : Number(params.rows ?? 60)}/>
</Scrollable>

{#if 'below' in params}<Button mt="md">Next page</Button>{/if}

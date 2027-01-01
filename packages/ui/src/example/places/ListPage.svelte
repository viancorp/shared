<!-- A page on which only the list scrolls. `above`: what stands there in place of a TopBar. -->
<script lang="ts">
	import {onMount} from 'svelte';
	import {Alert, Button, Grid, Group, NativeSelect, PageSelector, Scrollable, TextInput, Title, TopBar} from '../../lib/index.js';
	import SongTable from './SongTable.svelte';

	let {params}: {params: Record<string, string>} = $props();

	// svelte-ignore state_referenced_locally
	let isLoading = $state('later' in params);

	onMount(() => {
		const timer = setTimeout(() => isLoading = false, 300);

		return () => clearTimeout(timer);
	});
</script>

{#if params.above === 'fields'}
	<Grid>
		<Grid.Col span="auto"><TextInput label="Search"/></Grid.Col>
		<Grid.Col span={3}><NativeSelect items={['All', 'Mine']} label="Show"/></Grid.Col>
		<Grid.Col width="max-content"><PageSelector label="Page" page={0} totalPages={3}/></Grid.Col>
	</Grid>
{:else if params.above === 'buttons'}
	<Group><Button>Print</Button><Button color="green">New</Button></Group>
{:else if params.above === 'title'}
	<Title order={3}>Songs</Title>
{:else}
	<TopBar>
		<Title order={3}>Songs</Title>
		{#if params.above === 'bar'}<TextInput label="Search"/><PageSelector label="Page" page={0} totalPages={3}/>{/if}
		{#snippet end()}<Button color="green">New</Button>{/snippet}
	</TopBar>
{/if}

{#if 'alert' in params}<Alert>The printer is off</Alert>{/if}

<Scrollable fills sideways toEdge={!('below' in params)}>
	<SongTable minWidth={Number(params.wide ?? 0)} rows={isLoading ? 0 : Number(params.rows ?? 60)}/>
</Scrollable>

{#if 'below' in params}<Button>Next page</Button>{/if}

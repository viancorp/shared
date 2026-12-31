<!-- A page to search on: the field takes the line beside a button, and the cursor waits in it. -->
<script lang="ts">
	import {Button, ListCard, notifications, Stack, Text, TextInput, TopBar} from '../../lib/index.js';
	import PlusIcon from '../PlusIcon.svelte';

	let {params}: {params: Record<string, string>} = $props();

	const songs = ['So What', 'Freddie Freeloader', 'Blue in Green', 'All Blues', 'Flamenco Sketches'];

	// svelte-ignore state_referenced_locally
	let search = $state(params.search ?? '');
	const found = $derived(songs.filter(song => song.toLowerCase().includes(search.toLowerCase())));
</script>

<TopBar fills>
	<!-- svelte-ignore a11y_autofocus -->
	<TextInput aria-label="Search" autofocus bind:value={search} placeholder="Song"/>

	{#snippet end()}<Button aria-label="Add" variant="light"><PlusIcon/></Button>{/snippet}
</TopBar>

<Stack spacing="xs">
	{#each found as song (song)}
		<ListCard onclick={() => notifications.success(song)}><Text>{song}</Text></ListCard>
	{/each}
</Stack>

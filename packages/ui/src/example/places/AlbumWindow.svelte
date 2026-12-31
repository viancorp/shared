<!-- What is chosen above, what can be added below: that has the room that is left and gives way with every song, but its buttons stay under the finger. -->
<script lang="ts">
	import {Button, Group, Scrollable, Stack, Table, TextInput, Title, TopBar, type WindowProps} from '../../lib/index.js';

	let {songs: initial}: WindowProps & {songs: number} = $props();

	// svelte-ignore state_referenced_locally
	let songs = $state(Array.from({length: initial}, (_, song) => song + 1));
	let isOpen = $state(true);
</script>

<Stack fits spacing={0}>
	<TopBar><Title order={3}>Album</Title></TopBar>

	<Scrollable aria-label="Songs" fills role="region" toEdge>
		<Table>
			<thead><tr><th>Song</th></tr></thead>
			<tbody>{#each songs as song (song)}<tr><td>Song {song}</td></tr>{/each}</tbody>
		</Table>
	</Scrollable>

	<Scrollable aria-label="Add" atLeast={isOpen ? 200 : undefined} height="auto" role="region" style="--ui-ground: var(--ui-surface); background-color: var(--ui-ground)" toEdge>
		<TopBar>
			<Button color="gray" onclick={() => isOpen = !isOpen}>Add songs</Button>
			{#if isOpen}<TextInput aria-label="Search"/>{/if}
		</TopBar>

		{#if isOpen}
			<Group>
				{#each {length: 60}, song (song)}
					<Button onclick={() => songs.push(songs.length + 1)} variant="light">Add number {song + 1}</Button>
				{/each}
			</Group>
		{/if}
	</Scrollable>
</Stack>

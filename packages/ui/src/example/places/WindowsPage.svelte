<!-- The same list in windows of every kind -->
<script lang="ts">
	import {Button, modals, Stack} from '../../lib/index.js';
	import AlbumWindow from './AlbumWindow.svelte';
	import ListWindow from './ListWindow.svelte';

	let {params}: {params: Record<string, string>} = $props();

	const rows = $derived(Number(params.rows ?? 60));
</script>

<Stack align="flex-start">
	<Button onclick={() => modals.open(ListWindow, {rows}, {title: 'Songs', size: 'md'})}>A smaller window</Button>
	<Button onclick={() => modals.full(ListWindow, {rows, isFull: true}, {title: 'Songs'})}>The whole screen</Button>
	<Button onclick={() => modals.full(ListWindow, {rows, isFull: true, isCentered: true}, {title: 'Songs'})}>With a button in the middle</Button>
	<Button onclick={() => modals.full(AlbumWindow, {songs: Number(params.songs ?? 3)}, {title: 'Album'})}>A list that gives way</Button>
</Stack>

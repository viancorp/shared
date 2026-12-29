<script lang="ts">
	import type {Snippet} from 'svelte';
	import {Stack, Text} from '../lib/index.js';

	let {name, children}: {name: string, children: Snippet} = $props();
</script>

<div role="group" aria-label={name}>
	<Stack spacing="xs">
		<Text color="dimmed" size="sm">{name}</Text>

		{@render children()}
	</Stack>
</div>

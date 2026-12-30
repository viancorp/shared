<script lang="ts">
	import type {Snippet} from 'svelte';
	import {Divider, Stack, Title} from '../lib/index.js';

	let {title, children}: {title: string, children: Snippet} = $props();
</script>

<section aria-label={title}>
	<Stack>
		<Title order={2}>{title}</Title>
		<Divider m={0}/>

		{@render children()}
	</Stack>
</section>

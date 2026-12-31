<!-- What the library says something about while an app is written -->
<script lang="ts">
	import {Box, Scrollable, Stack, Text} from '../../lib/index.js';

	let {params}: {params: Record<string, string>} = $props();
</script>

{#if 'box' in params}
	<Box><Scrollable fills>Not right on the page</Scrollable></Box>
{:else}
	<Text>Above</Text>
	<Stack fits><Scrollable fills>Has no room</Scrollable></Stack>
{/if}

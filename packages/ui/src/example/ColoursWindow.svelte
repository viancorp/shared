<!-- Without a heading: what comes first is as wide as the window. -->
<script lang="ts">
	import {Button, ChipGroup, Stack, type WindowProps} from '../lib/index.js';

	let {close}: WindowProps<string> = $props();

	let colours = $state<string[]>([]);
</script>

<Stack>
	<ChipGroup
		bind:value={colours}
		items={['White', 'Yellow', 'Orange', 'Red', 'Pink', 'Purple', 'Blue', 'Turquoise', 'Green', 'Brown', 'Grey', 'Black']}
	/>
	<Button color="green" fullSize onclick={() => close(colours.join(', '))}>Choose</Button>
</Stack>

<!-- What the looks of a day mean -->
<script lang="ts">
	import {Box, Group, MonthGrid, Text} from '../../lib/index.js';
	import {CLOSED_NOTE} from './days-off.svelte.js';

	let {isAdmin = false}: {isAdmin?: boolean} = $props();
</script>

<Group spacing="md">
	<Group spacing={7}><MonthGrid.Item label="Name"/><Text size="sm">Approved</Text></Group>
	<Group spacing={7}><MonthGrid.Item color={isAdmin ? 'yellow' : undefined} label="Name" variant={isAdmin ? 'light' : 'outline'}/><Text size="sm">Asked</Text></Group>
	<Group spacing={7}><Box style="width: 30px; height: 20px; border: 1px solid var(--ui-border); border-radius: 4px; background: var(--ui-hatch)"/><Text size="sm">{CLOSED_NOTE}</Text></Group>
</Group>

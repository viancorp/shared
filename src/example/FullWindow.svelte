<!-- Asks before it closes, once something was typed. -->
<script lang="ts">
	import {Alert, Button, DatePicker, Group, modals, Stack, Table, TextInput, type WindowProps} from '../lib/index.js';

	let {close}: WindowProps<string> = $props();

	let name = $state('');

	modals.beforeClose(() => !name || modals.confirm('Leave without saving?'));
</script>

<Stack>
	<Alert color="blue" style="text-align: center" variant="filled">The cross stays above this</Alert>

	<Group align="end">
		<TextInput autofocus bind:value={name} label="Name"/>
		<DatePicker label="Day" value={new Date(2026, 11, 17)}/>
		<Button color="green" onclick={() => close(name)}>Save</Button>
	</Group>

	<Table>
		<thead>
			<tr><th>Name</th><th>Code</th></tr>
		</thead>
		<tbody>
			{#each {length: 40}, row (row)}
				<tr><td>Row {row + 1}</td><td>{String(row + 1).padStart(3, '0')}</td></tr>
			{/each}
		</tbody>
	</Table>
</Stack>

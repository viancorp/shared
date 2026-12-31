<!-- Asks before it closes, once something was typed. Its top stays while the table scrolls. -->
<script lang="ts">
	import {Alert, Button, DatePicker, Group, modals, Stack, Table, TextInput, TopBar, type WindowProps} from '../lib/index.js';

	let {close}: WindowProps<string> = $props();

	let name = $state('');

	modals.beforeClose(() => !name || modals.confirm('Leave without saving?'));
</script>

<TopBar>
	<Stack style="width: 100%">
		<Alert color="blue" style="text-align: center" variant="filled">The cross stays above this</Alert>

		<Group align="end">
			<TextInput autofocus bind:value={name} label="Name"/>
			<DatePicker label="Day" value={new Date(2026, 11, 17)}/>
			<Button color="green" onclick={() => close(name)}>Save</Button>
		</Group>
	</Stack>
</TopBar>

<Table mt="md">
	<thead>
		<tr><th>Name</th><th>Code</th><th>Note</th></tr>
	</thead>
	<tbody>
		{#each {length: 40}, row (row)}
			<tr>
				<td>Row {row + 1}</td>
				<td>{String(row + 1).padStart(3, '0')}</td>
				<td><TextInput aria-label="Note {row + 1}" size="xs"/></td>
			</tr>
		{/each}
	</tbody>
</Table>

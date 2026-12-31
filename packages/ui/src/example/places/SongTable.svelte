<script lang="ts">
	import {Table, TextInput} from '../../lib/index.js';

	let {rows}: {rows: number} = $props();
</script>

<Table>
	<thead><tr><th>Song</th><th>Note</th></tr></thead>
	<tbody>
		{#each {length: rows}, row (row)}
			<tr><td>Song {row + 1}</td><td><TextInput aria-label="Note {row + 1}" size="xs"/></td></tr>
		{/each}
	</tbody>
</Table>

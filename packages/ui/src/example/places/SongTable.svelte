<script lang="ts">
	import {Table, TextInput} from '../../lib/index.js';

	let {rows, minWidth}: {rows: number, minWidth?: number} = $props();
</script>

<Table style={minWidth ? `min-width: ${minWidth}px` : undefined}>
	<thead><tr><th data-stays>Song</th><th>Note</th></tr></thead>
	<tbody>
		{#each {length: rows}, row (row)}
			<tr><td data-stays>Song {row + 1}</td><td><TextInput aria-label="Note {row + 1}" size="xs"/></td></tr>
		{/each}
	</tbody>
</Table>

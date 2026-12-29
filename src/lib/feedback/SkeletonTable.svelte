<!-- Rows of a table that is still loading. -->
<script lang="ts">
	import Skeleton from './Skeleton.svelte';

	let {rows = 10}: {rows?: number} = $props();
</script>

{#each {length: rows}, row (row)}
	<Skeleton height={40}/>
{/each}

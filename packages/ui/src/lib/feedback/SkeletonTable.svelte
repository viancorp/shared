<!-- Rows of a table that is still loading. The props go to each of them. -->
<script lang="ts" module>
	import type {SkeletonProps} from './Skeleton.svelte';

	export interface SkeletonTableProps extends SkeletonProps {
		/** How many stand in */
		rows?: number;
	}
</script>

<script lang="ts">
	import Skeleton from './Skeleton.svelte';

	let {rows = 10, height = 40, ...rest}: SkeletonTableProps = $props();
</script>

{#each {length: rows}, row (row)}
	<Skeleton {...rest} {height}/>
{/each}

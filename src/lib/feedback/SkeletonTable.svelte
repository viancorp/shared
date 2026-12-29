<!-- Rows of a table that is still loading. The props go to each of them. -->
<script lang="ts" module>
	import type {SkeletonProps} from './Skeleton.svelte';

	export interface SkeletonTableProps extends SkeletonProps {
		rows?: number;
	}
</script>

<script lang="ts">
	import Skeleton from './Skeleton.svelte';

	let {rows = 10, ...rest}: SkeletonTableProps = $props();
</script>

{#each {length: rows}, row (row)}
	<Skeleton height={40} {...rest}/>
{/each}

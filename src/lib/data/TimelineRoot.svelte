<script lang="ts">
	import type {HTMLOlAttributes} from 'svelte/elements';

	let {class: className, children, ...rest}: HTMLOlAttributes = $props();
</script>

<ol {...rest} class={['timeline', className]}>
	{@render children?.()}
</ol>

<style>
	.timeline {
		margin: 0;
		padding: 0 0 0 12px;
		list-style: none;
	}
</style>

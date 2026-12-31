<!-- Nothing there, or nothing yet -->
<script lang="ts">
	import {CenterTitle, Loader} from '../../lib/index.js';

	let {params}: {params: Record<string, string>} = $props();
</script>

{#if 'loading' in params}<Loader centered size="lg"/>{:else}<CenterTitle>No songs</CenterTitle>{/if}

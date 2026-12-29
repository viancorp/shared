<!-- The one line of an empty page. -->
<script lang="ts">
	import Center from '../layout/Center.svelte';
	import type {BoxProps} from '../style.js';
	import Title from './Title.svelte';

	let {children, ...rest}: BoxProps = $props();
</script>

<Center mt="40vh" {...rest}>
	<Title order={4} weight="bold">
		{@render children?.()}
	</Title>
</Center>

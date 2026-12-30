<script lang="ts">
	import {Button, modals, Stack, TextInput, type WindowProps} from '../../lib/index.js';

	interface Props extends WindowProps<string> {
		/** Already when it opens */
		broken?: boolean;
	}

	let {broken = false}: Props = $props();

	let order = $state<{name: string} | null>({name: ''});

	// svelte-ignore state_referenced_locally
	if (broken) order = null;

	modals.beforeClose(() => modals.confirm('Leave without saving?'));
</script>

<Stack>
	<TextInput autofocus label="Order" value={order!.name}/>
	<Button onclick={() => order = null}>Break</Button>
</Stack>

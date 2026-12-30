<script lang="ts">
	import {Autocomplete, Button, Menu, modals, Stack, type WindowProps} from '../../lib/index.js';

	interface Props extends WindowProps {
		onnote: (text: string) => void;
	}

	let {onnote}: Props = $props();

	modals.beforeClose(() => {
		onnote('asked');
		return true;
	});
</script>

<Stack>
	<Autocomplete autofocus items={['Ada', 'Grace', 'Edith']} label="Name" onselect={name => onnote(`name ${name}`)}/>
	<div style="height: 1000px"></div>
	<Menu>
		{#snippet control(attributes)}<Button {...attributes}>Do</Button>{/snippet}

		<Menu.Item onclick={() => onnote('done')}>This</Menu.Item>
	</Menu>
	<Autocomplete items={['Oslo', 'Rome', 'Turin']} label="City" onselect={name => onnote(`city ${name}`)}/>
	<div style="height: 1000px"></div>
</Stack>

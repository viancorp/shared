<script lang="ts">
	import {Button, DatePicker, hotkey, modals, NumberInput, Stack, TextInput} from '../../lib/index.js';

	let {onnote}: {onnote: (text: string) => void} = $props();

	modals.beforeClose(() => {
		onnote('asked');
		return true;
	});
</script>

<div {@attach hotkey([['F2', () => onnote('F2 in the window'), {inFields: true}]])}></div>

<Stack>
	<TextInput autofocus label="Note" onchange={event => onnote(`note ${event.currentTarget.value}`)} value="old"/>
	<NumberInput label="Pieces" onchange={value => onnote(`pieces ${value}`)} value={1}/>
	<DatePicker label="Day" value={new Date(2026, 11, 17)}/>
	<Button onclick={() => modals.confirm('On top?')}>On top</Button>
	<Button onclick={() => modals.prompt('Again')}>Ask in here</Button>
</Stack>

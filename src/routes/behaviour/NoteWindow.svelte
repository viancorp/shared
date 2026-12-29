<script lang="ts">
	import {Button, DatePicker, hotkeys, modals, NativeSelect, NumberInput, Stack, Textarea, TextInput, type WindowProps} from '../../lib/index.js';

	interface Props extends WindowProps {
		onnote: (text: string) => void;
	}

	let {onnote}: Props = $props();

	hotkeys([['F2', () => onnote('F2 in the window'), {inFields: true}]]);

	modals.beforeClose(() => {
		onnote('asked');
		return true;
	});
</script>

<Stack>
	<TextInput autofocus label="Note" onchange={event => onnote(`note ${event.currentTarget.value}`)} value="old"/>
	<NumberInput label="Pieces" onchange={value => onnote(`pieces ${value}`)} value={1}/>
	<NativeSelect data={['1 day', '2 days', '3 days']} label="Length" onchange={value => onnote(`length ${value}`)} value="2 days"/>
	<Textarea label="Remarks" value="two lines"/>
	<TextInput data-code label="Serial number"/>
	<DatePicker label="Day" value={new Date(2026, 11, 17)}/>
	<Button onclick={() => modals.confirm('On top?')}>On top</Button>
	<Button onclick={() => modals.prompt('Again')}>Ask in here</Button>
</Stack>

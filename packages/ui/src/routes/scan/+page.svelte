<!-- A page that hears of refused codes too, like a till: behind messages the next code counts, anything else has to be answered first. -->
<script lang="ts">
	import ColoursWindow from '../../example/ColoursWindow.svelte';
	import {Button, DatePicker, modals, onScan, pickPeriod, Stack, TextInput} from '../../lib/index.js';

	let log = $state<string[]>([]);

	const note = (text: unknown) => log.push(String(text));

	/** Knows all codes but those with an X. */
	function take(code: string) {
		if (code.startsWith('X')) void modals.alert('Not found', {message: code, color: 'red'});
		else note(`code ${code}`);
	}

	onScan(take, {
		onrefused: (code, topWindow) => {
			note(`refused ${code}: ${topWindow.kind}`);
			if ($modals.some(({kind}) => kind !== 'message')) return;

			modals.close(topWindow.id);
			take(code);
		},
	});
</script>

<Stack m="md">
	<ol aria-label="Log">{#each log as line, index (index)}<li>{line}</li>{/each}</ol>
	<Button onclick={() => log = []}>Clear</Button>

	<TextInput label="Scan"/>
	<DatePicker label="Day" value={new Date(2026, 11, 17)}/>

	<Button onclick={() => modals.confirm('Sure?').then(note)}>Confirm</Button>
	<Button onclick={() => modals.prompt('Name', {initialValue: 'Ada'}).then(note)}>Ask</Button>
	<Button onclick={() => modals.prompt('Code', {isCode: true}).then(note)}>Ask a code</Button>
	<Button onclick={() => modals.select('Size', ['S', 'M']).then(note)}>Choose</Button>
	<Button onclick={() => pickPeriod().then(note)}>Period</Button>
	<Button onclick={() => modals.open(ColoursWindow, {}, {title: 'Colours', size: 'sm'}).onClose.then(note)}>Window</Button>
	<Button
		onclick={() => {
			void modals.confirm('Sure?').then(note);
			void modals.alert('One moment');
		}}
	>
		Message over a question
	</Button>
</Stack>

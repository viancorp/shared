<!-- What the browser tests need and the page of examples does not show. -->
<script lang="ts">
	import FullWindow from '../../example/FullWindow.svelte';
	import {
		Button, Checkbox, DatePicker, hotkey, modals, NativeSelect, notifications, NumberInput, Stack, Switch, TextInput,
	} from '../../lib/index.js';
	import NoteWindow from './NoteWindow.svelte';

	let log = $state<string[]>([]);

	let discount = $state(10);
	let year = $state<number | undefined>(2026);
	let status = $state('free');
	let options = $state(['free', 'busy']);
	let insured = $state<boolean | undefined>();
	let writes = 0;
	let day = $state(new Date(2026, 11, 17, 9));

	const note = (text: unknown) => log.push(String(text));

	/** Like a store that writes to a database each time it is set */
	const record = {
		get insured() {
			return insured;
		},
		set insured(value) {
			writes++;
			note(`write ${writes}: ${value}`);
			insured = value;
		},
	};

	async function askStatus(next: string | null | undefined) {
		if (await modals.confirm(`Change to ${next}?`)) status = next ?? '';
	}

	function scan(event: KeyboardEvent & {currentTarget: HTMLInputElement}) {
		if (event.key !== 'Enter') return;

		note(`scan ${event.currentTarget.value}`);
		event.currentTarget.value = '';
		void modals.alert('Not found', '', 'red');
	}

	// A field that wants the cursor back all the time, like a box for a scanner
	function refocus(event: FocusEvent & {currentTarget: HTMLInputElement}) {
		const field = event.currentTarget;
		setTimeout(() => field.focus(), 50);
	}
</script>

<div {@attach hotkey([
	['F2', () => note('F2 on the page'), {inFields: true}],
	['F4', () => note('F4 on the page')],
	['ctrl+k', () => note('ctrl+k')],
])}></div>

<Stack m="md">
	<ol aria-label="Log">{#each log as line, index (index)}<li>{line}</li>{/each}</ol>
	<Button onclick={() => log = []}>Clear</Button>

	{#each [0] as row (discount * 0 + row)}
		<NumberInput label="Discount" max={100} min={0} onchange={value => {
			note(`discount ${value}`);
			discount = value;
		}} step={5} value={discount}/>
	{/each}
	<NumberInput bind:value={year} label="Year"/>
	<NumberInput label="Rate" onchange={value => note(`rate ${value}`)} precision={2} step={.1} value={.2}/>
	<NumberInput label="Read only" onchange={note} readonly value={5}/>
	<output aria-label="Year is">{year}</output>

	<NativeSelect bind:value={() => status, askStatus} data={options} label="Status"/>
	<Button onclick={() => options = ['free', 'busy', 'away']}>More options</Button>
	<Button onclick={() => status = 'away'}>Away</Button>

	<Checkbox bind:checked={record.insured} label="Insured"/>
	<Checkbox bind:checked={() => false, () => note('refused')} label="Never"/>
	<Switch bind:checked={record.insured} label="Insured too"/>

	<DatePicker label="Pick" onchange={date => {
		note(`day ${date?.toDateString()}`);
		if (date) day = date;
	}} value={day}/>

	<TextInput label="Scan" onkeydown={scan}/>
	<Button
		onclick={() => {
			note('opened');
			void modals.prompt('Code').then(note);
		}}
	>
		Ask
	</Button>
	<Button
		onclick={() => {
			void modals.prompt('Code').then(note);
			setTimeout(() => modals.autoFillPrompt('C3'), 300);
		}}
	>
		Ask the camera
	</Button>
	<Button onclick={() => modals.confirm('Sure?', '', true).then(note)}>Confirm</Button>
	<Button onclick={() => modals.full(NoteWindow, {onnote: note}).onClose.then(() => note('closed'))}>Note</Button>
	<Button onclick={() => modals.full(FullWindow).onClose.then(answer => note(`full ${answer}`))}>Full</Button>
	<Button
		onclick={async () => {
			const {goto} = await import('$app/navigation');
			const modal = modals.open(NoteWindow, {onnote: note});
			await new Promise(resolve => setTimeout(resolve, 300));
			modal.close();
			await goto('/other');
		}}
	>
		Close and go
	</Button>
	<Button onclick={() => notifications.success('Returned', {label: 'Undo', onclick: () => note('undone')})}>Return</Button>
	<Button loading onclick={() => note('pressed')}>Busy</Button>
	<TextInput label="Greedy" onblur={refocus}/>
</Stack>

<!-- What the browser tests need and the page of examples does not show. -->
<script lang="ts">
	import FullWindow from '../../example/FullWindow.svelte';
	import {
		Button, Checkbox, ChipGroup, DatePicker, EditableText, fieldsAreValid, hotkeys, modals, NativeSelect, notifications, NumberInput, onScan, RadioGroup, Stack, Switch, TextInput,
	} from '../../lib/index.js';
	import BrokenWindow from './BrokenWindow.svelte';
	import NoteWindow from './NoteWindow.svelte';
	import UnsavedWindow from './UnsavedWindow.svelte';

	let log = $state<string[]>([]);

	let discount = $state(10);
	let year = $state<number | undefined>(2026);
	let status = $state('free');
	let options = $state(['free', 'busy']);
	let insured = $state<boolean | undefined>();
	let writes = 0;
	let loading = $state(false);
	let day = $state(new Date(2026, 11, 17, 9));
	let returns = $state([{done: false}]);
	let counted = $state<number | null>(null);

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

	hotkeys([
		['F2', () => note('F2 on the page'), {inFields: true}],
		['F4', () => note('F4 on the page')],
		['ctrl+k', () => note('ctrl+k')],
	]);

	onScan(code => note(`code ${code}`));

	async function askStatus(next: string | null | undefined) {
		if (await modals.confirm(`Change to ${next}?`)) status = next ?? '';
	}

	function scan(event: KeyboardEvent & {currentTarget: HTMLInputElement}) {
		if (event.key !== 'Enter') return;

		note(`scan ${event.currentTarget.value}`);
		event.currentTarget.value = '';
		void modals.alert('Not found', {color: 'red'});
	}

	// A field that wants the cursor back all the time, like a box for a scanner
	function refocus(event: FocusEvent & {currentTarget: HTMLInputElement}) {
		const field = event.currentTarget;
		setTimeout(() => field.focus(), 50);
	}
</script>

<Stack m="md">
	<ol aria-label="Log">{#each log as line, index (index)}<li>{line}</li>{/each}</ol>
	<Button onclick={() => log = []}>Clear</Button>
	<Button onclick={() => note(`valid ${fieldsAreValid()}`)}>Check</Button>

	{#each [0] as row (discount * 0 + row)}
		<NumberInput label="Discount" max={100} min={0} onchange={value => {
			note(`discount ${value}`);
			discount = value;
		}} step={5} value={discount}/>
	{/each}
	<NumberInput bind:value={year} label="Year"/>
	<NumberInput label="Rate" onchange={value => note(`rate ${value}`)} precision={2} step={.1} value={.2}/>
	<NumberInput label="Seats"/>
	<input type="number" aria-label="Bare"/>
	<NumberInput label="Offset" max={10} min={-10} value={0}/>
	<Button onclick={() => discount = 50}>Discount 50</Button>
	<!-- As a store in an app without runes: read again, the same number, with every change of something else. -->
	<NumberInput bind:value={() => discount * 0 + 5, note} label="Of a store"/>
	<NumberInput label="Read only" onchange={note} readonly value={5}/>
	<output aria-label="Year is">{year}</output>

	<NativeSelect bind:value={() => status, askStatus} items={options} label="Status"/>
	<Button onclick={() => options = ['free', 'busy', 'away']}>More options</Button>
	<Button onclick={() => status = 'away'}>Away</Button>

	<Checkbox bind:checked={record.insured} label="Insured"/>
	<Checkbox bind:checked={() => false, () => note('refused')} label="Never"/>
	<Switch bind:checked={record.insured} label="Insured too"/>

	<DatePicker label="Pick" onchange={date => {
		note(`day ${date.toDateString()}`);
		day = date;
	}} value={day}/>

	{#each returns as item (item)}
		<DatePicker disabled={item.done} label="Due back" onchange={date => note(`due back ${date.toDateString()}`)} value={day}/>
	{/each}
	<Button onclick={() => returns = [{done: false}]}>Draw anew</Button>
	<Button onclick={() => returns[0].done = true}>Returned</Button>

	<TextInput label="Scan" onkeydown={scan}/>
	<Button
		onclick={() => {
			note('opened');
			void modals.prompt('Code', {isCode: true}).then(note);
		}}
	>
		Ask
	</Button>
	<EditableText isCode onchange={code => note(`edited ${code}`)}>Edit the code</EditableText>
	<EditableText onchange={text => note(`edited ${text}`)} value="scratched">Edit the text</EditableText>
	<EditableText
		isNumber
		nullable
		on="dblclick"
		onchange={next => {
			note(`counted ${next}`);
			counted = next;
		}}
		value={counted}
	>
		Pieces counted
	</EditableText>
	<EditableText isNumber nullable onchange={next => note(`guessed ${next}`)}>Pieces guessed</EditableText>
	<Button
		onclick={() => {
			void modals.prompt('Code').then(note);
			setTimeout(() => modals.autoFillPrompt('C3'), 300);
		}}
	>
		Ask the camera
	</Button>
	<Button onclick={() => modals.confirm('Sure?', {danger: true}).then(note)}>Confirm</Button>
	<Button onclick={() => modals.confirm('Still there?', {signal: AbortSignal.timeout(1000)}).then(note)}>Question that goes</Button>
	<Button onclick={() => modals.full(NoteWindow, {onnote: note}, {title: 'A window'}).onClose.then(() => note('closed'))}>Note</Button>
	<Button onclick={() => modals.full(FullWindow, {}, {title: 'Whole screen'}).onClose.then(answer => note(`full ${answer}`))}>Full</Button>
	<Button onclick={() => modals.full(FullWindow, {}, {title: 'Whole screen', withCloseButton: 'above'})}>Full, cross above</Button>
	<Button
		onclick={() => {
			const modal = modals.full(FullWindow, {}, {title: 'Whole screen'});
			void modal.onClose.then(answer => note(`full ${answer}`));
			setTimeout(() => modal.close('saved'), 2000);
		}}
	>
		Close soon
	</Button>
	<Button
		onclick={async () => {
			const {goto} = await import('$app/navigation');
			const modal = modals.open(NoteWindow, {onnote: note}, {title: 'A window'});
			await new Promise(resolve => setTimeout(resolve, 300));
			modal.close();
			await goto('/other');
		}}
	>
		Close and go
	</Button>
	<Button onclick={() => notifications.success('Returned', {action: {label: 'Undo', onclick: () => note('undone')}})}>Return</Button>
	<NumberInput label="Deposit" locale="it" nullable onchange={value => note(`deposit ${value}`)} precision={2} value={12.5}/>
	<NativeSelect items={[1, 2, 2, 3]} label="Floor" onchange={value => note(`floor ${typeof value} ${value}`)} value={2}/>
	<RadioGroup bind:value={() => 'a', next => note(`radio ${next}`)} items={[{value: 'a', label: 'Radio A'}, {value: 'b', label: 'Radio B'}]} label="Fixed" id="fixed"/>
	<ChipGroup items={[{value: 1, label: 'Chip 1'}, {value: 2, label: 'Chip 2'}, {value: 2, label: 'Chip 2 again'}]} onchange={value => note(`chips ${JSON.stringify(value)}`)}/>
	<Button onclick={() => modals.prompt('Number', {isNumber: true, max: 10, nullable: true, precision: 1}).then(note)}>Ask a number</Button>
	<Button onclick={() => modals.open(UnsavedWindow, {}, {title: 'Unsaved'}).onClose.then(() => note('left'))}>Something to lose</Button>
	<Button onclick={() => modals.select('Floor', [2, 1, 0], {initialValue: 0}).then(note)}>Ask a floor</Button>
	<Button
		onclick={async () => {
			const {goto} = await import('$app/navigation');
			modals.open(NoteWindow, {onnote: note}, {title: 'First'}).onClose.then(() => note('first closed'));
			modals.open(NoteWindow, {onnote: note}, {title: 'Second'}).onClose.then(() => note('second closed'));
			await goto('/other');
		}}
	>
		Open and go
	</Button>
	<Button
		onclick={() => {
			modals.open(NoteWindow, {onnote: note}, {title: 'First'}).onClose.then(() => note('first closed'));
			modals.open(BrokenWindow, {}, {title: 'Fragile'}).onClose.then(answer => note(`fragile ${answer}`));
		}}
	>
		Fragile
	</Button>
	<Button onclick={() => modals.open(BrokenWindow, {broken: true}, {title: 'Fragile', withCloseButton: false}).onClose.then(answer => note(`fragile ${answer}`))}>
		Broken
	</Button>
	<Button
		onclick={() => {
			modals.open(NoteWindow, {onnote: note}, {title: 'First'}).onClose.then(() => note('first closed'));
			modals.open(NoteWindow, {onnote: note}, {title: 'Second'}).onClose.then(() => note('second closed'));
			setTimeout(modals.closeAll, 300);
		}}
	>
		Close all
	</Button>
	<form onsubmit={event => {
		event.preventDefault();
		note('sent');
	}}>
		<TextInput label="In a form"/>
		<Button {loading} type="submit">Send</Button>
	</form>
	<Button onclick={() => loading = !loading}>Toggle loading</Button>
	<Button loading onclick={() => note('pressed')}>Busy</Button>
	<TextInput label="Greedy" onblur={refocus}/>
</Stack>

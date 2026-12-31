<!-- What the browser tests need of menus, suggestions and rows that come into view: the edges of the screen, a list and a window that scroll. -->
<script lang="ts">
	import {Autocomplete, Button, Dropdown, EditableText, hotkeys, inView, Menu, modals, onScan, Scrollable, Stack, Table, TextInput} from '../../lib/index.js';
	import LongWindow from './LongWindow.svelte';

	const codes = ['AT-1', 'AT-10', 'AT-11', 'RO-5', 'RO-55'];

	let log = $state<string[]>([]);
	let code = $state('');
	let models = $state<string[]>([]);
	let seen = $state<number[]>([]);

	const note = (text: unknown) => log.push(String(text));

	hotkeys([['ArrowDown', () => note('ArrowDown on the page')]]);
	onScan(scanned => note(`code ${scanned}`));

	/** The suggestions arrive while someone types. */
	function askModels() {
		setTimeout(() => models = ['Bent 100', 'Bent 110', 'Redster'], 300);
	}
</script>

<Stack m="md">
	<ol aria-label="Log">{#each log as line, index (index)}<li>{line}</li>{/each}</ol>
	<Button onclick={() => log = []}>Clear</Button>

	<form onsubmit={event => {
		event.preventDefault();
		note('sent');
	}}>
		<Autocomplete bind:value={code} items={codes} label="Code" onselect={value => note(`chosen ${value}`)} style="width: 10em"/>
	</form>
	<output aria-label="Code is">{code}</output>
	<Autocomplete items={models} label="Model" onfocus={askModels} onselect={value => note(`model ${value}`)}/>
	<Autocomplete
		items={['Bent 100', 'Redster', 'Bent']}
		label="Takes the first"
		onselect={(value, event) => note(`${event.type} ${value}`)}
		takesFirst
	/>
	<TextInput label="After"/>

	<Menu>
		{#snippet control(attributes)}<Button {...attributes}>Reset</Button>{/snippet}

		<Menu.Item onclick={() => note('all')}>All</Menu.Item>
		<Menu.Item disabled onclick={() => note('never')}>Never</Menu.Item>
		<Menu.Item onclick={() => modals.confirm('Only the summer?').then(note)}>Only summer</Menu.Item>
	</Menu>

	<Dropdown>
		{#snippet control(attributes)}<Button {...attributes}>Filters</Button>{/snippet}

		<TextInput label="Word"/>
		<Button onclick={() => note('filtered')}>Filter</Button>
	</Dropdown>

	<EditableText on="dblclick" onchange={text => note(`edited ${text}`)} value="old">Edit</EditableText>
	<Button onclick={() => modals.open(LongWindow, {onnote: note}, {title: 'Long', size: 'sm'})}>Long window</Button>

	<output aria-label="In view">{seen.join(' ')}</output>
	<Scrollable aria-label="Rows" height={200}>
		<Table>
			<tbody>
				{#each {length: 30}, row (row)}
					<tr {@attach inView(isInView => seen = isInView ? [...seen, row].sort((a, b) => a - b) : seen.filter(other => other !== row))}>
						<td>
							{#if row === 10}
								<Autocomplete items={codes} label="In a row" size="xs"/>
							{:else}
								Row {row}
							{/if}
						</td>
					</tr>
				{/each}
			</tbody>
		</Table>
	</Scrollable>

	<div class="corner">
		<Menu>
			{#snippet control(attributes)}<Button {...attributes}>Corner</Button>{/snippet}

			{#each {length: 30}, place (place)}
				<Menu.Item onclick={() => note(`corner ${place}`)}>A long entry at place {place}</Menu.Item>
			{/each}
		</Menu>
	</div>
</Stack>

<style>
	.corner {
		position: fixed;
		right: 0;
		bottom: 0;
	}
</style>

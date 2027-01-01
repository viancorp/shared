<script lang="ts">
	import {
		Autocomplete, Checkbox, ChipGroup, Code, Grid, Group, NativeSelect, NumberInput, PasswordInput, RadioGroup, SegmentedControl, SimpleGrid, Stack, Switch,
		Textarea, TextInput,
	} from '../lib/index.js';
	import Icon from '../lib/icons/Icon.svelte';
	import Example from './Example.svelte';
	import Section from './Section.svelte';

	const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
	const days = [{value: 'today', label: 'Today'}, {value: 'tomorrow', label: 'Tomorrow'}];
	const formats = [{value: 'code_128', label: 'Code 128'}, {value: 'code_39', label: 'Code 39'}, {value: 'qr', label: 'QR code'}];

	const labels = ['Blue Note', 'Blue Horizon', 'Columbia', 'Impulse!', 'Prestige', 'Riverside', 'Verve', 'ECM', 'Atlantic', 'Pacific Jazz', 'Savoy', 'Candid'];

	let name = $state('Ada');
	let recordLabel = $state('');
	let category = $state('road');
	let amount = $state(5);
	let pieces = $state(2);
	let checked = $state(true);
	let day = $state('today');
	let chosen = $state(['qr']);
	let year = $state<number | null>(2027);
	let price = $state(12.5);
</script>

<Section title="Fields">
	<Example name="TextInput">
		<SimpleGrid cols={2}>
			<TextInput bind:value={name} label="Name"/>
			<TextInput label="Required" placeholder="Placeholder" required/>
			<TextInput disabled label="Disabled" value="Ada"/>
			<TextInput label="Read only" readonly value="Ada"/>
			<TextInput error="This is not an address" label="Email" value="ada"/>
			<TextInput label="Something at the end" value="12">{#snippet rightSection()}%{/snippet}</TextInput>
			<PasswordInput label="PasswordInput" value="secret"/>
			<TextInput label="Narrow" style="width: 5em" value="17:30"/>
		</SimpleGrid>
	</Example>

	<Example name="TextInput sizes">
		<Group align="end">
			{#each sizes as size (size)}
				<TextInput label={size} {size} style="width: 5em" value={size}/>
			{/each}
		</Group>
	</Example>

	<Example name="TextInput, narrow">
		<Group noWrap spacing={0}>
			{#each [19.5, 22, 24, 29.5, 31.5, 44, 80] as width (width)}
				<TextInput label={String(width)} size="xs" type="number" value="12" {width}/>
			{/each}
		</Group>
	</Example>

	<Example name="Textarea">
		<SimpleGrid cols={2}>
			<Textarea label="Notes" value="Two lines
of text"/>
			<Textarea label="Taller, can be dragged" resize="vertical" style="min-height: 6em"/>
		</SimpleGrid>
	</Example>

	<Example name="NativeSelect">
		<SimpleGrid cols={2}>
			<NativeSelect bind:value={category} items={[{value: 'road', label: 'Road'}, {value: 'mountain', label: 'Mountain'}, {value: 'old', label: 'Not any more', disabled: true}]} label="Category"/>
			<NativeSelect items={['road', 'mountain']} label="A value that is not in the list" value="tandem"/>
			<NativeSelect items={['road', 'mountain']} label="Empty, 160 wide" placeholder="Choose" width={160}/>
			<NativeSelect items={['road', 'mountain']} disabled label="Disabled" value="road"/>
			<NativeSelect items={['road', 'mountain']} label="With something in place of the arrows" value="road">
				{#snippet rightSection()}12{/snippet}
			</NativeSelect>
		</SimpleGrid>
	</Example>

	<Example name="Autocomplete">
		<SimpleGrid cols={2}>
			<Autocomplete bind:value={recordLabel} items={labels} label="Label"/>
			<Autocomplete error={!recordLabel} items={labels} label="xs, with an error while the other is empty" size="xs"/>
			<Autocomplete disabled items={labels} label="Disabled" value="Verve"/>
			<Autocomplete items={labels} label="Read only" readonly value="Verve"/>
			<Autocomplete items={labels} label="Enter takes the first" takesFirst/>
		</SimpleGrid>
	</Example>

	<Example name="NumberInput">
		<Grid>
			<Grid.Col span={6}><NumberInput bind:value={amount} label="0 to 100, steps of 5" max={100} min={0} step={5}/></Grid.Col>
			<Grid.Col span={6}><NumberInput label="One digit after the point" precision={1} step={.1} value={1.5}/></Grid.Col>
			<Grid.Col span={6}><NumberInput disabled label="Disabled" value={5}/></Grid.Col>
			<Grid.Col span={6}><NumberInput label="xs" size="xs" style="width: 5em" value={5}/></Grid.Col>
			<Grid.Col span={6}><NumberInput bind:value={year} label="Without a number" nullable/></Grid.Col>
			<Grid.Col span={6}>
				<NumberInput bind:value={price} label="In Italian, with a sign at the end" locale="it" min={0} precision={2}>
					{#snippet rightSection()}€{/snippet}
				</NumberInput>
			</Grid.Col>
			<Grid.Col span={6}><NumberInput bind:value={pieces} buttons="sides" max={4} min={0} size="xs"/></Grid.Col>
			<Grid.Col span={6}><NumberInput bind:value={pieces} buttons="sides" max={4} min={0} size="md"/></Grid.Col>
			<Grid.Col span={6}><NumberInput buttons="none" label="Without buttons" value={5}/></Grid.Col>
			<Grid.Col span={6}><NumberInput aria-label="Hours" buttons="large" format={value => value.toFixed(1)} max={8} min={-8} precision={2} step={.5} value={1.5}/></Grid.Col>
			<Grid.Col span={6}>
				<NumberInput buttons="none" label="Without buttons, with a sign" value={5}>
					{#snippet rightSection()}%{/snippet}
				</NumberInput>
			</Grid.Col>
		</Grid>
		<Code>{amount} and {pieces}</Code>
	</Example>

	<Example name="Checkbox and Switch">
		<Group align="start" spacing={40}>
			<Stack spacing="xs">
				{#each sizes as size (size)}
					<Checkbox bind:checked label={size} {size}/>
				{/each}
			</Stack>

			<Stack spacing="xs">
				<Checkbox checked color="yellow" label="Yellow"/>
				<Checkbox indeterminate label="Some of them"/>
				<Checkbox checked color="violet" label="With an icon of its own">
					{#snippet mark()}<Icon name="plus" size={16}/>{/snippet}
				</Checkbox>
				<Checkbox disabled label="Disabled"/>
				<Checkbox checked disabled label="Disabled, on"/>
				<Checkbox aria-label="Without label" checked/>
			</Stack>

			<Stack spacing="xs">
				<Switch bind:checked label="Switch"/>
				<Switch disabled label="Disabled"/>
				<Switch checked disabled label="Disabled, on"/>
			</Stack>
		</Group>
	</Example>

	<Example name="SegmentedControl">
		<SegmentedControl bind:value={day} items={days}/>
		<SegmentedControl bind:value={day} items={[...days, {value: 'later', label: 'Later', disabled: true}]} vertical/>
		<SegmentedControl disabled items={days} value="today"/>
	</Example>

	<Example name="RadioGroup and ChipGroup">
		<RadioGroup bind:value={day} items={days} label="One of these"/>
		<Group>{#each sizes as size (size)}<RadioGroup bind:value={day} items={days} {size}/>{/each}</Group>
		<ChipGroup bind:value={chosen} items={formats} label="Any of these"/>
		{#each sizes as size (size)}
			<ChipGroup bind:value={chosen} color="red" items={formats} {size} spacing="xs"/>
		{/each}
		<ChipGroup disabled items={formats} value={['qr']}/>
	</Example>
</Section>

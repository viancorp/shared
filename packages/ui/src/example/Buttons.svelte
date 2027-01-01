<script lang="ts">
	import {ActionIcon, Button, Checkbox, Divider, Dropdown, Group, Menu, RadioGroup, Stack, Text} from '../lib/index.js';
	import Example from './Example.svelte';
	import OwnIcon from './OwnIcon.svelte';
	import PlusIcon from './PlusIcon.svelte';
	import Section from './Section.svelte';

	const colors = ['accent', 'green', 'teal', 'gray', 'red', 'yellow', 'orange', 'violet', 'dark'];
	const ownColors = ['white', 'black', '#ffd43b', '#1a2b6b', 'Tomato', 'rgb(120, 200, 120)', '#25262baa'];
	const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

	let chosen = $state('nothing yet');
	let onlyLive = $state(false);
	let sorting = $state('Title');
</script>

<Section title="Buttons">
	{#each ['filled', 'light', 'subtle', 'outline'] as const as variant (variant)}
		<Example name="Button {variant}">
			<Group spacing="xs">
				{#each colors as color (color)}
					<Button {color} {variant}>{color}</Button>
				{/each}
			</Group>
		</Example>
	{/each}

	<Example name="Button sizes, compact, a height in pixels">
		<Group spacing="xs">
			{#each sizes as size (size)}
				<Button {size}>{size}</Button>
				<Button compact {size}>{size}</Button>
			{/each}
			<Button size={38}>38</Button>
		</Group>
	</Example>

	<Example name="Button disabled, loading, uppercase, radius, own colour">
		<Group spacing="xs">
			<Button disabled>Disabled</Button>
			<Button loading>Loading</Button>
			<Button uppercase>Uppercase</Button>
			<Button radius={0}>Square</Button>
			<Button color="#8a5a2baa" compact style="border: 1px solid #8a5a2b">#8a5a2baa</Button>
		</Group>
	</Example>

	<Example name="Any CSS colour can be read in every variant">
		{#each ['filled', 'light', 'subtle', 'outline'] as const as variant (variant)}
			<Group spacing="xs">
				{#each ownColors as color (color)}
					<Button {color} {variant}>{color}</Button>
				{/each}
			</Group>
		{/each}
	</Example>

	<Example name="Button with icons, whole width, sharing a Group">
		<Stack spacing="xs">
			<Group spacing="xs">
				<Button>{#snippet leftIcon()}<PlusIcon/>{/snippet}Left</Button>
				<Button>Right{#snippet rightIcon()}<PlusIcon/>{/snippet}</Button>
				<Button aria-label="Only an icon"><PlusIcon/></Button>
			</Group>

			<Button fullSize>fullSize</Button>

			<Group grow spacing="xs">
				<Button color="gray">One</Button>
				<Button color="gray">A longer one</Button>
				<Button color="gray">Three</Button>
			</Group>
		</Stack>
	</Example>

	<Example name="ActionIcon variants, sizes, disabled">
		<Group spacing="xs">
			{#each ['hover', 'filled', 'light', 'subtle'] as const as variant (variant)}
				<ActionIcon label={variant} {variant}><PlusIcon/></ActionIcon>
				<ActionIcon color="accent" label={variant} {variant}><PlusIcon/></ActionIcon>
			{/each}

			{#each sizes as size (size)}
				<ActionIcon label={size} {size} variant="filled">{size}</ActionIcon>
			{/each}

		</Group>
	</Example>

	<Example name="Disabled: a ground only where there is one otherwise">
		<Group spacing="xs">
			{#each ['filled', 'light', 'subtle', 'outline', 'text'] as const as variant (variant)}<Button disabled {variant}>{variant}</Button>{/each}
			{#each ['hover', 'filled', 'light', 'subtle'] as const as variant (variant)}<ActionIcon disabled label={variant} {variant}><PlusIcon/></ActionIcon>{/each}
		</Group>
	</Example>

	<Example name="Button text: like the text it stands in">
		<Text>Off from <Button onclick={() => chosen = 'the day'} variant="text">17 to 24 December</Button>, asked by <Button color="red" onclick={() => chosen = 'the name'} variant="text">Ada</Button></Text>
		<Text color="strong" size={22} weight="bold"><Button onclick={() => chosen = 'the title'} variant="text">{#snippet leftIcon()}<OwnIcon/>{/snippet}Add songs</Button></Text>
	</Example>

	<Example name="Icons of 1em take their size from what they stand in">
		<Group spacing="xs">
			{#each sizes as size (size)}<Button {size}>{#snippet leftIcon()}<OwnIcon/>{/snippet}{size}</Button>{/each}
			{#each sizes as size (size)}<ActionIcon label={size} {size} variant="filled"><OwnIcon/></ActionIcon>{/each}
		</Group>
	</Example>

	<Example name="Menu, and Dropdown for anything else">
		<Group>
			<Menu>
				{#snippet control(attributes)}<Button {...attributes}>Export</Button>{/snippet}

				<Menu.Item onclick={() => chosen = 'all'}>All songs</Menu.Item>
				<Menu.Item onclick={() => chosen = 'album'}>Only this album</Menu.Item>
				<Menu.Item disabled>Only what is chosen</Menu.Item>
			</Menu>

			<Dropdown>
				{#snippet control(attributes)}
					<ActionIcon {...attributes} color={onlyLive ? 'accent' : 'gray'} label="Filters" size="lg" variant="filled"><PlusIcon/></ActionIcon>
				{/snippet}

				<Stack spacing="xs">
					<Checkbox bind:checked={onlyLive} label="Only live"/>
					<Divider m={0}/>
					<RadioGroup bind:value={sorting} items={['Title', 'Year']} label="Order"/>
				</Stack>
			</Dropdown>

			<Text>Exported: {chosen}</Text>
		</Group>
	</Example>
</Section>

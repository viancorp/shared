<script lang="ts">
	import {ActionIcon, Badge, BottomMenu, Button, DateSwitch, Group, ListCard, PageBar, SkeletonCards, Stack, Switch, Text, Title} from '../lib/index.js';
	import Example from './Example.svelte';
	import PlusIcon from './PlusIcon.svelte';
	import Section from './Section.svelte';

	const pages = [{value: 'albums', label: 'Albums'}, {value: 'artists', label: 'Artists'}, {value: 'settings', label: 'Settings'}];
	const albums = [{title: 'Blue Train', years: '1957 - 1958', labels: ['Blue Note', 'Coltrane']}, {title: 'Kind of Blue', years: '1959', labels: ['Columbia']}];

	let last = $state('nothing yet');
	let menuPage = $state('albums');
	let day = $state(new Date(2027, 1, 28));
	let isLoading = $state(false);
</script>

<!-- What these do on a phone, `Press` and the larger sizes for example, is only to be seen on one, or with the browser imitating it. -->
<Section title="Phone">
	<Text>Last: {last}</Text>

	<Example name="ListCard, with actions, in a colour, disabled">
		{#each albums as {title, years, labels} (title)}
			<ListCard onclick={() => last = `opened ${title}`}>
				<Stack spacing="xs">
					<Title order={4} weight="bold">{title}</Title>
					<Text>{years}</Text>
					<Group spacing={8}>{#each labels as label (label)}<Badge radius="xs" size="lg">{label}</Badge>{/each}</Group>
				</Stack>

				{#snippet actions()}
					<ActionIcon label="Copy {title}" onclick={() => last = `copied ${title}`} size="lg"><PlusIcon/></ActionIcon>
					<ActionIcon label="Remove {title}" onclick={() => last = `removed ${title}`} size="lg"><PlusIcon/></ActionIcon>
				{/snippet}
			</ListCard>
		{/each}

		<ListCard onclick={() => last = 'opened the green one'} p="xs" style="background-color: var(--ui-green-tint)">In a colour</ListCard>
		<ListCard disabled onclick={() => last = 'must not happen'}>Disabled</ListCard>
	</Example>

	<Example name="SkeletonCards">
		<Switch bind:checked={isLoading} label="Loading cards"/>

		{#if isLoading}
			<SkeletonCards actions={2} cards={3}/>
		{/if}
	</Example>

	<Example name="DateSwitch">
		<DateSwitch bind:value={day} max={new Date(2027, 2, 2)}/>
	</Example>

	<Example name="PageBar">
		<div aria-label="Page" role="region" style="--ui-page-padding: 16px; height: 160px; overflow-y: auto; padding: 16px; border: 1px dashed gray">
			<Stack spacing="xs">
				<PageBar>
					<Button aria-label="Search" variant="light"><PlusIcon/></Button>
					<Button aria-label="New" color="green"><PlusIcon/></Button>
				</PageBar>

				{#each {length: 12}, line (line)}<Text>Line {line + 1}</Text>{/each}
			</Stack>
		</div>
	</Example>

	<Example name="BottomMenu">
		<!-- With a transform it lies at the bottom of this box, and not of the screen. -->
		<div style="--ui-bottom-bar: 59px; height: 100px; transform: translate(0); border: 1px dashed gray">
			<BottomMenu
				aria-label="Main"
				items={pages}
				onselect={page => {
					last = `menu ${page}`;
					menuPage = page;
				}}
				value={menuPage}
			>
				{#snippet icon()}<PlusIcon/>{/snippet}
			</BottomMenu>
		</div>
	</Example>
</Section>

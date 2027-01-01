<script lang="ts">
	import {Code, Group, Text, Title} from '../lib/index.js';
	import Example from './Example.svelte';
	import Section from './Section.svelte';
</script>

<Section title="Text">
	<Example name="Title">
		{#each [1, 2, 3, 4, 5, 6] as const as order (order)}
			<Title {order}>Order {order}</Title>
		{/each}
	</Example>

	<Example name="Text">
		{#each ['xs', 'sm', 'md', 'lg', 'xl'] as const as size (size)}
			<Text {size}>Size {size}</Text>
		{/each}
		{#each ['medium', 'semibold', 'bold'] as const as weight (weight)}
			<Text {weight}>Weight {weight}</Text>
		{/each}
		<Text color="dimmed">Dimmed</Text>
		<Text color="strong">Strong</Text>
		<Text color="red">Red</Text>
		<Text color="white">White</Text>
		<Text align="center">Centred</Text>
	</Example>

	<Example name="Text: digits below one another, lineHeight, noWrap">
		<Group align="flex-start">
			<div><Text digits>1111,11</Text><Text digits>2808,08</Text></div>
			<Text lineHeight={1.5} maxWidth={200}>Two lines that are further from each other than others</Text>
			<Text noWrap>Never on two lines</Text>
		</Group>
	</Example>

	<Example name="Code">
		<Group spacing="xs"><Code>012</Code><Code color="dark">3</Code><Code color="green">OK</Code></Group>
	</Example>
</Section>

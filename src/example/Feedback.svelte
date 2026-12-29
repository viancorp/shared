<script lang="ts">
	import {Alert, Badge, Button, Group, Loader, Overlay, Skeleton, SkeletonTable, Stack, Text, Tooltip} from '../lib/index.js';
	import Example from './Example.svelte';
	import PlusIcon from './PlusIcon.svelte';
	import Section from './Section.svelte';

	const colors = ['green', 'yellow', 'red', 'accent', 'orange', 'gray'];
</script>

<Section title="Feedback">
	<Example name="Alert">
		<Stack spacing="xs">
			<Alert>Something went wrong</Alert>
			<Alert color="blue">For your information</Alert>
			<Alert color="blue" variant="filled">For your information</Alert>
			<Alert title="With a title">And the details</Alert>
			<Alert color="green">{#snippet icon()}<PlusIcon/>{/snippet}With an icon</Alert>
		</Stack>
	</Example>

	<Example name="Badge">
		<Group spacing="xs">
			{#each colors as color (color)}
				<Badge {color}>New</Badge>
				<Badge {color} variant="filled">New</Badge>
			{/each}
			{#each ['xs', 'sm', 'md', 'lg', 'xl'] as const as size (size)}
				<Badge radius="sm" {size} variant="filled">{size}</Badge>
			{/each}
		</Group>
	</Example>

	<Example name="Loader">
		<Group>
			{#each ['xs', 'sm', 'md', 'lg', 'xl'] as const as size (size)}
				<Loader {size}/>
			{/each}
			<Loader color="gray"/>
		</Group>
	</Example>

	<Example name="Skeleton: over content, content shown, SkeletonTable">
		<Skeleton><Button fullSize>Covered</Button></Skeleton>
		<Skeleton visible={false}><Button fullSize>Not covered</Button></Skeleton>
		<SkeletonTable rows={2}/>
	</Example>

	<Example name="Tooltip: a text, open, more than a text, disabled">
		<Group>
			<Tooltip label="By Ada"><Button color="gray">Under the mouse</Button></Tooltip>
			<Tooltip label="On the right" opened position="right"><Button color="gray">Open</Button></Tooltip>
			<Tooltip label={details} position="bottom"><Button color="gray">Two lines</Button></Tooltip>
			<Tooltip disabled label="Never"><Button color="gray">Disabled</Button></Tooltip>
		</Group>
	</Example>

	<Example name="Overlay">
		<div style="position: relative">
			<Alert color="blue">Can't be used at the moment</Alert>
			<Overlay color="lightgray" opacity={.3} zIndex={5}/>
		</div>
	</Example>
</Section>

{#snippet details()}
	<Text size="sm" style="color: inherit">17 December</Text>
	<Text size="sm" style="color: inherit; font-weight: 700">By Ada</Text>
{/snippet}

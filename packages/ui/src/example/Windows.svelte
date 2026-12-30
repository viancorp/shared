<script lang="ts">
	import {Button, Code, Group, modals, Notification, notifications, Stack} from '../lib/index.js';
	import ColoursWindow from './ColoursWindow.svelte';
	import Example from './Example.svelte';
	import FullWindow from './FullWindow.svelte';
	import Section from './Section.svelte';
	import SmallWindow from './SmallWindow.svelte';

	let answer = $state<unknown>('');

	async function show(result: Promise<unknown>) {
		answer = await result;
	}
</script>

<Section title="Windows and notifications">
	<Example name="modals">
		<Group spacing="xs">
			<Button onclick={() => show(modals.confirm('Leave without saving?', {message: 'What you typed is lost', yesText: 'Leave', noText: 'Stay'}))}>confirm</Button>
			<Button color="red" onclick={() => show(modals.confirm('Are you sure?', {message: 'It is deleted for good', danger: true}))}>confirm, danger</Button>
			<Button onclick={() => show(modals.alert('Attention', {message: 'Nothing with this code', color: 'red'}))}>alert</Button>
			<Button onclick={() => show(modals.prompt('New code', {label: 'Code', initialValue: 'A12'}))}>prompt</Button>
			<Button onclick={() => show(modals.prompt('How many', {isNumber: true}))}>prompt, number</Button>
			<Button onclick={() => show(modals.select('Size', ['S', 'M', 'L'], {initialValue: 'M'}))}>select</Button>
			<Button onclick={() => show(modals.open(SmallWindow, {level: 1}, {title: 'Window 1', size: 'sm'}).onClose)}>open</Button>
			<Button onclick={() => show(modals.open(ColoursWindow, {}, {title: 'Colours', size: 'sm', withCloseButton: 'above'}).onClose)}>open, cross above</Button>
			<Button onclick={() => show(modals.full(FullWindow, {}, {title: 'Whole screen'}).onClose)}>full</Button>
		</Group>
		<Code>{String(answer)}</Code>
	</Example>

	<Example name="notifications">
		<Group spacing="xs">
			<Button color="teal" onclick={() => notifications.success('Saved')}>success</Button>
			<Button color="yellow" onclick={() => notifications.warn('The last one')}>warn</Button>
			<Button color="red" onclick={() => notifications.error()}>error</Button>
			<Button onclick={() => notifications.success('All returned', {action: {label: 'Undo', onclick: () => answer = 'undone'}})}>with an action</Button>
			<Button
				onclick={() => {
					const {success} = notifications.loading();
					setTimeout(() => success('Saved'), 1500);
				}}
			>
				loading
			</Button>
		</Group>
	</Example>

	<Example name="Notification in a page">
		<Stack spacing="xs">
			<Notification color="teal" onclose={() => undefined} title="Saved"/>
			<Notification action={{label: 'Undo', onclick: () => undefined}} color="teal" title="All returned"/>
			<Notification loading title="One moment"/>
			<Notification color="red" title="Something went wrong">Details</Notification>
		</Stack>
	</Example>
</Section>

<script lang="ts">
	import {Button, Group, modals, Stack, TextInput, Title, type WindowProps} from '../lib/index.js';
	import SmallWindow from './SmallWindow.svelte';

	interface Props extends WindowProps<string> {
		level: number;
	}

	let {close, level}: Props = $props();

	let name = $state('');
</script>

<Stack>
	<Title order={3}>Window {level}</Title>
	<TextInput bind:value={name} label="Name"/>

	<Group position="right">
		<Button color="gray" onclick={() => modals.open(SmallWindow, {level: level + 1}, {title: `Window ${level + 1}`, size: 'sm'})}>Another one</Button>
		<Button color="green" onclick={() => close(name)}>Save</Button>
	</Group>
</Stack>

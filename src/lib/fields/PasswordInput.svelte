<script lang="ts">
	import type {ComponentProps} from 'svelte';
	import ActionIcon from '../buttons/ActionIcon.svelte';
	import Icon from '../icons/Icon.svelte';
	import {getTexts} from '../texts.svelte.js';
	import TextInput from './TextInput.svelte';

	interface Props extends Omit<ComponentProps<typeof TextInput>, 'type' | 'rightSection'> {}

	let {value = $bindable(), ...rest}: Props = $props();

	let visible = $state(false);

	const texts = $derived(getTexts());
</script>

<TextInput {...rest} bind:value type={visible ? 'text' : 'password'}>
	{#snippet rightSection()}
		<ActionIcon
			label={visible ? texts.hidePassword : texts.showPassword}
			onclick={() => visible = !visible}
			size="sm"
		>
			<Icon name={visible ? 'eyeOff' : 'eye'} size={18}/>
		</ActionIcon>
	{/snippet}
</TextInput>

<script lang="ts" generics="Value extends string | number">
	import {type Choice, withLabels} from '../fields/choice.js';
	import NativeSelect from '../fields/NativeSelect.svelte';
	import {onPhone} from '../phone.js';
	import {getTexts} from '../texts.svelte.js';
	import type {SelectOptions, WindowProps} from './modals.js';
	import PickList from './PickList.svelte';
	import Question from './Question.svelte';

	interface Props extends WindowProps<Value>, SelectOptions<Value> {
		title: string;
		items: readonly Choice<Value>[];
	}

	let {close, title, message, items, label, initialValue, confirmText, cancelText}: Props = $props();

	// svelte-ignore state_referenced_locally
	let value = $state<Value | undefined>(initialValue ?? withLabels(items)[0]?.value);

	const texts = $derived(getTexts());
</script>

<Question
	cancelText={cancelText ?? texts.cancel}
	color="green"
	confirmText={confirmText ?? texts.confirm}
	{message}
	oncancel={() => close()}
	onconfirm={() => close(value)}
	{title}
>
	{#if onPhone.current}
		<PickList bind:value {items} label={label ?? title}/>
	{:else}
		<NativeSelect aria-label={label ? undefined : title} autofocus bind:value {items} {label} size="md"/>
	{/if}
</Question>

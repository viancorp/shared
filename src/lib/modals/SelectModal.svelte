<script lang="ts" generics="Value extends string | number">
	import NativeSelect, {type NativeSelectItem} from '../fields/NativeSelect.svelte';
	import {getTexts} from '../texts.svelte.js';
	import type {SelectOptions, WindowProps} from './modals.js';
	import Question from './Question.svelte';

	interface Props extends WindowProps<Value>, SelectOptions<Value> {
		title: string;
		data: readonly NativeSelectItem<Value>[];
	}

	let {close, title, message, data, label, initialValue, confirmText, cancelText}: Props = $props();

	const first = $derived(typeof data[0] === 'object' ? data[0].value : data[0]);

	// svelte-ignore state_referenced_locally
	let value = $state<Value | undefined>(initialValue || first);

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
	<NativeSelect aria-label={label ? undefined : title} autofocus bind:value {data} {label} size="md"/>
</Question>

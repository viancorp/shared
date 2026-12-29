<script lang="ts">
	import NativeSelect from '../fields/NativeSelect.svelte';
	import {getTexts} from '../texts.svelte.js';
	import type {SelectOptions} from './modals.js';
	import Question from './Question.svelte';

	interface Props extends SelectOptions {
		modalID: string;
		close: (answer: string | false) => void;
		title: string;
		data: (string | {value: string, label?: string})[];
	}

	let {modalID, close, title, data, label, initialValue, confirmText, cancelText}: Props = $props();

	const first = $derived(typeof data[0] === 'string' ? data[0] : data[0]?.value);

	// svelte-ignore state_referenced_locally
	let value = $state(initialValue || first || '');

	const texts = $derived(getTexts());
</script>

<Question
	cancelText={cancelText ?? texts.cancel}
	color="green"
	confirmText={confirmText ?? texts.confirm}
	{modalID}
	oncancel={() => close(false)}
	onconfirm={() => close(value)}
	{title}
>
	<NativeSelect aria-labelledby={label ? undefined : `${modalID}-title`} autofocus bind:value {data} {label} size="md"/>
</Question>

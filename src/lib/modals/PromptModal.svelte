<script lang="ts">
	import {parseNumber} from '../fields/number.js';
	import TextInput from '../fields/TextInput.svelte';
	import {getTexts} from '../texts.svelte.js';
	import type {PromptOptions} from './modals.js';
	import Question from './Question.svelte';

	interface Props extends PromptOptions {
		modalID: string;
		close: (answer: string | number | false) => void;
		title: string;
		isNumber?: boolean;
	}

	let {modalID, close, title, label, initialValue, confirmText, cancelText, isNumber = false}: Props = $props();

	// svelte-ignore state_referenced_locally
	let text = $state(String(initialValue ?? ''));

	const texts = $derived(getTexts());

	function confirm() {
		close(isNumber ? parseNumber(text) ?? NaN : text);
	}
</script>

<Question
	cancelText={cancelText ?? texts.cancel}
	color="green"
	confirmText={confirmText ?? texts.confirm}
	{modalID}
	oncancel={() => close(false)}
	onconfirm={confirm}
	{title}
>
	<TextInput
		aria-labelledby={label ? undefined : `${modalID}-title`}
		autocomplete="off"
		autofocus
		bind:value={text}
		inputmode={isNumber ? 'decimal' : undefined}
		{label}
		onkeydown={event => {
			if (event.key !== 'Enter' || event.isComposing) return;

			// The focus goes back to the button that opened this. The rest of the key press would open it again.
			event.preventDefault();
			confirm();
		}}
		size="md"
	/>
</Question>

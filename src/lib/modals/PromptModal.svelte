<script lang="ts">
	import {formatNumber, parseNumber} from '../fields/number.js';
	import TextInput from '../fields/TextInput.svelte';
	import {pageLanguage} from '../language.js';
	import {getTexts} from '../texts.svelte.js';
	import {onFill, type PromptOptions, type WindowProps} from './modals.js';
	import Question from './Question.svelte';

	interface Props extends WindowProps<string | number>, PromptOptions {
		title: string;
		isNumber?: boolean;
	}

	let {close, title, message, label, initialValue, confirmText, cancelText, isCode, isNumber = false}: Props = $props();

	// svelte-ignore state_referenced_locally
	let text = $state(typeof initialValue === 'number' ? formatNumber(initialValue, pageLanguage()) : initialValue ?? '');
	let isRefused = $state(false);

	const texts = $derived(getTexts());

	function confirm() {
		const answer = isNumber ? parseNumber(text) : text;

		if (answer === undefined) isRefused = true;
		else close(answer);
	}

	onFill(filled => {
		text = filled;
		confirm();
	});
</script>

<Question
	cancelText={cancelText ?? texts.cancel}
	color="green"
	confirmText={confirmText ?? texts.confirm}
	{message}
	oncancel={() => close()}
	onconfirm={confirm}
	{title}
>
	<TextInput
		aria-label={label ? undefined : title}
		autocomplete="off"
		autofocus
		bind:value={text}
		data-code={isCode ? '' : undefined}
		error={isRefused && texts.invalidValue}
		{label}
		oninput={() => isRefused = false}
		onkeydown={event => {
			if (event.key !== 'Enter' || event.isComposing) return;

			// The focus goes back to the button that opened this. The rest of the key press would open it again.
			event.preventDefault();
			confirm();
		}}
		size="md"
	/>
</Question>

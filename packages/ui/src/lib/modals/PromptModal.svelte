<script lang="ts">
	import {formatNumber, numberKeyboard, readNumber} from '../fields/number.js';
	import TextInput from '../fields/TextInput.svelte';
	import {pageLanguage} from '../language.js';
	import {getTexts} from '../texts.svelte.js';
	import {type NumberPromptOptions, onFill, type WindowProps} from './modals.js';
	import Question from './Question.svelte';

	interface Props extends WindowProps<string | number | null>, NumberPromptOptions {
		title: string;
		isNumber?: boolean;
	}

	let {
		close, title, message, label, initialValue, confirmText, cancelText, isCode, isNumber = false, nullable, min, max, precision,
	}: Props = $props();

	// svelte-ignore state_referenced_locally
	let text = $state(typeof initialValue === 'number' ? formatNumber(initialValue, pageLanguage(), precision) : initialValue ?? '');
	/** Why the answer was refused */
	let fault = $state<string>();

	const limits = $derived({min, max, precision});
	const texts = $derived(getTexts());

	function confirm() {
		if (!isNumber) return close(text);
		if (nullable && !text.trim()) return close(null);

		const answer = readNumber(text, limits, pageLanguage());

		if (answer.fault === undefined) close(answer.number);
		else fault = answer.fault;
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
		error={fault}
		inputmode={isNumber ? numberKeyboard(limits) : undefined}
		{label}
		oninput={() => fault = undefined}
		onkeydown={event => {
			if (event.key !== 'Enter' || event.isComposing) return;

			// The focus goes back to the button that opened this. The rest of the key press would open it again.
			event.preventDefault();
			if (!event.repeat) confirm();
		}}
		size="md"
	/>
</Question>

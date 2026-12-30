<script lang="ts">
	import {getTexts} from '../texts.svelte.js';
	import type {ConfirmOptions, WindowProps} from './modals.js';
	import Question from './Question.svelte';

	interface Props extends WindowProps<boolean>, Omit<ConfirmOptions, 'signal'> {
		title: string;
	}

	let {close, title, message, danger = false, yesText, noText}: Props = $props();

	const texts = $derived(getTexts());
</script>

<Question
	cancelText={noText ?? texts.no}
	color={danger ? 'red' : 'accent'}
	confirmText={yesText ?? texts.yes}
	{message}
	oncancel={() => close(false)}
	onconfirm={() => close(true)}
	{title}
/>

<script lang="ts">
	import {getTexts} from '../texts.svelte.js';
	import Question from './Question.svelte';

	interface Props {
		modalID: string;
		close: (answer: boolean) => void;
		title: string;
		message: string;
		danger: boolean;
	}

	let {modalID, close, title, message, danger}: Props = $props();

	const texts = $derived(getTexts());
</script>

<Question
	cancelText={texts.no}
	color={danger ? 'red' : 'blue'}
	confirmText={texts.yes}
	{modalID}
	oncancel={() => close(false)}
	onconfirm={() => close(true)}
	{title}
>
	{#if message}
		<p>{message}</p>
	{/if}
</Question>

<style>
	p {
		margin: 0;
	}
</style>

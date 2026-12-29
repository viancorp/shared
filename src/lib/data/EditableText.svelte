<!-- A text that asks for a new value when it is clicked. -->
<script lang="ts" generics="IsNumber extends boolean = false">
	import type {Snippet} from 'svelte';
	import {parseNumber} from '../fields/number.js';
	import {modals} from '../modals/modals.js';
	import {notifications} from '../notifications/notifications.js';
	import {getTexts} from '../texts.svelte.js';

	interface Props {
		/** What the question starts with */
		initialValue?: string | number | null;
		/** To choose from, in place of typing */
		data?: string[];
		isNumber?: IsNumber;
		onchange: (value: IsNumber extends true ? number : string) => void;
		disabled?: boolean;
		children?: Snippet;
	}

	let {initialValue, data = [], isNumber, onchange, disabled = false, children}: Props = $props();

	type Value = Parameters<typeof onchange>[0];

	async function edit() {
		const texts = getTexts();

		const answer = data.length
			? await modals.select(texts.editValue, data, {initialValue: String(initialValue ?? '')})
			: await modals.prompt(texts.editValue, {initialValue});

		if (answer === false) return;

		const value = isNumber ? parseNumber(answer) : answer.trim();

		if (value === undefined) notifications.error(texts.invalidValue);
		else onchange(value as Value);
	}
</script>

{#if disabled}
	<div>{@render children?.()}</div>
{:else}
	<button type="button" onclick={edit}>{@render children?.()}</button>
{/if}

<style>
	div,
	button {
		min-height: 1.3em;
	}

	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		display: block;
		width: 100%;
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		cursor: pointer;
		font: inherit;
		text-align: inherit;
		touch-action: manipulation;
	}

	button:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}
</style>

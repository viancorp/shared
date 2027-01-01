<script lang="ts">
	import {tone} from '../style.js';
	import {getTexts} from '../texts.svelte.js';
	import DialogButton from './DialogButton.svelte';
	import type {AlertOptions, WindowProps} from './modals.js';

	interface Props extends WindowProps, AlertOptions {
		title: string;
	}

	let {close, title, message, color = 'green', okText}: Props = $props();
</script>

<div class="alert">
	<h2 style:color={tone(color, 'solid')}>{title}</h2>

	{#if message}
		<p>{message}</p>
	{/if}

	<DialogButton {color} onclick={() => close()}>{okText ?? getTexts().ok}</DialogButton>
</div>

<style>
	.alert {
		display: flex;
		flex-direction: column;
		gap: 20px;
		font-family: var(--ui-font);
		line-height: 1.3;
		text-align: center;
	}

	h2 {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 700;
		overflow-wrap: anywhere;
	}

	p {
		margin: 0;
		font-size: var(--ui-font-size-lg);
		overflow-wrap: anywhere;
	}
</style>

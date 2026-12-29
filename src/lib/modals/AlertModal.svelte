<script lang="ts">
	import {type Color, shade} from '../style.js';
	import {getTexts} from '../texts.svelte.js';
	import DialogButton from './DialogButton.svelte';

	interface Props {
		modalID: string;
		close: () => void;
		title: string;
		message: string;
		color: Color;
	}

	let {modalID, close, title, message, color}: Props = $props();
</script>

<div class="alert">
	<h2 id="{modalID}-title" style:color={shade(color, 6)}>{title}</h2>

	{#if message}
		<p>{message}</p>
	{/if}

	<DialogButton {color} onclick={() => close()}>{getTexts().ok}</DialogButton>
</div>

<style>
	.alert {
		display: flex;
		flex-direction: column;
		gap: 20px;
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
		font-size: 1.125rem;
	}
</style>

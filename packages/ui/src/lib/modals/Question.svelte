<!-- A title, what is asked, and two buttons. The focus is never put on a button: a barcode scanner ends with Enter and would answer. -->
<script lang="ts">
	import type {Snippet} from 'svelte';
	import type {Color} from '../style.js';
	import DialogButton from './DialogButton.svelte';

	interface Props {
		title: string;
		message?: string;
		confirmText: string;
		cancelText: string;
		color: Color;
		onconfirm: () => void;
		oncancel: () => void;
		children?: Snippet;
	}

	let {title, message, confirmText, cancelText, color, onconfirm, oncancel, children}: Props = $props();
</script>

<div class="question">
	<h3>{title}</h3>

	{#if message}
		<p>{message}</p>
	{/if}

	{@render children?.()}

	<div class="answers">
		<DialogButton onclick={oncancel}>{cancelText}</DialogButton>
		<DialogButton {color} onclick={onconfirm}>{confirmText}</DialogButton>
	</div>
</div>

<style>
	/* The fields in here look a little different from those of a page. */
	.question {
		--ui-field: var(--ui-surface);
		--ui-field-border: var(--ui-border);
		display: flex;
		flex-direction: column;
		gap: 16px;
		font-family: var(--ui-font);
		line-height: 1.3;
	}

	h3 {
		margin: 0;
		color: var(--ui-text-strong);
		font-size: var(--ui-font-size-lg);
		font-weight: 600;
		overflow-wrap: anywhere;
	}

	p {
		margin: 0;
		overflow-wrap: anywhere;
	}

	.answers {
		display: flex;
		justify-content: center;
		gap: 20px;
		margin-top: 8px;
	}

	/* Half of the width each */
	@media (pointer: coarse) and (max-width: 600px) {
		.answers {
			gap: 10px;
		}

		.answers > :global(*) {
			flex: 1;
		}
	}
</style>

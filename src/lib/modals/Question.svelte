<!-- A title, what is asked, and two buttons. The focus is never put on a button: a barcode scanner ends with Enter and would answer. -->
<script lang="ts">
	import type {Snippet} from 'svelte';
	import type {Color} from '../style.js';
	import DialogButton from './DialogButton.svelte';

	interface Props {
		modalID: string;
		title: string;
		confirmText: string;
		cancelText: string;
		color: Color;
		onconfirm: () => void;
		oncancel: () => void;
		children?: Snippet;
	}

	let {modalID, title, confirmText, cancelText, color, onconfirm, oncancel, children}: Props = $props();
</script>

<div class="question">
	<h3 id="{modalID}-title">{title}</h3>

	{@render children?.()}

	<div class="answers">
		<DialogButton color="gray" onclick={oncancel}>{cancelText}</DialogButton>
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
	}

	h3 {
		margin: 0;
		color: var(--ui-text-strong);
		font-size: 1.125rem;
		font-weight: 600;
		overflow-wrap: anywhere;
	}

	.answers {
		display: flex;
		justify-content: center;
		gap: 20px;
		margin-top: 8px;
	}
</style>

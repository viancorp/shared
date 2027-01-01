<!-- A text of a row, for a row with `data-fields`: all of it, in as many lines as it takes, and a field to change it where it stands. -->
<script lang="ts" module>
	import type {HTMLTextareaAttributes} from 'svelte/elements';

	export interface RowTextProps extends Pick<HTMLTextareaAttributes, 'aria-label' | 'disabled' | 'placeholder' | 'title'> {
		/** The text */
		value: string;
		/**
		 * The new text without spaces around it, once, when the user has finished. It stays until the promise ends. Then `value` is shown again:
		 * a text that was refused is gone.
		 */
		onchange: (value: string) => void | Promise<void>;
		/** On one line. What has no room is cut off, and its tooltip says it. */
		oneLine?: boolean;
		/** Asks for a code: a scanner may type it, and the next one takes its place. See `onScan`. */
		isCode?: boolean;
	}
</script>

<script lang="ts">
	import {endEntry} from './field.js';
	import Textarea from './Textarea.svelte';
	import TextInput from './TextInput.svelte';

	type CodeField = HTMLInputElement | HTMLTextAreaElement;

	let {value, onchange, oneLine = false, isCode = false, title, ...rest}: RowTextProps = $props();

	/** What someone is typing, or what is being stored */
	let typed = $state<string>();

	const attributes = $derived({
		...rest,
		autocomplete: 'off',
		'data-code': isCode || undefined,
		onblur: finish,
		onfocus: ({currentTarget}: {currentTarget: CodeField}) => isCode && currentTarget.select(),
		onmousedown: chooseCode,
		onkeydown: (event: KeyboardEvent & {currentTarget: HTMLElement}) => endEntry(event, typed !== undefined, () => typed = undefined),
	} as const);

	/** The first click chooses all of a code, also when the mouse slips meanwhile. The next one puts the cursor somewhere. */
	function chooseCode(event: MouseEvent & {currentTarget: CodeField}) {
		const {currentTarget: field, button} = event;
		if (!isCode || button !== 0 || field === document.activeElement) return;

		event.preventDefault();
		field.focus();
	}

	async function finish() {
		const entry = typed;
		const text = entry?.trim();

		try {
			if (text !== undefined && text !== value) await onchange(text);
		} finally {
			// Unless they went on typing
			if (typed === entry) typed = undefined;
		}
	}

	const getText = () => typed ?? value;
	const setText = (text?: string | null) => typed = text ?? '';
</script>

{#if oneLine}
	<TextInput {...attributes} bind:value={getText, setText} title={title ?? value}/>
{:else}
	<div class="text">
		<!-- As high as the text. The field lies on it. -->
		<span aria-hidden="true">{typed ?? value}</span>

		<Textarea {...attributes} bind:value={getText, setText} rows={1} style="height:100%" {title}/>
	</div>
{/if}

<style>
	.text {
		position: relative;
		font-family: var(--ui-font);
		font-size: 16px;
		line-height: 20px;
		overflow-wrap: anywhere;
	}

	span {
		display: block;
		box-sizing: border-box;
		min-height: var(--ui-row-field-height);
		padding: calc((var(--ui-row-field-height) - 20px) / 2) 0;
		white-space: pre-wrap;
		visibility: hidden;
	}

	.text > :global(.field) {
		position: absolute;
		inset: 0;
	}

	.text > :global(.field > .frame > textarea) {
		padding-top: calc((var(--ui-row-field-height) - 22px) / 2);
		padding-bottom: 0;
		overflow: hidden;
		line-height: 20px;
	}
</style>

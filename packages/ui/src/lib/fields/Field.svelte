<!--
	Label, frame and error text around a field. Not exported.
	Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md.
-->
<script lang="ts">
	import type {Snippet} from 'svelte';
	import type {HTMLAttributes} from 'svelte/elements';
	import type {FrameProps} from './field.js';
	import Label from './Label.svelte';

	interface Props extends FrameProps {
		/** A grey field without border */
		filled?: boolean;
		/** Draws the element itself, with the attributes that tie it to label and error */
		control: Snippet<[Pick<HTMLAttributes<HTMLElement>, 'id' | 'aria-invalid' | 'aria-describedby'>]>;
		/** Draws the frame it is given, with something at its sides */
		around?: Snippet<[frame: Snippet]>;
	}

	let {
		label, error, size = 'sm', rightSection, class: className, style, spacing, id, required, disabled,
		filled = false, control, around,
	}: Props = $props();

	const uid = $props.id();
	const errorID = `${uid}-error`;

	const controlID = $derived(id ?? uid);
	const errorText = $derived(typeof error === 'string' ? error : '');
</script>

{#snippet frame()}
	<div class={['frame', {filled, disabled, invalid: error}, className]} {style}>
		{@render control({
			id: controlID,
			'aria-invalid': error ? true : undefined,
			'aria-describedby': errorText ? errorID : undefined,
		})}

		{#if rightSection}
			<div class="section">{@render rightSection()}</div>
		{/if}
	</div>
{/snippet}

<div class={['field', size]} style={spacing}>
	{#if label}
		<Label for={controlID}>{label}{#if required}<span class="required" aria-hidden="true">&nbsp;*</span>{/if}</Label>
	{/if}

	{#if around}
		{@render around(frame)}
	{:else}
		{@render frame()}
	{/if}

	{#if errorText}
		<div class="error" id={errorID}>{errorText}</div>
	{/if}
</div>

<style>
	/* 16px text in the frame at every size, or an iPhone zooms in. */
	.field {
		font-family: var(--ui-font);
		font-size: 16px;
		line-height: 1.5;
	}

	.xs {
		--height: var(--ui-control-xs);
		--label: var(--ui-font-size-xs);
	}

	.sm {
		--height: var(--ui-control-sm);
		--label: var(--ui-font-size-sm);
	}

	.md {
		--height: var(--ui-control-md);
		--label: var(--ui-font-size-md);
	}

	.lg {
		--height: var(--ui-control-lg);
		--label: var(--ui-font-size-lg);
	}

	.xl {
		--height: var(--ui-control-xl);
		--label: var(--ui-font-size-xl);
	}

	.required {
		color: var(--ui-error);
	}

	.frame {
		position: relative;
		box-sizing: border-box;
		display: flex;
		width: 100%;
		min-height: var(--height);
		border: 1px solid var(--ui-field-border);
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-field);
		color: var(--ui-text);
		transition: border-color 100ms ease;
	}

	.filled {
		border-color: transparent;
		background-color: var(--ui-hover);
	}

	.frame:focus-within {
		border-color: var(--ui-field-focus);
	}

	.disabled {
		border-color: var(--ui-border);
		background-color: var(--ui-surface);
		opacity: .6;
	}

	.invalid {
		border-color: var(--ui-error);
		color: var(--ui-error);
	}

	.frame > :global(input),
	.frame > :global(select),
	.frame > :global(textarea),
	.frame > :global(button) {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		box-sizing: border-box;
		flex: 1;
		min-width: 0;
		width: 100%;
		/* 12px and 2px, less in a frame below 44px: two digits are 18px. `max()` is for a width that depends on the content, where 100% is 0. */
		padding: 0 clamp(max(0px, 2px - 100%), (100% - 18px) / 2, 2px) 0 clamp(max(0px, 12px - 100%), (100% - 18px) / 2, 12px);
		border: 0;
		border-radius: inherit;
		outline: none;
		background-color: transparent;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		/* The same one for all, or their texts are not in line: `normal` is another height in each of them. With less, Segoe UI on Windows loses the lower part of g and p. */
		line-height: 1.5;
		text-align: inherit;
	}

	/* The browser's own arrows take 15px of the text. The arrow keys work without them. */
	.frame > :global(input[type='number']) {
		-moz-appearance: textfield;
		appearance: textfield;
	}

	.frame > :global(input::-webkit-inner-spin-button),
	.frame > :global(input::-webkit-outer-spin-button) {
		-webkit-appearance: none;
		appearance: none;
		margin: 0;
	}

	/* Room for its arrows */
	.frame > :global(select) {
		padding-right: 36px;
	}

	.frame > :global(textarea) {
		/* Its first line, 24px, is where the text of a field beside it is. 2px are the frame's border. */
		padding-top: calc((var(--height) - 26px) / 2);
		padding-bottom: calc((var(--height) - 26px) / 2);
	}

	.disabled > :global(input),
	.disabled > :global(select),
	.disabled > :global(textarea),
	.disabled > :global(button) {
		cursor: not-allowed;
		opacity: 1;
	}

	.frame > :global(::placeholder) {
		color: var(--ui-placeholder);
		opacity: 1;
	}

	.invalid > :global(::placeholder) {
		color: var(--ui-error);
	}

	.section {
		flex: none;
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 36px;
		border-radius: inherit;
	}

	.error {
		margin-top: 5px;
		color: var(--ui-error);
		font-size: var(--label);
		line-height: 1;
		overflow-wrap: anywhere;
	}

	/* In a row with `data-fields` a field is a text, in line with the title of its column, until the mouse is on the row. Its frame is around that text. */

	:global([data-fields]) .field {
		--height: var(--ui-row-field-height);
		--date-width: auto; /* a day is as wide as its column */
	}

	:global([data-fields]) .frame {
		width: auto;
		margin: 0 calc(-1px - var(--ui-row-field-space));
		border-radius: 6px;
		color: inherit;
		font-weight: inherit;
	}

	:global([data-fields]) .frame:not(.invalid, :focus-within) {
		border-color: var(--ui-row-field-line);
		background-color: var(--ui-row-field-rest);
	}

	/* On its own ground, not on the one that lights it up */
	:global([data-fields]) .frame:not(.invalid):focus-within {
		color: var(--ui-text);
	}

	:global([data-fields]:not([data-fields='shown'])) .disabled {
		opacity: 1;
	}

	/* Fields that change many rows at once, above their titles for example */
	:global([data-fields='shown']) {
		--ui-row-field-rest: var(--ui-surface);
		--ui-row-field-line: var(--ui-border);
		--ui-row-field-arrows: flex;
	}

	/* An app's own element: a button, or `group` for several fields that are one */
	:global([data-fields] [data-field]) {
		box-sizing: border-box;
		margin: 0 calc(-1px - var(--ui-row-field-space));
		border-radius: 6px;
	}

	:global([data-fields] [data-field='']) {
		min-height: var(--ui-row-field-height);
		padding: 0 calc(1px + var(--ui-row-field-space));
	}

	:global([data-fields] [data-field='group']) {
		display: flex;
		overflow: hidden;
	}

	:global([data-fields] [data-field='group']) .field {
		flex: 1;
		min-width: 0;
	}

	:global([data-fields] [data-field='group']) .frame {
		margin: 0;
		border-radius: 0;
	}

	:global([data-fields]) .invalid {
		color: var(--ui-error);
	}

	:global([data-fields]) .frame > :global(:is(input, select, textarea, button)) {
		padding: 0 var(--ui-row-field-space);
		font-weight: inherit;
		text-overflow: ellipsis;
	}

	:global([data-fields]) .disabled > :global(*) {
		cursor: default;
	}

	/* Over what comes below: no row gets higher because of it. */
	:global([data-fields]) .error {
		position: absolute;
		z-index: 1;
		margin: 0 calc(-1px - var(--ui-row-field-space));
		padding: 5px;
		border-radius: 6px;
		background-color: var(--ui-field);
		white-space: nowrap;
	}

	/* Below the end of the number, where there is room for it also in the last column */
	:global([data-fields] [data-number]) .field {
		position: relative;
	}

	:global([data-fields] [data-number]) .error {
		right: 0;
	}

	@media (hover: hover) {
		/* An image, over the ground that a cell is lit up with */
		:global([data-fields]:hover) .frame:not(.disabled, .invalid, :focus-within) {
			background-image: linear-gradient(var(--ui-row-field), var(--ui-row-field));
		}

		:global([data-fields]) .frame:not(.disabled, .invalid, :focus-within):hover {
			border-color: var(--ui-text-faint);
		}

		/* That there is a choice shows on the field that is about to be used. */
		:global([data-fields]) .frame:not(.disabled, :hover, :focus-within) :global(.arrows) {
			display: var(--ui-row-field-arrows);
		}

		:global([data-fields]) .disabled :global(.arrows) {
			display: none;
		}
	}

	@media (hover: none) {
		:global([data-fields]) .frame:not(.disabled, .invalid, :focus-within) {
			background-image: linear-gradient(var(--ui-row-field), var(--ui-row-field));
		}
	}
</style>

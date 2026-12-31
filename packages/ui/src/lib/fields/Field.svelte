<!--
	Label, frame and error text around a field. Not exported.
	Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md.
-->
<script lang="ts">
	import type {Snippet} from 'svelte';
	import type {HTMLAttributes} from 'svelte/elements';
	import type {FrameProps} from './field.js';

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
		<label for={controlID}>{label}{#if required}<span class="required" aria-hidden="true">&nbsp;*</span>{/if}</label>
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

	label {
		display: inline-block;
		margin-bottom: 4px;
		color: var(--ui-text);
		font-size: var(--label);
		font-weight: 500;
		overflow-wrap: anywhere;
		-webkit-tap-highlight-color: transparent;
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
		padding: 0 2px 0 12px;
		border: 0;
		border-radius: inherit;
		outline: none;
		background-color: transparent;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		/* What the font asks for: with less, Segoe UI on Windows loses the lower part of g and p. */
		line-height: normal;
		text-align: inherit;
	}

	/* Room for its arrows */
	.frame > :global(select) {
		padding-right: 36px;
	}

	.frame > :global(textarea) {
		padding-top: 2px;
		padding-bottom: 2px;
		line-height: 1.5;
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
	}

	.error {
		margin-top: 5px;
		color: var(--ui-error);
		font-size: var(--label);
		line-height: 1;
		overflow-wrap: anywhere;
	}
</style>

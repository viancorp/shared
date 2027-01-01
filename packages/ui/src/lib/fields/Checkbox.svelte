<!-- Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLInputAttributes} from 'svelte/elements';
	import type {Color, Size, SpacingProps} from '../style.js';

	export interface CheckboxProps extends Omit<HTMLInputAttributes, 'checked' | 'onchange' | 'type' | 'size' | 'color' | 'children' | 'width'>, SpacingProps {
		/** Changes only when someone clicks. To be able to refuse: `bind:checked={() => checked, ask}`. */
		checked?: boolean | null;
		/** Whether it is on now */
		onchange?: (checked: boolean) => void;
		/** Neither on nor off: some of the things it stands for are */
		indeterminate?: boolean;
		/** Beside the box. A click on it counts too. */
		label?: string;
		/** An icon in place of the tick */
		mark?: Snippet;
		/** Of the box and its label */
		size?: Size;
		/** Of the box when it is on */
		color?: Color;
	}
</script>

<script lang="ts">
	import {tick} from 'svelte';
	import CheckMark from '../icons/CheckMark.svelte';
	import {styles, takeSpacing, tone} from '../style.js';

	let {
		checked = $bindable(), indeterminate = false, label, mark, size = 'md', color = 'accent',
		onchange, class: className, style, ...props
	}: CheckboxProps = $props();

	let input: HTMLInputElement;

	const marks: Record<Size, number> = {xs: 8, sm: 10, md: 14, lg: 16, xl: 20};

	const {spacing, rest} = $derived(takeSpacing(props));

	function show() {
		input.checked = Boolean(checked) || indeterminate;
		input.indeterminate = indeterminate;
	}

	$effect(show);

	async function change() {
		const next = input.checked;

		checked = next;
		onchange?.(next);

		await tick();
		show();
	}
</script>

<label class={['checkbox', size, {hasLabel: label, disabled: props.disabled}, className]} style={styles(`--fill:${tone(color, 'solid')}`, `--on:${tone(color, 'on')}`, spacing, style)}>
	<span class="box">
		<input {...rest} bind:this={input} type="checkbox" onchange={change}/>
		<span class="mark">
			{#if indeterminate}
				<span class="dash"></span>
			{:else if mark}
				{@render mark()}
			{:else}
				<CheckMark width={marks[size]}/>
			{/if}
		</span>
	</span>

	{#if label}
		<span class="label">{label}</span>
	{/if}
</label>

<style>
	.checkbox {
		position: relative;
		display: flex;
		align-items: center;
		width: fit-content;
		color: var(--ui-text);
		cursor: pointer;
		font-family: var(--ui-font);
		line-height: var(--size);
		-webkit-tap-highlight-color: transparent;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.disabled {
		cursor: not-allowed;
	}

	.xs {
		--size: 16px;
		font-size: var(--ui-font-size-xs);
	}

	.sm {
		--size: 20px;
		font-size: var(--ui-font-size-sm);
	}

	.md {
		--size: 24px;
		font-size: var(--ui-font-size-md);
	}

	.lg {
		--size: 30px;
		font-size: var(--ui-font-size-lg);
	}

	.xl {
		--size: 36px;
		font-size: var(--ui-font-size-xl);
	}

	.box {
		position: relative;
		flex: none;
		width: var(--size);
		height: var(--size);
	}

	input {
		-webkit-appearance: none;
		appearance: none;
		box-sizing: border-box;
		display: block;
		width: 100%;
		height: 100%;
		margin: 0;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-disabled);
		cursor: inherit;
		transition: background-color 100ms ease;
	}

	input:checked,
	input:indeterminate {
		background-color: var(--fill);
	}

	input:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	input:disabled {
		background-color: var(--ui-disabled);
	}

	.mark {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--on);
		opacity: 0;
		pointer-events: none;
		transform: translateY(5px) scale(.5);
		transition: opacity 100ms ease, transform 100ms ease;
	}

	input:checked + .mark,
	input:indeterminate + .mark {
		opacity: 1;
		transform: none;
	}

	input:disabled + .mark {
		color: var(--ui-text-dimmed);
	}

	.dash {
		width: 50%;
		height: 2px;
		border-radius: 1px;
		background-color: currentColor;
	}

	.label {
		min-width: 0;
		padding-left: 10px;
		overflow-wrap: break-word;
	}

	.sm .label {
		padding-left: 12px;
	}

	.md .label {
		padding-left: 16px;
	}

	.lg .label {
		padding-left: 20px;
	}

	.xl .label {
		padding-left: 24px;
	}

	@media (prefers-reduced-motion: reduce) {
		.mark {
			transition: none;
		}
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		.checkbox::after {
			content: '';
			position: absolute;
			top: 50%;
			left: 50%;
			width: 100%;
			min-width: 44px;
			height: 100%;
			min-height: 44px;
			transform: translate(-50%, -50%);
		}
	}

	/* On a phone the whole field is to be seen, not only the box. */
	@media (pointer: coarse) and (max-width: 600px) {
		.hasLabel {
			box-sizing: border-box;
			width: auto;
			min-height: var(--ui-control-sm);
			padding: 0 12px;
			border-radius: var(--ui-radius-sm);
			background-color: var(--ui-surface);
		}

		.hasLabel .label {
			padding-left: 10px;
		}

		input {
			border-radius: var(--ui-radius-xs);
		}
	}
</style>

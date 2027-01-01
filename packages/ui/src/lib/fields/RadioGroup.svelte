<!-- Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts" module>
	import type {Choice} from './choice.js';
	import type {ChoicesProps} from './Choices.svelte';

	export interface RadioGroupProps<Value extends string | number = string> extends ChoicesProps {
		/** The chosen one. To be able to refuse a choice: `bind:value={() => value, ask}`. */
		value?: Value | null;
		/** What there is to choose from */
		items: readonly Choice<Value>[];
		/** The value that was chosen */
		onchange?: (value: Value) => void;
	}
</script>

<script lang="ts" generics="Value extends string | number">
	import {tick} from 'svelte';
	import {length} from '../style.js';
	import {withLabels} from './choice.js';
	import Choices from './Choices.svelte';

	let {value = $bindable(), items, onchange, size = 'sm', disabled = false, ...rest}: RadioGroupProps<Value> = $props();

	const name = $props.id();

	const choices = $derived(withLabels(items));

	async function choose(item: Value) {
		const inputs = [...document.getElementsByName(name)] as HTMLInputElement[];

		value = item;
		onchange?.(item);

		// Back to what the value says, if the choice was refused.
		await tick();
		inputs.forEach((input, index) => input.checked = choices[index]?.value === value);
	}
</script>

<Choices role="radiogroup" {...rest} {size}>
	{#each choices as item, index (index)}
		<label class={['radio', size, {disabled: disabled || item.disabled}]} style:font-size={length(size, 'font-size')}>
			<input
				type="radio"
				{name}
				value={item.value}
				checked={item.value === value}
				disabled={disabled || item.disabled}
				onchange={() => choose(item.value)}
			/>
			{item.label}
		</label>
	{/each}
</Choices>

<style>
	.radio {
		position: relative;
		display: flex;
		align-items: center;
		gap: 8px;
		cursor: pointer;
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
		--dot: 6px;
		gap: 5px;
	}

	.sm {
		--size: 20px;
		--dot: 8px;
	}

	.md {
		--size: 24px;
		--dot: 10px;
	}

	.lg {
		--size: 30px;
		--dot: 12px;
	}

	.xl {
		--size: 36px;
		--dot: 14px;
	}

	input {
		-webkit-appearance: none;
		appearance: none;
		box-sizing: border-box;
		display: flex;
		flex: none;
		align-items: center;
		justify-content: center;
		width: var(--size);
		height: var(--size);
		margin: 0;
		border: 1px solid var(--ui-border);
		border-radius: 50%;
		background-color: var(--ui-surface);
		cursor: inherit;
	}

	input:checked::before {
		content: '';
		width: var(--dot);
		height: var(--dot);
		border-radius: 50%;
		background-color: var(--ui-radio-dot);
	}

	input:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	input:disabled {
		border-color: var(--ui-hover);
		background-color: var(--ui-hover);
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		.radio::after {
			content: '';
			position: absolute;
			top: 50%;
			right: 0;
			left: 0;
			height: 100%;
			min-height: 44px;
			transform: translateY(-50%);
		}
	}
</style>

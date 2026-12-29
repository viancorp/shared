<!-- Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts">
	import type {Length, SpacingProps} from '../style.js';
	import type {Choice} from './choice.js';
	import Choices from './Choices.svelte';

	interface Props extends SpacingProps {
		value?: string;
		items: Choice[];
		onchange?: (value: string) => void;
		label?: string;
		size?: 'xs' | 'sm';
		spacing?: Length;
		disabled?: boolean;
	}

	let {value = $bindable(), items, onchange, label, size = 'sm', spacing, disabled = false, ...margins}: Props = $props();

	const name = $props.id();

	function choose(item: string) {
		value = item;
		onchange?.(item);
	}
</script>

<Choices {...margins} fontSize={size} {label} role="radiogroup" {spacing}>
	{#each items as item (item.value)}
		<label class={['radio', size]}>
			<input type="radio" {name} value={item.value} checked={item.value === value} {disabled} onchange={() => choose(item.value)}/>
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
		font-size: var(--ui-font-size-sm);
		-webkit-tap-highlight-color: transparent;
		touch-action: manipulation;
	}

	.xs {
		gap: 5px;
		font-size: var(--ui-font-size-xs);
	}

	input {
		-webkit-appearance: none;
		appearance: none;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 20px;
		height: 20px;
		margin: 0;
		border: 1px solid var(--ui-border);
		border-radius: 50%;
		background-color: var(--ui-surface);
		cursor: inherit;
	}

	.xs input {
		width: 16px;
		height: 16px;
	}

	input:checked::before {
		content: '';
		width: 40%;
		height: 40%;
		border-radius: 50%;
		background-color: #fff;
	}

	input:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	input:disabled {
		border-color: var(--ui-hover);
		background-color: var(--ui-hover);
		cursor: not-allowed;
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		.radio::after {
			content: '';
			position: absolute;
			top: -12px;
			right: 0;
			bottom: -12px;
			left: 0;
		}
	}
</style>

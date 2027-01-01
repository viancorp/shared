<!--
	Any number of these. For one of several there are RadioGroup and SegmentedControl.
	Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md.
-->
<script lang="ts" module>
	import type {Color, Size} from '../style.js';
	import type {Choice} from './choice.js';
	import type {ChoicesProps} from './Choices.svelte';

	export interface ChipGroupProps<Value extends string | number = string> extends ChoicesProps {
		/** The chosen ones */
		value?: Value[] | null;
		/** What there is to choose from */
		items: readonly Choice<Value>[];
		/** All that are chosen now */
		onchange?: (value: Value[]) => void;
		/** Of those that are chosen */
		color?: Color;
	}
</script>

<script lang="ts" generics="Value extends string | number">
	import {tick} from 'svelte';
	import CheckMark from '../icons/CheckMark.svelte';
	import {tone} from '../style.js';
	import {withLabels} from './choice.js';
	import Choices from './Choices.svelte';

	let {value = $bindable(), items, onchange, size = 'sm', color = 'accent', disabled = false, ...rest}: ChipGroupProps<Value> = $props();

	const marks: Record<Size, number> = {xs: 10, sm: 12, md: 14, lg: 16, xl: 18};

	const choices = $derived(withLabels(items));
	const chosen = $derived(value ?? []);

	async function toggle(item: Value, input: HTMLInputElement) {
		const next = chosen.includes(item) ? chosen.filter(other => other !== item) : [...chosen, item];

		value = next;
		onchange?.(next);

		await tick();
		input.checked = chosen.includes(item);
	}
</script>

<Choices role="group" {...rest} {size}>
	{#each choices as item, index (index)}
		<label class={['chip', size, {isChosen: chosen.includes(item.value), disabled: disabled || item.disabled}]} style:--line={tone(color, 'solid')}>
			<input
				type="checkbox"
				checked={chosen.includes(item.value)}
				disabled={disabled || item.disabled}
				onchange={event => toggle(item.value, event.currentTarget)}
			/>
			<span class="ring"></span>
			{#if chosen.includes(item.value)}
				<span class="mark"><CheckMark width={marks[size]}/></span>
			{/if}
			{item.label}
		</label>
	{/each}
</Choices>

<style>
	.chip {
		position: relative;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		height: 28px;
		padding: 0 20px;
		border: 1px solid var(--ui-border);
		border-radius: var(--ui-radius-xl);
		background-color: var(--ui-surface);
		cursor: pointer;
		font-size: var(--ui-font-size-md);
		white-space: nowrap;
		-webkit-tap-highlight-color: transparent;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.xs {
		height: 24px;
		padding: 0 16px;
	}

	.md {
		height: 32px;
		padding: 0 24px;
	}

	.lg {
		height: 36px;
		padding: 0 28px;
	}

	.xl {
		height: 40px;
		padding: 0 32px;
	}

	/* On top of the whole chip and invisible. It is what a click or a finger hits. */
	input {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		cursor: inherit;
		opacity: 0;
	}

	.ring {
		position: absolute;
		top: -1px;
		right: -1px;
		bottom: -1px;
		left: -1px;
		border-radius: inherit;
		pointer-events: none;
	}

	input:focus-visible + .ring {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	/* The mark takes the room of the padding: a chosen chip is as wide as before. */
	.isChosen {
		padding: 0 10px;
		border-color: var(--line);
	}

	.xs.isChosen {
		padding: 0 7px;
	}

	.md.isChosen {
		padding: 0 13px;
	}

	.lg.isChosen {
		padding: 0 16px;
	}

	.xl.isChosen {
		padding: 0 19px;
	}

	.mark {
		display: flex;
		margin-right: 8px;
		color: var(--line);
	}

	/* Like a field */
	.disabled {
		cursor: not-allowed;
		opacity: .6;
	}

	@media (hover: hover) {
		.chip:not(.disabled):hover {
			background-color: var(--ui-hover);
		}
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		input {
			top: 50%;
			min-height: 44px;
			transform: translateY(-50%);
		}
	}
</style>

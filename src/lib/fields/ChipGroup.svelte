<!--
	Any number of these. For one of several there are RadioGroup and SegmentedControl.
	Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md.
-->
<script lang="ts">
	import CheckMark from '../icons/CheckMark.svelte';
	import {type Color, type Length, shade, type SpacingProps} from '../style.js';
	import type {Choice} from './choice.js';
	import Choices from './Choices.svelte';

	interface Props extends SpacingProps {
		value?: string[];
		items: Choice[];
		onchange?: (value: string[]) => void;
		label?: string;
		size?: 'xs' | 'sm';
		color?: Color;
		spacing?: Length;
		disabled?: boolean;
	}

	let {value = $bindable(), items, onchange, label, size = 'sm', color = 'accent', spacing, disabled = false, ...margins}: Props = $props();

	const chosen = $derived(value ?? []);

	function toggle(item: string) {
		const next = chosen.includes(item) ? chosen.filter(other => other !== item) : [...chosen, item];

		value = next;
		onchange?.(next);
	}
</script>

<Choices {...margins} fontSize={size} {label} role="group" {spacing}>
	{#each items as item (item.value)}
		<label class={['chip', size, {isChosen: chosen.includes(item.value)}]} style:--line={shade(color, 5)}>
			<input type="checkbox" checked={chosen.includes(item.value)} {disabled} onchange={() => toggle(item.value)}/>
			<span class="ring"></span>
			{#if chosen.includes(item.value)}
				<span class="mark"><CheckMark width={size === 'xs' ? 10 : 12}/></span>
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

	.mark {
		display: flex;
		margin-right: 8px;
		color: var(--line);
	}

	input:disabled {
		cursor: not-allowed;
	}

	@media (hover: hover) {
		.chip:hover {
			background-color: var(--ui-hover);
		}
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		input {
			top: -9px;
			height: calc(100% + 18px);
		}
	}
</style>

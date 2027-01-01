<!-- Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts" module>
	import type {HTMLInputAttributes} from 'svelte/elements';
	import type {SpacingProps} from '../style.js';

	export interface SwitchProps extends Omit<HTMLInputAttributes, 'checked' | 'onchange' | 'type' | 'size' | 'role' | 'children' | 'width'>, SpacingProps {
		/** Changes only when someone clicks. To be able to refuse: `bind:checked={() => checked, ask}`. */
		checked?: boolean | null;
		/** Whether it is on now */
		onchange?: (checked: boolean) => void;
		/** Beside it. A click on it counts too. */
		label?: string;
	}
</script>

<script lang="ts">
	import {tick} from 'svelte';
	import {styles, takeSpacing} from '../style.js';

	let {checked = $bindable(), label, onchange, class: className, style, ...props}: SwitchProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	async function change(event: Event & {currentTarget: HTMLInputElement}) {
		const input = event.currentTarget;

		const next = input.checked;

		checked = next;
		onchange?.(next);

		await tick();
		input.checked = Boolean(checked);
	}
</script>

<label class={['switch', {disabled: props.disabled}, className]} style={styles(spacing, style)}>
	<input {...rest} type="checkbox" role="switch" checked={Boolean(checked)} onchange={change}/>
	{label}
</label>

<style>
	.switch {
		position: relative;
		display: flex;
		align-items: center;
		gap: 12px;
		width: fit-content;
		color: var(--ui-text);
		cursor: pointer;
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-sm);
		font-weight: 600;
		line-height: 20px;
		-webkit-tap-highlight-color: transparent;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.disabled {
		cursor: not-allowed;
	}

	input {
		-webkit-appearance: none;
		appearance: none;
		box-sizing: border-box;
		display: flex;
		flex: none;
		align-items: center;
		width: 38px;
		height: 20px;
		margin: 0;
		border: 1px solid var(--ui-border);
		border-radius: var(--ui-radius-xl);
		background-color: var(--ui-surface);
		cursor: inherit;
		transition: background-color 150ms linear, border-color 150ms linear;
	}

	input::before {
		content: '';
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background-color: var(--ui-knob);
		transform: translateX(2px);
		transition: transform 150ms linear;
	}

	input:checked {
		border-color: var(--ui-accent-solid);
		background-color: var(--ui-accent-solid);
	}

	input:checked::before {
		transform: translateX(20px);
	}

	input:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	input:disabled {
		border-color: var(--ui-text-faint);
		background-color: var(--ui-disabled);
	}

	input:disabled::before {
		background-color: var(--ui-text-faint);
	}

	@media (prefers-reduced-motion: reduce) {
		input::before {
			transition: none;
		}
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		.switch::after {
			content: '';
			position: absolute;
			top: -12px;
			right: 0;
			bottom: -12px;
			left: 0;
		}
	}
</style>

<script lang="ts" module>
	import type {HTMLButtonAttributes} from 'svelte/elements';
	import type {SpacingProps} from '../style.js';

	export interface MenuItemProps extends HTMLButtonAttributes, SpacingProps {}
</script>

<script lang="ts">
	import {getContext} from 'svelte';
	import {styles, takeSpacing} from '../style.js';
	import {CLOSE_DROPDOWN} from './dropdown.js';

	let {onclick, class: className, style, children, ...props}: MenuItemProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	const close = getContext<(action: () => void) => void>(CLOSE_DROPDOWN);
</script>

<button
	type="button"
	role="menuitem"
	tabindex="-1"
	{...rest}
	class={['item', className]}
	onclick={event => close(() => onclick?.(event))}
	style={styles(spacing, style)}
>
	{@render children?.()}
</button>

<style>
	.item {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		display: flex;
		align-items: center;
		gap: 10px;
		box-sizing: border-box;
		width: 100%;
		min-height: 36px;
		padding: 6px 12px;
		border: 0;
		border-radius: var(--ui-radius-nested);
		outline: none;
		background-color: transparent;
		color: inherit;
		cursor: pointer;
		font: inherit;
		text-align: left;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.item:focus-visible {
		background-color: var(--ui-accent-tint);
	}

	.item:active {
		background-color: var(--ui-accent-tint-hover);
	}

	.item:disabled {
		color: var(--ui-text-faint);
		pointer-events: none;
	}

	@media (hover: hover) {
		.item:hover {
			background-color: var(--ui-accent-tint);
		}
	}

	@media (pointer: coarse) {
		.item {
			min-height: 44px;
		}
	}
</style>

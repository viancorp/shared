<script lang="ts" module>
	import type {HTMLButtonAttributes} from 'svelte/elements';

	export interface MenuItemProps extends HTMLButtonAttributes {}
</script>

<script lang="ts">
	import {getContext} from 'svelte';
	import {CLOSE_DROPDOWN} from './dropdown.js';

	let {onclick, class: className, children, ...rest}: MenuItemProps = $props();

	const close = getContext<(action: () => void) => void>(CLOSE_DROPDOWN);
</script>

<button
	type="button"
	role="menuitem"
	tabindex="-1"
	{...rest}
	class={['item', className]}
	onclick={event => close(() => onclick?.(event))}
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
		box-sizing: border-box;
		width: 100%;
		min-height: 36px;
		padding: 6px 12px;
		border: 0;
		border-radius: var(--ui-radius-sm);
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

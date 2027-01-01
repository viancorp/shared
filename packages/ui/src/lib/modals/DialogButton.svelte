<script lang="ts">
	import type {HTMLButtonAttributes} from 'svelte/elements';
	import {type Color, tone} from '../style.js';

	interface Props extends Omit<HTMLButtonAttributes, 'color'> {
		/** Grey if not given */
		color?: Color;
	}

	let {color, children, ...rest}: Props = $props();
</script>

<button
	type="button"
	{...rest}
	style:background-color={color ? tone(color, 'solid') : 'var(--ui-answer-no)'}
	style:color={color ? tone(color, 'on') : 'var(--ui-on-color)'}
>
	{@render children?.()}
</button>

<style>
	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		min-height: 44px;
		padding: 10px 24px;
		border: 0;
		border-radius: var(--ui-radius-sm);
		cursor: pointer;
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-md);
		font-weight: 600;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	button:focus-visible {
		outline: 2px solid var(--ui-text-strong);
		outline-offset: 2px;
	}

	button:active {
		transform: translateY(1px);
	}

	@media (pointer: coarse) and (max-width: 600px) {
		button {
			min-height: 48px;
		}

		button:active {
			transform: none;
		}
	}

	@media (hover: hover) {
		button:hover {
			filter: brightness(1.1);
		}
	}
</style>

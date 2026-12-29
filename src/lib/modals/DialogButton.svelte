<script lang="ts">
	import type {HTMLButtonAttributes} from 'svelte/elements';
	import {type Color, shade} from '../style.js';

	interface Props extends Omit<HTMLButtonAttributes, 'color'> {
		color: Color;
	}

	let {color, children, ...rest}: Props = $props();
</script>

<button type="button" {...rest} style:background-color={shade(color, color === 'gray' ? 7 : 6)}>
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
		border-radius: 6px;
		color: #fff;
		cursor: pointer;
		font-size: .95rem;
		font-weight: 600;
		touch-action: manipulation;
	}

	button:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 2px;
	}

	button:active {
		transform: translateY(1px);
	}

	@media (hover: hover) {
		button:hover {
			filter: brightness(1.1);
		}
	}
</style>

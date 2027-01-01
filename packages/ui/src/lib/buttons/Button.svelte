<!-- Sizes, padding and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLButtonAttributes} from 'svelte/elements';
	import type {Color, Length, Size, SpacingProps} from '../style.js';

	export interface ButtonProps extends Omit<HTMLButtonAttributes, 'color'>, SpacingProps {
		/** `text` looks like the text it stands in, and has no `size`. */
		variant?: 'filled' | 'light' | 'subtle' | 'outline' | 'text';
		/** `accent` if not given. A `text` has the colour of its place then. */
		color?: Color;
		/** A size, or the height in pixels */
		size?: Size | number;
		/** Of its corners */
		radius?: Length;
		/** Lower, and with less room at its sides */
		compact?: boolean;
		/** In capitals */
		uppercase?: boolean;
		/** As wide as its place */
		fullSize?: boolean;
		/** A ring in place of its text: it stays as large as it is. It can't be pressed then, and does not send a form. */
		loading?: boolean;
		/** Before the text */
		leftIcon?: Snippet;
		/** After the text */
		rightIcon?: Snippet;
	}
</script>

<script lang="ts">
	import Loader from '../feedback/Loader.svelte';
	import {isSize, length, styles, takeSpacing, variantColors} from '../style.js';

	let {
		variant = 'filled', color, size = 'sm', radius = 'sm',
		compact = false, uppercase = false, fullSize = false, loading = false,
		leftIcon, rightIcon, onclick, class: className, style, children, ...props
	}: ButtonProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	const isText = $derived(variant === 'text');

	function stop(event: MouseEvent) {
		event.preventDefault();
	}
</script>

<button
	type="button"
	{...rest}
	aria-busy={loading || undefined}
	data-icons
	onclick={loading ? stop : onclick}
	class={['button', variant, !isText && isSize(size) && size, {compact, uppercase, fullSize, loading}, className]}
	style={styles(
		variantColors(color ?? 'accent'),
		isText && color && '--own:var(--ink)',
		`border-radius:${length(radius, 'radius')}`,
		!isText && typeof size === 'number' && `height:${size}px;padding:0 ${size / 2}px`,
		spacing,
		style,
	)}
>
	{#if leftIcon}
		<span class="left">{@render leftIcon()}</span>
	{/if}

	{@render children?.()}

	{#if rightIcon}
		<span class="right">{@render rightIcon()}</span>
	{/if}

	{#if loading}
		<span class="ring"><Loader size="xs" style="stroke:var(--ring)"/></span>
	{/if}
</button>

<style>
	.button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		--ring: var(--ink);
		--icon-size: 20px;
		position: relative;
		box-sizing: border-box;
		display: flex;
		justify-content: center;
		align-items: center;
		width: fit-content;
		border: 0;
		background-color: transparent;
		color: var(--ink);
		cursor: pointer;
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-md);
		font-weight: 600;
		line-height: 1;
		text-align: center;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.button:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	.button:active {
		transform: translateY(1px);
	}

	.text {
		--ring: currentColor;
		--icon-size: 1em;
		display: inline-flex;
		justify-content: flex-start;
		max-width: 100%;
		padding: 0;
		color: var(--own, inherit);
		font: inherit;
		letter-spacing: inherit;
		text-align: inherit;
	}

	.fullSize {
		width: 100%;
	}

	.uppercase {
		text-transform: uppercase;
	}

	.xs {
		--icon-size: 14px;
		height: var(--ui-control-xs);
		padding: 0 14px;
		font-size: var(--ui-font-size-xs);
	}

	.sm {
		--icon-size: 18px;
		height: var(--ui-control-sm);
		padding: 0 18px;
		font-size: var(--ui-font-size-sm);
	}

	.md {
		height: var(--ui-control-md);
		padding: 0 22px;
	}

	.lg {
		--icon-size: 22px;
		height: var(--ui-control-lg);
		padding: 0 26px;
		font-size: var(--ui-font-size-lg);
	}

	.xl {
		--icon-size: 24px;
		height: var(--ui-control-xl);
		padding: 0 32px;
		font-size: var(--ui-font-size-xl);
	}

	.compact.xs {
		height: 22px;
		padding: 0 7px;
	}

	.compact.sm {
		height: var(--ui-control-compact);
		padding: 0 8px;
	}

	.compact.md {
		height: 30px;
		padding: 0 10px;
	}

	.compact.lg {
		height: 34px;
		padding: 0 12px;
	}

	.compact.xl {
		height: 40px;
		padding: 0 14px;
	}

	.filled {
		--ring: var(--on);
		background-color: var(--fill);
		color: var(--on);
	}

	.light {
		background-color: var(--tint);
	}

	.outline {
		border: 1px solid var(--line);
	}

	@media (hover: hover) {
		.filled:hover {
			background-color: var(--fill-hover);
		}

		.light:hover {
			background-color: var(--tint-hover);
		}

		.subtle:hover,
		.outline:hover {
			background-color: var(--tint);
		}

		.text:hover {
			text-decoration: underline;
		}
	}

	.button:disabled {
		border-color: var(--ui-disabled);
		color: var(--ui-disabled-text);
		pointer-events: none;
	}

	/* Only where there is a ground when it works */
	.filled:disabled,
	.light:disabled {
		background-color: var(--ui-disabled);
	}

	/* What is in it keeps its place, and its words for a screen reader. */
	.button.loading {
		color: transparent;
		pointer-events: none;
	}

	.loading > :global(:not(.ring)) {
		opacity: 0;
	}

	.ring {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.left,
	.right {
		display: flex;
		align-items: center;
		margin-right: 10px;
	}

	.right {
		margin-right: 0;
		margin-left: 10px;
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		.compact::after,
		.text::after {
			content: '';
		}

		.button::after {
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

	/* `Press` answers there. */
	@media (pointer: coarse) and (max-width: 600px) {
		.button::after {
			content: '';
		}

		.button:active {
			transform: none;
		}
	}
</style>

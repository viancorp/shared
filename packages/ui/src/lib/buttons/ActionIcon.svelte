<!-- Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts" module>
	import type {HTMLButtonAttributes} from 'svelte/elements';
	import type {Color, Size, SpacingProps} from '../style.js';

	export interface ActionIconProps extends Omit<HTMLButtonAttributes, 'color' | 'aria-label'>, SpacingProps {
		/** What it does, for screen readers */
		label: string;
		/** `hover` has a background only under the mouse */
		variant?: 'hover' | 'filled' | 'light' | 'subtle';
		/** Of the icon, or of its background with `filled` */
		color?: Color;
		/** A size, or pixels */
		size?: Size | number;
	}
</script>

<script lang="ts">
	import {isSize, styles, takeSpacing, variantColors} from '../style.js';

	let {label, variant = 'hover', color = 'gray', size = 'md', class: className, style, children, ...props}: ActionIconProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	const iconSizes: Record<Size, number> = {xs: 12, sm: 16, md: 18, lg: 18, xl: 24};

	/** Of an icon that has no size of its own. In pixels as in the nearest step */
	const iconSize = $derived(isSize(size) ? iconSizes[size] : size < 20 ? 12 : size < 26 ? 16 : size < 40 ? 18 : 24);
</script>

<button
	type="button"
	aria-label={label}
	{...rest}
	data-icons
	class={['icon', variant, className]}
	style={styles(variantColors(color), `--size:${isSize(size) ? `var(--ui-icon-${size})` : `${size}px`}`, `--icon-size:${iconSize}px`, spacing, style)}
>
	{@render children?.()}
</button>

<style>
	.icon {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		position: relative;
		box-sizing: border-box;
		display: flex;
		flex-shrink: 0;
		align-items: center;
		justify-content: center;
		width: var(--size);
		height: var(--size);
		padding: 0;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background-color: transparent;
		color: var(--ink);
		cursor: pointer;
		line-height: 1;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.icon:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	.icon:active {
		transform: translateY(1px);
	}

	.filled {
		background-color: var(--fill);
		color: var(--on);
	}

	.light {
		background-color: var(--tint);
	}

	@media (hover: hover) {
		.hover:hover {
			background-color: var(--ui-icon-hover);
		}

		.filled:hover {
			background-color: var(--fill-hover);
		}

		.light:hover {
			background-color: var(--tint-hover);
		}

		.subtle:hover {
			background-color: var(--tint);
		}
	}

	.icon:disabled {
		color: var(--ui-disabled-text);
		pointer-events: none;
	}

	/* Only where there is a ground when it works */
	.filled:disabled,
	.light:disabled {
		background-color: var(--ui-disabled);
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		.icon::after {
			content: '';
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
		.icon:active {
			transform: none;
		}
	}
</style>

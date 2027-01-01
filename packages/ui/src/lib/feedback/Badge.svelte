<!-- Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts" module>
	import type {BoxProps, Color, Length, Size} from '../style.js';

	export interface BadgeProps extends BoxProps {
		/** A shade of the colour, all of it, or only its edge */
		variant?: 'light' | 'filled' | 'outline';
		/** Of its ground, its edge and its text */
		color?: Color;
		/** Of the badge and its text */
		size?: Size;
		/** Of its corners */
		radius?: Length;
		/** In capitals, if not `false` */
		uppercase?: boolean;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing, variantColors} from '../style.js';

	let {variant = 'light', color = 'accent', size = 'md', radius = 'xl', uppercase = true, class: className, style, children, ...props}: BadgeProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div
	{...rest}
	class={['badge', variant, size, {uppercase}, className]}
	style={styles(variantColors(color), `border-radius:${length(radius, 'radius')}`, spacing, style)}
>
	<span>{@render children?.()}</span>
</div>

<style>
	.badge {
		box-sizing: border-box;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		max-width: 100%;
		height: 20px;
		padding: 0 11.6px;
		overflow: hidden;
		font-family: var(--ui-font);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: normal;
		line-height: 1;
		text-transform: none;
	}

	.uppercase {
		letter-spacing: .25px;
		text-transform: uppercase;
	}

	.xs {
		height: 16px;
		padding: 0 7.7px;
		font-size: 9px;
	}

	.sm {
		height: 18px;
		padding: 0 9px;
		font-size: 10px;
	}

	.lg {
		height: 26px;
		padding: 0 14.3px;
		font-size: 13px;
	}

	.xl {
		height: 32px;
		padding: 0 17px;
		font-size: 16px;
	}

	.light {
		background-color: var(--tint);
		color: var(--ink);
	}

	.filled {
		background-color: var(--fill);
		color: var(--on);
	}

	/* A shadow: as large as the others */
	.outline {
		box-shadow: inset 0 0 0 1px var(--line);
		color: var(--ink);
	}

	span {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>

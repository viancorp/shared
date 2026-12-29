<!-- Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts">
	import {type BoxProps, type Color, type Length, length, styles, takeSpacing, variantColors} from '../style.js';

	interface Props extends BoxProps {
		variant?: 'light' | 'filled';
		color?: Color;
		size?: 'md' | 'lg';
		radius?: Length;
	}

	let {variant = 'light', color = 'accent', size = 'md', radius = 'xl', class: className, style, children, ...props}: Props = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div
	{...rest}
	class={['badge', variant, size, className]}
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
		height: 20px;
		padding: 0 11.6px;
		overflow: hidden;
		font-family: var(--ui-font);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: .25px;
		line-height: 18px;
		text-transform: uppercase;
	}

	.lg {
		height: 26px;
		padding: 0 14.3px;
		font-size: 13px;
		line-height: 24px;
	}

	.light {
		background-color: var(--tint);
		color: var(--ink);
	}

	.filled {
		background-color: var(--fill);
		color: var(--ui-text-strong);
	}

	span {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>

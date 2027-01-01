<!-- Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {BoxProps, Color} from '../style.js';

	export interface AlertProps extends Omit<BoxProps, 'title'> {
		/** A first line, in bold */
		title?: string;
		/** A shade of the colour, or all of it */
		variant?: 'light' | 'filled';
		/** Of its ground and its text */
		color?: Color;
		/** At its left end */
		icon?: Snippet;
		/** Of its text */
		align?: 'left' | 'center' | 'right';
		/** At the right end: a compact `Button`. It makes the alert no higher. */
		end?: Snippet;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing, variantColors} from '../style.js';

	let {title, variant = 'light', color = 'red', icon, align = 'left', end, class: className, style, children, ...props}: AlertProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div role="alert" {...rest} class={['alert', variant, className]} style={styles(variantColors(color), spacing, style)}>
	{#if icon}
		<div class="icon">{@render icon()}</div>
	{/if}

	<div class="content" style:text-align={align}>
		{#if title}
			<div class="title">{title}</div>
		{/if}

		<div class="message">{@render children?.()}</div>
	</div>

	{#if end}
		<div class="end">{@render end()}</div>
	{/if}
</div>

<style>
	.alert {
		--line-height: calc(18 / 14);
		box-sizing: border-box;
		display: flex;
		gap: 16px;
		padding: 13px 17px;
		border-radius: var(--ui-radius-sm);
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-sm);
		line-height: var(--line-height);
	}

	/* In the middle of the first line, whatever its size */
	.icon {
		display: flex;
		flex: none;
		align-items: center;
		height: calc(1em * var(--line-height));
	}

	.light {
		background-color: var(--tint);
		color: var(--ink);
	}

	.filled {
		background-color: var(--fill);
		color: var(--on);
	}

	.content {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
	}

	/* In the middle. What is higher than a line lies in the padding. */
	.end {
		display: flex;
		flex: none;
		align-items: center;
		gap: var(--ui-space-xs);
		margin: -13px 0;
	}

	.title {
		margin-bottom: 7px;
		font-weight: 700;
	}

	.light .message {
		color: var(--ui-text-strong);
	}
</style>

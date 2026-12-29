<!-- Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts">
	import type {Snippet} from 'svelte';
	import {type BoxProps, type Color, styles, takeSpacing, variantColors} from '../style.js';

	interface Props extends Omit<BoxProps, 'title'> {
		title?: string;
		variant?: 'light' | 'filled';
		color?: Color;
		icon?: Snippet;
	}

	let {title, variant = 'light', color = 'red', icon, class: className, style, children, ...props}: Props = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div role="alert" {...rest} class={['alert', variant, className]} style={styles(variantColors(color), spacing, style)}>
	{@render icon?.()}

	<div class="content">
		{#if title}
			<div class="title">{title}</div>
		{/if}

		<div class="message">{@render children?.()}</div>
	</div>
</div>

<style>
	.alert {
		display: flex;
		gap: 16px;
		padding: 13px 17px;
		border-radius: var(--ui-radius-sm);
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-sm);
		line-height: 1.25;
	}

	.light {
		background-color: var(--tint);
		color: var(--ink);
	}

	.filled {
		background-color: var(--fill);
		color: var(--ui-text-strong);
	}

	.content {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.title {
		margin-bottom: 7px;
		font-weight: 700;
	}

	.message {
		color: var(--ui-text-strong);
	}
</style>

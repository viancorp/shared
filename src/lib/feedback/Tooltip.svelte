<!--
	Shows something beside its content, under the mouse or with the focus. For what is good to know, not for what is needed: fingers don't hover.
	Colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md.
-->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {BoxProps, Color} from '../style.js';
	import type {Side} from './place.js';

	export interface TooltipProps extends Omit<BoxProps, 'color'> {
		/** A text, or a snippet to draw more */
		label: string | number | Snippet;
		position?: Side;
		/** Opened and closed by the app, not by the mouse */
		opened?: boolean;
		disabled?: boolean;
		/** Pixels between the two */
		gutter?: number;
		color?: Color;
		/** Lets it be clicked, if there is something to click */
		allowPointerEvents?: boolean;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing, tone} from '../style.js';
	import {place} from './place.js';

	let {
		label, position = 'top', opened, disabled = false, gutter = 5, color, allowPointerEvents = false,
		class: className, style, children, ...props
	}: TooltipProps = $props();

	const id = $props.id();

	const {spacing, rest} = $derived(takeSpacing(props));

	let hovered = $state(false);

	const visible = $derived((opened ?? hovered) && !disabled);

	function follow(tooltip: HTMLElement) {
		const anchor = tooltip.parentElement!;

		function move() {
			const {clientWidth: width, clientHeight: height} = document.documentElement;
			const around = anchor.getBoundingClientRect();
			const {top, left} = place(around, tooltip.getBoundingClientRect(), position, gutter, {width, height});

			// It stays on screen, so it must go when what it is about scrolls away.
			const isGone = around.bottom < 0 || around.top > height || around.right < 0 || around.left > width;

			tooltip.style.visibility = isGone ? 'hidden' : '';
			tooltip.style.top = `${top}px`;
			tooltip.style.left = `${left}px`;
		}

		const resized = new ResizeObserver(move);

		resized.observe(anchor);
		resized.observe(tooltip);
		window.addEventListener('scroll', move, true);
		window.addEventListener('resize', move);

		return () => {
			resized.disconnect();
			window.removeEventListener('scroll', move, true);
			window.removeEventListener('resize', move);
		};
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	aria-describedby={visible ? id : undefined}
	{...rest}
	class={['anchor', className]}
	style={styles(spacing, style)}
	onfocusin={() => hovered = true}
	onfocusout={() => hovered = false}
	onpointerenter={() => hovered = true}
	onpointerleave={() => hovered = false}
>
	{@render children?.()}

	{#if visible}
		<div
			{id}
			class={['tooltip', {allowPointerEvents}]}
			role="tooltip"
			style={color && `background-color:${tone(color, 'fill')};color:${tone(color, 'on')}`}
			{@attach follow}
		>
			{#if typeof label === 'function'}
				{@render label()}
			{:else}
				{label}
			{/if}
		</div>
	{/if}
</div>

<style>
	.anchor {
		display: inline-block;
	}

	.tooltip {
		position: fixed;
		z-index: var(--ui-z-tooltip);
		top: 0;
		left: 0;
		width: max-content;
		max-width: calc(100vw - 20px);
		box-sizing: border-box;
		padding: 5px 10px;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-tooltip);
		color: var(--ui-tooltip-text);
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-md);
		line-height: 1.15;
		pointer-events: none;
	}

	.allowPointerEvents {
		pointer-events: auto;
	}
</style>

<!--
	Shows something beside its content, under the mouse or with the focus. For what is good to know, not for what is needed: fingers don't hover.
	Colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md.
-->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {BoxProps, Color} from '../style.js';
	import type {Side} from '../floating/place.js';

	export interface TooltipProps extends Omit<BoxProps, 'color'> {
		/** A text, or a snippet to draw more */
		label: string | number | Snippet;
		/** The side it stands at. Where it has no room it takes the other one. */
		position?: Side;
		/** Opened and closed by the app, not by the mouse */
		open?: boolean;
		/** Shows nothing */
		disabled?: boolean;
		/** Pixels between the two */
		gutter?: number;
		/** Of its ground */
		color?: Color;
		/** Lets it be clicked, if there is something to click */
		allowPointerEvents?: boolean;
	}
</script>

<script lang="ts">
	import {follow} from '../floating/follow.js';
	import {styles, takeSpacing, tone} from '../style.js';

	let {
		label, position = 'top', open, disabled = false, gutter = 5, color, allowPointerEvents = false,
		class: className, style, children, ...props
	}: TooltipProps = $props();

	const id = $props.id();

	const {spacing, rest} = $derived(takeSpacing(props));

	let hovered = $state(false);

	const visible = $derived((open ?? hovered) && !disabled);

	/** Not after a click or a tap, or it would stay until something else gets the focus. */
	function showForKeyboard({target}: FocusEvent) {
		if ((target as Element).matches(':focus-visible')) hovered = true;
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	aria-describedby={visible ? id : undefined}
	{...rest}
	class={['anchor', className]}
	style={styles(spacing, style)}
	onfocusin={showForKeyboard}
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
			{@attach follow({side: position, gutter})}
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
		/* Not as what it is in: the title of a column, a Badge, a line that does not break */
		font-weight: 400;
		letter-spacing: normal;
		line-height: 1.15;
		overflow-wrap: anywhere;
		pointer-events: none;
		text-align: left;
		text-transform: none;
		white-space: normal;
	}

	.allowPointerEvents {
		pointer-events: auto;
	}
</style>

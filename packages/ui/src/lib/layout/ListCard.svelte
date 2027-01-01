<!--
	A card of a list that opens something, all of it one button. What else can be done with it stands at its right end. With a `start` it is a low row, one
	line high. Two variables colour it: `--ui-card-color`, full behind the `start` and a shade of it behind the rest, and `--ui-card-edge`, a line down its left end.
-->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLButtonAttributes} from 'svelte/elements';
	import type {Length, SpacingProps} from '../style.js';

	export interface ListCardProps extends HTMLButtonAttributes, Omit<SpacingProps, 'p'> {
		/** The room around its text */
		p?: Length;
		/** At the left end, as high as the card: a code, for example. A button in it fills it. The card is a low row then. */
		start?: Snippet;
		/** The `start` is a part of the button: only a text, no button of its own. */
		startOpens?: boolean;
		/** `ActionIcon`s, below one another, or side by side in a low row. A tap beside them does nothing. */
		actions?: Snippet;
		/** A finger that stays on it for half a second, anywhere but on the `actions`. Letting go does nothing more. */
		onhold?: () => void;
	}
</script>

<script lang="ts">
	import {hold} from '../press/hold.js';
	import {length, styles, takeSpacing} from '../style.js';

	let {start, startOpens = false, p = start ? '3px 10px' : 'sm', actions, onhold, class: className, style, children, ...props}: ListCardProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div class={['card', {isLow: start, startOpens}, className]} style={styles(`--padding:${length(p)}`, spacing, style)}>
	{#if start}
		<div class="start" {@attach onhold && hold(onhold)}>{@render start()}</div>
	{/if}

	<button type="button" {...rest} class={['main', {hasActions: actions}]} data-press="around" {@attach onhold && hold(onhold)}>
		{@render children?.()}
	</button>

	{#if actions}
		<div class="actions">{@render actions()}</div>
	{/if}
</div>

<style>
	.card {
		box-sizing: border-box;
		position: relative;
		display: flex;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-surface);
		color: var(--ui-text);
	}

	.isLow {
		isolation: isolate;
		min-height: var(--ui-control-lg);
		border-radius: var(--ui-radius-nested);
	}

	/* A shade of its colour */
	.isLow::before,
	.isLow::after {
		content: '';
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		border-radius: inherit;
		pointer-events: none;
	}

	.isLow::before {
		z-index: -1;
		background-color: var(--ui-card-color, transparent);
		opacity: .34;
		transition: background-color .2s;
	}

	/* The line lies over the start. */
	.isLow::after {
		border-left: 5px solid var(--ui-card-edge, transparent);
	}

	/* At least as wide as high */
	.start {
		display: flex;
		flex: none;
		align-items: stretch;
		justify-content: center;
		min-width: var(--ui-control-lg);
		border-top-left-radius: inherit;
		border-bottom-left-radius: inherit;
		background-color: var(--ui-card-color, transparent);
		transition: background-color .2s;
		-webkit-touch-callout: none;
		-webkit-user-select: none;
		user-select: none;
	}

	/* The class twice, to win over the control */
	.start.start > :global(*) {
		box-sizing: content-box; /* a width it has is that of its text */
		display: flex;
		flex: 1;
		align-items: center;
		justify-content: center;
		padding: 0 11px;
	}

	.main {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		box-sizing: border-box;
		flex: 1;
		min-width: 0;
		padding: var(--padding);
		border: 0;
		border-radius: inherit;
		background: none;
		color: inherit;
		cursor: pointer;
		font: inherit;
		text-align: left;
		touch-action: manipulation;
		-webkit-touch-callout: none;
		-webkit-user-select: none;
		user-select: none;
	}

	.startOpens .main::before {
		content: '';
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
	}

	.startOpens .actions {
		position: relative;
	}

	.hasActions {
		padding-right: 4px;
	}

	.main:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	.main:disabled {
		cursor: default;
	}

	/* Close to the edge: the icons have air of their own. */
	.actions {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 6px 6px 6px 0;
	}

	.isLow .actions {
		flex-direction: row;
		gap: 4px;
		padding: 0 4px;
	}

	@media (hover: hover) {
		.main:enabled:hover {
			background-color: var(--ui-table-hover);
		}
	}
</style>

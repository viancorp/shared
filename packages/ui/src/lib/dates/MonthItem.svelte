<!--
	Something in a day of a `MonthGrid`: one line with a name. With a `key` it can be moved to another day. As many as there are share the height of the day.
	Outside of a grid it is a sample, for a line that says what the colours mean.
-->
<script lang="ts" module>
	import type {HTMLAttributes} from 'svelte/elements';
	import type {Color, SpacingProps} from '../style.js';

	export interface MonthItemProps extends Omit<HTMLAttributes<HTMLElement>, 'onclick' | 'children' | 'color' | 'title'>, SpacingProps {
		/** Its name */
		label: string;
		/** In place of it where that does not fit, and always on a phone */
		short?: string;
		/** More about it, for a mouse that rests on it and for screen readers: "approved" */
		note?: string;
		/** Its own among the items of a day. `MonthGrid` can move those that have one, if it has an `onmove`. */
		key?: string;
		/** Gray if not given */
		color?: Color;
		/** How strong its colour is. `outline` is for what is not certain yet. */
		variant?: 'filled' | 'light' | 'outline' | 'subtle';
		/** A click on it. The day does not hear of it. */
		onclick?: (event: MouseEvent & {currentTarget: HTMLButtonElement}) => void;
		/** Shows a cross under the mouse. The Delete key does the same. A finger needs another way: `onclick` with a `Menu`, for example. */
		onremove?: () => void;
	}
</script>

<script lang="ts">
	import Icon from '../icons/Icon.svelte';
	import {styles, takeSpacing, tone, variantColors} from '../style.js';
	import {getTexts} from '../texts.svelte.js';
	import {getDay, getMoves} from './month-moves.svelte.js';

	let {label, short, note, key, color, variant = 'filled', onclick, onremove, class: className, style, ...props}: MonthItemProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	const id = $props.id();
	const moves = getMoves();
	const getOwnDay = getDay();

	let element: HTMLElement;

	const canMove = $derived(key !== undefined && moves?.isEnabled);
	const isLifted = $derived(key !== undefined && moves?.isLifted(key, getOwnDay!()));
	const isComing = $derived(key !== undefined && moves?.isComing(key, getOwnDay!()));

	const isButton = $derived(canMove || onclick || onremove);
	const name = $derived(note ? `${label}, ${note}` : label);
	const ink = $derived(variant === 'filled' ? 'var(--ui-text-strong)' : tone(color ?? 'gray', 'ink'));

	$effect(() => key !== undefined && canMove ? moves!.register(key, getOwnDay!(), () => ({label, ink, element})) : undefined);

	function keydown(event: KeyboardEvent) {
		if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;

		// Enter is a click where there is one.
		if (canMove && (event.key === ' ' || (event.key === 'Enter' && !onclick))) moves!.liftWithKeys(key!, getOwnDay!());
		else if (onremove && event.key === 'Delete') onremove();
		else return;

		event.preventDefault();
		event.stopPropagation();
	}
</script>

{#snippet text()}
	{#if short}
		<span class="texts"><span class="label short" aria-hidden="true">{short}</span><span class="label">{label}</span></span>
	{:else}
		<span class="label">{label}</span>
	{/if}
{/snippet}

<span
	{...rest}
	bind:this={element}
	class={['item', variant, {isSample: !moves, isButton, canMove, isLifted, isComing}, className]}
	data-key={canMove ? key : undefined}
	style={styles(variantColors(color ?? 'gray'), !color && '--fill:var(--ui-day-item)', spacing, style)}
	title={name}
>
	{#if isButton}
		<button type="button" aria-describedby={canMove ? `${id}-moves` : undefined} aria-label={name} class="main" onclick={event => onclick?.(event)} onkeydown={keydown}>
			{@render text()}
		</button>
		{#if canMove}<span id="{id}-moves" hidden>{getTexts().spaceMoves}</span>{/if}
	{:else}
		<span class="main">{@render text()}</span>
		{#if note}<span class="hidden">, {note}</span>{/if}
	{/if}

	{#if onremove}
		<button type="button" aria-label="{getTexts().remove}: {label}" class="remove" data-remove onclick={onremove} tabindex="-1"><Icon name="close" size={16}/></button>
	{/if}
</span>

<style>
	/* It gives way when there are many in its day. */
	.item {
		position: relative;
		display: flex;
		flex: 0 1 24px;
		min-width: 0;
		min-height: 13px;
		border-radius: 3px;
		color: var(--ink);
		font-family: var(--ui-font);
		font-size: 13px;
		font-weight: 600;
		line-height: 1;
	}

	/* Outside of a grid */
	.item.isSample {
		display: inline-flex;
		flex: none;
		height: 20px;
	}

	/* Any other lets a click through to its day. */
	.isButton {
		pointer-events: auto;
	}

	.main {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		box-sizing: border-box;
		display: flex;
		flex: 1;
		align-items: center;
		min-width: 0;
		padding: 0 6px;
		border: 0;
		border-radius: inherit;
		background: none;
		color: inherit;
		font: inherit;
		text-align: left;
		touch-action: manipulation;
		-webkit-touch-callout: none;
		-webkit-user-select: none;
		user-select: none;
	}

	button.main {
		cursor: pointer;
	}

	.label {
		min-width: 0;
		overflow: hidden;
		line-height: 1.25;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	/*
	 * One line high. Where both stand in it the label takes all of the room, and nothing is left for the short one. A label that does not fit goes to the
	 * next line, which is cut off, and the short one has the first for itself.
	 */
	.texts {
		display: flex;
		flex: 1;
		flex-wrap: wrap;
		min-width: 0;
		height: 1.25em;
		overflow: hidden;
	}

	.texts > .label {
		flex: 1000000 0 auto;
	}

	.texts > .short {
		flex: 1 1 0;
	}

	.filled {
		background-color: var(--fill);
		color: var(--on);
	}

	.light {
		background-color: var(--tint);
	}

	.outline {
		box-shadow: inset 0 0 0 1px var(--line);
	}

	/* Inside: beside it the day cuts off. */
	.main:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: -2px;
	}

	/* A click there is not one on the name. */
	.remove {
		-webkit-appearance: none;
		appearance: none;
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		display: none;
		align-items: center;
		justify-content: center;
		width: 24px;
		padding: 0;
		border: 0;
		border-radius: inherit;
		background-color: var(--ui-gray-fill);
		color: var(--ui-gray-on);
		cursor: pointer;
	}

	.isLifted {
		opacity: .35;
	}

	.isComing {
		visibility: hidden;
	}

	.hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	@media (hover: hover) {
		button.main:hover {
			background-image: linear-gradient(var(--ui-press), var(--ui-press));
		}

		.canMove > button.main {
			cursor: grab;
		}

		.item:hover > .remove {
			display: flex;
		}

		.remove:hover {
			background-color: var(--ui-red-fill);
			color: var(--ui-red-on);
		}
	}

	@media (pointer: coarse) and (max-width: 600px) {
		.item {
			flex-basis: 22px;
			min-height: 12px;
			font-size: 11px;
			letter-spacing: -.15px;
		}

		.main {
			padding: 0 2px;
		}

		/* It is cut off where the room ends: three dots would take that of two letters. */
		.label {
			text-overflow: clip;
		}

		.short + .label {
			display: none;
		}

		/* The last of a day also answers below it, where a thumb lands. */
		.item:last-child > button.main::after {
			content: '';
			position: absolute;
			top: 0;
			right: 0;
			bottom: -10px;
			left: 0;
		}
	}
</style>

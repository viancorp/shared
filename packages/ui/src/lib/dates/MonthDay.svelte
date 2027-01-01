<!-- A day of a `MonthGrid`. All of it is a button, and what is in it lies on that. Not exported. -->
<script lang="ts" module>
	/** How a day looks, and what is to be known about it */
	export interface MonthDayState {
		/** Closed, for whatever reason. It can still be clicked, and take what is moved. */
		hatched?: boolean;
		/** Something needs a look: a sign and an orange frame */
		warning?: boolean;
		/** Chosen by the user: an accent frame */
		chosen?: boolean;
		/** Over, for example */
		faded?: boolean;
		/** Why, for a mouse that rests on it and for screen readers: "Closed: Christmas" */
		note?: string;
	}
</script>

<script lang="ts">
	import type {Snippet} from 'svelte';
	import Icon from '../icons/Icon.svelte';
	import {dayNumber} from './calendar.js';
	import {getMoves, setDay} from './month-moves.svelte.js';

	interface Props {
		date: Date;
		/** The whole day, to be read aloud */
		label: string;
		look?: MonthDayState;
		isOutside: boolean;
		isToday: boolean;
		/** Tab leads to it */
		isCursor: boolean;
		/** A plus shows under the mouse. */
		adds: boolean;
		/** Widths of what stands for items while they load, in percent */
		loading?: readonly number[];
		onselect?: (button: HTMLButtonElement) => void;
		children?: Snippet;
	}

	let {date, label, look = {}, isOutside, isToday, isCursor, adds, loading, onselect, children}: Props = $props();

	const id = $props.id();
	const moves = getMoves()!;
	setDay(() => date);

	/** What it says to what is carried */
	const answer = $derived(moves.carried && !moves.isLeaving ? moves.answer(date) : undefined);
	const isOver = $derived(Boolean(answer?.isPossible && moves.over && dayNumber(moves.over) === dayNumber(date)));
	const isAgainst = $derived(isOver && answer!.warnings.length > 0);
</script>

{#snippet number()}
	<span class="number">
		{date.getDate()}
		{#if look.warning}<Icon name="warning" size={16}/>{/if}
		{#if adds}<span class="plus"><Icon name="plus" size={18}/></span>{/if}
	</span>
{/snippet}

<div
	aria-current={isToday ? 'date' : undefined}
	aria-selected={look.chosen}
	class={['day', {hatched: look.hatched, warning: look.warning, chosen: look.chosen, faded: look.faded}, {isOutside, isToday, isTarget: answer?.isPossible, isRefused: answer && !answer.isPossible, isOver, isAgainst, opens: onselect}]}
	data-day={dayNumber(date)}
	role="gridcell"
	title={look.note}
>
	{#if onselect}
		<button
			type="button"
			aria-describedby="{id}-items"
			aria-label={look.note ? `${label}, ${look.note}` : label}
			data-press="around"
			onclick={event => onselect(event.currentTarget)}
			tabindex={isCursor ? 0 : -1}
		>
			{@render number()}
		</button>
	{:else}
		{@render number()}
	{/if}

	<div id="{id}-items" class="items">
		{#if loading}
			{#each loading as width, i (i)}<span aria-hidden="true" class="loading" style:width="{width}%"></span>{/each}
		{:else}
			{@render children?.()}

			{#each moves.copiesFor(date) as {carried, hasLanded} (carried)}
				<span aria-hidden="true" class={['copy', {hasLanded}]} inert {@attach element => element.append(carried.copy)}></span>
			{/each}
		{/if}
	</div>
</div>

<style>
	.day {
		--edge: transparent;
		position: relative;
		box-sizing: border-box;
		display: flex;
		flex: 1 1 0;
		flex-direction: column;
		min-width: 0;
		padding: var(--day-padding);
		border-radius: var(--ui-radius-nested);
		background-color: var(--ui-surface);
		box-shadow: inset 0 0 0 1px var(--edge);
	}

	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		display: flex;
		align-items: flex-start;
		padding: var(--day-padding);
		border: 0;
		border-radius: inherit;
		background: none;
		cursor: pointer;
		font: inherit;
		touch-action: manipulation;
		-webkit-touch-callout: none;
		-webkit-user-select: none;
		user-select: none;
	}

	/* The first line is free for the number of the button. */
	button + .items {
		margin-top: var(--number);
	}

	.number {
		display: flex;
		flex: none;
		align-items: center;
		gap: 4px;
		width: 100%;
		height: var(--number);
		padding: 0 2px;
		box-sizing: border-box;
		color: var(--ui-text-strong);
		font-size: var(--number-size);
		font-weight: 600;
		line-height: 1;
	}

	.number > :global(svg) {
		color: var(--ui-orange-line);
	}

	.plus {
		display: none;
		margin-left: auto;
		color: var(--ui-text-dimmed);
	}

	/* What is no button lets a click through. */
	.items {
		position: relative;
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: var(--line-gap);
		min-height: 0;
		overflow: hidden;
		border-radius: 3px;
		pointer-events: none;
	}

	.items :global(button) {
		pointer-events: auto;
	}

	.faded {
		opacity: .5;
	}

	.isOutside {
		opacity: .35;
	}

	.hatched {
		--edge: var(--ui-field-border);
		background-color: transparent;
		background-image: var(--ui-hatch);
	}

	.hatched .number {
		color: var(--ui-text-dimmed);
	}

	.isToday {
		box-shadow: inset 0 0 0 1px var(--ui-gray-5);
	}

	.warning {
		box-shadow: inset 0 0 0 2px var(--ui-day-warning);
	}

	.chosen {
		box-shadow: inset 0 0 0 2px var(--ui-accent-line);
	}

	button:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 1px;
	}

	@media (hover: hover) {
		.opens:hover {
			background-color: var(--ui-hover);
		}

		.opens:hover .plus {
			display: flex;
		}
	}

	/* While something is carried: the days that take it light up, the others step back. */
	.isRefused {
		opacity: .35;
	}

	.day.isTarget {
		box-shadow: inset 0 0 0 1px var(--ui-accent-line);
	}

	.isTarget .number {
		color: var(--ui-text-strong);
	}

	.day.isOver {
		background-color: var(--ui-accent-tint);
		box-shadow: inset 0 0 0 2px var(--ui-accent-line);
		opacity: 1;
	}

	.day.isAgainst {
		background-color: var(--ui-yellow-tint);
		box-shadow: inset 0 0 0 2px var(--ui-day-warning);
	}

	/* An item in a place where the app does not have it yet. It breathes when that takes a while. */
	.copy {
		display: flex;
		flex: 0 1 24px;
		flex-direction: column;
		min-height: 13px;
		visibility: hidden;
	}

	.copy > :global(*) {
		flex: 1;
	}

	.hasLanded {
		visibility: visible;
		animation: breathe 1.8s ease-in-out .3s infinite;
	}

	.loading {
		flex: 0 1 24px;
		min-height: 13px;
		border-radius: 3px;
		background-color: var(--ui-skeleton);
		animation: appear .25s ease-out .2s backwards, breathe 1.8s ease-in-out .5s infinite;
	}

	@keyframes appear {
		from {
			opacity: 0;
		}
	}

	@keyframes breathe {
		50% {
			opacity: .45;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hasLanded,
		.loading {
			animation: none;
		}
	}

	@media (pointer: coarse) and (max-width: 600px) {
		.number {
			gap: 2px;
		}

		.copy,
		.loading {
			flex-basis: 22px;
			min-height: 12px;
		}

		.plus {
			display: none;
		}
	}
</style>

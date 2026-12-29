<!-- Rows in an order that the user sets: one place up or down, or to a place by its number. Nothing has to be dragged. -->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLOlAttributes} from 'svelte/elements';
	import type {SpacingProps} from '../style.js';

	export interface OrderedListProps<Item> extends Omit<HTMLOlAttributes, 'children'>, SpacingProps {
		items: readonly Item[];
		/** Tells the rows apart. It does not change with the order. */
		getKey: (item: Item) => string | number;
		/** What the row is about, for screen readers */
		getLabel: (item: Item) => string;
		/** From one index to another. The rows move when `items` does. */
		onmove: (from: number, to: number) => void;
		/** What is in a row, beside its place and its arrows */
		children: Snippet<[Item]>;
	}
</script>

<script lang="ts" generics="Item">
	import {flip} from 'svelte/animate';
	import {prefersReducedMotion} from 'svelte/motion';
	import Icon from '../icons/Icon.svelte';
	import {modals} from '../modals/modals.js';
	import {styles, takeSpacing} from '../style.js';
	import {getTexts} from '../texts.svelte.js';

	type Step = -1 | 1;
	type ButtonClick = MouseEvent & {currentTarget: HTMLButtonElement};

	interface Moved {
		key: string | number;
		/** The one in this row that was used */
		button: HTMLButtonElement;
	}

	let {items, getKey, getLabel, onmove, children, class: className, style, ...props}: OrderedListProps<Item> = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	/** The last row that was moved */
	let moved = $state.raw<Moved>();
	let isOnItsWay = false;

	/** Clicks at one spot that belong together */
	const NEAR_PX = 25;
	const SOON_MS = 1000;
	let lastClick: {event: MouseEvent, step: Step} | undefined;

	const indexOf = (key: Moved['key']) => items.findIndex(item => getKey(item) === key);

	function move(row: Moved, to: number) {
		const from = indexOf(row.key);
		const place = Math.min(Math.max(to, 0), items.length - 1);

		moved = row;
		if (from < 0 || place === from) return;

		isOnItsWay = true;
		onmove(from, place);
	}

	/** A row moves away from under the finger, and another one takes its place. The next clicks there, soon after, are still meant for the first. */
	function isSameRow(event: MouseEvent, step: Step): boolean {
		// With the keyboard the focus goes along.
		if (!lastClick || lastClick.step !== step || event.detail === 0) return false;

		const {clientX, clientY, timeStamp} = lastClick.event;

		return Math.hypot(event.clientX - clientX, event.clientY - clientY) < NEAR_PX && event.timeStamp - timeStamp < SOON_MS;
	}

	function moveBy(step: Step, event: ButtonClick, key: Moved['key']) {
		const row = isSameRow(event, step) && moved || {key, button: event.currentTarget};

		lastClick = {event, step};
		move(row, indexOf(row.key) + step);
	}

	async function askPlace(event: ButtonClick, key: Moved['key'], place: number) {
		const row = {key, button: event.currentTarget};
		const wanted = await modals.prompt(getTexts().place, {initialValue: place, isNumber: true});

		if (wanted !== undefined) move(row, Math.round(wanted) - 1);
	}

	/** The row is in its new place: it stays in view, and the focus on it. */
	$effect(() => {
		void items;
		if (!isOnItsWay || !moved) return;

		isOnItsWay = false;

		const row = moved.button.closest('li');
		// At the end of the list its arrow does nothing any more.
		const button = moved.button.disabled ? row?.querySelector('button') : moved.button;

		button?.focus({preventScroll: true});
		row?.scrollIntoView({block: 'nearest'});
	});
</script>

{#snippet arrow(step: Step, key: Moved['key'], label: string, disabled: boolean)}
	<button type="button" aria-label="{step < 0 ? getTexts().moveUp : getTexts().moveDown}: {label}" class="arrow" {disabled} onclick={event => moveBy(step, event, key)}>
		<Icon name={step < 0 ? 'chevronUp' : 'chevronDown'} size={22}/>
	</button>
{/snippet}

<ol {...rest} class={['list', className]} style={styles(spacing, style)}>
	{#each items as item, index (getKey(item))}
		{const key = $derived(getKey(item))}
		{const label = $derived(getLabel(item))}

		<li class={{isMoved: moved?.key === key}} animate:flip={{duration: prefersReducedMotion.current ? 0 : 150}}>
			<div class="place">
				<button type="button" aria-label="{getTexts().place} {index + 1}: {label}" onclick={event => askPlace(event, key, index + 1)}>{index + 1}</button>

				<div>
					{@render arrow(-1, key, label, index === 0)}
					{@render arrow(1, key, label, index === items.length - 1)}
				</div>
			</div>

			<div class="content">
				{@render children(item)}
			</div>
		</li>
	{/each}
</ol>

<style>
	.list {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin: 0;
		padding: 0;
		color: var(--ui-text);
		font-family: var(--ui-font);
		list-style: none;
	}

	li {
		box-sizing: border-box;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		padding: 4px 12px 4px 4px;
		border-left: 3px solid transparent;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-surface);
		/* The app may have a bar at the top that stays. */
		scroll-margin: 100px 0 20px;
	}

	.isMoved {
		border-left-color: var(--ui-accent-solid);
	}

	.place {
		flex: none;
		display: flex;
		align-items: center;
		margin-right: 12px;
	}

	/* Below the arrows where it has no room beside them */
	.content {
		flex: 1 1 160px;
		min-width: 0;
	}

	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		padding: 0;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background: none;
		color: var(--ui-text-dimmed);
		cursor: pointer;
		font: inherit;
		font-variant-numeric: tabular-nums;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.arrow {
		color: var(--ui-text);
	}

	button:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: -2px;
	}

	.arrow:disabled {
		cursor: default;
		opacity: .25;
	}

	@media (hover: hover) {
		button:not(:disabled):hover {
			background-color: var(--ui-hover);
		}
	}
</style>

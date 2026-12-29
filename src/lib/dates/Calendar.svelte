<!--
	One month, with buttons to the others. Arrow keys go from day to day, Page up and down from month to month.
	Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md.
-->
<script lang="ts" module>
	import type {BoxProps} from '../style.js';

	/** Which days there are to choose from */
	export interface CalendarLimits {
		/** First and last day that can be chosen */
		min?: Date | null;
		max?: Date | null;
		/** Days that stand out, but can be chosen */
		marked?: (date: Date) => boolean;
		/** Language of the names. The page's own if not given. */
		locale?: string;
	}

	export interface CalendarProps extends CalendarLimits, Omit<BoxProps, 'onchange' | 'children' | 'autofocus'> {
		value?: Date | null;
		/** First and last day of a period. It may still have no end. */
		range?: [Date | null, Date | null];
		onchange?: (date: Date) => void;
		/** Puts the cursor on the chosen day */
		autofocus?: boolean;
	}
</script>

<script lang="ts">
	import {tick} from 'svelte';
	import ActionIcon from '../buttons/ActionIcon.svelte';
	import Icon from '../icons/Icon.svelte';
	import {pageLanguage} from '../language.js';
	import Group from '../layout/Group.svelte';
	import {styles, takeSpacing} from '../style.js';
	import Title from '../text/Title.svelte';
	import {getTexts} from '../texts.svelte.js';
	import {addDays, addMonths, dayNumber, monthWeeks, startOfMonth} from './calendar.js';

	let {
		value = $bindable(), range = [null, null], onchange, min, max, marked, locale = pageLanguage(), autofocus = false,
		class: className, style, ...props
	}: CalendarProps = $props();

	let table: HTMLTableElement;

	const {spacing, rest} = $derived(takeSpacing(props));

	/** The day Tab leads to. Its month is the one on screen. */
	// svelte-ignore state_referenced_locally
	let cursor = $state.raw(within(value ?? range[0] ?? new Date()));

	const texts = $derived(getTexts());
	const weeks = $derived(monthWeeks(cursor));
	const month = $derived(cursor.getMonth());
	const [from, to] = $derived(range.map(date => date ? dayNumber(date) : null));

	const monthName = $derived(new Intl.DateTimeFormat(locale, {month: 'long', year: 'numeric'}));
	const weekdayName = $derived(new Intl.DateTimeFormat(locale, {weekday: 'short'}));
	const fullName = $derived(new Intl.DateTimeFormat(locale, {dateStyle: 'full'}));

	const hasPrevious = $derived(isAllowed(addDays(startOfMonth(cursor), -1)));
	const hasNext = $derived(isAllowed(startOfMonth(addMonths(cursor, 1))));

	function isAllowed(date: Date): boolean {
		return !(min && dayNumber(date) < dayNumber(min)) && !(max && dayNumber(date) > dayNumber(max));
	}

	function within(date: Date): Date {
		if (min && dayNumber(date) < dayNumber(min)) return min;
		if (max && dayNumber(date) > dayNumber(max)) return max;
		return date;
	}

	function isCursor(date: Date): boolean {
		return dayNumber(date) === dayNumber(cursor);
	}

	function isSelected(date: Date): boolean {
		const day = dayNumber(date);

		return day === from || day === to || Boolean(value && day === dayNumber(value));
	}

	function isInRange(date: Date): boolean {
		return from !== null && to !== null && dayNumber(date) >= from && dayNumber(date) <= to;
	}

	function choose(date: Date) {
		value = date;
		onchange?.(date);
	}

	const steps: Record<string, (date: Date) => Date> = {
		ArrowLeft: date => addDays(date, -1),
		ArrowRight: date => addDays(date, 1),
		ArrowUp: date => addDays(date, -7),
		ArrowDown: date => addDays(date, 7),
		PageUp: date => addMonths(date, -1),
		PageDown: date => addMonths(date, 1),
	};

	async function keydown(event: KeyboardEvent) {
		const step = steps[event.key];
		if (!step) return;

		event.preventDefault();
		event.stopPropagation();

		cursor = within(step(cursor));

		await tick();
		table.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
	}
</script>

<div {...rest} class={['calendar', className]} style={styles(spacing, style)}>
	<Group noWrap position="apart">
		<ActionIcon
			disabled={!hasPrevious}
			label={texts.previousMonth}
			onclick={() => cursor = within(addMonths(cursor, -1))}
			size="xl"
			style={hasPrevious ? '' : 'visibility: hidden'}
			variant="subtle"
		>
			<Icon name="chevronLeft"/>
		</ActionIcon>

		<Title order={4} aria-live="polite" style="text-transform: capitalize">{monthName.format(cursor)}</Title>

		<ActionIcon
			disabled={!hasNext}
			label={texts.nextMonth}
			onclick={() => cursor = within(addMonths(cursor, 1))}
			size="xl"
			style={hasNext ? '' : 'visibility: hidden'}
			variant="subtle"
		>
			<Icon name="chevronRight"/>
		</ActionIcon>
	</Group>

	<table bind:this={table}>
		<thead>
			<tr>
				{#each weeks[0] as day (day.getDay())}
					<th scope="col">{weekdayName.format(day)}</th>
				{/each}
			</tr>
		</thead>

		<!-- The keys reach it from the buttons inside. -->
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<tbody onkeydown={keydown}>
			{#each weeks as week, index (index)}
				<tr>
					{#each week as day (dayNumber(day))}
						<td>
							<!-- Opened by someone who wants to pick a day. -->
							<!-- svelte-ignore a11y_autofocus -->
							<button
								type="button"
								aria-label={fullName.format(day)}
								aria-pressed={isSelected(day)}
								autofocus={autofocus && isCursor(day)}
								class={{
									isOutside: day.getMonth() !== month,
									isMarked: marked?.(day),
									isInRange: isInRange(day),
									isFirst: dayNumber(day) === from,
									isLast: dayNumber(day) === to,
									isSelected: isSelected(day),
								}}
								disabled={!isAllowed(day)}
								onclick={() => choose(day)}
								tabindex={isCursor(day) ? 0 : -1}
							>
								{day.getDate()}
							</button>
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.calendar {
		display: flex;
		flex-direction: column;
		gap: 8px;
		width: 322px;
		max-width: 100%;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		table-layout: fixed;
		color: var(--ui-text);
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-md);
	}

	th {
		padding: 0 0 5px;
		color: var(--ui-text-dimmed);
		font-weight: 400;
		line-height: 1;
		text-align: center;
		text-transform: capitalize;
	}

	td {
		padding: 1px 0 0;
	}

	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		display: block;
		width: 100%;
		height: 46px;
		padding: 0;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background-color: transparent;
		color: inherit;
		cursor: pointer;
		font-family: inherit;
		font-size: inherit;
		font-variant-numeric: tabular-nums;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	@media (hover: hover) {
		button:hover {
			background-color: var(--ui-hover);
		}
	}

	button:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 1px;
	}

	.isOutside,
	button:disabled {
		color: var(--ui-text-faint);
	}

	button:disabled {
		pointer-events: none;
	}

	.isMarked {
		background-color: var(--ui-day-marked);
	}

	.isMarked.isOutside {
		color: var(--ui-text-dimmed);
	}

	.isInRange {
		border-radius: 0;
		background-color: var(--ui-accent-tint);
	}

	.isFirst {
		border-top-left-radius: var(--ui-radius-sm);
		border-bottom-left-radius: var(--ui-radius-sm);
	}

	.isLast {
		border-top-right-radius: var(--ui-radius-sm);
		border-bottom-right-radius: var(--ui-radius-sm);
	}

	button.isSelected {
		background-color: var(--ui-accent-fill);
		color: var(--ui-accent-on);
	}
</style>

<!--
	The day or the month a page is about: arrows to the one before and the next, and the calendar behind the day itself. The arrow keys do the same.
	Something that is dragged from a `MonthGrid` turns the month when it is held at an arrow.
-->
<script lang="ts" module>
	import type {BoxProps} from '../style.js';
	import type {CalendarLimits} from './Calendar.svelte';

	export interface DateSwitchProps extends CalendarLimits, Omit<BoxProps, 'onchange' | 'children'> {
		/** The day that is shown */
		value: Date;
		/** The new day, at midnight */
		onchange?: (date: Date) => void;
		/** What it goes through. A month is its first day. */
		unit?: 'day' | 'month';
		/** How the day is written. 31/12/26 or what the language makes of it, if not given, and a month as "December 2026". */
		format?: (date: Date) => string;
	}
</script>

<script lang="ts">
	import Button from '../buttons/Button.svelte';
	import Icon from '../icons/Icon.svelte';
	import {hotkeys} from '../keys/hotkeys.js';
	import {styles, takeSpacing} from '../style.js';
	import {getTexts} from '../texts.svelte.js';
	import {addDays, addMonths, dayNumber, monthNumber, startOfMonth} from './calendar.js';
	import DatePicker from './DatePicker.svelte';

	let {
		value = $bindable(), onchange, unit = 'day', min, max, marked, underlined, locale, format,
		class: className, style, ...props
	}: DateSwitchProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	const isMonth = $derived(unit === 'month');
	const number = $derived(isMonth ? monthNumber : dayNumber);

	const isFirst = $derived(Boolean(min && number(value) <= number(min)));
	const isLast = $derived(Boolean(max && number(value) >= number(max)));

	function set(date: Date) {
		value = date;
		onchange?.(date);
	}

	const go = (steps: number) => set(isMonth ? addMonths(startOfMonth(value), steps) : addDays(value, steps));

	hotkeys([
		['ArrowLeft', () => isFirst || go(-1)],
		['ArrowRight', () => isLast || go(1)],
	]);
</script>

<div {...rest} class={['switch', className]} style={styles(spacing, style)}>
	<Button
		aria-label={isMonth ? getTexts().previousMonth : getTexts().previousDay}
		color="gray"
		data-press-held={isMonth || undefined}
		disabled={isFirst}
		onclick={() => go(-1)}
	>
		<Icon name="chevronLeft"/>
	</Button>

	<div class="day">
		<DatePicker {format} {locale} {marked} {max} {min} mode="title" onchange={set} size="lg" style="width: 100%; height: 100%" {underlined} {unit} {value}/>
	</div>

	<Button
		aria-label={isMonth ? getTexts().nextMonth : getTexts().nextDay}
		color="gray"
		data-press-held={isMonth || undefined}
		disabled={isLast}
		onclick={() => go(1)}
	>
		<Icon name="chevronRight"/>
	</Button>
</div>

<style>
	/* As wide with every name: the arrows stay under the finger. */
	.switch {
		display: flex;
		box-sizing: border-box;
		width: 100%;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-surface);
	}

	@media not all and (pointer: coarse) and (max-width: 600px) {
		.switch {
			max-width: 340px;
		}
	}

	/* All of the room between the arrows opens the calendar. */
	.day {
		flex: 1;
		min-width: 0;
	}

	@media (hover: hover) {
		.day > :global(button:hover) {
			background-color: var(--ui-hover);
		}
	}

	/* What is dragged is held there. */
	.switch :global([data-held]) {
		background-color: var(--ui-accent-fill);
	}
</style>

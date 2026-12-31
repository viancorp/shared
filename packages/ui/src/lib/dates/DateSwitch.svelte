<!-- The day a page is about: arrows to the one before and the next, and the calendar behind the day itself. The arrow keys do the same. -->
<script lang="ts" module>
	import type {CalendarLimits} from './Calendar.svelte';

	export interface DateSwitchProps extends CalendarLimits {
		value: Date;
		onchange?: (date: Date) => void;
		/** How the day is written. 31/12/26 or what the language makes of it, if not given. */
		format?: (date: Date) => string;
	}
</script>

<script lang="ts">
	import Button from '../buttons/Button.svelte';
	import Icon from '../icons/Icon.svelte';
	import {hotkeys} from '../keys/hotkeys.js';
	import {getTexts} from '../texts.svelte.js';
	import {addDays, dayNumber} from './calendar.js';
	import DatePicker from './DatePicker.svelte';

	let {value = $bindable(), onchange, min, max, ...rest}: DateSwitchProps = $props();

	const isFirst = $derived(Boolean(min && dayNumber(value) <= dayNumber(min)));
	const isLast = $derived(Boolean(max && dayNumber(value) >= dayNumber(max)));

	function set(date: Date) {
		value = date;
		onchange?.(date);
	}

	hotkeys([
		['ArrowLeft', () => isFirst || set(addDays(value, -1))],
		['ArrowRight', () => isLast || set(addDays(value, 1))],
	]);
</script>

<div class="switch">
	<Button aria-label={getTexts().previousDay} color="gray" disabled={isFirst} onclick={() => set(addDays(value, -1))}>
		<Icon name="chevronLeft"/>
	</Button>

	<div class="day">
		<DatePicker {...rest} {max} {min} mode="title" onchange={set} size="lg" style="width: 100%; height: 100%" {value}/>
	</div>

	<Button aria-label={getTexts().nextDay} color="gray" disabled={isLast} onclick={() => set(addDays(value, 1))}>
		<Icon name="chevronRight"/>
	</Button>
</div>

<style>
	.switch {
		display: flex;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-surface);
	}

	/* All of the room between the arrows opens the calendar. */
	.day {
		flex: 1;
		min-width: 0;
	}
</style>

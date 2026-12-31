<!-- What `pickPeriod` opens: a click for the first day, one for the last. It closes with both. Not exported. -->
<script lang="ts">
	import type {WindowProps} from '../modals/modals.js';
	import Calendar, {type CalendarLimits} from './Calendar.svelte';
	import {nextPeriod} from './calendar.js';

	interface Props extends CalendarLimits, WindowProps<[Date, Date]> {}

	let {close, modalID: _, ...rest}: Props = $props();

	let from = $state.raw<Date | null>(null);

	function choose(date: Date) {
		const [first, last] = nextPeriod([from, null], date);

		if (last) close([first, last]);
		else from = first;
	}
</script>

<Calendar {...rest} onchange={choose} range={[from, null]}/>

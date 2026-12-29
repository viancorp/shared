<!-- What `pickPeriod` opens: a click for the first day, one for the last. It closes with both. Not exported. -->
<script lang="ts">
	import type {WindowProps} from '../modals/modals.js';
	import Calendar, {type CalendarLimits} from './Calendar.svelte';

	interface Props extends CalendarLimits, WindowProps<[Date, Date]> {}

	let {close, modalID: _, min, ...rest}: Props = $props();

	let from = $state.raw<Date | null>(null);

	function choose(date: Date) {
		if (from) close([from, date]);
		else from = date;
	}
</script>

<Calendar {...rest} min={from ?? min} onchange={choose} range={[from, null]}/>

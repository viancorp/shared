<!-- The days of a month in the calendar. Not exported. -->
<script lang="ts">
	import {dayNumber, monthWeeks} from './calendar.js';
	import CalendarCell, {type CellState} from './CalendarCell.svelte';

	interface Props {
		/** Any day of it */
		month: Date;
		cell: (date: Date) => CellState;
		marked?: (date: Date) => boolean;
		underlined?: (date: Date) => boolean;
		locale?: string;
		autofocus: boolean;
	}

	let {month, cell, marked, underlined, locale, autofocus}: Props = $props();

	const weeks = $derived(monthWeeks(month));

	const weekdayName = $derived(new Intl.DateTimeFormat(locale, {weekday: 'short'}));
	const fullName = $derived(new Intl.DateTimeFormat(locale, {dateStyle: 'full'}));
</script>

<table>
	<thead>
		<tr>
			{#each weeks[0] as day (day.getDay())}
				<th scope="col">{weekdayName.format(day)}</th>
			{/each}
		</tr>
	</thead>

	<tbody>
		{#each weeks as week, index (index)}
			<tr>
				{#each week as day (dayNumber(day))}
					<td>
						<CalendarCell
							{...cell(day)}
							{autofocus}
							aria-label={fullName.format(day)}
							isMarked={marked?.(day)}
							isUnderlined={underlined?.(day)}
							isOutside={day.getMonth() !== month.getMonth()}
						>
							{day.getDate()}
						</CalendarCell>
					</td>
				{/each}
			</tr>
		{/each}
	</tbody>
</table>

<style>
	table {
		width: 100%;
		border-collapse: collapse;
		table-layout: fixed;
		color: inherit;
		font-size: inherit;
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
</style>

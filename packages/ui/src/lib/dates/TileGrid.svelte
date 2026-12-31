<!-- Twelve months or years in the calendar, in place of the days. Not exported. -->
<script lang="ts">
	import {hotkeys} from '../keys/hotkeys.js';
	import CalendarCell, {type CellState} from './CalendarCell.svelte';

	interface Props {
		dates: Date[];
		/** What stands on a tile, and its name for screen readers */
		text: (date: Date) => string;
		label: (date: Date) => string;
		cell: (date: Date) => CellState;
		/** Escape: back to what is below. The window around it closes with the next one. */
		onback?: () => void;
		autofocus: boolean;
	}

	let {dates, text, label, cell, onback, autofocus}: Props = $props();

	// It stays what it is for as long as it is there.
	// svelte-ignore state_referenced_locally
	if (onback) hotkeys([['Escape', () => onback?.()]]);
</script>

<div>
	{#each dates as date (date.getTime())}
		<CalendarCell {...cell(date)} {autofocus} aria-label={label(date)}>{text(date)}</CalendarCell>
	{/each}
</div>

<style>
	div {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		grid-auto-rows: 1fr;
		height: 303px; /* as the weekdays and six weeks */
	}
</style>

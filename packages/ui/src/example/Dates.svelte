<script lang="ts">
	import {Button, Calendar, Code, DatePicker, DateSwitch, Group, MonthGrid, nextPeriod, pickPeriod} from '../lib/index.js';
	import Example from './Example.svelte';
	import Section from './Section.svelte';

	const start = new Date(2026, 11, 17);

	let month = $state(new Date(2027, 0, 1));
	let day = $state<Date | null>(start);
	let period = $state<[Date, Date]>();
	let range = $state.raw<[Date | null, Date | null]>([start, new Date(2026, 11, 22)]);

	const isWednesday = (date: Date) => date.getDay() === 3;
	const longDate = new Intl.DateTimeFormat('en', {dateStyle: 'full'});

	/** Moved with the mouse, a finger that is held, or the keys. No day takes Miles on a Wednesday. */
	let records = $state([{name: 'Miles', day: 12}, {name: 'Bill', day: 12}, {name: 'John', day: 20}]);

	async function askPeriod() {
		period = await pickPeriod() ?? period;
	}
</script>

<Section title="Dates">
	<Example name="DatePicker">
		<Group align="end">
			<DatePicker bind:value={day} label="Day" marked={isWednesday}/>
			<DatePicker bind:value={day} size="xs"/>
			<DatePicker bind:value={day} format={date => date.getFullYear() + ''} label="May be empty" nullable style="width: 8em"/>
			<DatePicker disabled label="Disabled" value={day}/>
		</Group>

		<DatePicker bind:value={day} format={longDate.format} mode="title" size="lg"/>
	</Example>

	<Example name="pickPeriod">
		<Group>
			<Button onclick={askPeriod}>Choose a period</Button>
			<Code>{period?.map(date => date.toDateString()).join(' to ')}</Code>
		</Group>
	</Example>

	<Example name="Calendar: chosen, marked and underlined days, a period, first and last day, another language">
		<Group align="start" spacing={40}>
			<Calendar marked={isWednesday} underlined={date => date.getDay() === 5} value={start}/>
			<Calendar
				locale="it"
				max={new Date(2027, 0, 20)}
				min={new Date(2026, 11, 8)}
				onchange={date => range = nextPeriod(range, date)}
				{range}
			/>
		</Group>
	</Example>

	<Example name="Months, with arrows">
		<DateSwitch bind:value={month} max={new Date(2027, 2, 31)} unit="month"/>
		<Code role="status">{month.toDateString()}</Code>
	</Example>

	<Example name="MonthGrid: states of a day, items that can be moved. A whole page of it is at /places?page=month">
		<MonthGrid
			bind:month
			checkMove={(name, to) => name === 'Miles' && isWednesday(to) ? false : to.getDay() === 0 ? 'Closed on Sundays' : true}
			getState={date => ({hatched: date.getDay() === 0, warning: date.getDate() === 7, faded: date.getDate() < 5, chosen: date.getDate() === 14})}
			onmove={(name, to) => { records = records.map(record => record.name === name ? {...record, day: to.getDate()} : record); }}
			today={new Date(2027, 0, 13)}
		>
			{#snippet day(date)}
				{#each records.filter(record => record.day === date.getDate() && date.getMonth() === month.getMonth()) as {name} (name)}
					<MonthGrid.Item key={name} label={name}/>
				{/each}
				{#if date.getDate() === 28}
					<MonthGrid.Item color="yellow" label="light" variant="light"/>
					<MonthGrid.Item color="accent" label="outline" variant="outline"/>
					<MonthGrid.Item color="red" label="subtle" variant="subtle"/>
				{/if}
			{/snippet}
		</MonthGrid>
	</Example>
</Section>

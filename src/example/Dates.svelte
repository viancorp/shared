<script lang="ts">
	import {Button, Calendar, Code, DatePicker, Group, pickPeriod} from '../lib/index.js';
	import Example from './Example.svelte';
	import Section from './Section.svelte';

	const start = new Date(2026, 11, 17);

	let day = $state<Date | null>(start);
	let period = $state<[Date, Date]>();

	const isWednesday = (date: Date) => date.getDay() === 3;
	const longDate = new Intl.DateTimeFormat('en', {dateStyle: 'full'});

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

	<Example name="Calendar: chosen, marked days, a period, first and last day, another language">
		<Group align="start" spacing={40}>
			<Calendar marked={isWednesday} value={start}/>
			<Calendar locale="it" max={new Date(2027, 0, 20)} min={new Date(2026, 11, 8)} range={[start, new Date(2026, 11, 22)]}/>
		</Group>
	</Example>
</Section>

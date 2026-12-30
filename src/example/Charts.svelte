<script lang="ts">
	import {BarList, ChartFrame, ColumnChart, SimpleGrid, Text} from '../lib/index.js';
	import Example from './Example.svelte';
	import Section from './Section.svelte';

	const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
	const played = [12, 18, null, 25, 31, 64, 48];
	const streamed = [30, 22, null, 28, 35, 20, 0];
	const lastWeek = [35, 38, 41, null, 60, 72, 55];

	const write = (value: number | null) => value === null ? '–' : `${value}`;

	// A season of days, as a shop with a stock has it
	const season = Array.from({length: 180}, (_, day) => new Date(2026, 3, 20 + day));
	const stock = season.map((_, day) => Math.round(90000 - day * 380 + 9000 * Math.sin(day / 9)));
	const sold = season.map((_, day) => Math.round(1500 + 1400 * Math.sin(day / 3) ** 2));
	const euros = (value: number) => `${value.toLocaleString('en')} €`;

	const songs = [
		{label: 'Blue Train', value: .82, before: .7, color: 'blue'},
		{label: 'Naima', value: .41, before: .55, color: 'yellow'},
		{label: 'So What', value: 1.12, before: .98, color: 'dark'},
		{label: 'Take Five', value: null, before: null, color: 'grape'},
	];

	let chosen = $state('Nothing');
	let year = $state(2026);
</script>

<Section title="Charts">
	<Example name="ChartFrame with a ColumnChart">
		<ChartFrame
			table={{
				columns: ['Day', 'Played', 'Streamed', 'Last week'],
				rows: weekdays.map((day, index) => [day, write(played[index]), write(streamed[index]), write(lastWeek[index])]),
				footer: ['Total', '198', '135', '301'],
			}}
			title="Songs a day"
		>
			<ColumnChart
				label="Songs a day"
				onselect={index => chosen = weekdays[index]}
				points={weekdays.map((label, index) => ({label, tick: label.slice(0, 3), note: index === 2 ? 'Closed' : undefined}))}
				series={[
					{name: 'Played', values: played},
					{name: 'Streamed', values: streamed},
					{name: 'Last week', values: lastWeek, kind: 'area'},
				]}
			/>
		</ChartFrame>
		<Text size="sm">{chosen}</Text>
	</Example>

	<Example name="ColumnChart with many points">
		<ColumnChart
			format={euros}
			height={220}
			label="Sales"
			points={season.map(day => ({
				label: day.toLocaleDateString('en', {weekday: 'short', day: 'numeric', month: 'long'}),
				tick: day.getDate() === 1 ? day.toLocaleDateString('en', {month: 'short'}) : undefined,
			}))}
			series={[{name: 'Sold', values: sold}]}
		/>
		<ColumnChart
			format={euros}
			height={160}
			label="Stock"
			points={season.map(day => ({label: day.toLocaleDateString('en', {day: 'numeric', month: 'long'})}))}
			series={[{name: 'Stock', values: stock, kind: 'area'}]}
		/>
	</Example>

	<Example name="ColumnChart with one that stands out">
		<ColumnChart height={140} label="One day" points={weekdays.map(label => ({label, tick: label}))} selected={5} series={[{name: 'Played', values: played, color: 'teal'}]}/>
	</Example>

	<SimpleGrid cols={2} spacing={40}>
		<Example name="BarList">
			<BarList format={value => `${Math.round(value * 100)}%`} headings={['2026', '2025']} items={songs} label="How often" max={1}/>
		</Example>

		<Example name="BarList to choose from">
			<BarList
				headings={['Songs']}
				items={[2024, 2025, 2026].map((one, index) => ({label: `${one}`, value: [310, 420, 180][index], muted: one !== year}))}
				label="Years"
				onselect={index => year = 2024 + index}
			/>
		</Example>
	</SimpleGrid>
</Section>

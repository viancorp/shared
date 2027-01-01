<!-- A month in which days are chosen. What can be done with them comes up at the bottom. -->
<script lang="ts">
	import {ActionBar, Badge, Button, Card, DateSwitch, MonthGrid, Stack, Text, Title} from '../../lib/index.js';
	import {daysOff, firstName, getState, isClosed, isSame, sameDay, TODAY} from './days-off.svelte.js';
	import Legend from './Legend.svelte';

	let {params}: {params: Record<string, string>} = $props();

	const ME = 'Mary Jackson';
	const date = new Intl.DateTimeFormat('en', {weekday: 'short', day: 'numeric', month: 'long'});

	let month = $state(TODAY);
	let chosen = $state.raw<Date[]>([]);

	const own = $derived(daysOff.all.filter(({person}) => person === ME).sort((a, b) => a.day.getTime() - b.day.getTime()));
	const isFree = (day: Date) => day > TODAY && !isClosed(day) && !own.some(off => isSame(off.day, day));

	/** Several free days, or one of any other kind */
	function choose(day: Date) {
		if (chosen.some(other => isSame(other, day))) chosen = chosen.filter(other => !isSame(other, day));
		else chosen = isFree(day) && chosen.every(isFree) ? [...chosen, day] : [day];
	}

	function ask() {
		chosen.forEach(day => daysOff.add({person: ME, day, status: 'asked'}));
		chosen = [];
	}
</script>

<Stack spacing="sm">
	<DateSwitch bind:value={month} unit="month"/>

	<MonthGrid
		bind:month
		getState={day => ({...getState(day), warning: false, chosen: chosen.some(other => isSame(other, day))})}
		loading={'loading' in params}
		onselect={choose}
		today={TODAY}
	>
		{#snippet day(date)}
			{#each daysOff.on(date) as {person, status} (person)}
				<MonthGrid.Item
					color={person === ME ? 'accent' : undefined}
					label={person === ME ? 'You' : person}
					note={status}
					short={person === ME ? 'You' : firstName(person)}
					variant={status === 'asked' ? 'outline' : 'filled'}
				/>
			{/each}
		{/snippet}
	</MonthGrid>

	<Legend/>

	<Card>
		<Title order={4}>My days</Title>
		{#each own as {day, status} (day.getTime())}<Text mt="sm">{date.format(day)}: {status}</Text>{/each}
		{#each {length: Number(params.more ?? 0)}, line (line)}<Text mt="sm">Line {line + 1}</Text>{/each}
	</Card>
</Stack>

{#if chosen.length}
	<ActionBar aria-label="Chosen days" onclose={() => chosen = []}>
		{#snippet title()}
			<Title order={4}>{chosen.map(day => date.format(day)).join(', ')}</Title>
			{#if isClosed(chosen[0])}<Badge color="gray">No days off</Badge>{/if}
		{/snippet}

		{#each chosen.flatMap(day => sameDay(daysOff.on(day).filter(({person}) => person !== ME))) as warning (warning)}<Text color="orange">{warning}</Text>{/each}
		{#if chosen.every(isFree)}<Button fullSize onclick={ask} size="lg">Ask for {chosen.length === 1 ? 'the day' : `${chosen.length} days`}</Button>{/if}
	</ActionBar>
{/if}

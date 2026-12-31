<!--
	A month with names in it that are moved from day to day, beside a list. On a phone the list is below it.
	`loading`; `slow=800`: the server takes so many milliseconds; `fails`: it says no.
-->
<script lang="ts">
	import {onMount} from 'svelte';
	import {Button, Card, DateSwitch, Grid, Group, Menu, MonthGrid, notifications, onPhone, Scrollable, Stack, Text, Title} from '../../lib/index.js';
	import {daysOff, firstName, getState, isClosed, isSame, CLOSED_NOTE, people, sameDay, TODAY, type DayOff} from './days-off.svelte.js';
	import Legend from './Legend.svelte';

	let {params}: {params: Record<string, string>} = $props();

	let month = $state(TODAY);
	/** What a menu stands beside: a day to add someone to, and a name */
	let adding = $state.raw<{element: HTMLElement, day: Date}>();
	let picked = $state.raw<{element: HTMLElement, off: DayOff}>();

	const date = new Intl.DateTimeFormat('en', {day: 'numeric', month: 'long'});
	const requests = $derived(daysOff.all.filter(({status}) => status === 'asked'));
	const free = $derived(adding ? people.filter(person => !daysOff.on(adding!.day).some(off => off.person === person)) : []);

	function checkMove(person: string, to: Date) {
		const others = daysOff.on(to);
		if (others.some(off => off.person === person)) return false;

		return [...sameDay(others), ...isClosed(to) ? [CLOSED_NOTE] : []];
	}

	async function move(person: string, to: Date, from: Date) {
		if ('slow' in params) await new Promise(resolve => setTimeout(resolve, Number(params.slow)));
		if ('fails' in params) {
			notifications.error('Not saved');
			return false;
		}

		daysOff.move(person, to, from);
		notifications.success(`Moved: ${person}, ${date.format(from)} → ${date.format(to)}`, {action: {label: 'Undo', onclick: () => daysOff.move(person, from, to)}});
		return true;
	}

	function remove({person, day}: DayOff) {
		daysOff.remove(person, day);
		notifications.success(`Removed: ${person}, ${date.format(day)}`, {action: {label: 'Undo', onclick: () => daysOff.add({person, day, status: 'approved'})}});
	}

	// What someone else does meanwhile
	onMount(() => {
		const change = (event: Event) => {
			const {person, day, add} = (event as CustomEvent<{person: string, day: number, add: boolean}>).detail;
			if (add) daysOff.add({person, day: new Date(2027, 0, day), status: 'approved'});
			else daysOff.remove(person, new Date(2027, 0, day));
		};
		window.addEventListener('other-user', change);

		return () => window.removeEventListener('other-user', change);
	});
</script>

{#snippet calendar()}
	<DateSwitch bind:value={month} unit="month"/>

	<MonthGrid
		bind:month
		adds
		{checkMove}
		fills={!onPhone.current}
		{getState}
		lines={3}
		loading={'loading' in params}
		onmove={move}
		onselect={(day, element) => adding = {element, day}}
		today={TODAY}
	>
		{#snippet day(date)}
			{#each daysOff.on(date) as off (off.person)}
				<MonthGrid.Item
					color={off.status === 'asked' ? 'yellow' : undefined}
					key={off.person}
					label={off.person}
					note={off.status}
					onclick={onPhone.current ? event => picked = {element: event.currentTarget, off} : undefined}
					onremove={() => remove(off)}
					short={firstName(off.person)}
					variant={off.status === 'asked' ? 'light' : 'filled'}
				/>
			{/each}
		{/snippet}
	</MonthGrid>

	<Legend isAdmin/>

	<Menu at={adding?.element} onclose={() => adding = undefined} title="Add a day off{adding ? `\n${date.format(adding.day)}` : ''}">
		{#each free as person (person)}
			<Menu.Item onclick={() => daysOff.add({person, day: adding!.day, status: 'approved'})}>{person}</Menu.Item>
		{/each}
	</Menu>

	<Menu at={picked?.element} onclose={() => picked = undefined} title={picked ? `${picked.off.person}\n${picked.off.status}` : ''}>
		{#if picked?.off.status === 'asked'}<Menu.Item onclick={() => daysOff.approve(picked!.off.person, picked!.off.day)}>Approve</Menu.Item>{/if}
		<Menu.Item onclick={() => remove(picked!.off)}>Remove</Menu.Item>
	</Menu>
{/snippet}

{#snippet list()}
	<Title order={4}>To approve</Title>
	{#each requests as {person, day} (person + day.getTime())}
		<Card p="sm">
			<Stack spacing="xs">
				<Title order={5}>{person}</Title>
				<Text>{date.format(day)}</Text>
				{#each sameDay(daysOff.on(day).filter(off => off.person !== person && isSame(off.day, day))) as warning (warning)}<Text color="orange">{warning}</Text>{/each}
				<Group grow spacing="xs">
					<Button onclick={() => daysOff.remove(person, day)} variant="outline" color="gray">Refuse</Button>
					<Button color="green" onclick={() => daysOff.approve(person, day)}>Approve</Button>
				</Group>
			</Stack>
		</Card>
	{:else}
		<Text color="dimmed">Nothing to approve</Text>
	{/each}
{/snippet}

{#if onPhone.current}
	<Stack spacing="sm">{@render calendar()}{@render list()}</Stack>
{:else}
	<Grid>
		<Grid.Col span={9}><Stack fits spacing="sm">{@render calendar()}</Stack></Grid.Col>
		<Grid.Col span={3}><Stack fits><Scrollable fills><Stack spacing="sm">{@render list()}</Stack></Scrollable></Stack></Grid.Col>
	</Grid>
{/if}

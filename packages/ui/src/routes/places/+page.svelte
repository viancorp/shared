<!--
	An app of its own: the frame, and in it one page of each kind. `?page=list&rows=60&menu=side`: see `pages` and `sizes`. The tests look at all of them.
-->
<script lang="ts">
	import {onMount} from 'svelte';
	import {beforeNavigate, goto} from '$app/navigation';
	import {page} from '$app/state';
	import AskPage from '../../example/places/AskPage.svelte';
	import ColumnsPage from '../../example/places/ColumnsPage.svelte';
	import EmptyPage from '../../example/places/EmptyPage.svelte';
	import HoursPage from '../../example/places/HoursPage.svelte';
	import ListPage from '../../example/places/ListPage.svelte';
	import LongPage from '../../example/places/LongPage.svelte';
	import MonthPage from '../../example/places/MonthPage.svelte';
	import ReportPage from '../../example/places/ReportPage.svelte';
	import SearchPage from '../../example/places/SearchPage.svelte';
	import WindowsPage from '../../example/places/WindowsPage.svelte';
	import WrongPage from '../../example/places/WrongPage.svelte';
	import PlusIcon from '../../example/PlusIcon.svelte';
	import {AppFrame, BottomMenu, Button, Notification, Notifications, SideMenu, Text, Title} from '../../lib/index.js';

	const pages = {
		long: LongPage, list: ListPage, columns: ColumnsPage, empty: EmptyPage, search: SearchPage, windows: WindowsPage, wrong: WrongPage,
		month: MonthPage, ask: AskPage, hours: HoursPage, report: ReportPage,
	};
	type PageName = keyof typeof pages;

	const names: {value: PageName, label: string, count?: number}[] = [
		{value: 'long', label: 'Long'}, {value: 'list', label: 'List'}, {value: 'columns', label: 'Columns'}, {value: 'empty', label: 'Empty'}, {value: 'search', label: 'Search'},
		{value: 'windows', label: 'Windows'},
	];
	/** An app with a month */
	const monthNames: typeof names = [{value: 'hours', label: 'Hours'}, {value: 'month', label: 'Days off', count: 3}, {value: 'ask', label: 'Ask'}];

	/** What an app has in its CSS */
	const sizes = {side: ['--ui-side-bar', '180px'], header: ['--ui-top-bar', '70px'], footer: ['--ui-bottom-bar', '59px']} as const;
	type Menu = keyof typeof sizes;

	const params = $derived(page.url.searchParams);
	const name = $derived(params.get('page') as PageName || 'long');
	const menu = $derived(params.get('menu') as Menu || 'side');

	const Page = $derived(pages[name]);
	const items = $derived(monthNames.some(({value}) => value === name) ? monthNames : names);
	const open = (next: string) => goto(`?page=${next}&menu=${menu}`);

	// A page with something that is not saved: the first time it stays.
	let hasAsked = false;

	beforeNavigate(({type, cancel}) => {
		if (!params.has('asks') || hasAsked || type !== 'popstate') return;

		hasAsked = true;
		cancel();
	});

	onMount(() => {
		const [variable, size] = sizes[menu];
		document.documentElement.style.setProperty(variable, size);
	});

	$effect(() => document.documentElement.style.setProperty('--ui-page-scrollbar', name === 'ask' ? 'stable' : 'auto'));
</script>

{#snippet list()}
	<SideMenu {items} itemsAtEnd={[{value: 'empty', label: 'Sign out'}]} onselect={open} value={name}>
		{#snippet header()}<Title order={4}>Library</Title>{/snippet}
		{#snippet icon()}<PlusIcon/>{/snippet}
	</SideMenu>
{/snippet}

{#snippet line()}<Text p="xl">Songs</Text>{/snippet}

{#snippet bottom()}
	<BottomMenu aria-label="Main" {items} onselect={open} value={name}>
		{#snippet icon()}<PlusIcon/>{/snippet}
	</BottomMenu>
{/snippet}

{#snippet newVersion()}<Button fullSize>New version</Button>{/snippet}

<AppFrame
	banner={params.has('banner') ? newVersion : undefined}
	footer={menu === 'footer' ? bottom : undefined}
	header={menu === 'header' ? line : undefined}
	side={menu === 'side' ? list : undefined}
>
	<Page params={Object.fromEntries(params)}/>
</AppFrame>

{#if params.has('line')}
	<Notifications><Notification color="red" title="The list is not live"/></Notifications>
{/if}

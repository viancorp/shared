<!--
	An app of its own: the frame, and in it one page of each kind. `?page=list&rows=60&menu=side`: see `pages` and `sizes`. The tests look at all of them.
-->
<script lang="ts">
	import {onMount} from 'svelte';
	import {page} from '$app/state';
	import ColumnsPage from '../../example/places/ColumnsPage.svelte';
	import EmptyPage from '../../example/places/EmptyPage.svelte';
	import ListPage from '../../example/places/ListPage.svelte';
	import LongPage from '../../example/places/LongPage.svelte';
	import SearchPage from '../../example/places/SearchPage.svelte';
	import WindowsPage from '../../example/places/WindowsPage.svelte';
	import WrongPage from '../../example/places/WrongPage.svelte';
	import PlusIcon from '../../example/PlusIcon.svelte';
	import {AppFrame, BottomMenu, Button, Notification, Notifications, Stack, Text} from '../../lib/index.js';

	const pages = {long: LongPage, list: ListPage, columns: ColumnsPage, empty: EmptyPage, search: SearchPage, windows: WindowsPage, wrong: WrongPage};
	type PageName = keyof typeof pages;

	const names: {value: PageName, label: string}[] = [
		{value: 'long', label: 'Long'}, {value: 'list', label: 'List'}, {value: 'columns', label: 'Columns'}, {value: 'empty', label: 'Empty'}, {value: 'search', label: 'Search'},
		{value: 'windows', label: 'Windows'},
	];

	/** What an app has in its CSS */
	const sizes = {side: ['--ui-side-bar', '180px'], header: ['--ui-top-bar', '70px'], footer: ['--ui-bottom-bar', '59px']} as const;
	type Menu = keyof typeof sizes;

	const params = $derived(page.url.searchParams);
	const name = $derived(params.get('page') as PageName || 'long');
	const menu = $derived(params.get('menu') as Menu || 'side');

	const Page = $derived(pages[name]);
	const open = (next: string) => location.search = `?page=${next}&menu=${menu}`;

	onMount(() => {
		const [variable, size] = sizes[menu];
		document.documentElement.style.setProperty(variable, size);
	});
</script>

{#snippet list()}
	<Stack p="xs" spacing="xs">
		<Text>Songs</Text>
		{#each names as {value, label} (value)}<Button color="gray" onclick={() => open(value)}>{label}</Button>{/each}
	</Stack>
{/snippet}

{#snippet line()}<Text p="xl">Songs</Text>{/snippet}

{#snippet bottom()}
	<BottomMenu aria-label="Main" items={names} onselect={open} value={name}>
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

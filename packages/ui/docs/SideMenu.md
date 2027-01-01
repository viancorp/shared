# SideMenu

The main pages of an app on a PC, along the left edge.

## Example

```svelte
<script lang="ts">
	import {AppFrame, SideMenu, Text, Title} from '@viancorp/ui';
	import AlbumIcon from './AlbumIcon.svelte';

	let page = $state('albums');
</script>

<AppFrame>
	{#snippet side()}
		<SideMenu
			items={[{value: 'albums', label: 'Albums', count: 2}, {value: 'artists', label: 'Artists'}]}
			itemsAtEnd={[{value: 'out', label: 'Sign out'}]}
			onselect={value => page = value}
			value={page}
		>
			{#snippet header()}<Title order={3}>Records</Title>{/snippet}
			{#snippet icon()}<AlbumIcon/>{/snippet}
		</SideMenu>
	{/snippet}

	<Text>The page</Text>
</AppFrame>
```

## Parameters

<!-- props: SideMenuProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | [`BottomMenuItem`](BottomMenu.md#bottommenuitem)`[]` | **required** | The pages, from top to bottom. |
| `itemsAtEnd` | [`BottomMenuItem`](BottomMenu.md#bottommenuitem)`[]` | `[]` | The same at the lower end: "Sign out", for example. |
| `value` | `string` \| `null` | | The one that is lit. Also on the pages below it, a search for example. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `icon` | [`Snippet`](https://svelte.dev/docs/svelte/snippet)`<[item: BottomMenuItem]>` | Draws the icon of an item, before its name. |
| `header` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Above the items: the name of the app, or its logo. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Below the items. |

| Event | Type | Default | What it does |
| --- | --- | --- | --- |
| `onselect` | `(value: string) => void` | **required** | Also for the one that is lit: from a page below it, it leads back. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- It goes into the `side` of [AppFrame](AppFrame.md), and is as wide as `--ui-side-bar`, which the app sets.
- Its items are those of a [BottomMenu](BottomMenu.md#bottommenuitem). A `count` moves nothing when it comes.
- It scrolls when the screen is too low for it.

---

[All components](../README.md#components)

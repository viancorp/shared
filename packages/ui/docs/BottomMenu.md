# BottomMenu

The main pages of an app on a phone, along the lower edge.

## Example

```svelte
<script lang="ts">
	import {AppFrame, BottomMenu, Text} from '@viancorp/ui';
	import AlbumIcon from './AlbumIcon.svelte';

	let page = $state('albums');
</script>

<AppFrame>
	<Text>The page</Text>

	{#snippet footer()}
		<BottomMenu items={[{value: 'albums', label: 'Albums', count: 2}, {value: 'artists', label: 'Artists'}]} onselect={value => page = value} value={page}>
			{#snippet icon()}<AlbumIcon/>{/snippet}
		</BottomMenu>
	{/snippet}
</AppFrame>
```

## Parameters

<!-- props: BottomMenuProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | [`BottomMenuItem`](#bottommenuitem)`[]` | **required** | The pages, from left to right. |
| `value` | `string` \| `null` | | The one that is lit. Also on the pages below it, a search for example. |

| Snippet | Type | Default | What it does |
| --- | --- | --- | --- |
| `icon` | [`Snippet`](https://svelte.dev/docs/svelte/snippet)`<[item: BottomMenuItem]>` | **required** | Draws the icon of an item, above its name. |

| Event | Type | Default | What it does |
| --- | --- | --- | --- |
| `onselect` | `(value: string) => void` | **required** | Also for the one that is lit: from a page below it, it leads back. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<nav>`.

<!-- end -->

### BottomMenuItem

An item may have more than that, for its icon for example.

<!-- type: BottomMenuItem -->

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | **required** | What `value` and `onselect` have. |
| `label` | `string` | **required** | Its name. |
| `count` | `number` | | What waits there, in a small sign. None for 0. |

<!-- end -->

## Notes

- It goes into the `footer` of [AppFrame](AppFrame.md), and is as high as `--ui-bottom-bar`, which the app sets.
- A `count` moves nothing when it comes.
- On a PC there is [SideMenu](SideMenu.md), which takes the same `items`.

---

[All components](../README.md#components)

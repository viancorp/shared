# OrderedList

Rows in an order that the user sets, with arrows or by the number of the place.

## Example

```svelte
<script lang="ts">
	import {OrderedList} from '@viancorp/ui';

	let songs = $state([{id: 1, title: 'Blue Train'}, {id: 2, title: 'Moment\'s Notice'}, {id: 3, title: 'Locomotion'}]);

	function move(from: number, to: number) {
		const others = songs.filter((_, index) => index !== from);

		songs = [...others.slice(0, to), songs[from], ...others.slice(to)];
	}
</script>

<OrderedList getKey={song => song.id} getLabel={song => song.title} items={songs} onmove={move}>
	{#snippet children(song)}{song.title}{/snippet}
</OrderedList>
```

## Parameters

<!-- props: OrderedListProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `Item[]` | **required** | In the order they have now. |
| `getKey` | `(item: Item) => string \| number` | **required** | Tells the rows apart. It does not change with the order. |
| `getLabel` | `(item: Item) => string` | **required** | What the row is about, for screen readers. |

| Snippet | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet)`<[Item]>` | **required** | What is in a row, beside its place and its arrows. |

| Event | Type | Default | What it does |
| --- | --- | --- | --- |
| `onmove` | `(from: number, to: number) => void` | **required** | From one index to another. The rows move when `items` does. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<ol>`.

<!-- end -->

## Notes

- It moves nothing itself: the rows follow when the app changes `items`.
- A click on the number asks for the new place, for a long way.
- A few quick clicks on an arrow all move the same row, although another one is under the finger after the first.
- For the rows of a table there is [RowPlace](RowPlace.md).

---

[All components](../README.md#components)

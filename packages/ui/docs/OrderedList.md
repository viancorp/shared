# OrderedList

List that the user can reorder.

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

## Props

<!-- props: OrderedListProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `Item[]` | **required** | Items, in order. |
| `getKey` | `(item: Item) => string \| number` | **required** | Unique key of an item. |
| `getLabel` | `(item: Item) => string` | **required** | Accessible name of an item. |

| Snippet | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet)`<[Item]>` | **required** | Content of a row. |

| Event | Type | Default | Description |
| --- | --- | --- | --- |
| `onmove` | `(from: number, to: number) => void` | **required** | Called with the old and the new index. Has to update `items`. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<ol>`.

<!-- end -->

---

[All components](../README.md#components)

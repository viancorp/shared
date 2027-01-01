# RowPlace

The place of a table row, as a number that can be changed and two arrows.

## Example

```svelte
<script lang="ts">
	import {RowOrder, RowPlace, Table} from '@viancorp/ui';

	let songs = $state([{id: 1, title: 'Blue Train'}, {id: 2, title: 'Locomotion'}]);

	const order = new RowOrder({getKeys: () => songs.map(({id}) => id), onmove: move});

	function move(from: number, to: number) {
		const others = songs.filter((_, index) => index !== from);

		songs = [...others.slice(0, to), songs[from], ...others.slice(to)];
	}
</script>

<Table>
	<tbody>
		{#each songs as {id, title} (id)}
			<tr data-moved={order.isMoved(id)}>
				<td><RowPlace key={id} label={title} low {order}/></td>
				<td>{title}</td>
			</tr>
		{/each}
	</tbody>
</Table>
```

## Parameters

<!-- props: RowPlaceProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `order` | [`RowOrder`](#roworder) | **required** | The same one for all rows. |
| `key` | `string` \| `number` | **required** | Of this row, as in the `getKeys` of `order`. |
| `label` | `string` | **required** | What the row is about, for screen readers. |
| `low` | `boolean` | `false` | The arrows beside each other, for the low rows of a table. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

### RowOrder

What the rows of one table have in common. The component with the table creates it while it starts: `new RowOrder(options)`.

<!-- type: RowOrderOptions -->

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| `getKeys` | `() => (string \| number)[]` | **required** | Of all rows as they are shown. |
| `onmove` | `(from: number, to: number) => void` | **required** | From one index to another. The rows move when what `getKeys` reads does. |

<!-- end -->

`order.isMoved(key)` says whether a row was the last one moved. `data-moved` on its `<tr>` shows it.

## Notes

- A list without columns has all of this in an [OrderedList](OrderedList.md).

---

[All components](../README.md#components)
